# NORA CLIENT

NORA CLIENT is an independent Tauri 2 desktop application foundation for Windows and Linux.

## Current scope (0.1.0)

- Premium dark-purple desktop UI
- Overview, HUD Studio, Cosmetics, Profiles and Settings screens
- Local settings persistence using the Tauri Store plugin
- Local-only cosmetic concept preview
- HUD layout mockup with adjustable sample element positions
- No Bloxd integration

## Important integration boundary

This build does not open, embed, inspect, modify, inject into, automate, or communicate with Bloxd.io. It does not load game assets or intercept game traffic. Game integration must remain disabled unless and until written authorization is obtained and the permitted technical approach is documented.

The HUD Studio is a standalone visual mockup. Cosmetics are local placeholder previews, not Bloxd skins and are not uploaded or shared.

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
npm install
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
```

## Next engineering milestones

1. Add automated tests and error reporting.
2. Persist profile records and cosmetic editor state.
3. Add local skin-image import with safe file handling.
4. Add HUD editor snapping, drag handles, and export/import.
5. Document and review any written Bloxd authorization before implementing integration.
