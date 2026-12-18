# NORA CLIENT roadmap

This roadmap is the source of truth for planned work. GitHub Issues track individual tasks; pull requests record implementation and review; GitHub Actions reports automated checks.

## Previous milestone: 0.2.0 — NORA identity and launcher

- [x] Establish Tauri 2 + React + TypeScript application shell
- [x] Create initial navigation and settings persistence
- [x] Implement Crosshair Studio, HUD Studio, Profiles and local companion tools
- [x] Add the NORA-designed game library and eight curated Bloxd launch routes
- [x] Add the multi-account session manager
- [x] Define NORA's purple-and-black visual identity instead of a generic game-hub reskin
- [x] Redesign desktop navigation, branding and account switcher
- [x] Rebuild the launcher around a featured Bedwars launch panel
- [x] Retain all eight game routes and setup-tool shortcuts
- [ ] Run frontend build and Rust/Tauri compile checks on this milestone
- [ ] Manually verify layout and native session behavior on Linux/WebKitGTK
- [ ] Manually verify layout and native session behavior on Windows/WebView2

## Completed milestone: 0.3.0 — NORA Core and Module System
- [x] Define a typed module manifest and lifecycle for NORA-owned local features
- [x] Build a persistent module registry using the existing local Tauri Store
- [x] Add a searchable Module Center with category filters
- [x] Add persistent enable/disable controls and per-module settings
- [x] Connect module state to navigation and guard disabled tools
- [x] Wire settings into Crosshair Studio, HUD Studio, Cosmetics Preview and Local Profiles
- [x] Frontend typecheck and production build passed on the 0.3.0 branch
- [x] Rust/Tauri compile check passed on the 0.3.0 branch
- [ ] Manually verify module persistence and navigation in the native desktop app

## Completed milestone: 0.4.0 — Quick Menu and Linux Packaging
- [x] Add a searchable NORA quick menu with purple/black styling
- [x] Add configurable Right Shift, F8 and F9 shortcuts while the NORA parent webview has focus
- [x] Add Escape-to-close, click-outside-to-close and disabled-module filtering
- [x] Correct package, Rust and Tauri version metadata to 0.4.0
- [x] Add Linux Debian and AppImage packaging workflow
- [x] Frontend typecheck and production build passed for the 0.4.0 metadata commit
- [x] Confirm Rust/Tauri compile and Linux package jobs for the 0.4.0 metadata commit (see CI run history)
- [ ] Manually install and test on Zorin OS / WebKitGTK

## Current milestone: 0.4.1 — Native Quick Menu Overlay
- [x] Create a separate transparent always-on-top Tauri window for the quick menu
- [x] Register a system-wide Right Shift shortcut using Tauri's native global-shortcut plugin
- [x] Persist and apply F8 / F9 alternative shortcut selection
- [x] Route overlay navigation events back to the main NORA window
- [ ] Confirm Rust/Tauri compilation with the native overlay implementation
- [ ] Build fresh Linux Debian and AppImage installers for 0.4.1
- [ ] Test overlay visibility, focus, dismissal and game layering on Zorin OS / WebKitGTK
- [ ] Test overlay and shortcut behavior on Windows / WebView2

## Next milestones

### 0.5 — Profiles and persistence
- [x] Persist profiles instead of using hard-coded examples
- [x] Create, rename, duplicate and delete profiles
- [x] Apply, update and reset profiles
- [x] Import/export profile backups with validation (JSON, 1 MB limit)
- [ ] Connect profiles to module settings once the module registry exists

### 0.6 — Functional HUD editor
- [x] Draggable HUD elements in the local preview
- [x] Position and visibility controls
- [x] Save layout locally
- [ ] Resolution preview and reset
- [ ] Accessibility and keyboard-navigation pass

### 0.7 — Accounts and session reliability
- [x] Add a dedicated Bloxd account manager
- [x] Keep the legacy default browser session intact
- [x] Create separate persistent browser data directories for additional accounts
- [x] Switch the active Bloxd session from the account manager
- [ ] Verify multiple sign-ins and switching on Linux/WebKitGTK
- [ ] Verify multiple sign-ins and switching on Windows/WebView2
- [ ] Add a safe account-removal flow that also deletes the corresponding browser profile data

### 0.8 — PvP client experience
- [x] Implement a searchable NORA-owned local quick menu
- [x] Add configurable Right Shift / F8 / F9 shortcuts and Escape-to-close behavior
- [ ] Validate shortcut behavior in the native desktop app; the embedded Bloxd webview remains a separate surface
- [ ] Make the PvP / Bedwars setup the primary local profile preset
- [ ] Research an existing texture pack; verify source, licence and compatibility before recommending or packaging it
- [ ] Design an approved game integration proposal for Bloxd

## Non-negotiable boundary

NORA remains an independent desktop client. Do not add game injection, memory editing, traffic interception, CAPTCHA bypass, credential collection, or automated gameplay. Any deeper changes to Bloxd's client, code, assets, or runtime behavior require written authorization and a reviewed, permitted technical design. Until then, the game session loads the public Bloxd website at documented routes without modifying it.

## Status definitions

- **Planned:** documented, not started
- **In progress:** active branch or open pull request
- **Needs testing:** implementation exists but checks/review are incomplete
- **Done:** merged and required checks pass

## Product direction — PvP / Bedwars

NORA is being developed as a PvP / Bedwars-focused client with its own launcher, visual identity and local tools. Lunar/Feather are references for product polish and navigation density, not assets or code to copy.

The custom game library and direct game-mode routes are implemented in [PR #10](https://github.com/therealjaxxon-ui/nora-client/pull/10). Multi-account session management is developed in [PR #11](https://github.com/therealjaxxon-ui/nora-client/pull/11). The searchable quick menu and first Linux packaging pipeline are implemented in [PR #14](https://github.com/therealjaxxon-ui/nora-client/pull/14). A separate native always-on-top overlay and global shortcut prototype are developed in the current follow-up branch; both still require native runtime testing. Any game-side integration remains separate work and must respect the authorization boundary.

The mod menu will manage NORA-local features only until Bloxd approves a supported in-game integration method. Texture-pack support will not overwrite Bloxd files or bypass the game's normal controls.
