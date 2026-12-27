"use strict";

const ZIP1_API_ENDPOINT = "https://zip1.io/api/create";
const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

const MAX_ALIAS_LENGTH = 64;
const ALIAS_PATTERN = /^[a-zA-Z0-9_-]+$/;

function respond(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: { ...JSON_HEADERS, ...extraHeaders },
    body: JSON.stringify(body),
  };
}

function scrubSecret(message, secret) {
  if (typeof message !== "string") return "";
  if (!secret) return message;
  return message.split(secret).join("[redacted]");
}

function sanitizeAlias(value) {
  if (typeof value !== "string") return { valid: true, alias: "" };
  const trimmed = value.trim();
  if (!trimmed) return { valid: true, alias: "" };
  if (trimmed.length > MAX_ALIAS_LENGTH || !ALIAS_PATTERN.test(trimmed)) {
    return {
      valid: false,
      error: `Custom alias can only use letters, numbers, hyphens (-), and underscores (_), up to ${MAX_ALIAS_LENGTH} characters.`,
    };
  }
  return { valid: true, alias: trimmed };
}

function isValidHttpUrl(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 16384) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (_) {
    return false;
  }
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return respond(
      405,
      { error: "Method not allowed. Use POST." },
      { Allow: "POST" },
    );
  }

  const apiKey = (process.env.ZIP1_API_KEY || "").trim();
  if (!apiKey) {
    return respond(503, {
      error: "URL shortening is not configured on this server.",
    });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch (_) {
    return respond(400, { error: "Invalid JSON request body." });
  }

  const targetUrl = typeof payload.url === "string" ? payload.url.trim() : "";
  if (!isValidHttpUrl(targetUrl)) {
    return respond(400, {
      error: "Please provide a valid http:// or https:// URL to shorten.",
    });
  }

  const aliasCheck = sanitizeAlias(payload.alias);
  if (!aliasCheck.valid) {
    return respond(400, { error: aliasCheck.error });
  }

  const requestBody = { url: targetUrl };
  if (aliasCheck.alias) {
    requestBody.alias = aliasCheck.alias;
  }

  try {
    const upstream = await fetch(ZIP1_API_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const rawText = await upstream.text();
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch (_) {
      data = null;
    }

    if (!upstream.ok) {
      const rawUpstreamMsg =
        data && typeof data.error === "string"
          ? data.error
          : data && typeof data.message === "string"
            ? data.message
            : "";
      const upstreamMsg = scrubSecret(rawUpstreamMsg, apiKey);
      const status =
        upstream.status >= 400 && upstream.status < 600
          ? upstream.status
          : 502;
      let fallbackError = "Failed to shorten URL with zip1.io.";
      if (status === 409) {
        fallbackError =
          "That custom alias is already taken. Please try another one.";
      } else if (status === 400 || status === 422) {
        fallbackError =
          "zip1.io rejected that URL or custom alias. Please check and try again.";
      }
      return respond(status, {
        error: upstreamMsg || fallbackError,
      });
    }

    const shortUrl =
      data && typeof data.short_url === "string"
        ? data.short_url.trim()
        : data && typeof data.shortUrl === "string"
          ? data.shortUrl.trim()
          : "";

    if (!isValidHttpUrl(shortUrl)) {
      return respond(502, {
        error: "Unexpected response from zip1.io.",
      });
    }

    return respond(200, { short_url: shortUrl });
  } catch (_) {
    return respond(502, {
      error: "Unable to reach zip1.io right now. Please try again later.",
    });
  }
};
