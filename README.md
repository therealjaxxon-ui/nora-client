# NORA CLIENT

NORA CLIENT is an independent Tauri 2 desktop bloxd.io client foundation for Windows and Linux.

## Current scope (0.1.5)

- Premium dark-purple desktop UI
- Main menu dashboard with quick navigation, tool statuses and project progress
- Local profile manager with create, rename, duplicate, delete, activate, reset, JSON import and export
- Overview, Crosshair Studio, HUD Studio, Cosmetics, Profiles and Settings screens
- Local settings persistence using the Tauri Store plugin
- Crosshair Studio with live local preview, styles, colour, size, thickness, gap, opacity, outline and saved presets
- Local-only cosmetic concept preview
- Draggable HUD preview elements with adjustable positions, visibility toggles and local layout persistence
- No Bloxd integration

## Updates

- **0.1.0** - Initial desktop foundation: dark-purple UI, Overview, HUD Studio, Cosmetics, Profiles and Settings screens, local settings persistence, and local-only previews.
- **0.1.1** - Added Crosshair Studio with configurable local previews and saved presets.
- **0.1.2** - Added the first main menu dashboard draft with quick navigation, tool-status labels and a project-progress snapshot.
- **0.1.3** - Replaced the hard-coded Profiles prototype with persistent local profile management. Profiles can be created, renamed, duplicated, activated, updated from current preferences, reset and deleted.
- **0.1.4** - Made HUD Studio interactive: drag sample elements on the preview canvas, adjust positions with sliders, toggle visibility and save the layout locally.
- **0.1.5** - Added validated JSON import and export for local profiles, including duplicate-name handling and a 1 MB import size limit.

## Important integration boundary

NORA CLIENT is a standalone desktop application. It does not inject into, modify, automate, intercept, or communicate with Bloxd.io. It does not collect Bloxd credentials. Game integration remains disabled unless written authorization is obtained and a permitted technical approach is documented.

Crosshair Studio saves a local preview configuration; it does not change the crosshair inside Bloxd. HUD Studio is a standalone layout mockup; it does not create an in-game overlay. Cosmetics are local previews, not Bloxd skins, and are not uploaded or shared.

## Project tracking

- [Bloxd.io UI navigation map](docs/BLOXD-NAVIGATION-MAP.md) — live inspection reference for menus, game discovery and settings
- [Roadmap](ROADMAP.md)
- [Open issues and planned work](https://github.com/therealjaxxon-ui/nora-client/issues)
- [Pull requests and code review](https://github.com/therealjaxxon-ui/nora-client/pulls)
- [Automated CI checks](https://github.com/therealjaxxon-ui/nora-client/actions)

Every user-visible feature update should be recorded in **Current scope** and added as a new version entry under **Updates**. Keep the version sequence increasing for each feature update, including small additions. Do not count documentation-only edits, typo fixes or internal maintenance as feature versions unless they change the user-facing product.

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
docs/                 UI research and navigation references
CONTRIBUTING.md      Development and pull request guidance
```
