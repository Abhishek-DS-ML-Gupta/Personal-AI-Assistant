# Mortassistant (Personal AI Assistant)

<p align="center">
  <img src="slides/assets/jarvis/Mortassistant.gif" alt="Mortassistant" width="200">
</p>

**Mortassistant** is a cross-platform AI desktop companion built with **Tauri (Rust)** and a **Node.js sidecar**, featuring a frosted milky-glass modern UI, voice interaction (Classic & Gemini Live), screen awareness, and local tool automation.

---

## Features

- **Frosted Milky-Glass UI**: Light, translucent glassmorphic interface with `Mortassistant.gif` orb avatar, floating Ask bar, tray/menu-bar panel, and onboarding wizard.
- **Classic & Live Voice Modes**:
  - **Classic**: On-device speech-to-text, text brain, and text-to-speech (`Fish Audio`, `Gemini TTS`, or `VoiceStudio`).
  - **Live**: Real-time speech-to-speech via Gemini Live (default model: `gemini-4-hydrogen`).
- **Multi-Provider Brain**: Supports Gemini (`gemini-4-hydrogen` default fast/live model), Anthropic (Claude), OpenAI (ChatGPT), DeepSeek, OpenRouter, and local models (`Ollama`, `LM Studio`).
- **Second Brain & Memory**: Connects to your notes/second-brain folder with read-only evidence protection (`_raw`) and persistent session memory.
- **Desktop Tools & Safety Guard**: File, shell, web search/fetch, screenshot/draw, and background agent tools guarded by `safety.mjs`.

---

## Project Structure

```text
.
├── docs/
│   ├── settings.classic.example.json   # Classic voice mode config example
│   └── settings.live.example.json      # Gemini Live mode config example
├── showcase/
│   ├── desktop.html                    # Desktop overlay stage
│   ├── onboarding/                     # Onboarding wizard UI & styles
│   ├── panel/                          # Tray / menu-bar panel UI & styles
│   ├── jarvis/                         # Frontend overlay scripts & Mortassistant.gif
│   └── tauri/
│       ├── build.sh                    # Bundles sidecar + builds Tauri app
│       ├── sidecar/                    # Node.js agent sidecar & tests
│       └── src-tauri/                  # Rust Tauri shell + voice-win / hands-win helpers
└── slides/                             # Presentation slides & assets
```

---

## Prerequisites

- **Node.js**: `>= 22` (tested on `v26.13.0`)
- **Rust & Cargo**: Stable toolchain (`rustup`)
- **Windows**: Visual Studio Build Tools (**Desktop development with C++** workload) and Git Bash / MSYS2 UCRT64

---

## Quick Start (Build & Run)

1. **Install sidecar dependencies:**
   ```bash
   cd showcase/tauri/sidecar
   npm ci
   ```

2. **Run sidecar tests:**
   ```bash
   npm test
   ```

3. **Build & run the desktop app (dev build):**
   ```bash
   cd ..
   ./build.sh dev
   ./src-tauri/target/debug/Mortassistant.exe
   ```

4. **Build a release installer:**
   ```bash
   ./build.sh
   ```
   The installer/bundle is generated under `showcase/tauri/src-tauri/target/release/bundle/`.

---

## Configuration

Example configurations are provided in `docs/`:
- [Classic mode example](docs/settings.classic.example.json)
- [Live mode example (`gemini-4-hydrogen`)](docs/settings.live.example.json)

---

## License & Attribution

Mortassistant (modifications) — Copyright (c) 2026 Abhishek Gupta.

Forked from **Jarvis / Roamies**, licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0-only)**.
See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license terms and third-party notices.
