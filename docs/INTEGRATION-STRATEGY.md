# NORA / Bloxd integration strategy

## Product goal

NORA should feel like its own PvP-focused desktop client, not a browser shortcut with a themed frame. NORA owns the desktop experience: launch flow, game library, navigation, local profiles, preferences and companion tools.

The game itself remains Bloxd's product unless and until Bloxd grants written permission for deeper integration.

## Current implementation

- NORA renders its own game library as the default screen.
- The library offers curated routes to public Bloxd game modes.
- Selecting a mode opens the corresponding public Bloxd URL in a native Tauri child webview.
- NORA owns the surrounding desktop navigation and local companion screens.
- The embedded website remains unmodified and handles all authentication, verification, matchmaking, purchases and gameplay.

This is an independent launcher plus embedded official website. It is not yet a modified Bloxd game client.

## Integration stages

### Stage 1 — Independent NORA shell (current)

- Custom game library and NORA visual identity.
- Stable navigation between library, game session and local tools.
- Route allowlist for documented public game modes.
- Session error and recovery states.
- Keep NORA's local app permissions separate from the remote game webview.
- Do not collect Bloxd credentials or account data.

### Stage 2 — Desktop session quality

Before adding game-side features, validate the child webview on Linux/WebKitGTK and Windows/WebView2.

Test:
- Child view creation and teardown.
- Resize, maximize, fullscreen and high-DPI positioning.
- Login/session persistence and normal sign-out.
- Keyboard and mouse focus transfer.
- Escape behavior and return-to-library navigation.
- Network failure, blocked routes and recovery.
- Multiple game-mode launches without stale child views.

The Tauri child-webview API is marked unstable, so keep this integration behind a small component boundary and do not assume it is production-stable.

### Stage 3 — Written Bloxd permission and supported integration

Before changing Bloxd's code, appearance, runtime behavior, assets or in-game UI:

1. Contact Bloxd LTD with a clear description of NORA and the intended use.
2. Ask for written permission and the supported technical route.
3. Confirm what may be modified, redistributed, branded or contributed upstream.
4. Ask whether Bloxd has official extension points, SDKs, theming hooks, client APIs or a contribution process.
5. Record any conditions, attribution requirements and review requirements in this repository.
6. Implement only against the approved interface and keep the integration removable.

If permission is not granted, NORA remains an independent launcher and local companion application.

## Future Right Shift menu

The intended NORA menu is a local preferences panel for NORA-owned features. Potential sections include:

- Crosshair preview and saved local presets.
- HUD layout preferences.
- Local profile switching.
- Session display preferences.
- Keybind configuration and reset.
- Texture-pack information and source/licence details.

The menu must not automate gameplay, bypass verification, inspect private game state or modify Bloxd memory or network traffic.

A native child webview is a separate native surface above the parent React view. A React popup in the parent window may therefore appear behind the game surface. Before implementing a true in-session menu, choose and test an explicit supported architecture (for example, a separate native overlay window) and confirm that the behavior is permitted by Bloxd. Do not ship a fake Right Shift shortcut that cannot reliably appear over the game.

## Texture pack policy

- Select an existing pack rather than creating or copying someone else's work.
- Verify its original source, author, licence and redistribution permission.
- Verify Bloxd compatibility and any supported installation/import method.
- Prefer user-directed import through a supported Bloxd interface.
- Never overwrite protected Bloxd files, patch the website or bundle unlicensed assets.

## Contribution and permission package

When the independent client foundation is stable, prepare a concise request to Bloxd containing:

- What NORA is and who maintains it.
- Screenshots and a reproducible build.
- A list of features that are purely local.
- The exact proposed game-side changes, if any.
- Security and privacy boundaries.
- The intended distribution model.
- A request for the official contribution or partner workflow.

Do not describe NORA as an official client or partner before written approval.

## Release gates

A build is not considered ready for public distribution until:
- Frontend and Rust/Tauri CI pass on the same commit.
- Runtime tests pass on supported Linux and Windows environments.
- No unapproved game-side modifications or unlicensed assets are present.
- Privacy and security boundaries are documented.
- Permission requirements are resolved for the intended distribution.
