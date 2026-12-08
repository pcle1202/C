# bdap — design notes & changelog

Birthday gift game for **cyrus** (nov 12). Main file: `bdap Game.dc.html`. Other files are drafts/references: `Sprite Drafts.dc.html` (what to draw + sizes), `Sprite Strip Example.dc.html`, `bdap Screen Mockups.dc.html` / `bdap Cabin.dc.html` (old explorations).

---

## 2026-12-08: handoff to Claude Code
- Present pile fixed at 6 (upper right one at x 84), fire popup snowflakes redone (66), warm glow removed.
- Added `design_handoff_bdap_game/START_HERE_CH2.md`; ch.2 details there and in CHRISTMAS_HANDOFF.md override the older section below.

## Chapter 2: christmas (`bdap Christmas.dc.html`, in progress)
Standalone for now; merge into the main game for export later. Same 480x480 square, test bar, walking engine, tip text and button styles as ch.1.
- **Boot:** terminal "> initializing..." / "> hello {name}!" / "> pick a chapter:" then clickable `[1] birthday` (links to `bdap Game.dc.html`) and `[2] christmas` (keys 1/2 also work). Ch.2 types "> loading chapter 2..." / "> prim is out of town right now!" / "> prepare the cabin before she comes back!" → click to start. Outside december (and `forceDecember` off) it says "come back in december :)".
- **Start:** after "click to start" the game fades straight into the cabin (cyrus standing at x=140). No outside intro. The ← arrow still leads outside.
- **Outside:** `assets/xmas/house_xmas.png` (house.png with the left tree removed), wreath on the door. Snowman spot is LEFT of the cabin (snow pile at 16,400). Click cabin → walk to door → inside.
- **Inside decor:** christmas lights (2-frame blink, 600ms); fireplace with stockings; tree; red mug on the table. Gifts pile under the tree: +1 per prep task (5), +1 when prim arrives, +1 for the snowman (max 7).
- **Act 1 (cyrus alone):** 5 optional prep tasks (cocoa, fire, tree, cat, plant). A "done!" button bottom-right brings prim home whenever clicked; no progress hearts.
  - **Hot cocoa** (mug): full-screen kitchen-counter scene drawn on a 120x120 canvas at 4x: striped plum wall, warm lamp glow, wood counter, big glass mug (shows the layers). Step chips at top "1 milk / 2 chocolate / 3 stir" turn gold when done (free order). Hold the carton to pour (white stream + splashes, +1.4%/tick); click the chocolate bar to toss a chunk that arcs into the mug and splashes (+8%). Unstirred = choco sinks under the milk; drag circles in the mug (spoon follows the pointer, swirl lines on the surface) to blend (5 turns). Blend colour goes milk → caramel → chocolate. No percentages or ratio bar. Tip line above buttons. ↺ empty, done ▶.
  - **Fireplace:** click the match (or fireplace) to toss a lit match, +5% each, 0–100%. Progress is hidden (no bar); text under the fireplace: "keep striking the match, / or click done when you're finished". ↺ put out, done ▶.
  - **Tree (memory ornaments):** click an ornament in the box → it drops at once from a random spot over the middle of the tree; physics fall to the bottom of the foliage or onto ornaments already hung (fills bottom-up), can fall off (returns to box). Star drops onto the top. Each landed ornament shows its memory caption (`MEM[frame]`); click a hung one to reread. ↺ reset, done ▶.
  - **Cat:** click → cyrus walks over, popup with the cat at 12x; drag the santa hat (`cat_hat.png`) from the corner onto its head; ✕ to close.
  - **Plant (cactus):** click → cyrus walks over, popup with the cactus at 10x; hold on it to water (can tips, drops, water bar fills over ~2s); done at 100%; ✕ to close.
  - After "done!": "...is that the door?" → prim walks in **from the left** and stops PGAP left of cyrus (cyrus turns to face her), both jump + hearts, "prim is home!".
- **Prim stays LEFT of cyrus** at all times (same rule as ch.1): follow target = cyrus − gap; cyrus can't walk further left than the gap; prim always faces right when idle.
- **Act 2 (with prim):** clicking cocoa/fire/tree makes prim judge it (heart or squiggle + caption); if unhappy, the next click reopens the minigame. Cat and cactus are judged too: heart if done, squiggle if skipped (next click fixes). Ending needs all 5 happy.
  - Cocoa happy if choco is 30–60% of the mug. Fire happy at ≥40%. Tree happy at ≥5 ornaments.
  - **Snowman** (outside, only once prim is home; cyrus walks to x=190 facing left): click-to-build, no dragging. Left: preview yard. Right panel: "snowballs" (3 chips: big/mid/small, click to stack up to that many, click the top one again to remove it), "face" (eyes, carrot), "extras" (top hat, scarf, buttons, arms) — each chip toggles on/off; face/extras disabled until there's a ball. Parts auto-position on the stack (face/hat on the top ball, arms/buttons on the one under it). The result stands left of the cabin at 4x.
  - Ending: 5/5 hearts (bottom right, shown once prim is home) pulse; click them → outro. Snowman optional.
