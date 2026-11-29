# Mortassistant — Personal AI Assistant

<p align="center">
  <img src="slides/assets/jarvis/Mortassistant.gif" alt="Mortassistant AI Assistant" width="200">
</p>

<h3 align="center">Your Personal AI. Your Desktop. Your Intelligence.</h3>

<p align="center">
  A next-generation cross-platform AI desktop companion powered by Tauri, Rust, and Node.js.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Desktop-blue">
  <img src="https://img.shields.io/badge/Rust-Tauri-orange">
  <img src="https://img.shields.io/badge/Node.js-22%2B-green">
  <img src="https://img.shields.io/badge/License-AGPL--3.0-blue">
</p>

---

## Overview

**Mortassistant** is a personal AI desktop companion designed to bring intelligent assistance directly to your desktop.

Built with **Tauri (Rust)** and a **Node.js sidecar**, Mortassistant combines a premium frosted milky-glass interface with advanced AI capabilities, voice interaction, screen awareness, persistent memory, and desktop automation.

It supports multiple AI providers, local models, and real-time voice conversations, making it a flexible personal AI workspace.

## Features

### ✨ Premium Desktop Experience
- Frosted milky-glass UI with translucent surfaces.
- Animated `Mortassistant.gif` AI orb.
- Floating Ask bar and interactive desktop overlay.
- System tray / menu-bar panel.
- Guided onboarding wizard.

### 🎙️ Dual Voice Modes

**Classic Voice Mode**
- On-device speech-to-text.
- AI text processing.
- Text-to-speech integration.
- Supports Fish Audio, Gemini TTS, and VoiceStudio.

**Gemini Live Mode**
- Real-time speech-to-speech interaction.
- Natural conversational experience.
- Default model: `gemini-4-hydrogen`.

### 🧠 Multi-Provider AI Brain

Connect multiple AI providers through one assistant:

| Provider | Integration |
|---|---|
| Google Gemini | Gemini AI and Live |
| Anthropic | Claude |
| OpenAI | ChatGPT |
| DeepSeek | DeepSeek models |
| OpenRouter | Multiple AI models |
| Ollama | Local AI models |
| LM Studio | Local model runtime |

### 🗂️ Second Brain & Persistent Memory
- Connect your personal notes and second-brain folder.
- Read-only evidence protection using `_raw`.
- Persistent session memory.
- Context-aware assistance.

### 🛠️ Desktop Automation & Safety
- File operations.
- Shell commands.
- Web search and fetching.
- Screenshot and drawing tools.
- Background AI agents.
- Safety controls managed through `safety.mjs`.

---

## Project Structure

```text
.
├── docs/
│   ├── settings.classic.example.json
│   └── settings.live.example.json
│
├── showcase/
│   ├── desktop.html
│   ├── onboarding/
│   ├── panel/
│   ├── jarvis/
│   │   └── Mortassistant.gif
│   └── tauri/
│       ├── build.sh
│       ├── sidecar/
│       └── src-tauri/
│
└── slides/
    └── Presentation assets
```

## Prerequisites

Before building Mortassistant, install:

- **Node.js:** Version 22 or later.
- **Rust & Cargo:** Stable toolchain using rustup.
- **Windows:** Visual Studio Build Tools with Desktop development with C++ workload.
- **Git Bash / MSYS2 UCRT64:** For development commands.

## Installation & Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/Abhishek-DS-ML-Gupta/Personal-AI-Assistant.git

cd Personal-AI-Assistant
```

### 2. Install sidecar dependencies

```bash
cd showcase/tauri/sidecar

npm ci
```

### 3. Run sidecar tests

```bash
npm test
```

### 4. Build and run the development application

```bash
cd ..

./build.sh dev

./src-tauri/target/debug/Mortassistant.exe
```

### 5. Build the release installer

```bash
./build.sh
```

The installer and application bundles are generated under:

```text
showcase/tauri/src-tauri/target/release/bundle/
```

## Configuration

Example configurations are available in the `docs/` directory:

- [Classic Voice Mode](docs/settings.classic.example.json)
- [Gemini Live Mode](docs/settings.live.example.json)

Configure the appropriate AI provider credentials and application settings before using the corresponding integrations.

## Technology Stack

| Technology | Purpose |
|---|---|
| Tauri | Cross-platform desktop framework |
| Rust | Native desktop backend |
| Node.js | AI agent sidecar |
| JavaScript | Application logic |
| HTML / CSS | Desktop interface |
| Gemini Live | Real-time voice interaction |
| Ollama / LM Studio | Local AI inference |

## License & Attribution

Mortassistant contains modifications and additional functionality developed by **Abhishek Gupta**.

Copyright (c) 2026 Abhishek Gupta.

This project is derived from **Jarvis / Roamies**, which is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0-only)**.

The original license terms continue to apply. See the [LICENSE](LICENSE) file for details.

---

## Author

<p align="center">
  <a href="https://github.com/Abhishek-DS-ML-Gupta">
    <img src="https://github.com/Abhishek-DS-ML-Gupta.png" width="100" alt="Abhishek Gupta">
  </a>
</p>

<h3 align="center">Abhishek Gupta</h3>

<p align="center">
  AI Engineer · Developer · Open Source Contributor
</p>

<p align="center">
  <a href="https://github.com/Abhishek-DS-ML-Gupta">GitHub</a>
</p>

<p align="center">
  Built with passion for personal AI and intelligent desktop experiences.
</p>