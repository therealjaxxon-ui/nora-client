# Bloxd.io UI Navigation Map

**Audit date:** 2026-12-17  
**Target:** https://bloxd.io  
**Method:** Live, read-only inspection of the public guest interface.  
**Purpose:** Reference map for NORA CLIENT visual design and its Settings tab.

## Evidence labels

- **Observed** — opened in the live interface or confirmed from a live link/DOM destination.
- **Listed, not opened** — visible navigation item, but its destination screen was not inspected.
- **Inferred** — likely destination based on a shortcut, link, or nearby UI; not confirmed by opening it.
- **Incomplete** — screen or section needs another inspection pass.

No game lobby was joined, no gameplay was started, no settings were changed, no account credentials were entered, and no purchase was made. The guest onboarding flow displayed a privacy-policy modal and a character setup modal before the landing page. The audit dismissed those onboarding prompts using the displayed continue/default flow; it did not customize the character.

---

## 1. High-level application map

```text
BLOXD.IO LANDING / HOME
|
+-- Persistent left sidebar (SocialBar)
|   +-- bloxd.io logo ------------------------------> Home
|   +-- Your profile -------------------------------> Profile preview
|   |   +-- View Profile ----------------------------> /player/<guest>
|   |   +-- Edit/pencil -----------------------------> Customize [inferred]
|   +-- Get SuperGems -------------------------------> Gems / purchase screen
|   +-- Friends
|   |   +-- VIEW ------------------------------------> Friends list
|   |   +-- Add Friend ------------------------------> Add-friend dialog
|   |   +-- Copy my friend link ---------------------> Clipboard action
|   +-- Party
|   |   +-- Party Code input
|   |   +-- Join ------------------------------------> Join party by code
|   |   +-- Create Party ----------------------------> Party creation
|   +-- Notifications bell --------------------------> Notifications panel
|   +-- Search icon ---------------------------------> Search
|   +-- Settings gear -------------------------------> EVERYTHING MENU
|   +-- Hyper / Store icon --------------------------> Store / Hyper [exact split incomplete]
|   +-- Season / Block Pass strip -------------------> Block Pass [not opened]
|   +-- Gifting strip -------------------------------> Gifting Competition [not opened]
|
+-- EVERYTHING MENU (full-screen overlay)
|   +-- Close ---------------------------------------> Home
|   +-- Settings (O) --------------------------------> SETTINGS
|   +-- Player (N) ----------------------------------> Player / customization [not opened]
|   +-- Social --------------------------------------> Social [not opened]
|   +-- Christmas -----------------------------------> Seasonal content [not opened]
|   +-- Achievements --------------------------------> ACHIEVEMENTS
|   +-- Store (NEW) ---------------------------------> STORE [not opened]
|   +-- Header: notifications / Get SuperGems
|
+-- HOME CONTENT
|   +-- Top Games
|   |   +-- My World --------------------------------> Game/world entry [destination not captured]
|   |   +-- Survival --------------------------------> /game/survival
|   |   +-- Bloxd SMP -------------------------------> /game/smp
|   |   +-- Snowball Forts --------------------------> /game/snowballForts
|   |   +-- Lucky Bedwars ---------------------------> /game/luckyBedwars
|   |   +-- One Block -------------------------------> /game/oneBlock
|   |   +-- Bedwars ---------------------------------> /game/bedwars
|   |   +-- Peaceful --------------------------------> /game/peaceful
|   |   +-- Creative -------------------------------> /game/creative
|   |   +-- Day & Night -----------------------------> /game/day-night-survival
|   |   +-- Build a Factory 2 -----------------------> /game/buildAFactory2
|   |   +-- Skyblock -------------------------------> /game/skyblock
|   |   +-- Skywars ---------------------------------> /game/skywars
|   |   +-- Cube Warfare ----------------------------> /game/shooting
|   |   +-- Pirates ---------------------------------> /game/pirates
|   |   +-- Lucky Blocks Battlegrounds --------------> /game/luckyblockbattle
|   |   +-- Escape the Forest -----------------------> /game/escape-the-forest
|   |   +-- Sky Islands -----------------------------> /game/sky-islands
|   |   +-- Plots -----------------------------------> /game/plots
|   |   +-- With Guns -------------------------------> /game/survival-with-guns
|   |   +-- Infection -------------------------------> /game/infection
|   |   +-- Greenville ------------------------------> /game/greenville
|   |   +-- Frontline --------------------------------> /game/frontline
|   |   +-- Containment Breach ----------------------> /game/scpContainmentBreach
|   |   +-- Custom Games ----------------------------> /custom-games
|   |
|   +-- Custom Games categories
|   |   +-- Minigames -------------------------------> /custom-games/minigames
|   |   +-- PvP Games -------------------------------> /custom-games/pvp
|   |   +-- Modded Survival Games -------------------> /custom-games/moddedSurvival
|   |   +-- New Games -------------------------------> /custom-games/newCustomGames
|   |   +-- Updated Games ---------------------------> /custom-games/updatedCustomGames
|   |   +-- Simulator Games -------------------------> /custom-games/simulator
|   |   +-- Parkour Obby Games ----------------------> /custom-games/parkourObby
|   |   +-- PvE Games -------------------------------> /custom-games/pve
|   |   +-- Horror Games ----------------------------> /custom-games/horror
|   |   +-- Roleplay Games ---------------------------> /custom-games/roleplay
|   |   +-- Other Games -----------------------------> /custom-games/other
|   |
|   +-- Create Your Own Game CTA --------------------> Game creation [destination incomplete]
|   +-- Learn How -----------------------------------> Tutorial [destination incomplete]
|   +-- YouTube / Follow us! ------------------------> YouTube channel
|
+-- Footer
    +-- Terms of Service ----------------------------> /terms-of-service
    +-- Privacy Policy ------------------------------> /privacy-policy
    +-- Gift Cards ----------------------------------> /gift-card
    +-- Studio icon ---------------------------------> /studio
    +-- Socials / Apps icons -------------------------> External social/app destinations
```

