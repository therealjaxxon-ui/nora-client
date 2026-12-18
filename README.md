# NORA CLIENT

NORA CLIENT is an independent Tauri 2 desktop PvP client for Windows and Linux, built around a NORA-designed game library, the public Bloxd.io website and local companion tools.

NORA is an independent project and is not affiliated with or endorsed by Bloxd LTD.

## Current scope (0.4.1)

- NORA's signature purple-and-black visual identity, with electric-purple accents across the desktop shell and game launcher
- Redesigned NORA launcher with a featured Bedwars launch panel, eight game-mode cards, setup shortcuts and active-account context
- Custom NORA game library with eight curated launch routes: Bedwars, Lucky Bedwars, Skywars, Survival, One Block, Skyblock, Creative and Bloxd SMP
- Native Tauri child webview opens the selected public Bloxd route inside the NORA desktop window
- Multi-account manager with separately stored Bloxd browser sessions and one-click switching
- NORA Module Center with searchable categories, enable/disable controls and per-module settings
- Persistent module registry for Crosshair Studio, HUD Studio, Cosmetics Preview and Local Profiles
- Searchable NORA quick menu with configurable system-wide Right Shift, F8 or F9 shortcut
- Separate transparent, always-on-top native overlay window designed to appear over the Bloxd session
- Escape-to-close, click-outside-to-close, live search and disabled-module filtering in the overlay
- Linux Debian and AppImage packaging through GitHub Actions
- Local profile manager with create, rename, duplicate, delete, activate, reset, JSON import and export
- Crosshair Studio with configurable local previews and saved presets
- Draggable HUD Studio preview with adjustable positions, visibility toggles and local layout persistence
- Local-only cosmetic concept preview
- Local settings persistence using the Tauri Store plugin
- No game-code modification, injection, memory editing, traffic interception, credential collection or automated gameplay

## Updates

- **0.1.0** - Initial desktop foundation: dark-purple UI, Overview, HUD Studio, Cosmetics, Profiles and Settings screens, local settings persistence, and local-only previews.
- **0.1.1** - Added Crosshair Studio with configurable local previews and saved presets.
- **0.1.2** - Added the first main menu dashboard draft with quick navigation, tool-status labels and a project-progress snapshot.
- **0.1.3** - Replaced the hard-coded Profiles prototype with persistent local profile management. Profiles can be created, renamed, duplicated, activated, updated, reset and deleted.
- **0.1.4** - Made HUD Studio interactive: drag sample elements on the preview canvas, adjust positions with sliders, toggle visibility and save the layout locally.
- **0.1.5** - Added validated JSON import and export for local profiles, including duplicate-name handling and a 1 MB import size limit.
- **0.1.6** - Embedded the unmodified public Bloxd.io website in a native Tauri child webview and introduced the first desktop game session.
- **0.1.7** - Replaced the default dashboard with a NORA-designed game library, added eight curated Bloxd game-mode launch routes and reorganized navigation around the game session and PvP tools.
- **0.1.8** - Added local multi-account management, separate persistent browser data directories for additional Bloxd accounts, account labels and account switching. The existing default session is retained.
- **0.2.0** - Introduced NORA's purple and black visual identity, redesigned the desktop navigation and rebuilt the game launcher around a featured Bedwars panel, game-mode library, setup shortcuts and active-account context.
- **0.3.0** - Added NORA Core's typed module registry, persistent module states, searchable Module Center, category filters, enable/disable controls and per-module settings connected to the local tools.
- **0.4.0** - Added the searchable NORA quick menu, configurable shortcuts, keyboard dismissal, module-aware navigation and Linux installer packaging.
- **0.4.1** - Added a native always-on-top overlay window and system-wide Right Shift / F8 / F9 shortcut registration. Native overlay behavior still requires hands-on validation on Linux/WebKitGTK and Windows/WebView2.

## Bloxd integration boundary

The embedded view loads the public Bloxd website directly at a selected, documented game route. Bloxd's own website handles sign-in, verification, gameplay, purchases, cookies and account data. NORA stores only local account labels and uses separate browser data directories so users can switch between sessions. NORA does not collect Bloxd credentials or inspect, inject into, automate, alter or reverse-engineer the game.

NORA's module registry manages Crosshair Studio, HUD Studio, profiles and cosmetic previews as local companion features. They do not currently change the in-game crosshair, modify skins or provide gameplay automation. The NORA quick menu is a separate desktop overlay window; it does not inject into or alter Bloxd's game renderer. The game library is a custom NORA launcher, not a modified Bloxd client.

The child-webview creation API is currently marked unstable by Tauri. This integration must be tested on both Linux/WebKitGTK and Windows/WebView2 before being treated as production-ready.

**Permission and distribution:** This is an experimental independent client. Do not distribute it or imply an official partnership. Written permission from Bloxd LTD must be obtained before public release of an integrated/modified client, and any requested changes from Bloxd must be respected. The current integration is limited to opening the public website and its game routes without modifying the game's code.

## Project tracking

- [Bloxd.io UI navigation map](docs/BLOXD-NAVIGATION-MAP.md) — live inspection reference for menus, game discovery and settings
- [Integration strategy](docs/INTEGRATION-STRATEGY.md) — staged technical plan, permission boundaries and release gates
- [Roadmap](ROADMAP.md)
- [Open issues and planned work](https://github.com/therealjaxxon-ui/nora-client/issues)
- [Pull requests and code review](https://github.com/therealjaxxon-ui/nora-client/pulls)
- [Automated CI checks](https://github.com/therealjaxxon-ui/nora-client/actions)

Every user-visible feature update should be recorded in **Current scope** and added as a new version entry under **Updates**. Keep the version sequence increasing for each feature update. Do not count documentation-only edits, typo fixes or internal maintenance as feature versions unless they change the user-facing product.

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

The embedded Bloxd session requires the Tauri desktop runtime; a normal browser preview cannot create the native child webview.

## Build installers

```bash
npm run tauri build
```

Linux packages and Windows installers are produced under:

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
