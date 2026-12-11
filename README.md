# hi-harness-mobile-hub-client-demo

Standalone, zero-CDN Mobile & Web Client Demo (v2) for **hi harness**, styled after the hi harness Desktop App and powered by `@hh/client-sdk` + `@justfeng/hh-secure-transport/browser`.

Works seamlessly with **both** Direct HTTPS (`@justfeng/hh-mobile-qr-bridge`) and Zero-Knowledge Hub Relay (`@justfeng/hh-hub-connector` + `@justfeng/hh-hub-relay`).

## Features

- **Desktop-Matched UI**: Warm canvas (`#FEFDFC`), light/dark mode support, responsive desktop sidebar & mobile slide-over drawer, user/assistant bubbles, Markdown code blocks with one-click copy, scrollable tables, floating rounded composer, and jump-to-bottom pill.
- **Host Online/Offline Status & Auto-Recovery**: Displays live `Host Online` / `Host Offline` status in the header. When a Host goes offline (e.g. laptop sleeps or disconnects), the UI preserves chat history, disables sending cleanly, polls only lightweight status endpoints (`/v1/relay/host-status` for Hub or `/health` for Direct) every 4 seconds, and automatically reconnects E2EE once the Host returns.
- **Multi-Host Display Names**: Displays each Host's local `hostName` embedded in the pairing QR (never exposed to Hub relays) so multiple machines sharing the same Hub remain clearly distinguishable.
- **Full `@hh/client-sdk` Capabilities**: Main Chat, Sidechats, Goals (open goal conversations), Human Tasks & Pending Confirmations, Tool Approvals (`Allow Once` / `Allow Always` / `Deny`), Run Interrupt, Multi-Host Switching, and E2EE Session Key Rotation (`Rekey`).
- **Mobile-Resilient Sync**: Loads history immediately over HTTPS E2EE RPC and automatically falls back to HTTPS E2EE polling when mobile browsers block `wss://` on self-signed certificates.
- **Flexible Pairing**: Supports 1-click QR `#pair=...` URLs as well as pasting either a `#pair=...` link or one-time pairing JSON.

## Dependencies

- Built from [`@hh/client-sdk`](https://github.com/hi-harness/hi-harness) and [`@justfeng/hh-secure-transport/browser`](https://www.npmjs.com/package/@justfeng/hh-secure-transport) (`^0.1.3`).
- Pre-bundled into a single static `app.bundle.js` (~50 KB) referenced via relative path `./app.bundle.js`, so it can be hosted at any port, root domain, or subpath.

## Deployment & Startup

### Option 1: Static File Hosting (Any Web Server / Object Storage / Subpath)

Upload just two files:
- `index.html`
- `app.bundle.js`

Open `https://your.domain/path/index.html` (or configure that URL in `@justfeng/hh-hub-connector` for 1-click QR pairing).

### Option 2: Standalone Node Server (HTTP or Native HTTPS, No Nginx Needed)

```bash
# HTTP
node serve.mjs --host 0.0.0.0 --port 8792

# Native HTTPS on a dedicated port
node serve.mjs \
  --host 0.0.0.0 \
  --port 8792 \
  --cert /path/to/fullchain.pem \
  --key /path/to/privkey.pem
```

## Pairing with hi harness Desktop

1. In hi harness Desktop, install **`@justfeng/hh-hub-connector`** (for Hub Relay) or **`@justfeng/hh-mobile-qr-bridge`** (for Direct HTTPS) via **Settings → Plugins → Install** (`设置 → 插件 → 安装`).
2. Update plugins anytime from the installed plugins list under **Settings → Plugins**.
3. Generate a pairing QR code in Desktop Settings and open/scan the link on your phone or browser.

## License

Apache-2.0
