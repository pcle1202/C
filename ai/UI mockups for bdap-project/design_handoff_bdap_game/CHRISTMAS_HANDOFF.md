# bdap ch.2 christmas — handoff

> **New to this project (Claude Code)? Read `START_HERE_CH2.md` first.**

> **RULE: every change to ch.2 (code, assets, copy, timing, mockup decisions) gets written into this handoff in the same turn it is made. This file must never be behind the game. Read it first for context at the start of every chat.**


Living handoff for chapter 2. Source of truth for the game is `bdap Christmas.dc.html` in the design project; this file mirrors its current behavior so it can be pasted into Claude Code later. Claude (design side) updates this after every change. Full changelog stays in `NOTES.md`.

Last updated: 2026-12-08 (z)

## CURRENT STATE (authoritative snapshot, 2026-12-08 (z)) — read this first
Everything below this section is the original spec plus dated change entries, kept as history. **Where anything below conflicts with this section, this section wins.** New chats: read this section, then `NOTES.md` changelog top entries, then `Script Lines.dc.html` for copy.

### Files
- Game: `bdap Christmas.dc.html` (ch.2, boot has chapter select). Ch.1 `bdap Game.dc.html` is done, never change it.
- Reference pages: `Script Lines.dc.html` (all player-facing copy, ch.2 + ch.1; keep in sync whenever copy changes), `Christmas Sprites.dc.html` (every ch.2 sprite), `Room Layout Options.dc.html` (1a vs 1b; 1b chosen), `Fire Warmed Up.dc.html` (fire popup mock history; 2a chosen, turns 3–4 cabin frost rejected), `Ornament Ideas.dc.html` (16 ornament ideas; 7 adopted), `Cocoa Recipe.dc.html` (approved recipe-note draft), `Tree Options.dc.html` (tree game options; C "unwrap presents" + aiming chosen).
- `scraps/` holds backups of replaced placeholders (*_v1_backup.png) and previews; not used by the game.

### Constants (logic class)
SPD 4 (outside), SPD_IN 5.3 (inside), PRIM_RUSH 7 (prim to the door only), PGAP 100 inside / OGAP 75 outside (prim always left of cyrus), DELAY 5 ticks follow trail, FIRE_MIN 40, FIRE_STEP 12.5 (8 clicks), ORN_MIN 5, ORN_N 60, COCOA_MIN .55, COCOA_MAX .80, CREAM_VOL 10, CREAM_MIN .07, CREAM_MAX .22, MILK_MAX 75, LIQ_MAX 85, PREP ['cocoa','fire','tree','cat','plant'], quest-tip loop QHOLD 2200 / QFADE 1800 / QGAP 8000.

### Cabin room (inside, 480x480, room.png at 4x)
- Layout 1b: **tree left, fireplace right** (next to the window).
- Back → front: room.png, window-snow canvas, fireplace container (120,128) 144x128 with fireplace.png 36x64 at 4x (img top −128, h256, chimney reaches the ceiling) + stockings (16,12)/(96,12) 32x44 + fireplace_logs.png then fire canvas 18x18 on top (36,44, 72x72, FMASK clip), xmas_lights z1 (over the chimney), tree z2 = user's full tree.png?v=2 32x73 at 4x 128x292 at (4,20) (trunk never trimmed, trunk solid dark 59,23,37) with room ornaments 28px at ((x−3)*4,(y−3)*4), gifts z2 (40px, gifts.png?v=2 at 2x), mug (265,262) 44x36, succulent img (296,120) 48x72, cat z1 (378,146) 88x52 + cat_hat when done, prim z2, cyrus z2 (top 220, 112x224).
- Present pile: always 6, never grows. giftPos first six [[0,276,0],[38,278,2],[76,276,1],[114,278,0],[18,244,1],[84,246,2]] (later = on top).
- Room succulent sprite: plant_wilt.png (old pot, brown 116,82,50 leaves) → plant_xmas_wilt.png (repotted, unwatered) → plant_xmas.png (done).
- Walk-to targets before a popup opens (cx, face): cocoa [170, 1], fire [250, −1], tree [120, −1], plant [200, 1], cat [296, 1]. Sparkle hints on unfinished items: fire (244,118), tree (108,24), cocoa (300,248), cat (420,128), plant (334,104).
- All sprite sheets preloaded/decoded on mount (fixes the cyrus flash when prim arrives).

