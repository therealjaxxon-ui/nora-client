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
- Draggable HUD elements
- Position, scale and visibility controls
- Save multiple layouts locally
- Resolution preview and reset

### 0.5 — Controls and cosmetics
- Local keybind preference manager
- Conflict detection and reset-to-default
- Local skin image import and preview
- Safe file validation and export

### 0.6 — Graphics and polish
- Clearly labelled graphics reference/settings guide
- Compatibility notes and warnings
- Accessibility, keyboard navigation and UI polish

## Non-negotiable boundary

NORA remains an independent desktop companion. Do not add game injection, memory editing, traffic interception, CAPTCHA bypass, credential collection, or automated gameplay. Any future Bloxd integration requires documented authorization and a reviewed, permitted technical design.

## Status definitions

- **Planned:** documented, not started
- **In progress:** active branch or open pull request
- **Needs testing:** implementation exists but checks/review are incomplete
- **Done:** merged and required checks pass


## Product direction update — PvP / Bedwars

The product direction is now a PvP / Bedwars-focused Bloxd companion with a polished client identity inspired by the clarity and density of Lunar/Feather-style clients. This is a visual and product-direction reference, not a plan to copy their branding or implement unauthorized game modifications.

Tracked in [Issue #9](https://github.com/therealjaxxon-ui/nora-client/issues/9):

- [ ] Design and implement a NORA-owned Right Shift mod menu overlay
- [ ] Establish PvP / Bedwars as the primary dashboard and feature priority
- [ ] Rework Settings around real NORA features and PvP-oriented preferences
- [ ] Research an existing texture pack; verify source, licence and Bloxd compatibility before recommending or packaging it
- [ ] Complete the remaining Bloxd UI navigation audit

The mod menu will manage NORA-local features only. Texture-pack support will not overwrite Bloxd files or bypass the game's normal controls.
