# bdap Game notes

Birthday gift game for cyrus (nov 12). Read `NOTES.md` first: its "Current spec" section is the source of truth for every screen, asset, timing and state.

## Standing rules
- The final app is ONLY the 480x480 game square in `bdap Game.dc.html`. The purple page background and the test/jump bar (boot, outside, inside, cake, letter, board, all done, dim (unblown), lit (blown), prim mode, ending, reset) are testing scaffolding: keep them for now, never treat them as part of the design, and strip them for the final build.
- After EVERY user update or change, append an entry to the `NOTES.md` changelog (date, what the user asked, what changed, any open guesses) and keep "Current spec" in sync with the game. Update this file if rules, assets or the file layout change. Read NOTES.md at the start of each new chat.
- Copy style: all lowercase, short, warm, no emoji. The recipient's name is a prop (`name`, default "cyrus").
- Fonts: DotGothic16 for everything (terminal, tip text, captions, buttons, dialogs), Indie Flower for the letter.
- Walking: one speed for all characters everywhere (`SPD`); the only exception is prim rushing to the cabin door (`PRIM_RUSH`).

## Chapters
- Ch.2 handoff spec: `design_handoff_bdap_game/CHRISTMAS_HANDOFF.md`. ALWAYS update it in the same turn as every ch.2 change (alongside NOTES.md), no exceptions. Read it for context at the start of each chat.
- Ch.1 birthday = `bdap Game.dc.html` (done, do not change). Ch.2 christmas = `bdap Christmas.dc.html` (boot has the chapter select). Christmas art lives in `assets/xmas/`. No birthday items (cake, party lights, party hat) in ch.2.
- Start every chat by reading the "CURRENT STATE" section at the top of `CHRISTMAS_HANDOFF.md` (authoritative), then the newest `NOTES.md` entries. When anything changes, update both that snapshot and a dated change entry.
- `Script Lines.dc.html` lists every player-facing line (ch.2 + ch.1). Any copy change must be made in the game AND on that page.
- Side drafts/mock pages: `Room Layout Options`, `Fire Warmed Up`, `Ornament Ideas`, `Cocoa Recipe`, `Tree Options`, `Christmas Sprites`. Build a side draft before changing the game when the user asks for options.
- User-drawn art so far: fireplace, stocking, gift, christmas tree (in `uploads/`, processed into `assets/xmas/`). Never trim or reshape user art without asking (e.g. keep the tree trunk).

## Art pipeline
- The user draws pixel art in Aseprite. Scene canvas 120x120, shown at 4x (480x480). Character frames 28x48 (cyrus and prim), exported as one horizontal strip per sheet (optionally with the Aseprite JSON).
- Uploads land in `uploads/`; game-ready art lives in `assets/` (see NOTES.md for each file's size and frame order).
- Replacing a placeholder: if the new strip keeps the same name, size and frame order as listed in NOTES.md, it drops in with no code changes. If it differs, read the Aseprite JSON (frame names/tags/durations) and remap the frame indexes in the code.
- Current placeholders by Claude: `cyrus_jump.png` (5 frames, edited from the user's standing cyrus), `prim.png` (11 frames: blink x2, idle x2, walk x2, jump x5), `cat.png`, `squiggle_bubble.png`, `arrow.png`, `heart_full.png` / `heart_empty.png`.

## Port target
- Electron app in the user's local `bdap/` folder (`src/main.js`, `src/index.html`, `src/renderer.js`). Set BrowserWindow to 480x480, not resizable. Add a media permission handler for camera + mic.

## Shipping
- The Electron app loads `src/bdap.html`, a compiled, self-contained export of the game. Never hand-edit, reformat or rebuild it; never "fix" game behavior in Electron code. All game changes happen in the design project and get re-exported.
- Electron code only handles the window (480x480, locked), media permissions, date mode (`?realdate=1`), sound files (`src/sfx.js` defines `window.bdapSfx(name)`, which the game calls) and packaging.