> This is a map of the public landing experience, not a claim that every game tile was launched. Game destinations above were confirmed from live links. Individual game screens and their internal navigation still need separate mapping.

## 2. Everything Menu and Settings navigation

The full-screen menu is opened from the sidebar gear. Its observed top-level tabs are:

| Tab | Shortcut | Status |
|---|---:|---|
| Settings | O | **Observed** |
| Player | N | Listed, not opened |
| Social | — | Listed, not opened |
| 🎅 Christmas | — | Listed, not opened |
| Achievements | — | **Observed** |
| Store | — | Listed, not opened |

### Settings sub-tabs

Exact visible order:

1. Account
2. General
3. Audio
4. Notifications
5. Graphics
6. Controls
7. Crosshair
8. Texture Pack
9. Shader Pack
10. Update Log
11. Info
12. Unblocked Domains
13. Feedback & bugs

Bodies directly inspected: **Account, General, Audio, Graphics, Controls, Crosshair**. Remaining seven tab bodies are still incomplete.

### Settings → Account

- Bloxd Username section
  - View Profile link
  - Enter Name text input (max 21 characters)
  - Random-name/dice icon button
  - Choose button (disabled in inspected guest state)
- Hide location to your friends — switch
- Login providers: Google, Apple, Microsoft, Discord
- Lost an account with purchases? — link/button
- HyperRank: Get HyperRank, Gift HyperRank
- Gift cards: Redeem gift card
- Blocked and ignored players section
- Delete Account — destructive red button with guest-account warning

### Settings → General

- Language — dropdown (English selected in inspected session)
- UI Size — segmented choices: 80%, 90%, 100%, 110%, 125%
- Switches:
  - Disable Fullscreen Mode
  - Show Coordinates
  - Show Chunk Coordinates
  - Show FPS
  - Disable Bunny Hopping
  - Show Chat
  - Show Debug Overlay
  - Show When Friends Come Online
  - Mark New Items In Inventory
  - Show Team Symbols

### Settings → Audio

- Music Volume — slider, 0–1
- Sound Effects Volume — slider, 0–1
- Show Sound Directions — switch

### Settings → Graphics

- Horizontal Chunk Load Distance — slider, 2–10
- Vertical Chunk Load Distance — slider, 2–3
- Chunk Fade In — switch
- Show Chunk Borders — switch
- Enable Lighting — switch
- Show Fog — switch
- Fog Chunk Distance — slider, 2–10; disabled when fog is off
- Field Of View — slider, 50–160
- Disable View Bobbing — switch
- Anti-Aliasing — switch
- Pixel Scale — slider, 1–8
- Pixel Smoothing — switch
- Distant Nametags — switch
- New WebGPU Renderer — disabled switch in inspected browser state

### Settings → Controls

Top controls:
- EZ Bridging — switch
- EZ Towering — switch
- Crouch Toggle — switch
- Hide UI Toggle — switch
- Mouse Sensitivity — slider, 1–200

Key Bindings are grouped into collapsible sections. Each action row contains its action label, key chips (each removable with ×), and a + control to add another binding.

Observed expanded groups:
- Movement
- In Game Actions
- UI Control
- Hotbar Slot Selection

Observed collapsed groups:
- Free Camera
- Record & Replay

