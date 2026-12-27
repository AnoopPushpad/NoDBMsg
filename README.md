<div align="center">
  <img src="https://nodbmsg.netlify.app/favicon/apple-touch-icon.png" alt="NoDBMsg Logo" width="88" height="88" />
  <h1>NoDBMsg</h1>
  <p><strong>Share private notes, messages, and snippets without a database. Your message lives inside the link itself.</strong></p>

  <p>
    <a href="https://nodbmsg.netlify.app"><strong>nodbmsg.netlify.app</strong></a> ·
    <a href="#how-it-works">How it works</a> ·
    <a href="#features">Features</a> ·
    <a href="#screenshots--demo">Demo</a> ·
    <a href="#faq">FAQ</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Database-None-16a34a?style=flat-square" alt="No Database" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20In--Browser-2563eb?style=flat-square" alt="100% In-Browser" />
    <img src="https://img.shields.io/badge/Lock-Optional%20Password-0f172a?style=flat-square" alt="Optional Password Protection" />
    <img src="https://img.shields.io/badge/License-MIT-475569?style=flat-square" alt="MIT License" />
    <a href="https://www.producthunt.com/products/nodbmsg" target="_blank" rel="noopener">
      <img src="https://img.shields.io/badge/Product%20Hunt-Upvote%20Us-da552f?style=flat-square&logo=producthunt&logoColor=white" alt="Upvote NoDBMsg on Product Hunt" />
    </a>
  </p>
</div>

**NoDBMsg** ([nodbmsg.netlify.app](https://nodbmsg.netlify.app)) is a free, simple, and private way to share text online. Write a message, optionally lock it with a password, and get a shareable link or QR code.

No sign-ups, no accounts, and no servers saving your wordseverything happens right inside your browser.

---

## Screenshots & Demo

|                 Compose a Message (Light Mode)                 |             Read a Private Message (Dark Mode)             |
| :------------------------------------------------------------: | :--------------------------------------------------------: |
| ![NoDBMsg composer screenshot](assets/screenshot-composer.png) | ![NoDBMsg viewer screenshot](assets/screenshot-viewer.png) |

<p align="center">
  <img src="assets/demo.gif" alt="NoDBMsg quick demo GIF" width="720" />
</p>

---

## How it works

1. **Write your message** - click **Generate URL** (or press `Ctrl+Enter` / `Cmd+Enter`). Your text never leaves your device.
2. **Add a password (optional)** - lock sensitive notes so only someone with the right password can read them.
3. **Share your way** - copy the link, send it straight to WhatsApp, Telegram, X, or email, or show a scannable QR code.
4. **Open anywhere** - the other person just clicks the link to read your note right in their browser. No app needed.

---

## Features

- **Nothing Saved Anywhere:** By default, your message is never uploaded, stored, or logged on any server.
- **Optional Password Lock:** Protect private messages with a password right in your browser before sharing.
- **Optional Link Shortener (`zip1.io`):** Turn long links into short, tidy ones with a clickor pick your own custom name (like `zip1.io/my-note`).
- **One-Click Sharing & QR Codes:** Share your full or shortened link via your device's share menu, copy it in different formats (URL, Markdown, or HTML), or display a QR code for instant phone scanning.
- **Quick & Clean Design:** Light mode by default with a dark mode toggle, zero ads, and instant notifications when you copy or share.
- **Safe to Open:** Messages are always displayed as plain, readable text so nothing harmful can run when you open a link.

---

## Use cases

- **Send notes between your devices:** Quickly move text, links, or reminders from your laptop to your phone without logging into anything.
- **Share reminders or instructions:** Send clean text or snippets in a single link that never expires.
- **Share private info safely:** Lock a message with a password before sending it in a chat or via QR code.
- **Keep links that last:** Since your message lives inside the link itself, it won't break or disappear due to server cleanups.

---

## NoDBMsg vs. Traditional Text-Sharing Sites

|                                  | NoDBMsg                       | Traditional Sites                       |
| :------------------------------- | :---------------------------- | :-------------------------------------- |
| **Where your note lives**        | Inside the link itself        | On someone else's server                |
| **Can the site read your note?** | Noit never touches our server | Usually stored on their servers         |
| **Does the link expire?**        | Never                         | Often deleted after a set time or views |
| **Account needed?**              | No                            | Often required                          |

---

## Good to know

- **No self-destruct / delete button:** Because nothing is saved on a server, links can't be deleted remotely or set to disappear after one view.
- **Link length & optional shortening:** Longer messages make longer links. For best compatibility across chat apps and QR codes, aim for **under 2,000 characters**. If you use the optional **Shorten URL** button, your link is saved on `zip1.io` so it can redirect properly. For maximum privacy (zero third-party storage), use **Copy URL** instead.
- **Keep your link and password safe:** If you lose a link or forget its password, nobody can recover it for you.
- **Use a strong password:** Anyone with a locked link could try guessing simple passwords, so choose a strong one for sensitive info.

---

## FAQ

**Can anyone read my messages on your server?**
No. There is no databaseyour message is created, locked, and opened entirely inside your browser.

**Can I shorten a long link?**
Yes! Click **Shorten URL** right next to **Copy URL** to get a shorter `zip1.io` link, with an optional box if you'd like a custom name. Just note that shortened links are saved on `zip1.io` so they can redirect.

**Does the person I send it to need an account or app?**
Nojust the link and any modern web browser.

**Do links expire?**
No. As long as you have the link, it keeps working.

---

<details>
<summary><strong>For Developers: Check Privacy Yourself & Self-Hosting</strong></summary>

- **Verify in your browser:** Open **DevTools → Network**, type a message, and click **Generate URL** or **Copy URL**. You'll see **zero network requests** carrying your text. Only clicking **Shorten URL** sends a request to `zip1.io`.
- **Self-hosting on Netlify:** Fork [`AnoopPushpad/NoDBMsg`](https://github.com/AnoopPushpad/NoDBMsg) and deploy to Netlify (no build step needed). To enable optional URL shortening, add a `ZIP1_API_KEY` environment variable in **Site settings → Environment variables** and redeploy.

</details>

---

## License

Released under the [MIT License](LICENSE) © 2026 [AnoopPushpad](https://github.com/AnoopPushpad).