### Flow + copy (exact strings live in Script Lines.dc.html)
- Boot: "> initializing... / > hello {name}! / > pick a chapter:" → [1] birthday [2] christmas → story "> loading chapter 2... / > prim is out of town right now... / > prepare the cabin before / she comes back!" (before december: "> it's not december yet... / > come back in december :)") → click to start → cabin.
- Act 1 (prim away): tip "get the cabin ready!" until the first item is opened. Door (← bottom-left) hover "go outside"; click → "not yet... let's wait for prim to get back". Snow pile outside unreachable without prim ("let's wait for prim..."). When all 5 pass prim's check, the cabin tip becomes "click done to welcome prim home" (typewriter, then fade loop). No auto arrival. done! (bottom-right) → "ready to welcome prim home?" (not yet / yes) → "...is that the door?" → prim enters from the LEFT, both jump, heart bubbles, caption "prim is home".
- Act 2: 5 hearts bottom-right. Tip "show prim your christmas spirits!" until her first verdict, never again. Clicking an item = prim judges it (heart bubble + line, a heart fills) or squiggle + fail line; the cabin tip then shows the fix reminder and the next click reopens that minigame.
  - Verdicts: cocoa ok "prim loves the cocoa!"; empty "the mug is empty... prim could drink some hot cocoa..."; unstirred "it's all lumpy... go stir the cocoa!"; low choc "not enough chocolate... go remake the cocoa!"; high choc "too bitter... go remake the cocoa!"; low cream "needs more whipped cream... go add some!"; high cream "too much cream... go remake the cocoa!". Fire ok "prim feels warm!", fail "prim is cold... go add more fire!". Tree ok "prim loves the tree!", fail "so empty... go hang more ornaments!". Cat ok "catto is festive!", fail "catto looks cold... go give it a hat!". Succulent ok "the succulent looks healthy", fail (not repotted OR not watered) "the succulent is dead... go revive it!". Snowman "the best snowman ever!".
  - Fix reminders (cabin tip, no "go", no "!"): "remake the cocoa", "add more fire to the fireplace", "hang more ornaments on the tree", "put a hat on the cat", "water the succulent", "put the succulent in a christmas pot".
  - 5/5: hearts pulse, "click the hearts!" → "prim feels all the christmas spirit!" → tip "hang around, build a snowman, or end the party" (snowman built: "hang around, or end the party"). End arrow "end the party" → "end the party?" → ending terminal "> ...and that's the end! / > merry christmas, {name} / > replay? y/n".
- Clicking prim: inside → heart on both; outside → squiggle on prim (annoyed, ch.1 rule).
- Outside: prim follows with the breadcrumb delay; snowman pile + built snowman z1 so characters walk in front; tips "build a snowman with prim!", "click the cabin to go inside".

