<div align="center">
  <img src="public/logo.svg" alt="TextVerse Logo" width="100" height="100" />
  <h1>TextVerse</h1>
  <p><strong>Next-Generation Text Transformation & Utility Suite</strong></p>
  <p>A fast, private, client-side text manipulation studio with glassmorphism aesthetics, live Markdown preview, and real-time analytics.</p>

  <p>
    <img src="https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Lucide_Icons-latest-indigo?style=flat-square" alt="Lucide Icons" />
    <img src="https://img.shields.io/badge/Privacy-100%25_Client--Side-10B981?style=flat-square" alt="Privacy First" />
    <img src="https://img.shields.io/badge/License-MIT-purple?style=flat-square" alt="License" />
  </p>

  <p>
    <a href="https://textverse-app.vercel.app"><strong>🌐 Live Demo → text-verse-app.vercel.app</strong></a>
  </p>
</div>

---

## 🌟 Overview

**TextVerse** is a text transformation and analysis application. Built with **React 19** and **Tailwind CSS**, it combines high-performance client-side string algorithms with a dark/light glassmorphic UI.

All operations execute **100% locally in your browser memory**. No text is ever transmitted over the network or saved to remote databases.

---

## ✨ Features

### 🔠 1. Case Engineering
- **UPPERCASE** & **lowercase**
- **Title Case** (Smart capitalization) & **Sentence Case**
- **camelCase**, **snake_case**, **kebab-case**, & **PascalCase**
- **aLtErNaTiNg cAsE**

### 🧹 2. Text Hygiene & Sanitization
- **Normalize Whitespace**: Remove redundant spaces and normalize spacing across paragraphs.
- **Smart Line Numbering**: Automatically number non-empty lines while cleanly preserving blank separator lines without stacking (no more `1. 1. 1.`).
- **Bullet Point Formatter**: Toggle bullet points (`•`) on non-empty rows.
- **Strip Numbers & Bullets**: 1-click removal of all leading numeric prefixes or bullet characters.
- **Remove Blank Lines** & **Collapse Line Breaks** into a single paragraph.
- **Deduplicate Lines**: Instant removal of repeating rows.
- **HTML Sanitizer**: Strip all raw `<...>` HTML tags.
- **Line Sorting**: Sort alphabetically (A → Z) or reverse (Z → A).

### 🔍 3. Search, Replace & Extract
- **Find & Replace Drawer**: Live match counter with case-sensitive toggle.
- **Smart RegEx Extractors**: Extract email addresses, URLs, and numbers into clean lists.
- **Developer Utilities**: Generate SEO URL slugs, Base64 encode/decode, and prettify/minify JSON payloads.

### 📊 4. Real-Time Analytics & Platform Limits
- **6 Real-time Metrics**: Words, Characters (total and without spaces), Sentences, Paragraphs, Estimated Reading Time, and Speaking Duration.
- **Social Media & SEO Trackers**: Live visual progress indicators for **X (Twitter)** (280 chars), **SEO Page Title** (60 chars), and **SEO Meta Description** (160 chars).
- **Keyword Density Visualizer**: Top recurring words with frequency counts and percentage shares (with built-in responsive truncation).

### ⚡ 5. Dual View & Live Markdown Preview
- Switch seamlessly between **Editor Mode**, **Live Markdown Preview** (real-time rendering of headings, lists, quotes, code blocks, and links), and **Split View** side-by-side on desktop screens.

### 🎙️ 6. Speech Synthesis & Multi-Format Export
- **Text-to-Speech (TTS)**: In-browser speech engine with play/stop audio controls.
- **Import & Export**: Upload text/markdown files and export transformed content directly to `.txt` or `.md`.
- **1-Click Copy**: Instant clipboard copy with tactile feedback.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Undo last transformation |
| <kbd>Ctrl</kbd> + <kbd>Y</kbd> / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> | Redo change |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>U</kbd> | Convert to UPPERCASE |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> | Convert to lowercase |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> | Copy text to clipboard |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> | Open Find & Replace drawer |
| <kbd>Esc</kbd> | Close modals & search drawers |

---

## 🧭 Application Routes

| Route | Page / Component | Purpose |
|---|---|---|
| `/home` | `Textform.js` | Main Text Transformation Studio & Live Analytics |
| `/about` | `About.js` | Guide, Feature Showcase & Architecture Overview |
| `/privacy` | `Privacy.js` | 100% Client-Side Privacy Policy & Data Deletion |
| `/terms` | `Terms.js` | Terms of Service & Permitted Use |
| `*` | `NotFound.js` | 404 Error page wrapped inside `ErrorBoundary.js` |

---

## 📁 Project Structure

```text
TextVerse/
├── public/
│   ├── favicon.ico         # Custom binary brand favicon
│   ├── favicon.svg         # Scalable vector favicon
│   ├── logo.svg            # Official TextVerse vector brand mark
│   ├── index.html          # Preconnected Google Fonts & metadata
│   └── manifest.json       # PWA manifest with SVG assets
├── src/
│   ├── components/
│   │   ├── About.js        # Guide & features showcase
│   │   ├── Alert.js        # Floating glass toast notification
│   │   ├── BrandLogo.js    # Reusable SVG logo & gradient title
│   │   ├── ErrorBoundary.js# Runtime error handler & fallback
│   │   ├── Navbar.js       # Sticky glass header with theme toggle
│   │   ├── NotFound.js     # 404 Page Not Found
│   │   ├── Privacy.js      # Client-side Privacy Policy
│   │   ├── ShortcutsModal.js# Keyboard shortcuts cheat sheet
│   │   ├── Terms.js        # Terms of Service
│   │   └── Textform.js     # Core Text Workspace & Analytics
│   ├── App.js              # Routing, theme persistence & footer
│   ├── App.test.js         # Automated test suite
│   ├── index.css           # Custom glassmorphic utilities & animations
│   └── index.js            # React root entry point
├── .gitignore              # Ignores node_modules, build, logs, env
├── package.json
└── tailwind.config.js      # Custom theme colors, glows & keyframes
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/your-username/TextVerse.git
cd TextVerse
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Build for production
```bash
npm run build
```

### 5. Run tests
```bash
npm test
```

---

## 🔒 Privacy Guarantee

- **No Remote Servers**: All transformations happen entirely on your machine.
- **No Analytics / Telemetry**: Zero tracking cookies or third-party ad networks.
- **Local Persistence**: Drafts are stored in browser `localStorage` and can be deleted anytime with the "Clear Text" button.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author & Acknowledgements

* **Developer**: [Vishal Rathod](https://github.com/vishal-rathod-02)
* **LinkedIn**: [Vishal Rathod](https://www.linkedin.com/in/vishalrathod02)
* **Portfolio**: [vishalrathod.tech](https://portfolio-vishal-rathod.vercel.app)
* **Live App**: [task-nova-app.vercel.app](https://task-nova-app.vercel.app)
