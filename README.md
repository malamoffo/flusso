# 🌊 Flusso - Your Modern RSS & News Reader

[![Build Web App](https://github.com/malamoffo/flusso/actions/workflows/android.yml/badge.svg)](https://github.com/malamoffo/flusso/actions/workflows/android.yml)
[![Latest Release](https://img.shields.io/github/v/release/malamoffo/flusso)](https://github.com/malamoffo/flusso/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Flusso** is a fast, privacy-focused, and highly customizable news and RSS reader designed for both web and Android devices. It combines traditional RSS/Atom feed subscriptions with subreddit integration, an offline-first storage architecture, and an distraction-free reading experience.

---

## 📸 Screenshots

| Inbox | Article Reader | Reddit | Subscriptions |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/inbox.png" alt="Flusso Inbox Feed" width="210" /> | <img src="docs/screenshots/reader.png" alt="Flusso Article Reader" width="210" /> | <img src="docs/screenshots/reddit.png" alt="Flusso Reddit Feed" width="210" /> | <img src="docs/screenshots/settings.png" alt="Flusso Subscriptions & Settings" width="210" /> |

---

## ✨ Features

### 🧭 Clean 4-Section Architecture
The bottom navigation bar features evenly spaced, quick-access sections with ambient dynamic lighting:
*   ⭐ **Saved (Preferiti)**: Curated collection of bookmarked articles and saved Reddit posts, filterable by read/unread status.
*   📥 **Inbox (Flusso Notizie)**: Unified stream of all your subscribed RSS/Atom articles, with fast pull-to-refresh, auto-mark-as-read on scroll, and custom search.
*   💬 **Reddit**: Native subreddit reader with hot/new/top sorting, thumbnail previews, and a deep discussion viewer with collapsible nested comment trees.
*   ⚙️ **Settings (Impostazioni)**: Full control over feeds, OPML import/export, reading preferences, theme accents, and data retention.

### 🤖 Resilient Reddit Integration
*   **Dual Atom & RSS Engine with Real Counters**: Fetches posts reliably via multi-domain JSON (`www`, `api`, `old`) and Atom/RSS feeds. Automatically enriches post lists with real upvote scores (`score`) and comment counts (`numComments`) using Reddit's batch `/api/info.json` endpoint.
*   **Multi-Strategy Comment Resolution**: Prioritizes Reddit's recursive JSON comment trees, falls back to modern `shreddit-comment` DOM scraping with `parentid`/`depth` reconstruction, and seamlessly falls back to Atom threading links (`[parent]`, `thr:in-reply-to`).
*   **Threaded & Indented Comment Viewer**: Renders full hierarchical comment reply trees with visual indentation and purple guide bars for child comments. Incorporates an intelligent indentation cap (after level 3) designed for optimal mobile screen readability without horizontal squishing.
*   **Dynamic Comment Counts & Scores**: Automatically updates and synchronizes real post upvotes and total comments to local Dexie storage and UI state upon opening discussions.
*   **Rate-Limit Protection**: Sequential fetching with backoff intervals and compliant User-Agent headers (`<platform>:<app_id>:<version> (by /u/<username>)`) to avoid 429 Too Many Requests.
*   **Timestamp Normalization & Smart Retention**: Millisecond-accurate timestamp handling with configurable retention (default 3 days), ensuring favorite and active posts are preserved.

### 📖 Distraction-Free Reading
*   **Smart Feed Discovery**: Enter any website URL or domain to automatically discover and subscribe to valid RSS or Atom feeds.
*   **Article Reader Mode**: Clean, ad-free article extraction powered by *@mozilla/readability* and *DOMPurify*.
*   **Image Viewer**: Full-screen zoomable image viewer with pinch-to-zoom and pan support.
*   **Ambient Glows (SectionGlow)**: Subtle, GPU-accelerated backdrop glows tailored to each section (Golden Amber for Saved, Electric Blue for Inbox, Cosmic Violet for Reddit).
*   **Swipe Gestures**: Swipe left or right on article cards to toggle read status or bookmark to favorites.

### 🎨 Customization & Theming
*   **OLED Pure Black**: Complete dark mode optimized for AMOLED battery saving.
*   **Accent Color Themes**: Customizable accent colors (Blue, Purple, Emerald, Amber, Rose, etc.).
*   **Typography Controls**: Adjustable font scale (*Small*, *Medium*, *Large*, *X-Large*).
*   **OPML Management**: Import and export standard OPML subscription lists, with options to merge with existing feeds or replace them.
*   **Collapsible Subscriptions**: Categorized management for RSS feeds and subreddits.

### 🚀 Performance & Architecture
*   **Offline-First**: All feeds, articles, posts, and user states are stored locally via *Dexie.js* (IndexedDB).
*   **Dedicated Web Worker**: Heavy sorting, deduplication, and list merging are handled in `dataProcessor.worker.ts` off the main thread.
*   **Native Android Integration**: Built with *Capacitor 6*, featuring native HTTP handling (`CapacitorHttp`), hardware back button management, and in-app browser capabilities.
*   **Diagnostics & Error Logging**: Built-in error logger in "About Flusso" to troubleshoot connection and feed parsing issues locally.

---

## 🛠️ Tech Stack

*   **Frontend**: React 19 + TypeScript + Vite
*   **Styling**: Tailwind CSS v4.0
*   **Animations & Gestures**: Framer Motion
*   **Database**: Dexie.js (IndexedDB wrapper) + `dexie-react-hooks`
*   **Concurrency**: Dedicated Web Worker (`dataProcessor.worker.ts`)
*   **Content Engine**: `@mozilla/readability`, `dompurify`, `he`
*   **Native Bridge**: Capacitor 6 (`@capacitor/core`, `@capacitor/android`, `@capacitor/browser`, `@capacitor/app`)
*   **Testing**: Vitest (38 unit & performance benchmark tests)

---

## 📱 Installation & Development

### Prerequisites
*   Node.js (v18+)
*   npm

### Local Development
```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev
```

### Run Tests & Verification
```bash
# Run unit and performance tests
npm test

# Type checking
npm run lint

# Production build
npm run build
```

### Android Sync & Build
```bash
# Build web assets and sync with native Android shell
npm run build
npx cap sync android

# Open Android Studio
npx cap open android
```

---

## 🛡️ Privacy & Security
*   **Google Play Protect Hardened**: Zero dropper permissions (removed `REQUEST_INSTALL_PACKAGES` and obsolete foreground media services). Clean, scoped file provider (`cache` & `files` only).
*   **Encrypted Transport**: Insecure cleartext traffic disabled (`android:usesCleartextTraffic="false"`).
*   **Signed Release Pipeline**: Automated production keystore generation in GitHub Actions workflow, eliminating untrusted debug certificate warnings during sideloading.
*   **Zero Vulnerabilities**: All dependencies audited (`npm audit` shows 0 vulnerabilities, overriding patched versions of `sharp`, `postcss-selector-parser`, `tar`, `glob`, `minimatch`, and `@xmldom/xmldom`).
*   **Privacy-First**: Flusso does not track reading habits, require cloud account creation, or send telemetry to external servers. All feeds, credentials, and articles remain exclusively on your device. Images are fetched using `referrerPolicy="no-referrer"` to protect your identity while browsing.

---

*Flusso — Semplice, veloce e senza distrazioni.*