### Popups (shared)
- Dimmed room rgba(14,9,24,.86), ch.1 ✕ (28px, right 16 / top 4), ch.1 button frames, reset/empty bottom-left 14px in, done bottom-right.
- Pop-in: scale from 0 with overshoot 1000ms cubic-bezier(.34,1.56,.64,1), staggered ~1300ms; typewriter 60ms/char. Slow pacing everywhere.
- **completion big text**: 28px gold #FFE38A, 3px dark outline, tadaTxt pop. Cocoa "delicious hot cocoa!", fire "all warmed up!", tree "spectacular christmas tree!", succulent "succulent revived!", cat "festive catto!". No "click anywhere to continue" under any of these; clicking anywhere closes.
- **tada done!** (user's name for it): finished item pans to the centre then the tada wiggle. Used by cocoa and tree.

### Hot cocoa
- Recipe note left (ch.1 letter paper, Indie Flower): title "hot cocoa", "milk, chocolate, whipped cream", steps "add milk / add chocolate / stir / add whipped cream on top" (✓ + strike when true, red → on the current one), live milk/chocolate/cream % bar, "prim's notes" (last 3, no "!"): "perfect (m/c/k)", "lumpy", "not enough chocolate (chocolate x%)", "too bitter (chocolate x%)", "needs more cream (cream x%)", "too much cream (cream x%)"; empty mug adds no note.
- All ingredients usable at once: hold milk to pour (cap 75%, liquid 85%), click chocolate (+8 per chunk), drag the spoon copy left/right over the mug to stir (rest spoon greys out while held), click cream (max 3). Bottom tip "follow the recipe" ("that's enough milk!" at the cap). ↺ empty bottom-left, done ▶ bottom-right → tada → "delicious hot cocoa!".
- Prim ok = stirred ≥ .6, choco/(milk+choco) .55–.80 (ideal 1:2), cream share .07–.22 (ideal .5 part ≈ 1–2 squirts).

### Fireplace popup
- Container left 46 (96 when full), top 144, 288x256; fireplace.png 8x (img top −256, h512); stockings (32,24)/(192,24) 64x88; logs then fire canvas on top (72,88, 144x144). Match at (374,224), toss from top 234. No warm glow (removed on purpose, do not add it back).
- Click the fireplace = +12.5% (match toss 460ms first). Match click does nothing; no put-out. Tip "click the fireplace to add more fire" (top 424, after 2.6s) until 100%, then "all warmed up!" (418px), fireplace slides to centre, match removed.
- Snowflake frame: FLAKES = 66 [size, x, y, melt] from snowflakes.png (31/21/13/7 px at 4x), hand-scattered with extra clusters in all four corners. They may overlap the chimney; the main fireplace stays mostly clear. Melt points are spread (not nearest-first) over the 8 clicks. No snowflakes on the cabin screen.

### Christmas tree popup
- Tree.png 5x at TREE {l:50,t:35,s:5}; presents 60px (3x) pile 3-2-1 PRES [[284,340,0],[344,340,1],[404,340,2],[314,290,2],[374,290,0],[344,240,1]], shot top first (RANK [5,3,4,0,1,2]); every batch drops in (presDropA/B, first batch waits 1300ms).
- Hold a present to aim (dotted arc), release to shoot a random ornament (14 kinds, ornaments.png 98x7, 35px in popup). Landing snaps to the nearest hang spot within 3.5 tree px in the same tier (TIERS rows [0–13],[14–25],[26–38],[39–55]; trunk never), foliage only, ≥5px apart; else it falls and fades.
- Tips: "hold and drag to aim" → "release to shoot" (first time only), "select another present" after idle.
- After 6 presents: done! bottom-right. When a batch runs out: "add more ornaments?" with [yes!] and red [done!] side by side (corner done! hidden meanwhile). yes! drops 6 more. ↺ reset bottom-left. done → tada → "spectacular christmas tree!".

### Cat popup
- Cat pops, santa hat ~0.9s later; tip "put the hat on catto"; drag hat onto head → "festive catto!".

### Succulent popup
- Wilted succulent (brown) in old pot, then christmas pot. Tips "revive the succulent" → "drag the succulent into the christmas pot" (drag ghost stays brown). After repot the watering can pops in; tip "click and hold the succulent to add water" (hold plant or pot, not the can); leaves fade brown → green; "succulent revived!".

### Snowman popup (outside, optional)
- Picker: snowballs (big/mid/small), face (eyes, carrot, smile), hats (top hat, santa hat — swap; earmuffs; holly needs a hat), extras (scarf, buttons, arms, mittens, broom; mittens/broom force arms). Parts drop in with dropin bounce. ↺ reset bottom-left, done ▶ bottom-right. Built snowman stands left of the cabin.

### Assets in use (assets/xmas/)
cyrus_xmas, cyrus_jump_xmas, prim_xmas, xmas_lights, house_xmas, fireplace (user art, 36x64), fireplace_logs (cut from it), stockings (user art + green recolor, 16x11), tree (user art 32x73, trunk darkened), gifts (user art 60x20: red/green/blue, outlines = darker shade of each box), ornaments (98x7, 14 frames, placeholder), mug, milk, choco, cream, spoon, match, snowflakes, cat_hat, hat_small, pot_old, pot_xmas, cactus_top, cactus_wilt, plant_wilt, plant_xmas, plant_xmas_wilt, can, snow_* (snowman parts), snow_pile, wreath. Unused/legacy: tree_room.png (trimmed trunk, retired), ornament_ideas.png (mock), mock_mug_*.png (mocks).
User-drawn so far: fireplace, stocking, gift, christmas tree. Everything else is Claude placeholder art.

### Open items
- User said they will rework the hot cocoa art later.
- Festive-decor ideas were suggested (garland, treetop star, window candles, mistletoe, plaid rug, twinkling tree lights, window frost, chimney smoke outside, cookies for santa, advent calendar, gift for prim). None chosen yet.
- Strip the test bar + purple page background for the final build; re-export to the Electron app (`src/bdap.html`, never hand-edit).


## Rules carried over from ch.1
- One 480x480 square, 120x120 art at 4x, pixel-perfect (`image-rendering: pixelated`).
- Fonts: DotGothic16 for everything, Indie Flower only for letters.
- Copy: all lowercase, short, warm, no emoji. Recipient name is the `name` prop (default "cyrus").
- One walk speed `SPD` for everyone; prim always stays to the LEFT of cyrus (gap `PGAP` inside, `OGAP` outside; cyrus can't walk left of the gap).
- Prim follows with ch.1's breadcrumb delay: cyrus's x is pushed onto a trail every tick and prim targets the value from `DELAY` = 5 ticks ago (clamped so she never passes lead − gap). She starts and stops walking a beat after him. Trail resets on screen change or when she isn't in `follow`.
- No birthday items (cake, party lights, party hat) in ch.2.
- Test bar (boot, story, inside, prim home, all happy, cocoa, fire, tree, cat, succulent, snowman, ending) is scaffolding; strip for the final build.
- Hover on anything clickable = yellow 4px pixel outline (4 drop-shadows, #FFE38A). Prim has it too.
- Tip text (bottom line) and all popup instructions are typed out (typewriter, ~35–45ms/char).

## Story
prim is out of town. cyrus gets the cabin ready before she comes back. when she's home she checks each thing; if she doesn't like it, cyrus is told to go fix it. 5/5 hearts = christmas spirit. then hang around, build a snowman, or end the party.

## Flow
1. **Boot** → chapter select → story terminal → "click to start" → fades straight into the cabin (no outside intro).
2. **Act 1, cyrus alone (inside only).**
   - Tip "get the cabin ready!" shows only until the first quest item is opened, never again.
   - The ← arrow (bottom-left) shows "go outside" on hover; clicking before prim is home types "not yet... let's wait for prim to get back". Cyrus can never be outside alone.
   - 5 optional quests: cocoa, fire, tree, cat, cactus. Nothing is required.
   - "done!" button (bottom-right) → confirm dialog "ready to welcome prim home?" (no / yes). Yes → "...is that the door?" → prim walks in from the left, both jump.
3. **Act 2, prim home.**
   - 5 empty hearts appear bottom-right (only now, never in act 1).
   - Tip "show prim your christmas spirits!" shows until prim's first verdict, then never again.
   - Clicking a quest item = cyrus shows it to prim. Happy → heart bubble + line, a heart fills. Unhappy → squiggle bubble + a line that says what to fix, the tip repeats the fix ("go add more fire to the fireplace!" etc.), and the next click on that item reopens its minigame.
   - At 5/5 the hearts pulse; tip "click the hearts!". Click → both jump, hearts, "prim feels all the christmas spirit!". Hearts disappear.
   - Then the end-party arrow (bottom-right, nudging →, hover label "end the party") appears inside and outside, same as ch.1. Tip: "hang around, build a snowman, or end the party" (snowman done → "hang around, or end the party"). Arrow → "end the party?" (not yet / END!) → outro.
4. **Outside** (only with prim): snow pile left of the cabin opens the snowman builder (optional, not counted in hearts).

## Popups (all quest items)
- Dimmed room behind (rgba(14,9,24,.86)). ✕ is the ch.1 close button (28px, notched frame, right 16 / top 4), always visible. Any reset/empty button lives in the bottom-left corner (14px in). All buttons (done!, ↺, done ▶, confirm) use the ch.1 button frames.
- Popup tip text = ch.1 popup hint style: DotGothic16 19px, line-height 1.05, #FFE4B8, dark outline + pink glow.
- Every quest ends with "click anywhere to continue" (same style, ch.1 bob). It only appears once the player has been idle (no click/hold) for ~3s (2.5s on finish screens), disappears on the next click, and comes back after the next idle stretch; clicking anywhere works even before it shows. Cocoa/tree: after tada. Not shown on succulent or cat (their big line is enough). Fire: shown after the first strike; clicking anywhere except the match/fireplace closes.
- **Pop-up animation:** each element scales up from 0 with overshoot, 1000ms `cubic-bezier(.34,1.56,.64,1)`; the second element follows 1300ms later, the third ~1800ms. Typewriter 60ms/char; popup tips start ~2.4s after opening.
- **"tada" animation** (named by the user, reuse it): ingredients/UI disappear, the finished item pans to the centre (1.3s ease), then wiggles/scales to 1.08 (`tada` 1.2s). No text, no sparkles. Then "click anywhere to continue" at the bottom (idle rule). Click anywhere (after ~2.6s) closes the popup. Used by cocoa and tree.

### Hot cocoa (mug on the table)
- Layout: recipe note on the left (ch.1 letter paper: #F4D29C, 4px black border, Indie Flower, tilted -1.5deg, 200x360 at 14,26); mug on the right; milk, chocolate and cream above the mug; spoon resting at the right edge below the handle (456,286).
- Pops (all at once, staggered): note, mug (.7s), milk (1.3s), chocolate (1.7s), cream (2.1s), spoon (2.5s). Everything is usable right away, in any order.
- The note IS the instructions: "ingredients: milk, chocolate, whipped cream", "steps: 1) pour the milk 2) add chocolate 3) stir it in 4) whipped cream on top". A step gets a ✓ and is struck through as soon as it is true (milk > 0, chocolate > 0, stirred ≥ 60%, cream > 0); the red → points at the first unticked step. Bottom of the note: live milk / chocolate bar with percentages. No tip text on screen except "that's enough milk!".
  - Hold the milk carton to pour (as often as they like). Milk capped at 75%, liquid at 85%.
  - Click the chocolate: chunks arc in and splash (+8% each).
  - Stir: drag the spoon from its rest spot. While held, a copy follows the pointer and the rest spoon stays put, greyed out. Over the mug the spoon sits in the drink; dragging left/right stirs (colour blends). Release → copy disappears, rest spoon back to normal.
  - Whipped cream: click the can (up to 3 times). One swirl; each extra add makes its base taller, sprinkles on top.
- Milk and chocolate stay usable throughout. "↺ empty" bottom-left resets. done ▶ bottom-right appears once anything is in the mug.
- done ▶ → note/ingredients disappear, tada (mug centred, wiggle) → "hot cocoa" types at the bottom and floats to the top → "click anywhere to continue" (idle rule).
- Prim's secret ratio (hidden): chocolate is 30–60% of the liquid (milk + chocolate), it's stirred (stir ≥ 60%), AND whipped cream is 8–25% of the whole mug (each dollop = CREAM_VOL 10). Checked in that order. Lines: "the mug is empty..." / "it's all lumpy... go stir the cocoa!" / "too milky... go remake the cocoa!" / "way too sweet... go remake the cocoa!" / "no whipped cream? go add some!" / "too much cream... go remake the cocoa!" / "prim loves the cocoa!". Each verdict is also written under "prim's notes" on the recipe (last 3): red "too milky! (milk 63%)", "too sweet! (chocolate 70%)", "needs more cream! (cream 5%)", "too much cream! (cream 30%)", green "perfect! (55/36/9)".
- Recipe bar: three segments (milk #FFF8EC, chocolate #6A3A26, cream #F7B8C8), each as % of the whole mug, labelled milk / chocolate / cream underneath.

### Fireplace (implemented 2026-12-01 from mockup 2a)
- Popup: dimmed room, fireplace pops up (1000ms), match pops 1300ms later. No title.
- Snowflake frame: `snowflakes.png` 72x31 (huge 31 / large 21 / medium 13 / small 7, shown 4x), 73 flakes in FLAKES [size, x, y, melt]. Melt points are steps of 12.5%: flakes ranked inner → edge, split evenly over the 8 clicks. Each melts with opacity + scale .6 over 700ms. Bottom text strip (x60–420, y>396) has no flakes.
- Click the fireplace: match tosses in (460ms), then fire +12.5% (FIRE_STEP; 8 clicks to 100%). Clicking the match does nothing. No put-out.
- Tip "click the fireplace to add more fire" (typewriter, top 424px, after 2600ms) until 100%; then completion big text "all warmed up!" at 418px. Once lit, clicking outside the fireplace closes. Prim's line: FIRE_MIN 40%.

### Christmas tree
- No title, no counter, no memory captions, no done button.
- Tree pops first, then a stacked pile of 7 presents (4-2-1) on the right.
- Tip "hold the present to aim" → while holding "release to shoot", only until the first shot ever. After that no tip, except "select another present" after 4s idle while presents remain.
- Press and hold any present: a random ornament (any of 7, repeats allowed) hangs above the pile and a dotted projectile arc runs to the pointer; move to aim. Release → it flies along the arc spinning.
  - Lands on the tree (and not on top of another ornament) → sticks, squash + damped swing, sparkles, chime.
  - Misses → keeps falling, bounces once on the floor and fades away.
- Each shot uses up the top present (hits and misses alike); 7 presents = max 7 ornaments. When the last present is used and its ornament has landed or fallen → tada (tree pans to the centre).
- Reopening the tree returns one present per missing ornament. "↺ reset" clears the tree and restores all 7. Clicking a hung ornament makes it swing.
- Prim: happy at ≥5 ornaments; else "so empty... go hang more ornaments!".

### Cat
- Cat pops first (12x), the santa hat pops in ~0.9s later in the top-right.
- Tip "put the hat on catto" → drag the hat onto its head → big "festive catto!" (same style as "succulent revived!", no "click anywhere" hint; clicking anywhere closes).
- Prim: "catto is festive!" / "the cat looks cold... go give it a hat!".

### Succulent
- Old succulent (wilted, brown: `cactus_wilt.png`, clearly different from the orange old pot) in its old pot pops first (left), then the christmas pot (middle). No watering can yet.
- Tip: "revive the succulent" (~2.8s) → "drag the succulent into the christmas pot". Hovering the leafy part = yellow outline. The drag ghost is the wilted (brown) succulent. Drop on the christmas pot → it lands, old pot vanishes, both slide to the centre.
- Only now the watering can pops in (on the floor, right). Tip "click and hold the succulent to water it": hovering the succulent or its pot outlines the whole plant; holding either (not the can) lifts and tilts the can over the plant, drops fall, and the leaves cross-fade brown → green over ~2s of holding (hidden water %, no bar).
- Full → big "succulent revived!" (no "click anywhere" hint; clicking anywhere closes).
- Prim: "the succulent looks healthy!" / "that old pot... go repot the succulent!" / "the succulent is thirsty... go water it!".

### Snowman (outside, optional)
- Opens from the snow pile left of the cabin (only with prim). Title "build a snowman".
- Yard on the left (240x340), icon picker on the right (no boxes, 42px chips): 
  - snowballs: big / mid / small (click to stack 1–3, click the top one again to remove)
  - face: eyes, carrot, smile
  - hats: top hat, santa hat (the two swap), earmuffs, holly (a hat decoration: on the top-hat band or the santa-hat brim; disabled without a hat)
  - extras: scarf, buttons, arms, mittens (cover the twig fingers), broom (in the right hand). Mittens/broom switch arms on; removing arms removes them.
- Selected = yellow outline, unselected dimmed, disabled until there's a ball.
- Each new part drops from the top and bounces into place (`dropin` 720ms); fixed z-order broom < arms < balls < buttons < scarf < face < earmuffs < hats < holly < mittens.
- Snowman part offsets (canvas px, relative to the head/body ball): top hat head.top − 4, santa hat head.top − 3.5 (x +1), holly on the top-hat band (x +2, head.top − 3) or santa brim (x −2.5, head.top − .5), mittens arm centre ∓3 / −1.5 over the twig fingers, broom right hand (+3.5, +3.5). Tune these in `smParts` if the art changes.
- ↺ reset bottom-left, done ▶ bottom-right. The built snowman stands left of the cabin (4x); before that, a clickable snow pile.

## Pending mockups
- Cabin frost (turns 3–4 in `Fire Warmed Up.dc.html`): REJECTED. No snowflakes on the cabin screen; snowflakes only appear in the fireplace popup.
- `Christmas Sprites.dc.html`: reference page of every ch.2 sprite at canvas size.

## Changes 2026-12-02 (a)
- **Fireplace popup:** stockings on the zoomed mantel (stockings.png at 2x: 64x88 at 40,40 and 184,40, drawn over the fire canvas).
- **Tree:** presents come in batches of 7 (`pBatch`). After the last present of a batch is shot and nothing is flying: "add more ornaments?" with [yes!] [done!] on the right side. yes! → `pBatch+1`, `pGen+1`; new presents drop from above with `presDropA/presDropB` (alternating so the animation restarts; 1100ms, ease-in fall, squash 1.14/.84, bounce −22px then −5px; bottom row first, 150ms stagger; low thud sfx per landing). done! → tree slides to the middle + tada, completion big text "tree is up and ready!" at 424px after 2600ms; no "click anywhere to continue" (click still closes). ↺ reset stays visible during the prompt and re-drops a fresh 7. ORN_N cap 60. On reopen `pBatch = ceil(orns/7)`, `shots = orns`.
- **Ornament ideas:** `Ornament Ideas.dc.html`, `assets/xmas/ornament_ideas.png` 144x9 (16 frames 9x9): candy cane, gingerbread, snowflake, pinecone, pickle, heart, catto, cocoa mug, mini stocking, tiny present, light bulb, icicle, photo, succulent, mitten, wreath. Mock only; the tree uses 7x7 ornaments.png.
- **Succulent:** watering tip "click and hold the succulent to add water".
- **Cocoa:** bottom tip "follow the recipe" (typewriter, 3200ms delay); "that's enough milk!" at the milk cap; hidden once finished.
- **Auto prim home:** removed in 2026-12-02 (b), replaced by the "click done to welcome prim home" tip.
- **Prim click:** outside → squiggle bubble on prim (annoyed, ch.1 rule). Inside → heart on both.

## Changes 2026-12-02 (b)
- **Prim's acceptance criteria (verdict):** cocoa: stirred, choco/(milk+choco) .55–.80 (ideal 1 milk : 2 choco), cream share of total .07–.22 (ideal .5 part); fire ≥ 40% (FIRE_MIN, 4 of 8 clicks); tree ≥ 5 ornaments hanging (ORN_MIN); cat has the hat; succulent repotted and watered to 100%; snowman always loved.
- **Cocoa feedback:** low chocolate "not enough chocolate... go remake the cocoa!", high "too bitter... go remake the cocoa!", low cream "needs more whipped cream... go add some!", high cream "too much cream... go remake the cocoa!". Recipe note lines match.
- **Tree:** every batch of presents drops in with presDropA/B (first batch waits 1300ms for the tree popup). Shots snap to the nearest valid tree spot within 3.5 tree px (findSpot, min spacing 4.2) with a 5-tick ease; only shots with no spot fall. done! bottom-right whenever ≥7 presents used; "add more ornaments?" + yes! when a batch runs out. Finish text "spectacular christmas tree!".
- **Ornaments:** ornaments.png = 14 frames 7x7 (98x7): red, gold, blue, pink balls, candy cane, bell, star, snowflake, mini stocking, heart, catto, wreath, gingerbread, tiny present. Shown at 7x in the popup (686x49 sheet) and 4x in the room (392x28).
- **Welcome prim:** no auto arrival. When everything passes and prim is away, cabin tip "click done to welcome prim home" (quest-tip loop: typewriter once, then periodic fade).
- **Room succulent:** plant_wilt.png → plant_xmas_wilt.png (after repot) → plant_xmas.png (after watering). Wilt brown = 116,82,50 (same as cactus_wilt.png).

## Changes 2026-12-03 (a)
- **Fire popup at 100%:** once the last match toss lands, the fireplace slides to center (left 46 → 96px, 1100ms cubic-bezier(.34,1.3,.64,1)), the glow follows (+50px), the match is removed. "all warmed up!" big text as before.
- **Tree presents:** 6 per batch, 3-2-1 pyramid (bottom 312/360/408 at y360, middle 336/384 at y322, top 360 at y284). Shoot order top first (RANK [5,3,4,0,1,2]). Batch math (pBatch, thuds, drop stagger) all derives from PRES.length. done! appears once ≥ 6 presents used.
- **Sprite preload:** cyrus, cyrus jump, prim and the succulent sheets are preloaded/decoded in componentDidMount. Fixes cyrus vanishing for a frame when prim arrives (the jump sheet swap).
- **Outside layering:** snow pile + built snowman z-index 1; prim 2, cyrus 3, front trees 4. Characters walk in front of the snowman.

## Changes 2026-12-07 (a): user art drop-in
- **fireplace.png 36x62** (user's 36x60 + 2 brick rows on top so the chimney reaches the ceiling). Room: container 144x128 at (16,120), img top −120px h248. Popup: container 288x256, img top −240px h496 (chimney runs off the top). Body rows 30–61 match the old 36x32 footprint.
- **Fire:** canvas 18x18 = arch interior (sheet cols 9–26, rows 39–56) at container (36,44) 4x / (72,88) 8x. FMASK (18 strings) clips flames to the arch. fireplace_logs.png 18x18 (logs cut from the art) drawn over the canvas. Level scaling (k = fire/100): seed half-width 2 + 6.5k around col 8.5, base heat 3 + 9k, row decay chance .70 − .34k.
- **stockings.png 16x11:** user's stocking (red) + green recolor (46,122,78). Room 32x44 at (16,12)/(96,12); popup 64x88 at (32,24)/(192,24).
- **gifts.png 60x20:** user's gift red + green (63,160,106) + blue (95,150,230). Popup 3x 60px: PRES [[284,340,0],[344,340,1],[404,340,2],[314,290,2],[374,290,0],[344,240,1]]; aim start = (px+30, py+6). Room 2x 40px.
- **tree.png 32x73:** room 3x (96x219 at 176,33; only non-4x scene art, so it fits between the lights and the baseboard). Popup TREE {l:50,t:35,s:5} (160x365, bottom 400). Ornaments 35px popup / 21px room. Tada origin 130px 400px; finish slide translateX(110px).
- **Tree physics by tier:** TIERS [[0,13],[14,25],[26,38],[39,55]], rows 56+ trunk (never hit). findSpot: within 3.5 tree px, same tier as the landing row (notch rows allow any tier), hangOk = foliage pixel (not outline 36,82,59) + ≥6/9 neighbours on the tree, spacing ≥5. Ornament center offset = s/2.
- Backups of the old placeholders: scraps/fireplace|stockings|tree|gifts_v1_backup.png.

## Changes 2026-12-08 (a)
- **Tree "add more ornaments?" prompt:** [yes!] + red [done!] side by side (done fill #C0343E, top highlight #E8606A, bottom shade #8A1E28, outline #4A1418). Corner done! (bottom-right) hidden while the prompt shows (treeDoneOn excludes the ask state).
- **Christmas lights:** z-index 3, pointer-events none, drawn over the fireplace chimney.
- **Room tree:** tree_room.png 32x60 = tree.png rows 0–58 + row 72 (trunk trimmed to 3 rows). 4x, 128x240 at (144,124), z-index 1, bottom 364 (stands forward on the floor; 4px from the fireplace, 16px from the window). Room ornaments 28px at (x−3)*4, (y−3)*4 (tree px rows 0–56 match tree.png). Gifts giftPos [[166,322],[212,324],[126,328],[252,326],[188,330],[100,334],[232,334]], z-index 1. Characters z2 pass in front. Popup still uses tree.png 32x73 at 5x.

## Changes 2026-12-08 (b)
- **Fire layering:** fire canvas renders after fireplace_logs.png (flames over the logs) in room and popup.
- **fireplace.png 36x64** (2 extra brick rows on top). Room container (16,128) 144x128, img top −128 h256, warm glow at 88px 228px. Popup container top 144 (was 124), img top −256 h512, match at (374,224), toss start top 234, glow 190px 328px. Popup fireplace bottom = 400.
- **Room tree** at (160,60), 128x240, bottom 300; overlaps window left edge ~20px. Gifts giftPos [[182,258,0],[228,260,1],[142,266,2],[268,262,2],[204,268,0],[116,272,1],[248,272,1]].
- **Reference pages:** `Script Lines.dc.html` = all player-facing copy (keep in sync when copy changes). `Room Layout Options.dc.html` = 1a current vs 1b tree-left/fireplace-right draft (not in game).

## Changes 2026-12-08 (c): layout 1b
- **Room layout:** tree on the left, fireplace on the right next to the window. Tree uses the user's full tree.png (never trim the trunk), 4x 128x292 at (4,20), z-index 1 (in front of the fireplace's left edge, ~12px overlap). Fireplace container (120,128) 144x128; warm glow center 192px 228px.
- Walk-to targets (item()): fire [250, face −1], tree [120, face −1]; cocoa/plant/cat unchanged. Sparkles: fire (244,118), tree (108,24).
- Gifts under the tree: giftPos [[24,276,0],[70,278,1],[0,284,2],[112,282,2],[46,288,0],[90,290,1],[134,290,1]].
- tree_room.png (trimmed trunk) is retired.

## Changes 2026-12-08 (d)
- **Presents under the tree:** nGifts = 3 (always) + finished prep quests + prim home + snowman, max 10. giftPos [[20,266..]] = [[20,270,0],[62,266,1],[100,272,2],[0,282,2],[40,284,0],[80,286,1],[118,284,0],[20,296,1],[60,298,2],[100,296,1]] (40px, 2x of gifts.png), z-index 1 in front of the tree.

## Changes 2026-12-08 (e)
- **gifts.png outlines:** no black. Each frame's outline (box + bow) is a darker, more saturated shade of its box: red frame 168,52,66 (box 232,106,115), green 34,110,68 (box 63,160,106), blue 50,96,176 (box 95,150,230). Ribbon stays cream 254,243,192. Referenced as gifts.png?v=2.

## Changes 2026-12-08 (f)
- **Present pile:** nGifts = 6 + finished prep quests + prim home + snowman (max 13). giftPos order (later ones appear as progress is made, DOM order = draw order so later gifts sit on top): [[0,276,0],[38,278,2],[76,276,1],[114,278,0],[18,244,1],[96,246,2],[57,246,0],[38,212,2],[76,214,1],[-6,300,2],[30,304,1],[128,302,2],[57,180,0]]. 40px each (gifts.png?v=2 at 2x).

## Changes 2026-12-08 (g)
- **Room layering (back → front):** room.png, window snow canvas, fireplace (no z), xmas_lights z1 (over the chimney), warm glow, tree z2, gifts z2, cat/hat z1, prim z2, cyrus z2. Same-z ties resolve by DOM order (tree < gifts < prim < cyrus), so the tree covers the lights, the gifts sit in front of the tree, and characters walk in front of both.

## Changes 2026-12-08 (h)
- **Fire popup snowflakes:** FLAKES = 61 [size, x, y, melt] placed around the fireplace instead of over it. Rules: avoid the fireplace sprite (popup position left 46, top 144, 8x, +4px margin), the match (370–438 x 220–358) and the bottom text strip (56–424, y>394); max overlap with those zones huge 18% / large 12% / medium 5% / small 0%. Melt points 0.125–1 ranked by distance to (190,260), nearest first.

## Changes 2026-12-08 (i)
- **tree.png trunk:** solid dark 59,23,37 (the light brown 113,65,59 fill removed). Referenced as tree.png?v=2.

## Changes 2026-12-08 (j)
- **Story intro copy:** "> prim is out of town right now..." then "> prepare the cabin before" / "  she comes back!".

## Changes 2026-12-08 (k)
- **Before-december intro:** "> it's not december yet..." / "> come back in december :)".

## Changes 2026-12-08 (l)
- **Cabin start tip:** "get the cabin ready!".

## Changes 2026-12-08 (m)
- **Arrival caption:** "prim is home" (no exclamation).

## Changes 2026-12-08 (n)
- **Empty cocoa verdict:** "the mug is empty... prim could drink some hot cocoa...".

## Changes 2026-12-08 (o)
- **Fire ok verdict:** "so warm and cozy".

## Changes 2026-12-08 (p)
- **Succulent ok verdict:** "the succulent looks healthy".

## Changes 2026-12-08 (q)
- **Cat fail verdict:** "catto looks cold... go give it a hat!".

## Changes 2026-12-08 (r)
- **Succulent not-repotted verdict:** "the succulent is dead... go revive it!".

## Changes 2026-12-08 (s)
- **Succulent fail verdict:** single line for any unfinished state (not repotted or not watered): "the succulent is dead... go revive it!". The "thirsty" line is gone.

## Changes 2026-12-08 (t)
- **Cabin fix reminders** (tip after a failed check), no "go", no "!": "remake the cocoa", "add more fire to the fireplace", "hang more ornaments on the tree", "put a hat on the cat", "water the succulent", "put the succulent in a christmas pot".

## Changes 2026-12-08 (u)
- **Cocoa recipe steps:** "add milk", "add chocolate", "stir", "add whipped cream on top".

## Changes 2026-12-08 (v)
- **Prim's recipe notes** (written on the recipe card after she tastes; no "!"): "perfect (milk/choc/cream %)", "lumpy", "not enough chocolate (chocolate x%)", "too bitter (chocolate x%)", "needs more cream (cream x%)", "too much cream (cream x%)". An empty mug adds no note.

## Changes 2026-12-08 (w)
- **Cocoa completion big text:** "delicious hot cocoa!".

## Changes 2026-12-08 (x)
- **Fire ok verdict:** "prim feels warm!".

## Changes 2026-12-08 (y)
- **Removed dead doCat handler** (old in-room "a little hat for the cat!" / "the cat looks so festive" captions). The cat is handled only by item('cat') → hat popup → "festive catto!".

## Changes 2026-12-08 (z)
- **Ch.2 ending terminal:** "> ...and that's the end!", blank, "> merry christmas, {name}", blank, "> replay? y/n" (no "i hope you liked it" line).

## Named patterns
- **tada done!**: the finished item pans to the middle and does the `tada` keyframe (1200ms).
- **completion big text**: 28px DotGothic16, gold #FFE38A with a 3px dark outline, pops in with `tadaTxt` (600ms overshoot) at top 396px. No "click anywhere" line under it; clicking anywhere closes after a short lock. Used for "succulent revived!", "festive catto!", "hot cocoa!" (cocoa shows it 2400ms after finishing, right after the mug tada).

## Assets (`assets/xmas/`, all placeholders unless noted)
- `cyrus_xmas.png`, `cyrus_jump_xmas.png`, `prim_xmas.png` — santa-hat versions.
- (superseded, see CURRENT STATE) `tree.png` now user art 32x73, `ornaments.png` 98x7 (14 frames), `gifts.png` user art 60x20.
- `fireplace.png`, `match.png`, `stockings.png`, `wreath.png`, `house_xmas.png`.
- `mug.png`, `milk.png`, `choco.png`, `cream.png` 12x20 (whipped cream can), `spoon.png` 5x22 (stirring spoon).
- `cat_hat.png` 11x8, `can.png` 12x9 (watering can).
- `plant_xmas.png` 12x18 (room, after repot), `cactus_top.png` 12x8 (healthy leaves), `cactus_wilt.png` 12x8 (brown wilted leaves), `pot_old.png` 12x10, `pot_xmas.png` 12x10.
- `mock_mug_*.png` are only for the `Cocoa Recipe.dc.html` draft.
- `snow_*.png` snowman parts: big/mid/small, eyes, carrot, smile, tophat, santa, earmuffs, holly, scarf, buttons, armL/armR, mitL/mitR, broom. `snow_pile.png` 20x9.

## Standing preferences from the user (apply everywhere)
- Match ch.1 exactly for shared UI: ✕, buttons, confirm dialogs, popup tip text size/font, "click anywhere to continue".
- Pacing: slow. Pop-in sequences one after another, generous delays, typewriter text. Never rush the player or cut them off mid-action; advance only after they've been idle a few seconds, or give them a done button.
- Hints are for when the player seems stuck: first-time instructions once, later hints only after idle.
- No extra on-screen labels the user didn't ask for (titles, counters, step numbers, "tada!" text, sparkles that linger). Keep screens minimal.
- Things should look centred and balanced in the 480 square; text near the bottom, titles float to the top.
- Destructive/secondary buttons (empty, reset) in the bottom-left corner; primary (done) bottom-right.
- Hover outline on whatever is actually clickable, and only on that.
- Physics/motion should feel nice (arcs, bounces, swings), hand-coded is fine.
- When unsure, build a side draft first (`Tree Options.dc.html`, `Cocoa Recipe.dc.html`) before changing the game.

## Open items
- `Cocoa Recipe.dc.html` is the approved draft of the recipe note (now in the game).
- Real art for every placeholder above.
- Sound hooks: new moments (pour, chunk, stir, cream, match, shoot, ornament land/miss, watering, tada) currently use synth beeps; map them in `sfx.js` when the chapter is exported.
- Ch.2 still lives in its own file; merge with ch.1 before export.

## Changes 2026-12-08 (aa)
- Present pile fixed at 6. Upper right present moved from x 96 to 84.
- Fire popup snowflakes redone (66). Warm glow removed in room and popup.
- Added `START_HERE_CH2.md` for the Claude Code handoff.

## Changes 2026-12-08 (bb): ch.2 built into the Electron app
- `tools/build_christmas.js` generates `src/christmas.html` from `bdap Christmas.dc.html` (source unchanged). App boots into it; [1] opens ch.1.
- Build-only edits: test bar + purple page removed, React/fonts local, ch.1 link, `forceDecember` default dropped so `?realdate=1` locks outside december.
- Bug fix (build-only): replay now also resets celebrated, shown, treeTaught, shots, cut, walkDoor, outGoal.
- Art and runtime moved to `src/assets/` and `src/vendor/`; this folder links to them.

## Changes 2026-12-08 (cc)
- Tree first tip: "hold and drag to aim".

## Changes 2026-12-08 (dd): completion text and popup tips unified (overrides older positions/timings)
- All five completion texts (fire included) share one element: top 418px, no glow, appear 2500ms after finishing with the three-note chime, click anywhere closes after 3100ms.
- All popup tips: top 418px, line-height 1.05.

## Changes 2026-12-08 (ee): tip text unified (overrides older values)
- Cabin tip glow now the same pink as every other tip: rgba(247,168,188,.7).
- Popup tips type at 45ms/char (was 60) and start 2600ms after the popup opens.
