# widget plan: cyrus floating widget + couples presence

Planning notes from 2026-11-18. Read this before touching widget or multiplayer work. Nothing here is built yet. When something ships, move it to `CLAUDE.md` (permanent changes) and tick it off below.

## Goal
cyrus wants to keep the game on his screen all the time, like a FaceTime window. It becomes a small floating widget, and later a two-person "couples widget": you see your partner in the scene when they are online, and you are alone when they are not (a "thinking of you" style app, but a shared cozy room).

## Decisions so far (user approved)
- **Branch, not a new folder.** Work happens on a git branch of this repo (suggested name `widget`). v2 on `main` stays as shipped to cyrus. `../bdap-v1` is still frozen. The user runs all git commands; never run git (see `CLAUDE.md`).
- **Stay on Electron.** The game is HTML/canvas/Web Audio and already works in Chromium; Electron has everything a floating window needs. Tauri was considered (lighter memory, but different web view on Mac, transparent-window bugs in production builds) and rejected for now. Revisit only if idle memory is a real problem.
- **Size:** half the current window, so about 240x240 (the game stays 480x480 internally and is scaled down; do not re-layout the game).
- **When it becomes a widget:** after the party is ended and he presses **Y** to go back to the party. From then on it is the idle widget. (The first run is still the normal full game.)
- **Prim logic does not change.** She follows cyrus exactly as she does now.
- **Future:** prim is a second real player. She only appears in cyrus's scene while her client is online. When she is offline, cyrus is alone in the cabin. Works the other way around too (the partner's build shows cyrus only when he is online).

## Phase 1: the floating window (`src/main.js`)
Works whether or not multiplayer ever ships.
- `alwaysOnTop` at level `'floating'` (try `'screen-saver'` only if floating is not enough), `setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })`.
- Frameless (`frame: false`), transparent, rounded corners. No title bar means a drag area is needed: make the scene draggable except the clickable things (`-webkit-app-region: drag` plus `no-drag` on interactive elements, or a custom drag handler).
- Menu bar (tray) cat icon to show / hide / quit. Optionally hide the Dock icon in widget mode. Without this there is no obvious way to quit.
- Launch at login (`app.setLoginItemSettings`).
- Remember window position and restore it on launch.
- Switch to widget mode only after the Y-after-end moment (needs a signal from the page to main, e.g. a preload `contextBridge` message). Remember "widget mode" across launches so a restart opens straight into the widget.
- Open question: click-through on transparent areas (possible, fiddly). Ask before building.
- Keep the Electron rules from `CLAUDE.md`: `main.js` only handles the window, never "fix" game behavior there. Game-side changes still go through `tools/patch_v2.js`.

## Phase 2: idle polish
- Pause the render loop when nothing is moving, to keep idle CPU/RAM low (Electron idles around 150-250 MB; it is on all day).
- Decide the idle behavior: cat and prim as now, window lit, hearts on click. No ending screens, no "not your birthday anymore" in widget mode. Check `?realdate=1` interaction.
- The camera cake (real webcam + mic) should not be running in the background.

## Phase 3: multiplayer presence
- **Service:** Firebase Realtime Database. `onDisconnect()` marks a player offline when the app closes or the connection drops; it already runs over WebSockets, so no separate server. (Firestore alone has no native presence.)
- **Data:** one shared room per pair. Each player writes `{ online, x, facing, action }` (plus small events like a heart bubble or click). The other client draws them.
- **Do not send video or audio.** Cake/camera stays local. Only positions and small events go over the network.
- **Roles:** the same build with a setting for who "me" is and who "partner" is (cyrus <-> prim), not two copies of the code.
- **Alone mode:** partner offline = only the local player (and the cat) in the cabin; prim's existing follow logic is skipped.
- **Privacy:** lock the database rules to the two people. This game contains personal photos and a letter; keep the repo private and never commit Firebase secrets or config that is not meant to be public.
- Ideas for later: "thinking of you" tap that makes a heart appear on the partner's screen, a notification-free "she's here" cue when the partner comes online.

## Order of work
1. Create the branch (user runs git).
2. Phase 1 window changes.
3. Phase 2 idle polish.
4. Phase 3 multiplayer.

## Research notes (sources)
- Electron window options (`alwaysOnTop` levels, `setVisibleOnAllWorkspaces`, transparent + frameless): https://electronjs.org/docs/latest/api/base-window
- Existing Electron floating apps for reference: Pennywise, Flot.
- Tauri vs Electron: ~172 MB vs ~409 MB across six windows (Hopp benchmark), transparent-window bugs in production .app builds, no built-in "float over fullscreen": https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4 and https://dev.to/manasightgg/why-i-chose-tauri-v2-for-a-desktop-overlay-in-2026-597h
- Presence pattern (Realtime Database + `onDisconnect()`): https://docs.cloud.google.com/firestore/native/docs/solutions/presence?hl=en
- Existing couples widget apps (for feel, not architecture): https://apps.apple.com/app/id6755095761

## Status
- [ ] branch created
- [ ] Phase 1
- [ ] Phase 2
- [ ] Phase 3
