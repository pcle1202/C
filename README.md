# cyrus (bdap v2)

A tiny cozy pixel-art birthday game, made as a gift for cyrus (nov 12). It runs as a fixed 480x480 Electron window on macOS: terminal intro, snowy cabin, candle-lit room, three things to explore (a webcam + mic birthday cake, a falling-letter letter, a photo pinboard), then prim walks in.

This repo is **v2**, the working version. The original (v1) is frozen and lives elsewhere.

## Run it

```
npm install
npm start
```

The cake uses the real camera and microphone (blow into the mic to put out the candle). macOS will ask for permission the first time.

## Build the Mac app

```
npm run dist
```

Makes `dist/cyrus.dmg`, a universal (Intel + Apple Silicon) installer with the cat as its icon. That one file is all cyrus needs. It is ad-hoc signed but not notarized, so on his Mac the first launch needs right-click, then Open (or `xattr -cr /Applications/cyrus.app` if it says "damaged").

## How it is put together

The app opens on a chapter select: `[1] birthday` or `[2] christmas` (december only).

- `src/`: everything that ships. `main.js` (window, permissions, `?realdate=1`), `christmas.html` and `bdap.html` (**generated, never edit by hand**), `assets/`, `vendor/`.
- `tools/patch_v2.js`: builds ch.1 from `ai/ch1.raw.html`.
- `tools/build_christmas.js`: builds ch.2 from `ai/UI mockups for bdap-project/bdap Christmas.dc.html`.
- `ai/`: instructions, notes and design handoff for the AI.
- `build/`: the app icon.

## Changing the game

1. Ch.1: edit `tools/patch_v2.js`, then run `node tools/patch_v2.js`.
2. Ch.2: edit the `.dc.html` source, then run `node tools/build_christmas.js`. New art goes in `src/assets/xmas/`.
3. `npm start` to try it, then `npm run dist` to rebuild the installer.

`ai/CLAUDE.md` has the full list of changes, the rules, and the copy style (all lowercase, short, warm).

## Not in the repo

`node_modules/`, `dist/` (the installer is over 200 MB) and downloaded sound packs are ignored. The game contains personal photos and a personal letter, so keep this repo **private**.
