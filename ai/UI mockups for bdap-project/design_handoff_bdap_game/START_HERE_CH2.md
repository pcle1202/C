# Start here: ch.2 christmas (for Claude Code, local)

## Heads up: art is changing
The christmas hats and all cocoa assets are placeholders. The user is going to replace them with her own art, so be ready for that change: keep file paths, sizes and positions easy to swap, and don't polish or build around the placeholder pixels.

## Where things stand
- Ch.1 (birthday) is finished and shipping as `app/bdap.html`. Do not change its behavior.
- Ch.2 is NOT in `app/bdap.html` yet. It exists only as source: `project/bdap Christmas.dc.html`.
- From here on, ch.2 is edited locally in Claude Code. This replaces the older rule that all changes happen in the design project.

## You need the whole project folder, not just this handoff folder
- `bdap Christmas.dc.html` (ch.2 source of truth)
- `bdap Game.dc.html` (ch.1; the chapter select links to it)
- `support.js` (runtime for .dc.html files)
- `assets/` including `assets/xmas/`
- `design_handoff_bdap_game/` (docs, current Electron export)
`reference/` in this folder is ch.1 only and may be older than the project root.

## Read in this order
1. This file
2. `CHRISTMAS_HANDOFF.md`, the CURRENT STATE section (older sections below it are history)
3. `Script Lines.dc.html` for all on-screen copy
If docs and code disagree, the code wins. Tell the user about the mismatch.

## First job: build it, changing nothing
- Keep the existing Electron app and `src/bdap.html` working. Work on a branch or copy.
- `support.js` loads React and Babel from unpkg, and the page loads Google Fonts. The shipped app must work offline, so bundle all of them locally (DotGothic16, Indie Flower; check whether Space Mono is used).
- The chapter select does `location.href = 'bdap Game.dc.html'`. Make both chapters work in the packaged app.
- Remove the test bar and purple page background from the final build only.
- `?realdate=1` should lock ch.2 outside december. The `forceDecember` prop has a default in `data-props`, so test that the flag really works.
- Run it next to the source and check every popup before swapping in any art.

## The user's art (still to draw: cocoa set and christmas hat)
Current placeholders in `assets/xmas/`:
| file | used for | shown at |
|---|---|---|
| mug.png | small mug on the table | 44x36 |
| milk.png | cocoa popup | 52x68 |
| choco.png | cocoa popup | 75x55 |
| cream.png | whipped cream can | 48x80 |
| spoon.png | stirring spoon (rest + held) | 20x88 |
| cat_hat.png | hat on catto: room, popup, tray, drag ghost | 44x32, 132x96, 88x64 |

- The big mug in the cocoa popup, with its liquid, is drawn in code (`drawCocoa`), not from a PNG. Using drawn mug art there means changing that function: keep the fill levels, color mixing, chocolate chunks, stirring and cream behavior.
- The santa hats on cyrus and prim are baked into `cyrus_xmas.png`, `cyrus_jump_xmas.png` and `prim_xmas.png` (`hat_small.png` is the hat alone). These get her new hat art too: put it onto every frame, show her the result, and keep the original sheets.
- Ask which drawing goes where if she sends more than one hat or it's unclear.
- If a new PNG has a different size, update the displayed width and height to keep a whole-number scale and the same anchor point.

## Rules for art and animation
- Never redraw, trim or recolor the user's art without asking. Keep the source files untouched.
- Scale by whole numbers only, `image-rendering: pixelated`.
- Mirroring is fine in code. Check shading and lettering afterwards.
- Move, bounce and fade in code. If an animation needs new pixels (steam, blinking, sipping), ask her to draw the frames.
- Copy is lowercase, short, warm, no emoji. Never change wording without being asked.
- Recent decisions: the present pile stays at 6; no warm glow around the fireplace.

## Sound
The game calls `window.bdapSfx(name)` and falls back to a beep if it returns false.
Named hooks in ch.2: click, type, step_wood, step_snow, pour, drop, stir, cream, match, shoot, snow_place.
Many other moments only beep. `src/sfx.js` must be injected for ch.2 as well.

## Check before calling it done
- Boot, chapter select, both chapters, replay (y + enter)
- All five tasks, their fail lines and fixes, prim arriving, 5/5 hearts, snowman, ending
- Packaged build with Wi-Fi off: fonts, art and sounds all load

## First prompt to paste
> Read design_handoff_bdap_game/START_HERE_CH2.md and follow it. Before editing, tell me your plan for building ch.2 into the Electron app and anything that doesn't match the docs. Do not change game behavior or art yet.
