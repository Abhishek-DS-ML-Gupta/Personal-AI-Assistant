# Mortassistant (Personal AI Assistant)

<p align="center">
  <img src="slides/assets/jarvis/Mortassistant.gif" alt="Mortassistant" width="200">
</p>

**Mortassistant** is a cross-platform AI companion built with **Tauri v2 (Rust)** and a **Node.js sidecar**, featuring a frosted milky-glass modern UI, **BotAvatars**, **ThinkingOrbs**, **Apercu** typography, voice interaction (`"Hey Coco"` wake word, Classic & Gemini Live), screen awareness, and Android `.apk` support.

---

## Features

- **Frosted Milky-Glass UI & Apercu Typography**: Light, translucent glassmorphic interface styled with the **Apercu** font family across the tray panel, onboarding wizard, Ask bar, and desktop cards.
- **8 BotAvatars (`default` & `working` states)**: Choose between `Clover`, `Flower`, `Star`, `Ghost`, `Mech`, `Circle`, `Hexagon`, and `Square` in Settings → Appearance.
- **7 ThinkingOrbs States**: Animated orbs for `Working`, `Searching`, `Solving`, `Listening`, `Connecting`, `Composing`, and `Breathing` in thinking bubbles and active task tags.
- **Voice & Wake Word (`"Hey Coco"`)**:
  - **Classic (Windows / Linux / macOS)**: On-device speech-to-text (`voice-win` Parakeet), text brain, and text-to-speech (`Gemini`, `Fish Audio`, or `VoiceStudio`).
  - **Live (macOS)**: Real-time speech-to-speech via Gemini Live (default model: `gemini-4-hydrogen`).
- **Multi-Provider Brain**: Supports Gemini (`gemini-4-hydrogen`, `gemini-3.1-flash-lite`), Anthropic (Claude), OpenAI (ChatGPT), DeepSeek, OpenRouter, and local models (`Ollama`, `LM Studio`).
- **Second Brain & Safety Guard**: Connects to your notes folder with read-only `_raw` protection and `safety.mjs` guardrails.
- **Android Mobile UI**: Responsive mobile panel with `cargo tauri android build`.

---

## Project Structure

```text
.
├── docs/
│   ├── settings.classic.example.json   # Classic voice mode config example
│   └── settings.live.example.json      # Gemini Live mode config example
├── showcase/
│   ├── desktop.html                    # Desktop overlay stage
│   ├── onboarding/                     # Onboarding wizard UI, styles & Apercu fonts
│   ├── panel/                          # Responsive tray / mobile panel UI
│   ├── jarvis/                         # BotAvatars, ThinkingOrbs, overlay scripts & Mortassistant.gif
│   └── tauri/
│       ├── build.sh                    # Bundles sidecar + builds desktop Tauri app
│       ├── sidecar/                    # Node.js agent sidecar & tests
│       └── src-tauri/                  # Rust Tauri shell, Windows helpers & Android target
└── slides/                             # Presentation slides & assets
```

---

## Prerequisites

- **Node.js**: `>= 22` (tested on `v26.13.0`)
- **Rust & Cargo**: Stable toolchain (`rustup`)
- **Windows Desktop**: Visual Studio Build Tools (**Desktop development with C++** workload) and Git Bash / MSYS2 UCRT64
- **Android `.apk`**: JDK 17, Android SDK (`platform-tools`, API 34+), Android NDK `27.2.12479018`, `tauri-cli`, and `aarch64-linux-android` target

---

## Quick Start (Desktop)

1. **Install sidecar dependencies & run tests:**
   ```bash
   cd showcase/tauri/sidecar
   npm ci
   npm test
   ```

2. **Build & run the desktop app (dev build):**
   ```bash
   cd ..
   ./build.sh dev
   ./src-tauri/target/debug/Mortassistant.exe
   ```

3. **Build a release installer:**
   ```bash
   ./build.sh
   ```
   The installer/bundle is generated under `showcase/tauri/src-tauri/target/release/bundle/`.

---

## Quick Start (Android `.apk`)

1. **Initialize the Android project (first time):**
   ```bash
   cd showcase/tauri/src-tauri
   cargo tauri android init --ci
   ```

2. **Build the ARM64 debug `.apk`:**
   ```bash
   cargo tauri android build --apk --debug --target aarch64
   ```
   Output: `showcase/tauri/src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk`

3. **Install on a connected phone via ADB:**
   ```bash
   "$LOCALAPPDATA/Android/Sdk/platform-tools/adb.exe" install -r "src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk"
   ```

---

## Shortcuts (Windows)

- `Ctrl+Shift+S` — Open floating **Ask** bar
- `Ctrl+Shift+A` — **Ask About an Area** (drag-select screen region)
- `Ctrl+Shift+L` — **List / Reminders**
- `Ctrl+Alt` — **Push-to-talk** (hold to speak, or circle an element while speaking)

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
