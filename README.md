# NORA CLIENT

[![CI](https://github.com/therealjaxxon-ui/nora-client/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/therealjaxxon-ui/nora-client/actions/workflows/ci.yml)

NORA CLIENT is an independent Tauri 2 desktop companion foundation for Windows and Linux.

## Current scope

- Premium dark-purple desktop UI with a dedicated main menu dashboard
- Main menu dashboard, Crosshair Studio, HUD Studio, Cosmetics, Profiles and Settings screens
- Local settings persistence using the Tauri Store plugin
- Main menu: quick navigation, honest tool-status labels, milestone snapshot and integration status
- Crosshair Studio: live preview, styles, colour, size, thickness, gap, opacity, outline and saved local presets
- HUD layout concept preview
- Local-only cosmetics concept preview
- No Bloxd integration

## Project tracking

- [Roadmap](ROADMAP.md)
- [Open issues and planned work](https://github.com/therealjaxxon-ui/nora-client/issues)
- [Pull requests and code review](https://github.com/therealjaxxon-ui/nora-client/pulls)
- [Automated CI checks](https://github.com/therealjaxxon-ui/nora-client/actions)

All changes should be made on focused branches and submitted as pull requests. The GitHub Actions workflow checks the frontend production build and Rust/Tauri compilation.

## Important integration boundary

NORA is a standalone companion. It does not inject into, modify, automate, intercept, or communicate with Bloxd.io. It does not collect Bloxd credentials. Game integration remains disabled unless written authorization is obtained and a permitted technical approach is documented.

Crosshair Studio currently saves a local preview configuration; it does not change the crosshair inside Bloxd. HUD Studio is a standalone layout concept; it does not create an in-game overlay. Cosmetics are local previews, not Bloxd skins, and are not uploaded or shared.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Rust stable toolchain
- Tauri 2 platform prerequisites

### Linux prerequisites (Ubuntu / Zorin OS)

```bash
sudo apt update
sudo apt install -y \
  libwebkit2gtk-4.1-dev \
  build-essential \
  curl \
  wget \
  file \
  libxdo-dev \
  libssl-dev \
  librsvg2-dev \
  libayatana-appindicator3-dev \
  patchelf
```

Install Rust if needed:

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Windows prerequisites

Install:
- Microsoft C++ Build Tools (MSVC workload)
- WebView2 Runtime
- Rust using rustup
- Node.js LTS

See https://v2.tauri.app/start/prerequisites/ for current platform-specific requirements.

## Run in development

From the project root:

```bash
npm ci
npm run tauri dev
```

## Build installers

```bash
npm run tauri build
```

Linux packages and Windows NSIS installers are produced under:

```text
src-tauri/target/release/bundle/
```

Build Windows installers on Windows and Linux packages on Linux (or use a properly configured cross-build environment).

## Project structure

```text
src/                 React UI and local application logic
src-tauri/           Rust/Tauri desktop shell and capabilities
.github/             CI workflow and issue templates
ROADMAP.md           Project milestones
CONTRIBUTING.md      Development and pull request guidance
```