Other observed action bindings include:
- Move Forward / Backward / Left / Right
- Run, Jump, Crouch
- Primary Action, Secondary Action
- Special Action 1 / 2, Reload Gun, Drop Item
- Pick Block, Zoom, Swap Camera Zoom
- Open Inventory / Craft
- Open Lobby Leaderboard
- Open Shop
- Open Character Customization
- Open Settings
- Open Invite Link
- Open Tasks And Leaderboard
- Open Code Editor
- Open Emote Wheel
- Hide UI
- Show Debug Overlay
- Hotbar slots 1–10

Reset Bindings — destructive red button; not clicked.

### Settings → Crosshair

- Live preview stage
- Background swatches: Sky, Grass, Stone, Sand, Snow, Night
- Full screen button
- Preset tiles: Default, Cross, Cross + dot, Dot, Circle, T, Tiny, Bold
- Copy code button
- Paste a friend's code text input
- Style segmented control: Classic / Shapes
- Colour swatches: White, Green, Yellow, Cyan, Pink, Red, Black; custom colour picker
- Opacity slider, 5–100%
- Size slider, 25–400%
- Outline slider, 0–4 px
- Outline colour swatches: Black, White; custom picker
- Grow on click — switch

## 3. Other inspected screens

### Achievements — observed

- Message: "Play a game to start earning achievements."
- Set selector: Account (0/53)
- Three empty profile showcase slots
- Account achievement shelf with 25 visible locked badges
- Selecting a badge was not needed; a Welcome to Bloxd detail card appeared:
  - Easy difficulty
  - +100 Block Pass XP
  - Description: Join your first game
  - Common rarity

### Login — partially mapped

Login is embedded under Settings → Account, rather than a separate top-level Everything Menu tab. Provider buttons: Google, Apple, Microsoft, Discord. Sign-in flows were not opened.

### Player / Customize — incomplete

- Player tab is listed with N shortcut but was not opened.
- Profile pencil/edit icon is visible in the sidebar.
- Controls keybind "Open Character Customization" uses N.
- Customize destination remains inferred until inspected.

### Block Pass / seasonal — incomplete

- Seasonal Block Pass strip and gifting strip are visible in the sidebar.
- Christmas tab is listed in Everything Menu.
- Achievements award Block Pass XP.
- Dedicated Block Pass and Gifting screens were not opened.

## 4. Control inventory (observed settings pages)

| Control type | Approx. count / examples |
|---|---|
| Switches | About 24 across inspected tabs, plus disabled WebGPU control |
| Sliders | 11 across inspected tabs |
| Dropdowns | Language |
| Segmented controls | UI Size; Crosshair Style |
| Swatch/radio groups | Crosshair background, colour, outline colour |
| Keybind editor | 6 groups; 4 expanded, 2 collapsed; roughly 30 action rows |
| Text inputs | Enter Name; Paste a friend's code |
| Buttons | Login providers, Choose, Delete Account, HyperRank, gift card, Reset Bindings, Full screen, Copy code, achievement items, presets |

Counts are approximate and only include the inspected settings panels.

## 5. NORA design implications

These are design recommendations, not claims about Bloxd's internal implementation.

1. **Use a persistent app shell** for navigation, with a clear active section and a separate main content area.
2. **Make Settings category-driven**: a left category rail/list and a scrollable detail pane. The Bloxd reference has 13 categories; NORA should only implement categories that have real functionality.
3. **Build reusable controls**: setting row, switch, slider with value, dropdown, segmented control, keybind row, collapsible group, colour swatch, preview stage.
4. **Separate game discovery from utilities**: game-mode tiles belong in a launcher/discovery view; profile, social, cosmetics, achievements and store-like concepts should not be mixed into the same settings list.
5. **Keep local-only features explicit**. NORA's Crosshair Studio currently previews locally and does not change Bloxd's own crosshair.
6. **Do not copy account/payment functionality** into NORA unless there is a real, safe, authorized reason. No credential collection, game injection, memory editing, traffic interception, or CAPTCHA bypass.

## 6. Remaining audit checklist

- [ ] Settings → Notifications
- [ ] Settings → Texture Pack
- [ ] Settings → Shader Pack
- [ ] Settings → Update Log
- [ ] Settings → Info
- [ ] Settings → Unblocked Domains
- [ ] Settings → Feedback & bugs
- [ ] Everything Menu → Player
- [ ] Everything Menu → Social
- [ ] Everything Menu → Christmas
- [ ] Everything Menu → Store
- [ ] Sidebar → Notifications
- [ ] Sidebar → Search
- [ ] Sidebar → Hyper / Store
- [ ] Sidebar → Block Pass
- [ ] Sidebar → Gifting
- [ ] Player profile / Customize
- [ ] Create Your Own Game / Learn How
- [ ] Representative game-mode pages and their in-game menus
- [ ] Custom Games category and game detail page

---

