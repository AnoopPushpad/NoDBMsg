<div align="center">
  <img src="https://nodbmsg.netlify.app/favicon/apple-touch-icon.png" alt="NoDBMsg - Zero-Database Private Text Sharing Logo" width="88" height="88" />
  <h1>NoDBMsg - Zero-Database, Encrypted Text Sharing</h1>
  <p><strong>Share private text, notes, and code snippets without a database. Your message lives inside the link itself.</strong></p>

  <p>
    <a href="https://nodbmsg.netlify.app"><strong>nodbmsg.netlify.app</strong></a> ·
    <a href="#how-it-works">How it works</a> ·
    <a href="#features">Features</a> ·
    <a href="#screenshots--demo">Demo</a> ·
    <a href="#verify-in-devtools">Verify Privacy</a> ·
    <a href="#faq">FAQ</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Database-None-16a34a?style=flat-square" alt="No Database" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-2563eb?style=flat-square" alt="100% Client-Side" />
    <img src="https://img.shields.io/badge/Encryption-AES--256--GCM-0f172a?style=flat-square" alt="AES-256-GCM Encryption" />
    <img src="https://img.shields.io/badge/License-MIT-475569?style=flat-square" alt="MIT License" />
    <a href="https://www.producthunt.com/products/nodbmsg" target="_blank" rel="noopener">
      <img src="https://img.shields.io/badge/Product%20Hunt-Upvote%20Us-da552f?style=flat-square&logo=producthunt&logoColor=white" alt="Upvote NoDBMsg on Product Hunt" />
    </a>
  </p>
</div>