- **Props:** `name`, `forceDecember` (default true).
- **Placeholder art by Claude (`assets/xmas/`, user may redraw):** `cyrus_xmas.png` 168x56, `prim_xmas.png` 308x56, `cyrus_jump_xmas.png` 140x56 (same frames as ch.1 sheets, 8px taller for the santa hat; `hat_small.png` 22x13 is the hat alone). `xmas_lights.png` 240x8 (2 frames 120x8). `tree.png` 28x50. `fireplace.png` 36x32 (opening x9–26, y11–31). `stockings.png` 16x11 (2 frames 8x11). `ornaments.png` 49x7 (7 frames 7x7). `gifts.png` 36x10 (3 frames 12x10). `mug.png` 11x9. `match.png` 6x18. `milk.png` 13x17. `choco.png` 15x11. `wreath.png` 13x13. `house_xmas.png` 120x120, `cat_hat.png` 11x8, `can.png` 12x9. Snowman: `snow_big` 24, `snow_mid` 19, `snow_small` 15, `snow_tophat` 12x11, `snow_scarf` 16x9, `snow_carrot` 8x5, `snow_eyes` 8x4, `snow_buttons` 4x10, `snow_armL`/`snow_armR` 11x8, `snow_pile` 20x9.
- New sfx hook names: `pour`, `drop`, `stir`, `match`, `snow_place` (plus ch.1's click/type/steps).

---

## Current spec (keep in sync — last full audit 2026-11-11)

### Files
- `bdap Game.dc.html` — THE game. Only the 480x480 square is the product. The purple page background and the test/jump bar are scaffolding: keep for now, strip for the final build.
- `NOTES.md` (this file) + `CLAUDE.md` — standing rules and spec. Update both after every change.
- Drafts / references only: `Sprite Drafts.dc.html` (what to draw + sizes), `Sprite Strip Example.dc.html`, `bdap Screen Mockups.dc.html`, `bdap Cabin.dc.html`.

### Technical
- Game window 480x480. Scenes are 120x120 art shown at 4x. `image-rendering: pixelated` on all art.
- Main loop: `step()` every 60ms (`setInterval`). Movement is in px per tick at 4x scale.
- Fonts: DotGothic16 everywhere (terminal, tip text, captions, dialogs, buttons; user picked it from Font Options.dc.html 1b). Sizes: old VT323 sizes × ~0.78 (tip text 24 → 19px), old Press Start 2P 9px → 13px, 12px → 15px. Indie Flower for the letter handwriting. VT323 / Press Start 2P / Pixelify Sans no longer used.
- Walking: ONE speed for everyone everywhere — `SPD = 4` px/tick outside, `SPD_IN = 5.3` inside (same speed in art px since inside is drawn 4x and outside 3x) (inside, outside, arrows, walk-in, walk to items/door, exit, prim follow, prim cutscene entry). Only exception: `PRIM_RUSH = 7` when prim hurries to the cabin door.
- Sound: all sfx are synthesized WebAudio blips (`sfx()`, `chime()`, `pop()`). No audio files yet.
- Props: `name` (default "cyrus"), `forceBirthday` (default true: always show the birthday intro), `demoDate` (default true: date label pinned to "nov 12"; set false in the real app).

### Assets (`assets/`, art size, shown 4x unless noted)
User-drawn:
- `house.png` 120x120 outside scene. `house_trees_front.png` 120x120 front tree layer (z 4, over characters). `house_outline.png` 120x120 yellow hover outline of the cabin.
- `room.png` 120x120 inside scene. `lights.png` 120x8 party lights. `window_outline.png` 120x120 window hover outline.
- `cyrus.png` 168x48 = 6 frames of 28x48: blink-open, blink-closed, idle, idle, walk, walk.
- `cake.png` 200x40 = 5 frames of 40x40: 0 out, 1–2 smoke, 3–4 lit flicker.
- `envelope_small.png` 14x10 (on the table). `envelope_open.png` 350x65 = 5 frames of 70x65 opening. `paper.png` 80x105.
- `board_small.png` 43x40 (on the wall). `board_big.png` 108x85 (popup). `polaroid.png` 35x34 frame (pastel tint behind = photo placeholder).
- `hat.png` 20x22 party hat (cake popup). `heart_bubble.png` 12x12. `squiggle_bubble.png` 12x12 (Claude placeholder: same bubble, heart swapped for an annoyed scribble). `plant.png` 12x18 cactus.
Placeholders by Claude (user may redraw):
- `cyrus_jump.png` 140x48 = 5 frames of 28x48: crouch, rise, top, fall, land. Made by Claude by editing the user's standing frame (squash/stretch, arms up); the user should redraw it.
- `prim.png` 308x48 = 11 frames of 28x48: blink-open, blink-closed, idle, idle, walk, walk, jump crouch, rise, top, fall, land. Faces left unflipped (assumed).
- `cat.png` 44x13 = 2 frames of 22x13 (sleeping, breathing).
- `arrow.png` 8x13 pixel arrow, shown 3x (24x39); flipped for the left arrow.
- `heart_full.png` / `heart_empty.png` 7x7 progress hearts (empty = hollow outline).
- `girl_placeholder.png` 56x48: old draft, unused.

### Modes
- **Solo mode** (start until prim arrives): cyrus alone.
  - First outside arrival: walks in from off-screen left (x -84 → 28).
  - Leaving the cabin: appears at the door.
- **Prim mode** (after the prim cutscene): prim is in every scene and follows cyrus.
  - Leaving the cabin: prim at the door, cyrus to her right (75px gap).
  - Going inside: on clicking the cabin, prim hurries to the door first (PRIM_RUSH, she doesn't like the cold) and disappears inside; cyrus follows at normal speed. Inside, both walk in together.
  - Clicking prim outside: annoyed squiggle bubble over prim (2.4s, grumpy two-note sfx). Inside: both cyrus and prim pop hearts. Both trigger on EVERY click (bubble is unmounted then remounted so the animation always replays).

### Flow
1. **Boot (intro).** Light, cozy terminal:
   - Peach wall with faint checkerboard and pink scalloped trim.
   - A retro window in the middle: plum notched frame, pink pinstriped title bar "bdap.exe" with _ □ x, cream screen, plum VT323 text, pink caret.
   - Typewriter lines: "> initializing..." / "> checking today's date..." / "> today is november 12." / "> today is your birthday." / "> i built something for you."
   - Click anywhere to continue; clicking while it types skips ahead.
   - Non-birthday version: "> it's not your birthday yet." / "> come back on november 12 :)".
2. **Outside.**
   - Snowy cabin with falling snow (canvas) and the tree layer in front.
   - Arrow keys walk.
   - Hovering the cabin shows the yellow outline. Tip text: "click the cabin to go inside".
   - Clicking the cabin: cyrus (and prim) walk to the door at 3px/tick, then fade inside.
3. **Inside (room).**
   - **Room and lighting:**
     - Party lights always blink. Snow falls in the window glass.
     - First visit, until the candle is first blown: room at ~16% brightness, warm flickering spotlight on the candle. Only the cake, the candle, the party lights and cyrus are bright.
     - Before the cake is clicked, ONLY the cake is clickable.
     - After the first blow, the room is never dimmed again.
   - **Entering:** each time the room opens, cyrus (and prim) walk in from off-screen left at 3px/tick and stop on the left (cyrus x 40 solo / 140 with prim).
   - **Walking:**
     - Arrow keys walk at 8px/tick.
     - Walk-cycle frames change every 240ms.
   - **Clicking an object:**
     - Cyrus walks to it first and faces it, then the action fires.
     - Target spots: cake x 78 (left of the cake), envelope x 232 (left of the envelope), board x 70, cat x 300.
     - Clicks are ignored during fades, the walk in/out and cutscenes.
   - **Quest items:** cake, envelope/letter and board.
     - On click, a copy of the item zooms to the center (800ms, squash + brighten, room dims), then its popup opens.
     - Closing any quest-item popup pops a heart bubble from cyrus's head (top-right, 2.4s), every time, in both modes.
   - **Other interactables** (yellow hover outline):
     - **Cat** (on the window sill, right of the cactus; left 378, top 146; z 5): breathing at 1600ms/frame, floating "z". Click: cyrus walks over, the cat pops a heart, caption "cyrus will have a cat someday...".
     - **Cactus:** caption "the plant he got with prim...".
     - **Window:** caption "cyrus's favorite season...".
     - **Prim** (prim mode): click → cyrus and prim both pop heart bubbles, every click. No text.
   - **Captions:** same style and spot as the tip text, typewriter 45ms/char, hold, slow fade.
   - **Progress:**
     - 3 pixel hearts at the bottom-right. `state.done` = {cake, letter, board}; `state.progress` = count.
     - Cake counts the moment the candle is first blown, and relighting never removes it.
     - Letter counts once it has been unscrambled and closed.
     - Board counts on open and close (photos don't need to be viewed).
   - **3/3:**
     - The hearts pulse and glow; tip text "click the hearts!".
     - Clicking them: the hearts arc to the center, spiral in and merge (2.6s), then a big heart pops in (800ms) with a burst of 8 mini hearts (1.5s) and a chime; tip text "click the big heart!". The big heart has a permanent yellow 4px pixel outline.
     - Clicking the big heart starts the prim cutscene.
   - **Arrows** (bare pixel arrows, no button, nudge loop):
     - Left arrow, bottom-left: go outside. Always visible when nothing else is happening. Cyrus (and prim) walk off left, fade, and appear at the cabin door.
     - Right arrow, bottom-right: prim mode only. Opens the "end the party?" confirm.
4. **Cake popup.**
   - **Open animation:**
     - Frame expands from a line near the cake (1550ms).
     - Webcam powers on like an old TV (1850ms).
     - Cake rises (1650ms), hat drops (2150ms), controls slide up (2050ms).
   - **Layout:**
     - Pink pixel frame (top 36, height 288) with mirrored webcam, "rec" and "nov 12" labels, viewfinder corners, scanlines and vignette.
     - Hat on the frame's top edge. Cake at top 228, candle glow behind it.
     - ✕ above the frame at the top-right.
   - **Bottom:**
     - Mic progress bar (150px, centered, top 416).
     - "make a wish, then blow!" in tip-text style at top 444. It types at 110ms/char starting 1.8s after open, stays (no fade), and hides once blown.
   - **"blow it out":** a fallback button that appears 8s after open, right of the bar.
   - **When blown:**
     - The cake plays smoke frames, then goes out.
     - Confetti bursts at 450ms: from the cake, side cannons and a rain from the top.
     - Chime.
     - "↺ relight" and "continue ▶" appear.
5. **Letter.**
   - **Envelope:**
     - The popup plays every time: pop-in 650ms, then "click to open" (VT323 text, no button).
     - Click: 5 opening frames at 300ms each.
     - 450ms later the envelope sinks and fades (1000ms) while the paper rises out of it, overshoots and settles (1500ms) with a warm flash and a two-note chime.
   - **Paper:**
     - Opens in the saved `state.letterPhase` ('drop' | 'assemble' | 'done').
     - Drop: letters fall with physics to the bottom (gravity .2, terminal speed 7). Tip text "click to unscramble" types in at the bottom.
     - Click: each letter (40ms stagger, 1500ms each) hops up with a fast spin (random apex 45–90px above, ±35px sideways), then drops into its spot with a bouncy landing. Blip on launch and on landing.
     - Once done: "↺ scramble" button. ✕ closes.
   - **Letter text (final, from the user):** "hi Cyrus!! / Today is the second Cyrus birthday I’m celebrating. / It’s been such an awesome year with you… GOING TO JAPAN!… / And most importantly… / I hope to celebrate more birthdays with you in the future! / love, Prim" — kept verbatim in `letter` in the logic class. Paginated (~3 pages), Indie Flower 15px.
6. **Pinboard.**
   - Big board popup (pop 1400ms) with 4 polaroids (pastel placeholders). Captions: "the pier" / "that winter" / "june" / "last year".
   - Click a photo to zoom (1500ms, dim fades in 1100ms); click again to put it back.
   - ✕ closes.
7. **Prim cutscene.**
   - Prim walks in from the right toward cyrus and stops close (not touching).
   - Both jump, then heart bubbles.
   - After that: prim mode. No automatic ending; cyrus is free to do anything, inside and outside.
8. **End confirm.** In prim mode, the right arrow opens a centered cream dialog "end the party?" with a wood "not yet" button and a red "end it ♥" button.
   - "end it ♥": fade to the outro.
   - "not yet" or clicking outside: closes the dialog.
9. **Outro.**
   - Same terminal style: "> ...and that's it!" / "> happy birthday again, cyrus ♥" / "> i hope you liked it :)".
   - Click → "back to the room" (prim mode continues).

### Prim follow logic
- Breadcrumb trail (EarthBound-style): cyrus's x is recorded every tick, and prim replays it DELAY=5 ticks (~300ms) late.
- Gap: PGAP 100px inside, OGAP 75px outside. Hard clamp, so they never overlap.

### Tip text (quest line)
- **Style:** DotGothic16 19px cream, dark pixel outline and pink glow, bottom-center (bottom 10px, below the characters).
- **Timing:**
  - Typewriter (45ms/char) only on a line's first appearance; later reminders appear instantly.
  - Hold 2s, fade 1.8s, hidden 9s, repeat until done.
  - Hidden during popups, cutscenes, fades, the walk-in (inside and outside), the walk to the door and captions.
- **Stages:**
  - Outside, before 3/3: "click the cabin to go inside".
  - Inside, first time: "click the cake to start the party....". This shows EXACTLY ONCE in the whole app (`cakeTipDone` / `cakeSeen`).
  - After the cake: "view two more items to proceed", then "view one more item to proceed".
  - At 3/3: "click the hearts!", then "click the big heart!".
  - Prim mode: none.

### Transitions
- Screen fade (outside ⇄ inside ⇄ outro): 800ms fade to dark in 8 steps, swap at 850ms, 250ms hold, fade back.

### Candle blow logic (prototype — rebuild in Claude Code)
- Where: `startCam()` / `doBlow()` / `relight()`.
- Mic: getUserMedia({video, audio}), with a video-only fallback (then only the button works).
- Analysis: AnalyserNode fftSize 1024, smoothing .5.
  - `e` = mean byte magnitude at 80–600 Hz.
  - `flat` = spectral flatness at 80–4000 Hz.
  - Baseline = average of the first 30 frames.
  - `air` = clamp((e − base − 10)/60).
  - Blowing = air > .35 && flat > .2.
  - `blowP` += .012 + air·.02 per frame while blowing, −.004 decay otherwise. At 1 → doBlow().
- doBlow: sets blownAt, everBlown and done.cake; sfx, chime and confetti.
- relight: resets blownAt, blowP and air only. Progress stays.
- **Ideas for the rebuild:**
  - Rolling baseline.
  - Require ≥400ms of sustained blowing.
  - Turn off echoCancellation / noiseSuppression / autoGainControl.
  - Use dt-based increments.
  - Electron: session.setPermissionRequestHandler for camera + mic.
  - The flame leans with `air`.

### Buttons
- Rounded pixel-plank buttons (stepped clip-path corners, dark outline). Pink/red = primary, wood = secondary. Inner padding 4px 10px 6px (dialog buttons 5px 12px 7px).
- Navigation uses bare pixel arrows, not buttons. Popups close with a small wood ✕ at the top-right.

### Test/jump bar (scaffolding — strip for the final build)
- boot, outside, inside, cake, letter, board, all done, dim (unblown), lit (blown), prim mode, ending, reset.

### Open guesses / to confirm
- Prim and cat art are placeholders; prim's facing direction is assumed.
- Real photos for the pinboard are not supplied yet. 
- The spotlight's candle position and the door/cabin hit areas were estimated by eye.
- Port target: the Electron app in `bdap/src/` (`main.js` still says 480x640; it should be 480x480).

---

## Changelog (newest first)

### 2026-12-08 (zz)
- User is moving to a new chat. Added an authoritative "CURRENT STATE" snapshot at the top of CHRISTMAS_HANDOFF.md (files, constants, room layout + layering, flow, all current copy, every popup, assets in use, open items). Older handoff sections are history; the snapshot wins on conflicts. CLAUDE.md file layout updated.

### 2026-12-08 (z)
- Copy: ch.2 ending terminal drops "> i hope you liked it :)". Now: "> ...and that's the end!" / "> merry christmas, name" / "> replay? y/n". Ch.1 ending unchanged. Script Lines synced.

### 2026-12-08 (y)
- User asked when "a little hat for the cat!" / "the cat looks so festive" are used: never. They lived in an old doCat handler left over from before the cat popup (clicking the cat now opens the hat popup via item('cat')). Dead code removed; lines removed from Script Lines.

### 2026-12-08 (x)
- Copy: fire ok verdict "prim feels warm!" (replaces "so warm and cozy"). Script Lines synced.

### 2026-12-08 (w)
- Copy: cocoa completion big text "delicious hot cocoa!". Script Lines synced.

### 2026-12-08 (v)
- Copy: prim's recipe notes without "!": perfect (m/c/k) / lumpy / not enough chocolate (chocolate x%) / too bitter (chocolate x%) / needs more cream (cream x%) / too much cream (cream x%). Empty mug writes no note. Script Lines synced.

### 2026-12-08 (u)
- Copy: cocoa recipe steps "add milk / add chocolate / stir / add whipped cream on top". Script Lines synced.

### 2026-12-08 (t)
- Copy: cabin fix reminders lose "go" and "!": remake the cocoa / add more fire to the fireplace / hang more ornaments on the tree / put a hat on the cat / water the succulent / put the succulent in a christmas pot. Script Lines synced.

### 2026-12-08 (s)
- Copy: "the succulent is thirsty..." removed; any unfinished succulent (not repotted or not watered) gets "the succulent is dead... go revive it!". Script Lines synced.

### 2026-12-08 (r)
- Copy: succulent not-repotted verdict "the succulent is dead... go revive it!". Script Lines synced.

### 2026-12-08 (q)
- Copy: cat fail verdict "catto looks cold... go give it a hat!" (fix instruction kept per the explicit-fix rule). Script Lines synced.

### 2026-12-08 (p)
- Copy: succulent ok verdict "the succulent looks healthy" (no !). Script Lines synced.

### 2026-12-08 (o)
- Copy: fire ok verdict "so warm and cozy" (no !). Script Lines synced.

### 2026-12-08 (n)
- Copy: empty-mug verdict "the mug is empty... prim could drink some hot cocoa..." (picked over "...right now?" to match the trailing-ellipsis voice). Cabin fix reminder still "go remake the cocoa!". Script Lines synced.

### 2026-12-08 (m)
- Copy: arrival caption "prim is home" (no !). Script Lines synced.

### 2026-12-08 (l)
- Copy: cabin start tip "get the cabin ready!" (added !). Script Lines synced.

### 2026-12-08 (k)
- Copy: "> it's not december yet..." (ellipsis). Script Lines synced.

### 2026-12-08 (j)
- User asked: intro line "prim is out of town right now..." (ellipsis instead of !).
- storyLines updated; Script Lines page synced. "prepare the cabin before / she comes back!" kept as two terminal lines (480px width).

### 2026-12-08 (i)
- User asked: tree trunk all the dark color.
- tree.png trunk (rows 57–72): light brown 113,65,59 → dark 59,23,37, so the whole trunk is the dark outline color. Refs cache-busted to tree.png?v=2.

### 2026-12-08 (h)
- User asked: fire popup snowflakes less invasive; keep lots of them but away from the fireplace and match.
- FLAKES regenerated (61 flakes: 9 huge, 15 large, 9 medium, 28 small; seeded placement). Blocked zones: fireplace sprite at 8x (+4px margin, chimney included), match box (370–438, 220–358), text strip (56–424, y>394). Allowed overlap with blocked cells: huge ≤18%, large ≤12%, medium ≤5%, small 0. Flakes can hang ≥50% off-screen. Melt order unchanged in spirit: nearest to the hearth center (190,260) melt first, split evenly over the 8 clicks.

### 2026-12-08 (g)
- User asked: christmas lights go under the tree.
- Lights z-index 3 → 1 (still after the fireplace in DOM, so they stay over the chimney). Tree z-index 1 → 2, so it covers the lights; characters (z2, later in DOM) still pass in front of the tree. Gifts z1 → z2 (after the tree in DOM) so the pile stays in front of the tree.

### 2026-12-08 (f)
- User asked (drawing): more presents under the tree, stacked if needed.
- 6 presents from the start (bottom row of 4 at y276–278 + 2 stacked on top at y244–246); each quest/prim/snowman adds one more, stacking up the pile (middle gap, a third row at y212–214, front strays at y300–304, a top one at y180). Max 13.

### 2026-12-08 (e)
- User asked: present outlines not black; darker/more saturated version of each present's color.
- gifts.png outline recolored: red box edge 168,52,66; green 34,110,68; blue 50,96,176 (bow outline too). Refs cache-busted to gifts.png?v=2.

### 2026-12-08 (d)
- User asked: presents under the tree.
- 3 presents always sit under the tree from the start; each finished quest, prim arriving and the snowman still add one (up to 10). giftPos now 10 spots around the tree base (y 266–298).

### 2026-12-08 (c)
- User picked layout 1b (tree left, fireplace right) and wants the tree's full trunk kept (no trimming).
- Room: tree.png (32x73, the user's original) at 4x 128x292, (4,20), z1; tree_room.png no longer used. Fireplace container (120,128) (right edge 264 = window edge), glow 192px 228px. Walk targets: fire cx 250 facing left, tree cx 120 facing left. Sparkles: fire (244,118), tree (108,24). Gifts at the tree base: [[24,276],[70,278],[0,284],[112,282],[46,288],[90,290],[134,290]]. Tree's lowest branches overlap the fireplace's left edge ~12px (tree drawn in front).

### 2026-12-08 (b)
- User asked: page with all script lines; fire above the fireplace layer; zoomed fireplace lower; room fireplace 1–3 px lower; tree moved up a lot; 2 layout drafts (fireplace left/tree right vs swapped).
- Fire: canvas now drawn after the logs overlay (room + popup), so flames sit on top of the logs/fireplace.
- fireplace.png extended to 36x64 (2 more brick rows) so the chimney still reaches the ceiling after lowering. Room: container top 120 → 128 (2 scene px), img top −128 h256; glow center y 228. Popup: container top 124 → 144, img top −256 h512; match + toss start +20 (224/234); glow center y 328.
- Room tree: (144,124) → (160,60) (bottom 300, up 64px). Overlaps the window's left edge by ~20px (no way to be this high without it). Gifts moved up with it: [[182,258],[228,260],[142,266],[268,262],[204,268],[116,272],[248,272]].
- New pages: `Script Lines.dc.html` (every player-facing line, ch.2 + ch.1, with where it shows), `Room Layout Options.dc.html` (1a fireplace left / tree right = current; 1b tree left corner at (4,52), fireplace at (120,128) next to the window). Open: which layout.

### 2026-12-08 (a)
- User asked: tree "add more ornaments?" prompt gets done! next to yes! in red; christmas lights above the fireplace; room tree bigger/wider without touching the window or fireplace (trim trunk if needed).
- Tree prompt: [yes!] [done!] side by side; done! is red (fill #C0343E, highlight #E8606A, shade #8A1E28, outline #4A1418). The bottom-right done! hides while the prompt is up and returns once more presents drop.
- Lights: xmas_lights strip z-index 3 (above the fireplace chimney), pointer-events none.
- Room tree: new tree_room.png 32x60 (user tree rows 0–58 + base row 72; trunk trimmed from 16 rows to 3). Now 4x like the rest of the scene: 128x240 at (144,124), z-index 1, standing forward on the floor (bottom 364). 4x can't fit against the back wall between fireplace (right edge 160) and window (left 264, y52–208), so it stands in front of them: 4px clear of the fireplace, 16px clear of the window. Characters (z2) walk in front of it. Room ornaments back to 28px (4x). Gifts moved to the tree base (y 322–334), z-index 1 over the tree. Popup tree unchanged (tree.png).

### 2026-12-07 (a)
- User uploaded new art (fireplace with chimney, stocking, gift, christmas tree) to replace the placeholders; asked for more fire with level, recolors as needed, tree physics fit to its tiers.
- fireplace.png: user's 36x60 + 2 brick rows on top (36x62) so the chimney reaches the ceiling (room img top -120px, popup -240px, clipped). Fire canvas 18x18 = arch interior (cols 9–26, rows 39–56), masked by FMASK; logs (fireplace_logs.png 18x18, cut from the art) drawn over the fire. Fire grows with level: seed width half = 2 + 6.5k, decay .70 − .34k (k = fire/100), so 1 click is a small flame on the logs and 100% fills the arch.
- stockings.png 16x11: user's stocking red + green recolor (46,122,78). Room 4x at 16/96,12; popup 8x at 32/192,24.
- gifts.png 60x20: user's gift red + green (63,160,106) + blue (95,150,230). Popup 3x (60px) pyramid 3-2-1: bottom 284/344/404 @340, mid 314/374 @290, top 344 @240. Room 2x (40px).
- tree.png 32x73: room 3x (96x219 at 176,33, fits between lights and baseboard); popup 5x (160x365 at 50,35 → bottom 400). Ornaments now 7x7 at 5x (35px) in the popup, 3x (21px) in the room. Tada origin 130px 400px, slide to middle translateX(110px).
- Tree physics: TIERS [[0,13],[14,25],[26,38],[39,55]] (rows 56+ trunk). A shot snaps to the nearest hang spot within 3.5 tree px in the same tier (no snapping across a notch); spot = foliage pixel (not the dark outline 36,82,59) with ≥6 of its 3x3 on the tree, ≥5 px from other ornaments.
- Old art backed up in scraps/*_v1_backup.png. Christmas Sprites page sizes updated.

### 2026-12-03 (a)
- User asked: center the fireplace + remove the match when all warmed up; first presents 3-2-1; fix cyrus vanishing when prim arrives; cyrus/prim walk in front of the snowman outside.
- Fire popup: at 100% (after the last toss lands) the fireplace slides from left 46 to 96px (centered, 1100ms overshoot), the warm glow shifts with it, the match is removed.
- Tree: presents are 6 per batch in a 3-2-1 pyramid (bottom 312/360/408 @360, mid 336/384 @322, top 360 @284); shot order top → bottom (RANK 5,3,4,0,1,2). All batch math uses PRES.length.
- Glitch: cyrus disappeared for a frame when prim arrived because the jump sheet (cyrus_jump_xmas.png) wasn't loaded yet when the background swapped. All sprite sheets are now preloaded/decoded on mount.
- Outside: snow pile + snowman container z-index 5 → 1, so prim (2) and cyrus (3) draw in front; house_trees_front (4) still covers everything.

### 2026-12-02 (b)
- User asked: initial presents drop too; better ornament landing (tree tip misses); done! available after the first batch; "spectacular christmas tree!"; tip to click done once everything is right (instead of auto prim-home); new cocoa ratio 1 milk : 2 chocolate : .5 cream with new feedback; wilted succulent in the room; 7 new ornaments.
- Tree: presents always drop in (first batch after the tree pops, pDelay 1300ms; wrapper popup removed). Landing: when the shot arrives, findSpot searches within 3.5 tree px for the nearest pixel that is on the tree mask and ≥4.2 px from other ornaments; the ornament eases there over 5 ticks and hangs. Only a shot with no valid spot falls off. done! sits bottom-right once 7+ presents were used (always available after batch 1); the "add more ornaments?" prompt now has just yes!. Finish text "spectacular christmas tree!".
- Ornaments: ornaments.png extended to 14 frames (98x7): original 7 + snowflake, mini stocking, heart, catto, wreath, gingerbread, tiny present (7x7 redraws of the ideas). Random pick over 14. Old strip backed up in scraps/ornaments_v1_backup.png.
- Prim home: auto prepDone removed. When all 5 quests pass verdict and prim is away, the cabin tip is "click done to welcome prim home" (typewriter first, then the usual fade in / fade out loop).
- Cocoa: r = choco/(milk+choco), ok .55–.80 (ideal .667); cream share of total ok .07–.22 (ideal ~.14 → 1–2 cream squirts at full mug). Lines: low r "not enough chocolate... go remake the cocoa!", high r "too bitter... go remake the cocoa!", low cream "needs more whipped cream... go add some!", high cream "too much cream... go remake the cocoa!". Recipe notes: "not enough chocolate! / too bitter! / needs more cream! / too much cream! (x%)".
- Room succulent: plant_wilt.png (old pot, brown 116,82,50 leaves) until repotted, plant_xmas_wilt.png until fully watered, then plant_xmas.png.

### 2026-12-02 (a)
- User asked: stockings on the zoomed fireplace; tree "add more ornaments?" prompt with more presents dropping in; ornament ideas page; succulent wording; auto prim-home when everything is right; cocoa "follow the recipe" tip; prim outside reacts annoyed.
- Fire popup: stockings.png drawn on the zoomed mantel (2x of the room: 64x88 at 40,40 and 184,40).
- Tree: no auto-finish after the 7th present. When every present is used and nothing is flying, "add more ornaments?" + [yes!] [done!] appear on the right (x256–468, y296). yes! = a new batch of 7 presents drops from above (presDropA/B, 1100ms, squash + 2 bounces, bottom row first, 150ms stagger, thud sfx). done! = tree slides to the middle + tada, then the completion big text "tree is up and ready!" at 424px (no "click anywhere to continue"; clicking still closes). ↺ reset stays while the prompt is up; reset also re-drops the 7 presents. Ornament cap ORN_N 7 → 60 (spacing limits it). Reopening: pBatch = ceil(orns/7).
- Ornament ideas: `Ornament Ideas.dc.html` + placeholder `assets/xmas/ornament_ideas.png` (16 frames, 9x9): candy cane, gingerbread, snowflake, pinecone, pickle, heart, catto, cocoa mug, mini stocking, tiny present, light bulb, icicle, photo, succulent, mitten, wreath. Not in the game.
- Succulent tip: "click and hold the succulent to add water".
- Cocoa tip: "follow the recipe" (typewriter, after 3200ms) at the bottom; "that's enough milk!" still overrides at the milk cap.
- Auto prim home: when a popup closes before prim is home and all 5 quests pass prim's check (verdict), prepDone runs after 1400ms (no need to click done). The done button still works to skip.
- Clicking prim outside: squiggle bubble on prim (annoyed), like ch.1. Inside is still the couple heart.

### 2026-12-01 (p)
- User: no snowflakes on the main cabin screen (turns 3–4 rejected; game unchanged, snow stays only in the fireplace popup). New standing rule: every change goes into CHRISTMAS_HANDOFF.md the same turn; the handoff can be used as context.

### 2026-12-01 (o)
- Fix: flakes crowding the fire tip text moved out; text clear zone widened to x60–420 / y>396 (both the mockup and the game FLAKES). Mockup page background now dark across the whole canvas.

### 2026-12-01 (n)
- User asked: mockups of the cabin + zoomed fireplace at different snow levels.
- Made: turn 4 in `Fire Warmed Up.dc.html`: 10 static frames, 0/2/4/6/8 matches (0/25/50/75/100%). Top row 4a–4e cabin with the frost frame (3b behaviour) and the live room fire at that level; bottom row 4f–4j the fireplace popup at the same level. Mockup only.

### 2026-12-01 (m)
- User asked: put mockup 2a into the game; mock snow on the cabin screen that goes away once the fireplace is lit.
- Changed (game, fire popup): "warm up the cabin" title removed; snowflake frame (FLAKES, 73 flakes, `assets/xmas/snowflakes.png`) over the dimmed popup, melting an even share per click; tip "click the fireplace to add more fire" (top 424px, typewriter after 2600ms) stays until 100%; at 100% the completion big text "all warmed up!" pops in at 418px. +12.5% per click (FIRE_STEP, 8 clicks), match toss 460ms first, no clicks once full or in flight to full. "click anywhere to continue" idle hint removed from the fire popup (click outside the fireplace still closes once lit). FIRE_MIN 40 unchanged.
- Mockup: turn 3 in `Fire Warmed Up.dc.html`: 3a cabin frost melts all at once (wave, middle out) when the fire is lit; 3b cabin frost mirrors the fire %. Not in the game. Open: which one.

### 2026-12-01 (l)
- User asked: a little more snow.
- Changed: mockup 2a now 73 flakes (+20), still split evenly over the 8 clicks (~9 per click), text strip still clear.

### 2026-12-01 (k)
- User asked: a few more snowflakes; each click should just take away an even share of snow.
- Changed: mockup 2a has 53 flakes (+16 medium/small/large). Melt is now stepped: flakes are ranked inner → edge and split evenly over the 8 clicks, so every click melts the same number (~7); the last click clears the edges.

### 2026-12-01 (j)
- User asked: 8 clicks to max the fire (replaces 6).
- Changed: mockup 2a adds +12.5% per click. Game still +5%; apply with 2a.

### 2026-12-01 (i)
- User asked: 6 clicks to max the fire.
- Changed: mockup 2a adds 100/6 % per click (6 clicks to 100%). Game still +5%; apply with 2a.

### 2026-12-01 (h)
- User asked: 10 clicks to max the fire instead of 20 (mockup 2a).
- Changed: mockup 2a adds +10% per click. Not in the game yet (game is still +5%); apply when 2a is implemented.

### 2026-12-01 (g)
- User asked: bigger snowflakes overlapping/stacking, some huge, some medium, some small.
- Changed: new sheet `assets/xmas/snowflakes.png` 72x31, 4 frames left→right: huge 31x31, large 21x21, medium 13x13, small 7x7 (smaller ones vertically centered in the 31px row). Shown at 4x. 37 hand-placed flakes (FLAKES list in the mockup: [size, x, y, melt]) stack around the edges, huge ones in the corners/edges at the back. Bottom text strip (x 92–388, y > 400) kept clear. Each flake fades + shrinks (700ms) once fire % passes its melt point; inner flakes first, edge flakes last at 100%. `frost.png` / `snowflake.png` are no longer used.

### 2026-12-01 (f)
- User asked: frost should be actual snowflakes, not blue dots; no text may overlap the snow.
- Changed: `frost.png` redrawn as ~37 white pixel snowflakes (7, 9, 11, 13px designs; 13px ones in the corners) around the edges, none in the bottom strip x18–102 / y>96 (text zone, 4x = 72–408px, below 384px). `snowflake.png` now 11x11. Mockup melts whole flakes (each flake fades out as a unit), inner flakes first, corner flakes last at 100%. Also fixed: frost now redraws on the 60ms tick (componentDidUpdate didn't fire).

### 2026-12-01 (e)
- User asked: a page of all the new pixel art (like the ch.1 sprite page); revise 1b of the fire mockup without implementing: no "warm up the cabin" title, real frost/snowflakes around the screen that melt, lower tip "click the fireplace to add more fire" that stays until 100%, then completion big text "all warmed up!" at the bottom; keep the match toss on every click.
- Made `Christmas Sprites.dc.html` (every assets/xmas placeholder at canvas size, grouped by scene). New placeholders `assets/xmas/frost.png` 120x120 (edge frost + snowflakes) and `snowflake.png` 7x7.
- Fire mockup: added turn 2 (2a) on top of `Fire Warmed Up.dc.html`. Frost melts per pixel, inner pixels first, edge pixels at 100%. Tip at top 424px, big text at 418px. Each click tosses the match (480ms) then +5%. Not in the game yet.

### 2026-12-01 (d)
- User asked: fireplace should tell cyrus when it's "all warmed up!" (still allowed to add more), mockup first.
- Made `Fire Warmed Up.dc.html` (not in the game yet): 3 interactive options, prompt fires at 40% (= FIRE_MIN, prim's line). 1a completion big text under the hearth; 1b corner frost melts as fire grows, title stamps into gold "all warmed up!"; 1c ember burst + heart bubble + big text above the hearth. All then retype the bottom line to "add more if you like, or click anywhere to continue". Open: which option.

### 2026-12-01 (c)
- User asked: remove the progress bar while watering the succulent.
- Changed: watering bar removed. Progress is shown only by the succulent turning from wilted orange back to green (invisible water % still drives it and the finish).

### 2026-12-01 (b)
- User asked: name the big "succulent revived!" text the **completion big text**, and use it for the hot cocoa too.
- Changed: cocoa finish now shows the completion big text "hot cocoa!" (28px gold, tadaTxt pop, top 396px) at 2400ms, right after the mug tada. Replaces the old typewriter "hot cocoa" title that floated up, and its "click anywhere to continue". Click anywhere closes after 3000ms. Test "all happy" cocoa now includes 1 cream.

### 2026-12-01 (a)
- User asked: the cocoa recipe bar should also measure the whipped cream, and the cream ratio should count toward prim's taste. Also: a mockup for an "all warmed up!" fireplace moment (`Fire Warmed Up.dc.html`, not in the game yet).
- Changed: each dollop of cream counts as CREAM_VOL = 10 volume. Recipe bar now has three segments (milk cream-white, chocolate brown, cream pink #F7B8C8) with labels milk / chocolate / cream as % of the whole mug. Prim's taste: chocolate share of the liquid 30–60% (unchanged), then cream share of the whole mug 8–25% (CREAM_MIN/MAX). 0 cream = "no whipped cream? go add some!", too much = "too much cream... go remake the cocoa!". Prim's notes on the recipe log "needs more cream!" / "too much cream!" with the cream %.

### 2026-11-30 (n)
- User asked: mittens don't fit the hands; santa hat should sit higher; didn't know what the holly was / where it goes.
- Changed: mittens moved onto the twig fingers (arm centre ∓3, −1.5); broom aligned to the right hand. Santa hat raised 2px, top hat raised 1.5px (canvas), holly follows. Holly is now a hat decoration only: on the top-hat band or the santa-hat brim; its chip is disabled with no hat, and removing the hat removes it.

### 2026-11-30 (m)
- User asked: move the snowman done button to the right; more snowman accessories; bring back ch.1's slight delay before prim follows cyrus; keep growing the handoff.
- Changed: snowman done ▶ in the bottom-right corner (↺ reset stays bottom-left). New placeholder parts (`assets/xmas/snow_*.png`): smile 7x3 (face), santa hat 13x10 (swaps with the top hat), earmuffs 17x7, holly 7x4 (on the top-hat band, or on the scarf if no top hat), mittens mitL/mitR 6x5 (on the arm tips), broom 7x19 (held in the right hand). Picking mittens or broom turns arms on; removing arms removes them. Panel regrouped: snowballs / face (eyes, carrot, smile) / hats (top hat, santa hat, earmuffs, holly) / extras (scarf, buttons, arms, mittens, broom); chips 42px, tighter gaps, panel 184x356 at (280,52).
- Prim follow: ported ch.1's breadcrumb trail. Every tick the leader's x is recorded; prim walks toward where cyrus was DELAY=5 ticks ago (never past lead − gap), so she starts and stops a beat after him. Applies inside and outside.

### 2026-11-30 (l)
- User asked: no "click anywhere to continue" on succulent and cat; during watering the whole plant (succulent or pot) can be held to water; big "festive catto!" text (like "succulent revived!") after the hat goes on.
- Changed: finish hint removed for succulent and cat (clicking anywhere still closes). Watering: pot is a hold-to-water target too; hovering either part outlines both. Cat: hat placed → "festive catto!" pops in big at the bottom (same style/spot as "succulent revived!"), the old "catto is festive!" tip line is gone.

### 2026-11-30 (k)
- User asked: since the note already lists the steps, show all ingredients at once instead of unlocking them; keep the ticks and arrow.
- Changed: note, mug, milk, chocolate, cream, spoon all pop in on open, one after another (0 / .7 / 1.3 / 1.7 / 2.1 / 2.5s). All usable in any order; no idle-unlock. Ticks are live: milk > 0, chocolate > 0, stirred ≥ 60%, cream > 0; the arrow points at the first unticked step. done ▶ shows as soon as anything is in the mug.

### 2026-11-30 (j)
- User asked: stacked narrowing cream dollops look weird; more cream should just make the base of the whip taller. Prim must dislike unstirred cocoa.
- Changed: one whipped-cream swirl; each extra add (max 3) raises its full-width base by 3 px (canvas), peak + sprinkles ride on top. Verdict: chocolate added but stir < 60% → "it's all lumpy... go stir the cocoa!", note line "not stirred! (lumpy)". Checked before the ratio.

### 2026-11-30 (i)
- Fix: resting spoon overlapped the mug handle; moved to the right edge, lower (456,286), clear of the handle and the cream can.

### 2026-11-30 (h)
- User approved the recipe-note idea ("this is good") and asked for a stirring spoon: drag it from its resting spot to the mug and move left/right to stir; while held, the resting spoon stays in place greyed out; on release the held one disappears and the resting one is back to normal.
- Changed (main game cocoa): recipe note (ch.1 paper #F4D29C, 4px black border, Indie Flower, tilted -1.5deg) on the left (14,26, 200x360), pops in first; mug shifted right (+72px), then milk (220,108), chocolate (316,112), cream (408,86) above it. Note lists ingredients and 4 steps; done steps ticked + struck through, current step has a red arrow; live milk/chocolate bar + % at the bottom. Bottom tip is gone except "that's enough milk!". Spoon (`assets/xmas/spoon.png` 5x22 placeholder) rests right of the mug from the stir step on; drag it: a held copy follows the pointer, the rest spoon greys out (grayscale, 45%); over the mug the spoon is drawn in the drink and left/right drags stir; release returns it. "adjust to taste" step removed (the note replaces the tips); stir → cream after 2.6s idle. Prim's verdict on the cocoa is written onto the note under "prim's notes" (last 3 tries): "too milky! (milk 63%)" / "too sweet! (chocolate 70%)" in red, "perfect! (milk 55%)" in green. Hidden target unchanged (chocolate 30–60%).

### 2026-11-30 (g)
- User asked (succulent): wilted colour browner so it doesn't match the orange old pot; watering can hidden until the succulent is in the christmas pot; once it appears, water by clicking the succulent (not the can); keep the handoff complete.
- Changed: `cactus_wilt.png` recoloured to a brown ramp. The can pops in only after repotting. The succulent is the hold-to-water target (hover outline on it), the can is just the visual. Tip "click and hold the succulent to water it". Handoff now has a "standing preferences" section summarising the user's feedback so far.

### 2026-11-30 (f)
- User asked (cocoa): drop the "step 1/2/3" numbering; every step stays open as long as the player keeps doing it and the next instruction only appears after they stop for a few seconds (milk, chocolate, stir, cream); as much whipped cream as they want; a done button so it never cuts them off; on done, "hot cocoa" types at the bottom and floats up to the top like the fireplace title, then "click anywhere to continue". Also: try a recipe-note version on the side first.
- Changed (main game): tips are plain ("hold the milk to pour it in", "click the chocolate to add it", "drag the spoon left and right to stir", "adjust to taste", "add some whipped cream" → "click done when you're happy"). Steps advance only when idle: milk/choco/stir after 2.6s of no input (and nothing in flight), "adjust to taste" after 3.2s. Whipped cream up to 3 dollops, stacked and narrowing, sprinkles on the top one. done ▶ (bottom-right, ch.1 button) appears with the cream step; clicking it runs the tada, then "hot cocoa" types at the bottom (2.6s), floats to the top (4s), then "click anywhere to continue" (5.4s + idle).
- Side draft: `Cocoa Recipe.dc.html` (3 static frames: first open, mid-make, after prim tasted it). Mug renders in `assets/xmas/mock_mug_*.png` are draft-only.

### 2026-11-30 (e)
- User asked (tree tada): remove the dot in the middle after finishing; remove "tada!"; "click anywhere to continue" at the bottom; tree tips only the first time, later only "select another present" if idle.
- Found: the dot was the tada sparkle burst. Its 14 sparks all start on the same centre point and sat there (stacked into one square) during their start delay. Removed the burst.
- Changed: no "tada!" text (the tada wiggle/pan stays); "click anywhere to continue" sits at the bottom (y≈436) on cocoa/tree/cat finish screens (succulent keeps "succulent revived!" above it). Tree: "hold the present to aim" / "release to shoot" only until the first shot ever (`treeTaught`); after that the tip is empty, and "select another present" types in after 4s with no clicks while presents remain.

### 2026-11-30 (d)
- User asked: test-bar buttons for each quest scene.
- Changed: test bar gains cocoa, fire, tree, cat, succulent, snowman. Each resets the game and opens that popup directly (quests inside the cabin with cyrus alone; snowman outside with prim home). Test scaffolding only, strip for the final build.

### 2026-11-30 (c)
- User asked: "click anywhere to continue" should only appear after the player stops clicking for a few seconds (a hint for when they don't know what to do next); same for every scene that has it.
- Changed: global idle timer (any pointer down/up resets it; holding counts as active). Fireplace: hint shows after the first strike once idle 3s, hides the moment they click again, retypes when idle again. Cocoa/tree/succulent/cat finish screens: hint shows after its old delay AND 2.5s idle. Clicking anywhere still works before the hint appears.

### 2026-11-30 (b)
- User asked: remove putting the fire out; clicking the match does nothing; clicking the fireplace adds fire.
- Changed: fireplace click = strike (a lit match still flies from the match into the fire, +5%), fireplace gets the hover outline; match is decoration only (no hover, no action). No way to lower the fire anymore. Bottom tip: "click the fireplace to light it" → after the first strike "keep adding more fire". (Copy is a guess; old lines mentioned the match / putting it out.)

### 2026-11-30
- User asked (fireplace popup): assets too high, centre them, text lower; "warm up the cabin" types at the bottom, then floats up to become the screen title; then "click the match to strike it" appears at the bottom and stays there.
- Changed: fireplace, match, toss and glow moved down 48px (fireplace top 124, match top 204). "warm up the cabin" types at y=396, at 2.9s glides to the top (y=22) and grows to 22px as the title, staying for the whole popup. At 3.9s the bottom tip types "click the match to strike it" (y=396), then after the first strike "keep adding more fire, / or click the fireplace to put out the fire"; "click anywhere to continue" sits below at y=440.

### 2026-11-24 (f)
- User asked: ✕ and popup tip text must match ch.1 (shape, size, font); done!/confirm/other buttons same dimensions as ch.1; cactus → "succulent" everywhere; hover on the leafy part outlines it; first tip "revive the succulent" then "drag the succulent into the christmas pot"; drag ghost should be the wilted colour; wilted colour orange (dying leaves) instead of grey; watering can always on screen and HOLDING THE CAN waters the plant; every quest ends with "click anywhere to continue" like ch.1; "all happy" test jump starts inside.
- Changed: ✕ copied verbatim from ch.1 (28px, notched 10px frame, right 16 / top 4). Popup tips now ch.1 size: DotGothic16 19px, line-height 1.05, pink glow. "click anywhere to continue" uses the same style + ch.1 bob. done!, done ▶ (snowman) and all ↺ buttons now use the ch.1 button frames (same as "end the party?" buttons); the confirm dialog was already the ch.1 one. New `cactus_wilt.png` (orange); the leaves cross-fade from orange to green as the water bar fills; the drag ghost is the orange one. Layout: old pot left (x60), christmas pot middle (x220), watering can on the floor right (x360) from the start (3rd to pop in). After repotting, both pots slide to the centre; holding the can lifts and tilts it over the plant and waters. Cat: placing the hat → "click anywhere to continue". Fire: after the first strike a bobbing "click anywhere to continue" appears; clicking anywhere except the match/fireplace closes. "all happy" now lands inside.

### 2026-11-24 (e)
- User asked: better spot for all reset buttons; an accessible ✕ in every quest popup.
- Changed: every reset ("↺ empty" cocoa, "↺ reset" tree, "↺ reset" snowman) sits in the bottom-left corner of its popup (14px in), away from the main action and opposite the ✕. Bug fix: the ✕ (and the drag ghost) were trapped inside the confirm dialog's block since the last update, so they never showed; fixed. ✕ is now 38px (was 28), top-right 12px in, with aria-label "close".

### 2026-11-24 (d)
- User asked (inline comment on the present pile): presents should run out as you shoot; 6-7 presents = max ornaments on the tree.
- Changed: 7 presents stacked 4-2-1. Each shot uses up the top-most present (the held one lifts off the stack while aiming); misses still cost a present. When all 7 are used and nothing is in flight → tada (tree centred), however many landed. Reopening the tree brings back one present per missing ornament (so prim's "go hang more ornaments!" can be fixed). ↺ reset clears the tree and restores all 7.

### 2026-11-24 (c)
- User asked: slow down everything in the cocoa (pour, item pop-ins, text) and all other quest pop-up sequences; move "↺ empty" to a corner; ideas to replace the whipped cream bottle.
- Changed: pop-up 700→1000ms, second element delay 650→1300ms, third 900→1800ms; typewriter 35→60ms/char; popup tips start ~2.4s in; fire "warm up the cabin" holds 4.4s. Cocoa: milk pours at .8%/tick (was 1.4), chunks and cream fly at about half speed, each step waits before the next ingredient pops (milk→choco .7s, choco→stir 1.2s, stir→step 4 1.2s, step 4→5 6s); stirring needs more dragging. Tada: pan 1.3s, wiggle 1.2s after, "tada!" at 1.6s, "click anywhere" at 2.8s, clicks ignored for 2.6s. "↺ empty" moved to the bottom-left corner (secondary/destructive action away from the main focus, like a reset in a game HUD), tip moved down to 404px.
- Open: whipped-cream replacement, options sent in chat.

### 2026-11-24 (b)
- User asked: slower popup animation; fireplace without title/done, staged typed tips, recentred, no light flash; "get the cabin ready" only once; tree becomes hold-to-aim projectile from one present stack (unlimited random ornaments, misses fall and vanish, 7 on tree → tada), no title/counter/done; cactus: old cactus pops then the christmas pot, hover outlines on cactus and pot, watering only from the pot, wilted → green, "succulent revived! click anywhere to continue", no done; cocoa: drag spoon left/right, milk cap 75%, step 4 adjust to taste, step 5 whipped cream, then tada (user's name for it), no done; "done!" asks "ready to welcome prim home?" yes/no; copy "the cactus looks healthy", "catto is festive!"; end party works like ch.1 (arrow + "end the party?"), tip "hang around, build a snowman, or end the party"; keep a handoff .md updated.
- Changed: all of the above. New handoff file `design_handoff_bdap_game/CHRISTMAS_HANDOFF.md` holds the full current ch.2 spec. New asset `assets/xmas/cream.png` (placeholder). Memory captions removed (tree is not a memory game anymore).
- Guesses: "warm up to cabin" read as "warm up the cabin"; step 4 → step 5 advances automatically after ~3.6s; the end arrow shows inside and outside; fire still closes with ✕.

### 2026-11-24
- User asked: remove the "outside" test-bar jump (cyrus alone outside should never happen).
- Changed: "outside" removed from the test bar. The ← arrow inside no longer leaves the cabin before prim is home ("let's wait for prim..."), so cyrus can never be outside alone.
- User asked: hovering the ← arrow shows "go outside"; clicking it before prim is home types "not yet... let's wait for prim to get back" in the tip line.
- Changed: hover label "go outside" next to the arrow; message updated (typed via the normal caption typewriter).

### 2026-11-23 (b)
- User asked: cactus becomes a repotting minigame (swap to a christmas pot, then water by clicking the pot, not the plant); cocoa gets "step 4. adjust to taste" after the first stir; tree uses option C (unwrap presents): tree pops up, then the presents, each present pops a random ornament into a hardcoded spot with nice physics; "show prim your christmas spirits!" only until the first thing is shown; snowman builder loses its boxes and parts drop in with physics; at 5/5 hearts, clicking them first makes prim happy, then a tip offers snowman / hang around / end the party.
- Changed:
  - Cactus: sprites split into `cactus_top.png` (12x8), `pot_old.png`, `pot_xmas.png` (12x10). Popup: cactus in the old orange pot on the left, christmas pot on the right. Drag the cactus into the new pot (drop within ~90px) → it lands with a bounce, old pot disappears, both slide to centre, then the can pops in. Only the pot (not the plant) is the hold-to-water area. Room shows the old plant until repotted. Prim: not repotted → "that old pot... go repot the cactus!", repotted but dry → "go water it!".
  - Cocoa: first stir click → step 4 "adjust to taste"; done ▶ shows from step 4.
  - Tree (option C): 7 presents in a pile right of the tree (4 bottom, 3 on top). Click one: lid flies off spinning, the box fades, sparkles burst, and a random ornament arcs (ballistic, spinning, growing) onto a random free hardcoded spot (6 ball spots, star always to the top, star comes out last). On landing it squashes, swings on a damped spring and its memory is typed underneath. Clicking a hung ornament swings it and shows its memory. ↺ reset puts everything back. Hand-coded physics, no matter.js needed.
  - "show prim your christmas spirits!" disappears for good after prim's first verdict.
  - Snowman builder: chip boxes and panel frame removed (icons only: selected = yellow outline, unselected dimmed). Each new part drops from the top of the yard and bounces (drop keyframes, 720ms); parts keep a fixed z-order (arms < balls < buttons < scarf < face < hat).
  - Hearts: first click at 5/5 → both jump, hearts, "prim feels all the christmas spirit!"; tip then "build a snowman outside, hang around, or click the hearts to end the party". Next click → outro.

### 2026-11-23
- User asked: tip "get the cabin ready"; "show prim your christmas spirits!" replaces "show prim the ..."; pop-up animation on every quest popup (things appear one after another); typewriter on all popup tips; remove titles "the cactus"/"the cat" and every "click ✕ to go back"; hovering prim shows the yellow outline.
  - Fireplace: title "warm up the cabin"; fireplace pops up, then the match; only the match strikes, clicking the fireplace puts the fire out; tip "click the match to strike it / click the fireplace to put out the fire" (user wrote "strike the match to strike it", read as "click"); put-out button and the old hint removed, only done ▶.
  - Cactus: festive pot (`plant_xmas.png`: red pot, green rim with gold dots, also used in the room); cactus pops up, then the can; hold the POT to water; small water bar under the cactus turns into a "done!" button when full; tip "hold the pot to water the cactus"; "all watered" removed.
  - Cat: cat pops up, the hat pops in ~0.5s later; tip "put the hat on catto" → "so festive!".
  - Cocoa: background is the dimmed room like other popups (canvas transparent); mug pops first, then the milk, then the typed tip "step 1. hold the milk to pour it in"; releasing the pour → chocolate pops up, "step 2. click the chocolate to add it"; first chunk → "step 3. click the mug to stir"; milk and chocolate stay usable at any time. Step chips and next button removed; only ↺ empty, plus done ▶ once stirred.
  - Tree: tree pops up, then the ornament box. Other gameplay directions drafted in `Tree Options.dc.html` for the user to pick.
  - Snowman popup: yard then panel pop up.

### 2026-11-20 (b)
- User asked: heart progress (bottom right) appears only once prim is home; each quest shown to prim fills a heart or leaves it empty; unhappy reactions must tell cyrus explicitly to go fix it; at 5/5 hearts, click them to end the party, or go outside to build the snowman.
- Changed: 5 heart pips bottom-right, visible inside and outside once prim is following (hidden in popups); a heart fills per happy verdict (cocoa, fire, tree, cat, cactus), and can empty again if a fixed item is re-judged unhappy. At 5/5 the hearts pulse and clicking them plays the outro. Snowman is optional and not counted. Unhappy lines now name the fix ("too milky... go remake the cocoa!", "prim is cold... go add more fire!", "so empty... go hang more ornaments!", "the cat looks cold... go give it a hat!", "the cactus is thirsty... go water it!") and the tip line repeats it ("go add more fire to the fireplace!" etc.). The old outside → end arrow is off.

### 2026-11-20
- User asked: smaller cactus in the watering scene + a progress bar for how much it's been watered; tree ornaments get stuck near the top, make the first ones fall to the bottom.
- Changed: cactus popup now 10x (120x180) with the can scaled down to match; watering is hold-on-the-cactus, a blue water bar (240px, top of the popup) fills 2% per 40ms (~2s held), done at 100%; tip "hold on the cactus to water it" → "keep holding" → "all watered!". Tree physics: no more random catching. An ornament keeps falling through the branches until it reaches the bottom edge of the foliage in its column, or comes to rest on top of other ornaments; off-tree ornaments drift back toward the middle. The tree now fills from the bottom up.

### 2026-11-19 (b)
- User asked: tree ornaments drop automatically on click (no aiming); clicking the cat zooms in and you drag a christmas hat onto it (read "drag a christmas tree on the cat" as hat), then ✕; cocoa: plain background, and a guided flow (pour milk → add chocolate → stir); outside snowman is just a clickable snow pile until built.
- Changed: tree: clicking an ornament in the box drops it right away from a random spot over the middle of the tree (x 14±8.5 tree px); star still drops onto the top. Cat popup: cat at 12x, hat in the top-right corner, drag it onto the cat's head (snaps within 90px), drag it off to remove; tip "drag the hat onto the cat" → "so festive! click ✕ to go back". Cocoa: wall, lamp glow and wooden counter removed (plain #1E1424); steps are locked in order: step 1 only the milk is active (hold to pour), "next ▶" appears once there's milk; step 2 only the chocolate (click to add), "next ▶"; step 3 click the mug to stir (each click = one swirl, 5 clicks to fully mix, spoon circles in the mug), then "done ▶". "↺ empty" restarts at step 1. Snow pile redrawn (20x9) and shown outside until the snowman is finished; the built snowman only appears after "done" in the builder.
- Open guess: "tree on the cat" interpreted as the santa hat.

### 2026-11-19
- User asked: replace the heart pips with a "done!" button so cyrus can skip prep entirely (prim comes home anyway, possibly unhappy); plant opens an enlarged view where you click it to water, then ✕ out; tree decorating isn't engaging, research alternatives.
- Changed: pips removed, "done!" button (bottom-right, red pixel button) triggers prim's arrival at any time; nothing auto-triggers. Cat and cactus are now judged by prim too (unhappy if skipped; clicking again fixes); ending needs all 5 happy. New plant popup: cactus at 16x, watering can tips on click with drops for 1.6s, tip "click the cactus to water it" → "all watered! click ✕ to go back".
- Tree redesign (user picked memory ornaments + physics drop, prim judges by count): no more dragging. Click an ornament in the box, it hangs swinging above the tree and follows the pointer; click to drop. It falls, bounces off ornaments already hung (little clink), and snags somewhere in the branches (random catch, deeper the longer it falls). Misses fall off: "oops, it fell off! try again" and it goes back in the box. The star always drops straight onto the top. Each ornament is one memory: when it lands its caption pops up at the bottom; clicking a hung ornament shows its memory again. Counter "n of 7 memories". Prim happy at ≥5. Reset clears the tree.
- Open: the 7 memory captions are placeholders ("memory 1 goes here"...) in `MEM` in the code. User to supply real text (lowercase, ≤ ~40 chars each).

### 2026-11-18
- User asked: start inside the cabin; hide the fire progress bar and add "click done or keep striking" text; new quests: hat on the cat, water the cactus; prim enters from the left and always stays left of cyrus; snowman is click-to-add (balls → face → accessories) and stands left of the cabin instead of the tree; cocoa redesigned to look better (Cooking Mama-style close-up).
- Changed: boot → straight into cabin; fire bar/"click to strike" removed, hint text added; cat + plant are prep quests (5 pips, 7 gifts); prim arrival + follow rewritten (left side only); left tree removed from the outside art (house_xmas.png), snowman builder rebuilt as toggle chips; cocoa is now a canvas-drawn counter scene with a glass mug, pour stream, flying chunks, splashes, spoon + swirl, step chips; ratio bar removed.
- Open guesses: cat/plant are required before prim arrives; cocoa/fire/tree remain the only things prim can dislike. Placeholder art (cat hat, watering can) for the user to redraw.

### 2026-11-17
- Birthday chapter is final. Starting chapter 2: christmas (unlocks in december). User picked: chapter select at boot; prim arrives mid-chapter; story blends decorate-the-cabin, gift exchange, snowed in, snow day, letter to santa; quests: santa-hat webcam (replaces cake), decorate tree, gift box, photo board, hot cocoa, snowman, mistletoe; decor: tree, fireplace, stockings, door wreath, snowman outside, presents pile up with progress. Claude makes placeholder art, user redraws. Draft story proposed in chat, waiting for approval before building.
- User rewrote the plot: prim is out of town, prepare the cabin. Quests: hot cocoa (free milk/choco ratio, cooking-mama style), fireplace (click matches, 0–100%), decorate tree (drag ornaments + reset). Prim comes back and judges each (heart or squiggle). Then snowman minigame outside. Built `bdap Christmas.dc.html` (spec above) + placeholder art in `assets/xmas/`. Guesses: prim's taste thresholds (choco 30–60%, fire ≥40%, ≥6 ornaments), stirring is cosmetic, unhappy items reopen on next click, ending needs all 3 happy + snowman.

### 2026-11-12
- Sound hooks: game now calls window.bdapSfx(name) for step_wood, step_snow (position watch every 260ms), type (terminal + y/n), boot_click, click (all pop()), envelope_open, paper_unfold, polaroid_pick, polaroid_drop. If bdapSfx exists and doesn't return false, the built-in beep is skipped. Real sounds live in Electron src/sfx.js (Claude Code), not in the game. Prompt: PROMPTS.md "Update 2026-11-12: sound effects".

### 2026-11-11
- Mic is ignored until "make a wish, then blow into the mic!" starts typing (WISH_AT = ~8s after the cake popup opens). Before that, sound can't fill the progress bar or blow the candle. Manual blow button unchanged.
- Cake tip: "shhh! be quiet..." now holds 3.2s (was 1.4s) before fading.
- Letter tip text: "click to unscramble" -> "click the letter to unscramble".
- Cake popup tip is now two steps: types "shhh! be quiet..." (110ms/char), holds 1.4s, fades out over 0.7s, then types "make a wish, then blow into the mic!" (110ms/char) and stays. Manual blow button timing unchanged.
- Intro copy: "> initializing..." / blank / "> hello {name}!" / "> welcome to my super duper secret project" / blank / "> checking today's date..." / "> today is {date}..." / "> today is your birthday!!". After nov 12 2026 (real date mode only): last line becomes "> it's not your birthday anymore..." + "> but you can still look around!!" and click-to-continue still works. Before nov 12 (real date) keeps the old locked "not yet" message. Title bar bdap.exe -> cyrus.exe.
- Outro copy: "> ...and that's the end!" / blank / "> happy birthday, {name}" / blank / "> i hope you liked it :)" / blank / "> replay? y/n", then a "> " prompt with the caret. User can type one letter (more are ignored, backspace clears); only y + enter replays (same as the old replay button, which is removed). Fixed user typos: "initailiziing" -> "initializing", "today your birthday" -> "today is your birthday".
- Pinboard popup: board stays original size (432x340, board_big.png). Only the polaroids got bigger: fit(170x114) (was 120x104), packed 2x2 by centre points (118,96) (314,94) (120,246) (312,244), tilts within +-1.5deg, no overlap. (A briefly enlarged board, board_big_l.png, was reverted at user's request.)
- Export fix: bdap Final was missing the real photos (photo1-4 + captions + per-photo frames) that were in Game; ported them over (photos embedded as data URIs in Component.PHOTOS). The earlier polaroid_tall.png popup is superseded by Game's per-photo CSS frame.
- Handoff NOTES.md: dropped the cat redraw/revert entries (net change is zero; the Electron app already has the orange cat). The update prompt only covers prim art + 3:4 photo popup.
- Cat REVERTED to the earlier orange tabby (curled asleep, 2 breathing frames, 44x13 strip) at user's request; the cream loaf cat is gone. Swapped in Game, Final, app/bdap.html, reference assets and Sprite Drafts.
- Handoff: PROMPTS.md now ends with a content-only update prompt (copy app/bdap.html over src/bdap.html, touch nothing else, launch once, report). Use this pattern for every future update.
- Pinboard: real photos added (assets/photo1-4.png, resized to 320px long side from uploads: trail 3:4, dinner 3:4, beach street 4:3, fair ~0.84). Polaroid frames are now CSS (cream #FFF8EC, 2px plum outline, thicker bottom) sized per photo aspect, replacing polaroid.png / polaroid_tall.png and the pastel tints. Thumbs fit 120x104, centered on the old slot centers; zoom fits 230x236, centered. Captions (guessed from the letter): "nature things", "reviewing food", "the beach", "the fair". Export (bdap Final + app/bdap.html) NOT yet re-made with photos.
- Polaroid popup (zoomed photo) is now 3:4 portrait to match iPhone photos. New asset assets/polaroid_tall.png (35x47) built from the user's polaroid.png by stretching only the plain side edges (corners + thick bottom kept). Shown 6x = 210x282, photo window 162x216 (3:4), caption top 248. Board thumbnails unchanged (still polaroid.png, 6:5 window). Photos for the game: crop to 3:4 portrait, ~648x864 is plenty.
- Prim art: user's own sprite (uploads/prim_frames.png, 7 frames 28x48: blink x2, idle x2, walk x3; drawn smaller than cyrus on purpose). Remapped into the existing 11-frame prim.png layout so no code changed: blink = user 0,1; idle = 2,3; walk = 5,6 (user frame 4 is the neutral pass and is dropped); jump x5 made by claude from her standing frame (same squash amounts as cyrus_jump: 4,2,4,1,2 rows). Swapped into Game, Final and app/bdap.html.
- Sprite Drafts page: replaced the old "girl placeholder" card with the current prim.png (all 11 frames, labeled, with what the user draws vs what claude makes) and added a "cat in game now" card showing the new cat.png (2 frames + breathing preview + palette).
- Cat redrawn from the user's reference (cream loaf cat, black outline, pink ears + blush, happy line eyes, little "w" mouth, tail up on the right). Same file/size/frames as before: assets/cat.png, 44x13, 2 frames of 22x13 (frame 2 = breathing, head dips 1px). Swapped into Game, Final (data URI) and re-bundled app/bdap.html.
- Prim plan agreed: user draws prim.png like cyrus.png (28x48 frames: stand, blink, idle x2, walk x2); Claude derives the 5 jump frames from her standing frame and remaps into the current 11-frame layout (blink x2, idle x2, walk x2, jump x5).
- Bug found in export: 8 sprites referenced from JS strings (cyrus_jump, cyrus, room [window snow mask], board_small, cake, envelope_small, heart_full, heart_empty) were NOT inlined by the bundler, so the Electron app would show them missing (e.g. no cyrus jump). Fix: Final now has every assets/*.png replaced by a PERCENT-ENCODED data URI (data:image/png,%89PNG...) before bundling. NOT base64: the ";base64" semicolon gets split by the inline-style compiler and breaks every CSS-background sprite (cyrus, cake, prim...). When re-making Final from Game, repeat this step.
- Handoff review: added a real-date switch without editing the bundle (`?realdate=1` in the URL turns forceBirthday/demoDate off unless the props say otherwise; same change in Game and Final). Added QA_CHECKLIST.md, the macOS askForMediaAccess note, an app icon slot, "still placeholder" (photos, Claude art, icon), "progress not saved" (intended), an update workflow, and a Shipping section in CLAUDE.md. Re-bundled app/bdap.html.
- Handoff switched to an EXACT copy (user: "everything exactly like what i see here"). `bdap Final.dc.html` = the game with the scaffolding stripped (no jump bar, no purple page, no frame shadow, black body), plus asset meta tags. Bundled offline into `design_handoff_bdap_game/app/bdap.html` (1.4MB). Claude Code just loads it in Electron (PROMPTS.md, 4 steps). After ANY future game change: re-make Final from Game (strip the same 3 things) and re-bundle.
- Fixed: the progress-heart pips used <img src="{{ p.src }}"> which fired a bad request on load. Now a div with a background image.
- Claude Code handoff made: `design_handoff_bdap_game/` (README.md, PROMPTS.md with 13 small build steps, NOTES.md, CLAUDE.md, reference/ = game file + support.js + assets). Re-copy NOTES.md into it if anything changes after this.
- Fix: pile overlapped the assembled text (the last letters of the letter sat on TOP of the pile, right under the text, and stayed there until the end). Pile order is now reversed: the first letters of the letter sit on top of the pile (and drop last), the last letters at the bottom. Unscrambling now eats the pile from the top down, away from the text.
- Letter slowed again. Drop: gravity .5 → .32, max 14 → 10, one letter every 5 → 9ms (~8s pile). Unscramble: each letter 2600 → 3400ms, stagger min(40, 7000/n) → min(60, 16000/n) (~19s total). Camera follow offset 1300 → 1700ms to match.
- Unscramble camera: the letter view now FOLLOWS the line being written. Each frame it targets the letter that is landing right now (index = (t − 1300ms) / stagger) and keeps its line ~42% down the view, eased 5% per frame. Replaces the old fixed scroll-to-top.
- Letter scramble/unscramble slowed (user: "way too fast"). Drop: gravity .9 → .5, max speed 22 → 14, one letter every 2.4 → 5ms (~4.5s for the whole pile). Unscramble: each letter 1500 → 2600ms, stagger min(40, 3600/n) → min(40, 7000/n) (~10s total), auto-scroll to top 2.6 → 6s.
- REAL LETTER TEXT from the user (verbatim, capitals and punctuation kept — overrides the lowercase rule for the letter only).
- Letter is ONE tall scrollable sheet (pagination tried and removed — user found it buggy). Paper = flat #F4D29C with 4px black border (matches paper.png), inside a scroll box 320x420 (shown at .86) with a thin scrollbar (scrollbar-width: thin, #B8875A thumb).
  - Text: Indie Flower 17px, auto word-wrap at 244px, line 23px, 12px paragraph gap; "love, Prim" right-aligned. Sheet height = text height + room for the pile.
  - Drop: opens scrolled to the BOTTOM. No collision physics anymore (it overlapped). Each letter gets its own slot in a tall stack: 24 columns, 11px cells, rows build upward from the bottom, every other row offset half a cell, columns shuffled per row, ±1.25px jitter and a random tilt, so letters never overlap. Letters drop fast (gravity .9/frame, max 22) one after another every 2.4ms, with a small bounce and a throttled thud. User can scroll up through the empty sheet.
  - Unscramble: letters hop up and fly to their spots while the sheet auto-scrolls to the top over 2.6s. Stagger = min(40ms, 3600ms / letters).
  - Done → sheet trims to the text height (no empty paper below). letterAllDone (heart progress on close). "↺ scramble" re-drops. Reopening keeps the assembled letter, scrolled to the top.
- Letter font FINAL: Indie Flower 21px (user pick). Zoomed polaroid captions also switched from Gaegu to Indie Flower 24px so the handwriting matches. Removed unused font loads (Press Start 2P, Pixelify Sans, Gaegu, VT323). Removed Shadows Into Light, the `letterFont` prop and the "letter: shadows/indie" test buttons.
- Inside walking a bit faster: `SPD_IN = 5.3` px/tick inside (outside stays `SPD = 4`). Inside sprites are drawn 4x vs 3x outside, so this is the SAME speed in art pixels (~1.33 art px/tick) — characters still all walk at one speed. Prim follows at the same speed.
- Unscramble: letters no longer fly so high — apex 45–90px above (was 150–260), sideways drift ±35px (was ±60). Spin + bouncy landing kept.
- Outside: the cabin's yellow hover outline now draws UNDER cyrus (outline z 1, prim z 2, cyrus z 3, front trees z 4).
- Made Letter Fonts.dc.html with handwriting font options for the letter.
- Buttons tighter: inner padding 7/15/9 and 7/17/9 → 4px 10px 6px; dialog buttons 8/18/10 → 5px 12px 7px (less empty space around the text). Popup ✕ unchanged (fixed 28px square).
- Font: user picked DotGothic16 (Font Options 1b). Replaced VT323 and Press Start 2P everywhere in the game (terminal intro/outro, tip text, captions, cake/letter tips, dialog, buttons, ✕). Letter stays Gaegu.
- Pinboard slower again: board pop 900 → 1400ms, photo zoom 900 → 1500ms, dim 700 → 1100ms.
- Envelope → letter slower: frames 200 → 300ms, envelope sink 600 → 1000ms, paper rise + flash 900 → 1500ms, pause before paper 260 → 450ms.
- Unscramble redone, more aggressive: each letter shoots up high with a spin, then falls into place with a bounce (was a gentle arc).
- Big heart: permanent yellow pixel outline.
- Font: Pixelify Sans replaced by Press Start 2P everywhere it was used (buttons, ✕, small UI). 14px → 9px, 16px → 12px.
- Bug: clicking prim a second time sometimes showed no heart (the bubble stayed mounted so its animation didn't replay). Now the bubble is cleared and re-added on every click.
- New: clicking prim OUTSIDE → annoyed squiggle bubble (`assets/squiggle_bubble.png`, placeholder) instead of hearts.
- New: going inside from outside in prim mode, prim rushes to the door first (7px/tick) and disappears in; cyrus follows.
- Walk speed unified: everyone walks at 4px/tick everywhere (was 3/6/8/9/7 depending on the case). Only prim's rush to the door is faster.
- Open: user wrote "when prim appears." on its own — unclear what it refers to; asked.
- Outside tip text "click the cabin to go inside" now waits until cyrus finishes walking into the frame (also held while he walks to the door), then types on ~0.7s later.
- Corrected the notes: `cyrus_jump.png` is a Claude-made placeholder (edited from the user's standing frame), not user-drawn.
- Full audit: rewrote "Current spec" to match the game exactly (assets + frame layouts, modes, flow, timings, tip-text stages, end confirm, test bar). Updated CLAUDE.md.

### 2026-11-10
- Slowed: quest-item zoom on click (cake/envelope/board) 460 → 800ms; small → big envelope pop 320 → 650ms; cat breathing 900 → 1600ms per frame; letter unscramble 1000ms/28ms stagger → 1600ms/45ms; walk-cycle frames (cyrus + prim) 150 → 240ms; pinboard popup + photo zoom pop 320 → 900ms (photo dim fades in 700ms); heart merge 1.5 → 2.6s, burst 0.9 → 1.5s, big heart pop 520 → 800ms.
- Bug fix: "click the cake to start the party...." now shows exactly once in the whole app (first time in the dim room). Never again after it plays once or after the cake is opened (`cakeTipDone`, `cakeSeen`).
- Cake progress counts as soon as the candle is blown (`done.cake` set in doBlow). Relighting/re-blowing never removes it.
- Prim mode: after prim's arrival + jump, the game no longer auto-goes to the ending. Cyrus is free (inside/outside, all items, cat, plant, prim). The bottom-right arrow opens an "end the party?" popup (cream dialog, wood "not yet" / red "end it ♥"). "end it" fades to the ending terminal; "not yet" or clicking outside closes it.
- Walk to the cabin door (outside, after clicking the house) also half speed: 3px per tick (duration = distance/3 × 60ms, min 600ms), matching the walk-in.
- Walk-in from the left edge slowed to half speed (6 → 3px per tick) for both the inside entry and the first outside arrival. Normal walking (arrows, walking to items/door) unchanged.
- Screen transition (outside ⇄ inside fade) slowed: fade 360ms/4 steps → 800ms/8 steps, black hold 60 → 250ms, screen swap at 850ms. Also removed a stray offset (left -34px, top 73px) on the fade overlay that kept it from covering the whole square.
- Walk targets: cake → cyrus x 78 (left of cake), envelope → x 232 (left of envelope) so he no longer stands on top of them.
- Envelope: opening frames faster (290→200ms). New transition: after the last frame the envelope sinks + fades (600ms) while the paper rises out of it, grows past full size and settles (900ms, overshoot) with a warm flash + two-note chime, then the letter popup takes over seamlessly. The envelope animation now plays EVERY time; the scrambled/unscrambled state is kept in `state.letterPhase` ('drop' | 'assemble' | 'done') and the letter opens in that state after the envelope.
- Letter: "unscramble" button replaced by tip-style text "click to unscramble" (types on 90ms/char, bottom). "close" button removed — ✕ in the top-right instead. "↺ scramble" stays once assembled.
- ✕ close buttons added to the envelope, letter and pinboard popups (same as cake).
- "one more thing" text removed. At 3/3 the progress hearts pulse + glow (staggered) and the tip says "click the hearts!". Clicking them: hearts arc up to the center, spiral in and merge (1.5s, custom JS easing — no library needed, keeps the Electron app offline), then a big heart pops in with a burst of 8 mini hearts + chime; tip "click the big heart!". Clicking the big heart starts the prim cutscene. State: `mergeAt`, `bigGone`. In prim mode the bare right arrow (bottom-right) still goes to the ending.
- Cake popup "make a wish, then blow!" typing slowed 45 → 110ms per character (~2.5s for the whole line).
- Cake popup layout change: "make a wish, then blow!" moved out of the camera frame to the bottom (top 444) in tip-text style (VT323 24px, cream + plum outline); types on (45ms/char) starting 1.8s after open (after the open animation), stays — no fade for now; hides once blown. Progress bar shorter (220→150px, centered at 416). "blow it out" fallback now appears (still 8s) to the RIGHT of the bar (left 50%+88px), bar doesn't move.
- Cake popup spacing: cake 244→228 (plate ends ~404), glow 212→196, bar 414→416 (~12px gap under plate), "blow it out" 430→440 (~12px gap under bar, ends ~470).
- Cake popup: everything shifted up for breathing room at the bottom — frame top 50→36, hat 62→48, cake 262→244, candle glow 230→212, progress bar 434→414, "blow it out" 450→430 (ends ~460, ~20px margin), ✕ top 8→4.
- "blow it out" fallback now appears 8s after the cake popup opens in all cases (was 7s with a camera, 2.2s without — so in previews with no camera it was showing almost right away).
- "blow it out" fallback moved to bottom-center, directly under the progress bar: top 450, scaled .82 (~30px tall, ends ~480 minus margin). Progress bar stays at 434 (no nudge) so it doesn't overlap the cake plate.
- Cake popup: "blow it out" fallback button hidden at first so the user tries blowing. Appears (fade in) after 7s of the popup being open while the candle is still lit, or after 2.2s if there's no camera/mic. Lives at the top-left strip above the frame (mirrors the ✕ at top-right). Progress bar is now alone and centered under the frame, wider (150→220px). Relight/continue still show after blowing.
- Cake popup open animation slowed again ~25%: frame 1550ms, TV-on 1850ms, cake 1650ms, hat 2150ms, controls 2050ms.
- Cake popup open animation slowed ~35%: frame expand 900→1250ms, TV-on 1100→1500ms, cake rise 1000→1350ms, hat drop 1300→1750ms, controls 1200→1650ms.
- Dim room (before first blow): cyrus is no longer dimmed — full brightness like the cake and party lights (removed roomDim filter from his sprite).
- Outside, first arrival (from the intro): cyrus starts off-screen left (x -84) and walks in to his spot (x 28) using the outGoal walk, like the inside entry. Coming out of the cabin still starts at the door.
- Heart bubble from cyrus now appears EVERY time a quest-item popup closes (cake / letter / board), in both solo and prim mode — before it only fired the first time an item was completed, so replays/prim mode showed none. Cat keeps its own heart on every click in both modes.
- Pinboard counts as done (1 heart of progress + bubble) as soon as it's opened and closed, no matter how many photos were viewed (was: all 4 photos).
- Enter/exit clarified by user: outside → click house → walk to door at normal walk speed (6px/tick; duration now computed from distance instead of fixed 1300ms) → fade → inside, cyrus (and prim behind him) walk in from off-screen left and stop on the left (cyrus x 40 solo / 140 with prim). Same as the first entry. Bug guards: items/cat/plant can't be clicked during the enter/exit walk or fade (was interrupting the entry walk); clicking the house clears any pending walk goals.
- Heart bubbles slower: 2400ms (was 1300), 12 steps, for cyrus/prim/cat.
- Outside: front trees layer (house_trees_front.png) now z-index 4, above both cyrus and prim (prim had z-index 2 and was drawing over the tree). Prim still clickable where not covered.
- Outside hover outline: removed stray yellow bits around the house windows from house_outline.png (kept only the silhouette).
- Heart bubbles for cyrus + prim inside now pop from the top-right of their heads (x + 80, top 218).
- Inside: the left "go outside" pixel arrow (bottom-left) is now always visible whenever no popup/zoom/cutscene/exit walk is running (was only shown after 3/3).
- Cat moved onto the window sill (right of the cactus): left 378, top 146, z-index 5 — above the floor band so cyrus/prim can never cover it. Heart + z moved with it. Clicking cat walks cyrus to x 300 (under the window), facing right.
- Captions (cat / cactus / window / prim etc.) moved to the same spot as the tip text (bottom 60px → 10px). Font, size, color, outline and fade already matched the tip text.
- Intro/ending terminal redesigned light + cozy (user: old one too dark, didn't fit the assets): warm peach wall (#F6DCCB) with faint white 8px checkerboard + pink scalloped trim at top; a retro desktop window (4px plum #4A2230 notched frame, hard 8px offset shadow) with pink pinstriped title bar "bdap.exe" + three decorative buttons (_ □ x); cream screen (#FFF7EE) with plum VT323 text, pink block caret, very faint scanlines. "click anywhere…" hint in dusty rose under the window. Matches Birthday Pixel Kit (WindowFrame, cream→pink, no dark backgrounds).
- "Quest items" = cake, board, letter (user's term). Clicking one: cyrus walks over, then the item zooms (clone of its room sprite flies to screen center and scales up 2–5x over 460ms with a little squash + brighten, room dims), then its popup opens with its own open animation. Rising whoosh sfx. Logic: `zoomThen(key, fn)`, state `zoomItem`.
- Confetti: when the candle is blown out (mic or button), 450ms later (after the smoke puff) pixel confetti bursts up from the cake + side cannons from both bottom corners + a short rain from the top, on a canvas over the whole cake popup. 2px-snapped squares/strips that flip as they fall, 8 pastel colors (pinks, gold, mint, blue, peach, cream, lilac). Tiny sparkle sfx. Re-triggers after relight + blow again.
- Cat nudged 24px left (left 80 → 56); heart, z and cyrus walk-to target moved with it.
- Arrows: new pixel-art arrow sprite assets/arrow.png (8x13, dark plum outline, cream fill, light top edge, tan shade), shown 3x (24x39) to match the 4x-ish asset scale. Right arrow ("one more thing") moved to bottom-right corner (hearts are hidden by then); left arrow (outside) uses same sprite flipped, bottom-left. Both keep the nudge loop.
- Moved cat to left of the table, behind/under the characters (user drawing): left 80, top 262; heart + z moved with it. Cyrus/prim draw on top of the cat (overlap allowed now), CX_MAX back to 368. Clicking cat walks cyrus to x 60.
- Cake popup open animation: frame expands from a thin line near the cake (squash → stretch overshoot → settle, 900ms); webcam "powers on" like an old TV (bright line opens vertically, then image flashes from overexposed to normal in 8 steps); cake rises in with bounce; party hat drops onto the frame and wobbles; controls slide up last.
- Progress hearts: added explicit `state.progress` (0–3, kept in sync with `state.done` = {cake, letter, board} each tick); pips render from `progress`. Redrew heart_empty.png as a hollow outline (light mauve edge, dark see-through center) so 0/3 clearly reads as empty — the old empty heart was a solid muted pink that looked filled in the dim room.
- Moved cat up to the right of the table (user drawing): left 386, top 282 (was 384/392); heart + z moved with it. Cyrus still stops at x 290 when walking to it.
- Added test buttons "dim (unblown)" (inside, candle never blown, room dimmed, only cake clickable) and "lit (blown)" (inside, cake done, room at normal brightness, other items unlocked, 1/3 progress).
- Tip text (user's name for the quest/hint line): moved lower (bottom 60px → 10px) so it never covers cyrus. Typewriter only on its first appearance; later reminders appear instantly at full text, hold, then fade.
- Added "prim mode" test button: skips to after the prim cutscene (all items done, prim following cyrus in the room).
- Slowed letter physics (gentler gravity/terminal speed, slower assemble + stagger) and envelope opening a little (220→290ms/frame).
- Date label ("nov 12") now computed from today's date; `demoDate` prop pins it to nov 12 for the demo. Wrote candle-blow logic notes for the Claude Code rebuild.
- Cake popup: removed "happy birthday cyrus!" caption after the candle is blown (caption empty once blown; "make a wish, then blow!" still shows while lit).
- Removed the "no camera, use the button!" message in the cake popup (no-camera state now shows nothing; "turning on your camera…" still shows while asking).
- Cake popup: moved ✕ out of the camera frame to the top-right strip above it; frame shortened (top 16→50, h 322→288), hat moved down 28px to stay on the frame's top edge.
- Unified "quest" text: cabin / cake / view N more items share identical font, size, typewriter + slow fade, and reappear every ~13s until done. Tracks 1/3 vs 2/3 ("two more" vs "one more").
- Prim follow: gap +1 art px (inside 96→100, outside 72→75) and ~300ms start/stop delay via breadcrumb position history (researched: EarthBound/classic RPG party trails).
- "one more thing" arrow moved to bottom-center so it no longer overlaps/steals clicks from the cat.
- Replaced "◀ outside" and "one more thing ▶" plank buttons with bare clickable pixel arrows (no button chrome); "one more thing" kept as small terminal-font label beside the right arrow.
- Defined solo vs prim mode for outside spawn: start of game = cyrus at left; solo exit = cyrus at door; prim exit = prim at door, cyrus to her right. Removed the auto walk-out to the right after exiting.
- "click to open" under envelope: switched from system font to VT323 terminal style (28px, cream with dark pixel outline + pink glow), matching captions/tooltip.
- Prim now always follows cyrus (left of him), never overlaps; walks with him in/out of the cabin.
- Moved cyrus & prim up 24px; moved cat to floor under window (bottom-right); CX_MAX back to 290.
- Exiting the cabin: characters appear at the house door and walk out right.
- Clicking prim → both heart bubbles, no caption.
- Guide captions smaller (24px), no blink, slow fade.
- Room never re-dims after the initial dark intro.
- Test button bar moved above the window, smaller/faint.
- "◀ outside" makes cyrus walk off-screen left before fading.
- "click to open" → default system font, removed ✦ symbols.
- Window hover outline traced from the actual window art (curtain rod bulge, rounded corners).
- Cake popup redesigned: large pink pixel-frame rectangle; cake-first gating; "click the cake to start the party...." and "view two more items to proceed" captions.
- Prim cutscene + outro replay; prim click caption (later removed).
- Cat/plant/window captions; cyrus walks to objects before interacting.
- Notes file created (earlier history reconstructed from memory, less detailed).

### Earlier (summary)
- Explored many styles; user picked "farm sim" pixel style (Stardew/Omori inspired), snowy cabin story.
- Built sprite drafts page with sizes; user switched to 120x120 scene scale; photo book idea reverted to pinboard.
- User supplied art: house, room, envelope (small + open strip), party hat, cake frames, lights, boards, polaroid, heart bubble, paper, cyrus frames.
