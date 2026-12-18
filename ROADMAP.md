# NORA CLIENT roadmap

This roadmap is the source of truth for planned work. GitHub Issues track individual tasks; pull requests record implementation and review; GitHub Actions reports automated checks.

## Current milestone: 0.2 foundation

- [x] Establish Tauri 2 + React + TypeScript application shell
- [x] Create initial navigation and settings persistence
- [x] Implement first Crosshair Studio build
- [x] Pass automated frontend build
- [x] Pass Rust/Tauri compile check on the Crosshair Studio PR head
- [x] Review and merge Crosshair Studio
- [x] Replace hard-coded profile examples with persistent local profile management
- [x] Build and merge the NORA main menu dashboard
- [ ] Run a clean CI check on the latest `main` commit

## Next milestones

### 0.3 — Profiles and persistence
- [x] Persist profiles instead of using hard-coded examples
- [x] Create, rename, duplicate and delete profiles
- [x] Apply, update and reset profiles
- [x] Import/export profile backups with validation (JSON, 1 MB limit)

### 0.4 — Functional HUD editor
- [x] Draggable HUD elements in the local preview
- [x] Position and visibility controls
- [x] Save layout locally
- [ ] Resolution preview and reset

### 0.5 — Controls and cosmetics
- [ ] Local keybind preference manager
- [ ] Conflict detection and reset-to-default
- [ ] Local skin image import and preview
- [ ] Safe file validation and export

### 0.6 — Graphics and polish
- [ ] Clearly labelled graphics reference/settings guide
- [ ] Compatibility notes and warnings
- [ ] Accessibility, keyboard navigation and UI polish

### 0.7 — NORA game library and native session
- [x] Make the NORA-designed game library the default launch screen (PR #10)
- [x] Add eight curated public Bloxd game-mode routes (PR #10)
- [x] Reorganize navigation around Game Library, Game Session and NORA tools (PR #10)
- [ ] Verify child-webview creation, sizing, login and gameplay on Linux/WebKitGTK
- [ ] Verify the same flow on Windows/WebView2
- [ ] Add clear session recovery and navigation behavior

### 0.8 — PvP client experience
- [ ] Implement the NORA Right Shift menu for NORA-owned local preferences
- [ ] Add safe, user-configurable keybinds and Escape-to-close behavior
- [ ] Make the PvP / Bedwars setup the primary local profile preset
- [ ] Research an existing texture pack; verify source, licence and compatibility before recommending or packaging it
- [ ] Design an approved game integration proposal for Bloxd

\n### 0.9 — Multi-account management\n- [x] Add a dedicated Bloxd account manager\n- [x] Keep the legacy default browser session intact\n- [x] Create separate persistent browser data directories for additional accounts\n- [x] Switch the active Bloxd session from the account manager\n- [x] Keep authentication on the official Bloxd sign-in page; do not collect passwords\n- [ ] Verify multiple sign-ins and switching on Linux/WebKitGTK\n- [ ] Verify multiple sign-ins and switching on Windows/WebView2\n- [ ] Add a safe account-removal flow that also deletes the corresponding browser profile data\n\n## Non-negotiable boundary

NORA remains an independent desktop client. Do not add game injection, memory editing, traffic interception, CAPTCHA bypass, credential collection, or automated gameplay. Any deeper changes to Bloxd's client, code, assets, or runtime behavior require written authorization and a reviewed, permitted technical design. Until then, the game session loads the public Bloxd website at documented routes without modifying it.

## Status definitions

- **Planned:** documented, not started
- **In progress:** active branch or open pull request
- **Needs testing:** implementation exists but checks/review are incomplete
- **Done:** merged and required checks pass

## Product direction — PvP / Bedwars

NORA is being developed as a PvP / Bedwars-focused client with its own launcher, visual identity and local tools. Lunar/Feather are references for product polish and navigation density, not assets or code to copy.

The custom game library and direct game-mode routes are implemented in [PR #10](https://github.com/therealjaxxon-ui/nora-client/pull/10). Multi-account session management is developed in [PR #11](https://github.com/therealjaxxon-ui/nora-client/pull/11). The Right Shift menu and any game-side integration remain separate work and must respect the authorization boundary.

The mod menu will manage NORA-local features only until Bloxd approves a supported in-game integration method. Texture-pack support will not overwrite Bloxd files or bypass the game's normal controls.
