<div align="center">

# Zhishu Cloudlink — Overseas Voice AI Website

An interactive website concept for Zhishu Cloudlink's overseas enterprise audience. The current focus is the integrated fourth direction: a product-led story for AI outbound calling, realtime voice, campaign operations, call evidence, and deployment.

智树云联海外官网前端源码。当前页面为第四版整合站 `integrated.html`；本仓库发布快照仅包含这一版官网所需的源码和图片。

[在线展示](https://gptimg2.you/zhishu-cloudlink/) · [客户国内官网](http://hzyyxc.com/)

![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![Vite 7](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=ffffff)
![Motion](https://img.shields.io/badge/Motion-12-fff312?logo=framer&logoColor=111111)

</div>

## Project status

This repository contains the integrated website frontend. `index.html` and `integrated.html` load the same experience. The site is a static frontend concept: it does not include a backend, lead-capture service, user accounts, or production telephony integration. The audio-player interface is included; the recordings themselves are omitted.

The page includes an interactive product showcase, voice samples, product and workflow sections, light/dark themes, language controls, scroll transitions, and a pointer-driven wordmark field. Some sales and deployment details still need confirmation before treating the site as final customer-facing product copy.

Simplified Chinese translates the complete page, including interactive product, workflow, scenario and deployment panels. Other language options currently translate navigation and hero copy. The language choice is retained after refreshing. Desktop presentation is the current design priority. Some diagrams and status values are illustrative demonstrations rather than live product data. The deployed website may differ from this source snapshot.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm (Vite 7 requirements).

```bash
git clone https://github.com/Zhong-fan/zhishu-voice-web-concepts.git
cd zhishu-voice-web-concepts
npm ci
npm run dev
```

Open the integrated website at `http://127.0.0.1:5173/integrated.html`. Vite may choose the next available port if 5173 is already in use.

本地打开时请通过开发服务器访问上面的地址；直接双击 HTML 文件不能运行 React 源码。

The same website is also available at `http://127.0.0.1:5173/`.

## Build

Build the website with both HTML entry points:

```bash
npm run build
npm run preview
```

The default build is written to `dist/`. Preview the root page at `http://127.0.0.1:4173/`.

To reproduce the single-page fourth-version build:

```bash
npm run build:site
npm run preview:site
```

The integrated build is written to `dist-v4/`. Preview it at `http://127.0.0.1:4173/integrated.html` (or the port printed by Vite). The build uses relative asset paths so it can be served under a URL prefix. It is a static site and can be served by a static web server. Build output and local backups are excluded from Git.

## Project structure

```text
.
├─ integrated.html             # Current integrated website entry
├─ index.html                  # Root website entry
├─ src/
│  ├─ fourth.jsx / fourth.css  # Integrated website
│  ├─ assets/                  # Website WebP images; audio is local-only
│  ├─ product-content.js       # Product and scenario content
│  └─ global.css               # Base styles
├─ public/                     # Public static assets
├─ vite.config.js              # Default website build
└─ vite.fourth.config.js       # Integrated website build
```

## Technology

- React 19 and Vite 7 for the frontend and multi-page build.
- Motion 12 for section transitions and interface animation.
- SVG and Canvas 2D for diagrams and interactive visual fields.
- Custom playback controls built on HTML audio; optional local MP3 assets.

## Content and media

Only the website code and required WebP images are included. Recordings, API keys, environment files, private keys, server deployment scripts, internal handoff documents, build output, and backups are excluded. No API key is required to run this frontend.

If you have approved recordings, add them locally under `src/assets/audio/` using these filenames:

```text
outbound-male.mp3
outbound-female.mp3
conversation-sample.mp3
healthcare-consultation.mp3
```

The directory and audio extensions are ignored by Git. Without recordings, the project still builds and the corresponding play controls are disabled with a `SAMPLE NOT INCLUDED` label. After adding approved recordings, restart the development server or rebuild to enable playback.

仓库不包含音频、API key、服务器信息或内部交接材料。首次克隆可以正常构建；需要试听时，再按上面的文件名放入经过授权的本地录音。

## Localization verification

Run `node --test tests/localization.test.mjs` to check Chinese coverage of product data, composed labels and preservation of existing languages.

## Deployment note

The repository is configured for a static frontend. A production deployment still needs the correct overseas demo/contact destination, approved translations, final factual product claims, and the target hosting configuration.