## 7. External reference sources

- Live Bloxd.io landing page: https://bloxd.io
- Bloxd.io Wiki — Home Page: https://bloxd-io.fandom.com/wiki/Home_Page
- Bloxd.io Wiki — Settings: https://bloxd-io.fandom.com/wiki/Settings
- Bloxd.io Wiki — Worlds: https://bloxd-io.fandom.com/wiki/Worlds
- Bloxd.io official docs — Client Options: https://bloxd.io/docs/client-options

The live inspection is the primary evidence for this snapshot. Community wiki pages are secondary references and may lag behind the current UI.


---

## 8. Second live audit — remaining Settings and menu structure

**Audit date:** 2026-12-18. Read-only. No settings changed, no packs selected, no sign-in or purchase flow entered.

### Everything Menu correction / expanded navigation

The later inspection exposed a fuller menu structure than the initial tab-bar observation. The Everything Menu includes these actions:

- Store (NEW)
- Settings
- Login
- Achievements
- Block Pass
- Profile
- Customize (N shortcut)
- Close (X)
- Character preview
- HyperRank promotion (purchase gate; not opened)

Sidebar items additionally observed: Notifications, Get SuperGems, Profile preview, Menu, Play With Friends, Friends (VIEW / Add Friend / Copy my friend link), Get Hyper, Store, Christmas Season Pass strip (2× XP and progress indicator), and Gifting Competition strip.

This supersedes the earlier simplified tab-only description where the later inspection showed a button-based menu.

### Settings → Notifications

- Friend Requests — three-way segmented control: All / Quiet / Off.
- Show When Friends Come Online — checkbox.
- Push Notifications section: message says no devices receive push notifications yet; button "Turn on for this device".

### Settings → Texture Pack

Scrollable grid of image cards with pack name and author:
- Default 2 — selected in inspected session.
- Default.
- Bare blox bones — a_i_x32.
- JamBloxds — januaryboy.
- H4des — zero.red.eyes.
- Simple Better — L16_F51620.
- Tiny Bits — L16_F51620.
- January 16x16 — januaryboy.
- Custom.

No pack was selected or downloaded during the audit. This is evidence that Bloxd exposes a built-in texture-pack picker, not proof that an arbitrary external pack is compatible with NORA.

### Settings → Shader Pack

- Intro: shader packs change the appearance of worlds in supported games.
- Presets: Classic (selected, "Original look"), Low (disabled), High (disabled), Ultra (disabled), Custom ("Browse shader packs").
- Warning: shader packs need WebGPU, which was disabled by the browser until restart.
- "Browse Shader Packs" button → `/shader-packs`.
- Drop zone accepts a shader pack folder or .zip; "Choose Folder" and "Choose .zip" appeared disabled in the inspected browser.
- Help links: Bloxdhub shaders and `/docs/shaders`.

### Settings → Update Log

Long scrollable feed of update cards. Each card includes date, title, authors, description, optional call-to-action, and thumbnail. Newest observed examples include 12/16/2026 SuperGem Gift Cards and Infection: new Mall map; older entries extend back to 8/14/2024. Some cards embed YouTube players; the browser displayed a sign-in/bot-confirmation overlay on those embeds.

### Settings → Info

Secondary navigation:
1. Partners And Credits (opened)
2. Bloxd Rules
3. Bloxd Privacy Policy
4. Terms of Service
5. Security Exploit Bounties
6. Crazy Games

Partners And Credits includes partner sites, YouTube videos, and credits for music, skybox, map/home-screen builds, character model, textures, pet paintings, sounds, translations, fonts, treasure chests, touch-scroll icon, and GeoLite2 data. The other five Info subpages were not opened.

### Settings → Unblocked Domains

Text: "You can also play bloxd on the following websites:" with six link buttons:
- classcraft.site
- collabspace.space
- creativebuilding.site
- creativebuilding.space
- unbloxd.com
- unbloxd.site

No external domain was opened.

### Feedback & bugs

Listed as the 13th Settings category, but its content could not be opened; repeated click attempts did not change the panel. Marked incomplete.

### Screens still not opened

- Everything Menu: Player, Social, Christmas, Store (purchase-gated), Block Pass.
- Sidebar: Notifications, Search, Hyper/store, Block Pass, Gifting.
- Customize / Player profile details.
- Feedback & bugs content.
- Info subpages other than Partners And Credits.
- Internal navigation within representative game modes.

### Confirmed navigation transitions

- Sidebar gear/Menu → Everything Menu.
- Everything Menu Settings → tabbed Settings view with 13 categories.
- Settings category selection swaps the content pane.
- Info category has a second horizontal/secondary navigation layer; selecting a secondary button swaps its content pane.
- Close/X exits the Everything Menu.