**NoDBMsg** ([nodbmsg.netlify.app](https://nodbmsg.netlify.app)) is an open-source, zero-database, client-side text sharing tool designed for privacy and simplicity. Write a note, optionally lock it with a password, and generate a shareable link or QR code—no account, no backend database, and no server storing your words.

Everything happens locally inside your browser using native Web APIs.

---

## Screenshots & Demo

<!-- Replace the placeholders below with your actual screenshots or GIFs stored in assets/ -->

| Composer (Light Mode) | Encrypted Viewer (Dark Mode) |
| :---: | :---: |
| ![NoDBMsg composer screenshot](assets/screenshot-composer.png) | ![NoDBMsg viewer screenshot](assets/screenshot-viewer.png) |

<p align="center">
  <!-- Optional short GIF walkthrough -->
  <img src="assets/demo.gif" alt="NoDBMsg quick demo GIF (placeholder)" width="720" />
</p>

---

## How it works

1. **Write your message** — press **Generate URL** or **`Ctrl+Enter` / `Cmd+Enter`**. Your text stays completely inside your browser's memory.
2. **Optional password lock** — protect sensitive text with local **PBKDF2-SHA-256 + AES-256-GCM** encryption via the native Web Crypto API (payload header `0x02`).
3. **Share the link or QR code** — copy as plain **URL**, **Markdown** (`[NoDBMsg](...)`), or **HTML** (`<a href="...">NoDBMsg</a>`), share directly via the native share sheet, or display a scannable QR code.
4. **Open on any device** — the recipient's browser decodes (or decrypts) the message locally and displays it safely using `textContent`.

---

## Features

- **Zero Database & Zero Backend:** Nothing is uploaded, stored, or logged on any server by default.
- **Optional AES-256-GCM Encryption (`0x02`):** Lock messages with a password using built-in browser cryptography (`[0x02][16-byte salt][12-byte IV][ciphertext + tag]`).
- **Optional URL Shortening (`zip1.io`) + Custom Alias:** Shorten generated links directly from the action bar via a Netlify serverless function (`/.netlify/functions/shorten`) with `ZIP1_API_KEY` kept strictly server-side. Expand **Custom alias (optional)** to request a slug (`[a-zA-Z0-9_-]`, up to 64 characters).
- **Developer Format Toggle:** Switch the generated output between **URL**, **Markdown** (`[NoDBMsg](...)`), and **HTML** (`<a href="...">NoDBMsg</a>`) with safe attribute escaping and one-click copy.
- **Keyboard Shortcut & Toast Feedback:** Hit **`Ctrl+Enter`** (Windows/Linux) or **`Cmd+Enter`** (macOS) inside the message box to generate a link immediately, with subtle toast notifications for copy, share, shorten, and error states.
- **Instant Share Short URL & QR Code:** Share either the full link or the shortened `zip1.io` link via the Web Share API (with desktop fallback menu for WhatsApp, Telegram, X/Twitter, Email, and Copy Link + Message) or generate a scannable QR code.
- **XSS-Safe Rendering:** Message output strictly uses `textContent`—never `innerHTML`.
- **Clean, Fast Interface:** Light mode by default, dark mode toggle, no ads, and graceful fallback to `404.html` on corrupted or undecodable links.

---

## Verify in DevTools

You can audit NoDBMsg's client-side privacy yourself in seconds:

1. Open your browser's **DevTools → Network** tab.
2. Type a message, optionally enable **Lock with password**, and click **Generate URL** (or press `Ctrl/Cmd+Enter`) and **Copy URL**.
3. Confirm **zero outbound network requests** carry your message text.
4. Only when you explicitly click **Shorten URL** does a single `POST` request fire to `/.netlify/functions/shorten` with the generated link (and optional custom alias).

---

## Use cases

- **Quick cross-device notes:** Move text, links, or reminders from your laptop to your phone without signing in.
- **Sharing code snippets:** Send clean, unformatted text or code securely via a single link, Markdown, or HTML snippet.
- **Password-protected messages:** Share private information through chat or QR code without leaving a copy in a third-party database.
- **Permanent self-contained links:** Keep text links that never break because of server cleanup or paste expiration.

---

## Why NoDBMsg vs. Traditional Pastebins?

| | NoDBMsg | Traditional Pastebins |
| :--- | :--- | :--- |
| **Where your data lives** | Inside the URL itself | On a server database |
| **Server access to text** | Never touches a server | Stored or processed remotely |
| **Link expiration** | Never expires | Auto-deletes after time or views |
| **Account / Login** | Not required | Often required |

---

## Good to know (Limitations)

- **No burn-after-read:** Because there is no database, links cannot be deleted remotely or set to self-destruct after one view.
- **Link length & optional shortening:** Aim for **2,000 characters or less** for universal compatibility across chat apps, QR codes, and browsers. If you click **Shorten URL**, the generated link (and optional custom alias) is sent to `zip1.io` and saved on their servers for redirection. For strict zero-database privacy, use the full **Copy URL** button instead.
- **Lost links cannot be recovered:** If you lose a link or forget its password, nobody can retrieve it for you.
- **Use strong passwords:** Anyone who has a password-locked link can test passwords offline, so always use a strong password for sensitive text.

---

## Self-Hosting / Netlify Setup

1. Fork or clone [`AnoopPushpad/NoDBMsg`](https://github.com/AnoopPushpad/NoDBMsg).
2. Deploy directly to Netlify (zero build step required).
3. *(Optional)* To enable the **Shorten URL** button and custom aliases, add the environment variable **`ZIP1_API_KEY`** in **Netlify → Site settings → Environment variables**, then redeploy.

---

## FAQ

**Can anyone read my messages on the server?**
No. There is no server-side database or storage—your text is encoded, encrypted, and decoded entirely inside your browser.

**How does optional password locking work?**
When **Lock with password** is enabled, your browser derives an encryption key from your password using `PBKDF2-SHA-256` (100,000 iterations) and encrypts the message with `AES-256-GCM` (`0x02` payload header). The password is never included in the URL.

**Can I shorten my NoDBMsg links with a custom alias?**
Yes—an optional **Shorten URL** button (powered by `zip1.io` via a Netlify Function) sits right next to **Copy URL**, with an optional **Custom alias (optional)** toggle for slugs (`a-z`, `A-Z`, `0-9`, `-`, `_`, up to 64 chars). Note that shortened links are stored on `zip1.io` for redirection.

**What does the recipient need to open a link?**
Just the link and any modern web browser. No app, extension, or account is required.

**Does NoDBMsg expire or delete my links?**
No. Because your message lives inside the URL itself rather than on a server, your link stays valid as long as you keep it.

---

## License

Released under the [MIT License](LICENSE) © 2026 [AnoopPushpad](https://github.com/AnoopPushpad).

<div align="center">
  <p>Like NoDBMsg? <a href="https://www.producthunt.com/products/nodbmsg" target="_blank" rel="noopener"><strong>Upvote us on Product Hunt!</strong></a></p>
  <p>Built with HTML5, CSS3, Vanilla JavaScript, Web Crypto API &amp; qrcodejs.</p>
  <p><a href="https://nodbmsg.netlify.app"><strong>nodbmsg.netlify.app</strong></a></p>
</div>
