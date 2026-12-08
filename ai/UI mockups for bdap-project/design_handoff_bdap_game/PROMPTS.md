# Build prompts for Claude Code

You want the app to be **exactly** like the prototype, so don't rebuild it. `app/bdap.html` IS the game: one self-contained offline file with all art, fonts and code inside, and the test bar and purple background already removed. Claude Code only has to wrap it in Electron.

Paste the prompts **one at a time**. Test after each one.

Before you start:
1. Copy this whole folder into your `bdap/` project as `bdap/design_handoff/`.
2. Rename `RULES_for_CLAUDE.md` to `CLAUDE.md` and put it at the root of `bdap/`. If `bdap/CLAUDE.md` already exists, replace it; its old cake notes are outdated.

---

## 1. Load the game as-is
Read CLAUDE.md and design_handoff/README.md. Do NOT rewrite, refactor, reformat or restyle the game. `design_handoff/app/bdap.html` is the finished game and must stay byte-for-byte identical.
- Copy it to `src/bdap.html`.
- In `src/main.js`, create the BrowserWindow with `{ width: 480, height: 480, useContentSize: true, resizable: false, maximizable: false, fullscreenable: false, autoHideMenuBar: true, backgroundColor: '#000000', title: 'bdap' }` and `loadFile('src/bdap.html')`.
- `src/index.html` and `src/renderer.js` (the old 5-screen version) are no longer loaded. Leave them in place but unused. Don't delete anything.

Stop and tell me when the window opens and the terminal intro types out.

## 2. Camera and microphone
- In `main.js`, add `session.defaultSession.setPermissionRequestHandler` and `setPermissionCheckHandler` that allow `media` (camera + mic) and deny everything else.
- On macOS, call `systemPreferences.askForMediaAccess('camera')` and `askForMediaAccess('microphone')` before creating the window, and add `NSCameraUsageDescription` / `NSMicrophoneUsageDescription` to the build config (e.g. "for blowing out the birthday candle").

Test: open the cake. The webcam should show (mirrored), and blowing into the mic should fill the bar until the candle goes out. If no camera is available, the "blow it out" button appears after about 8 seconds as a fallback. That's intended.

## 3. Date mode (choose one)
By default the game is in **birthday mode**: the birthday intro on any day, with the date printed as "november 12". Keep this if cyrus might open it on a day other than nov 12.
To use the **real date** instead (birthday intro only on nov 12, otherwise "it's not your birthday yet"), load with a query: `loadFile('src/bdap.html', { query: { realdate: '1' } })`. Don't edit bdap.html for this.

## 4. Package
- Package with electron-builder (or electron-forge) for the OS cyrus uses. App name "bdap". Use `design_handoff/app/icon.png` as the icon if it exists; otherwise use the default.
- Make sure `src/bdap.html` is included in the package (check the files/asar config).
- Test the packaged build with Wi-Fi OFF: run through `design_handoff/QA_CHECKLIST.md`.

---

## Later: changing art, photos or text
Don't edit `bdap.html` by hand; it's a compiled bundle. Make changes in the design project, re-export `app/bdap.html`, replace `src/bdap.html`, and re-package.


---

## Update 2026-11-11: prim, photos, intro/outro, cake text

Paste this into Claude Code as one message:

> This is a content-only update. The Electron app already works and is final. Do exactly these steps and nothing else:
>
> 1. Copy `design_handoff_bdap_game/app/bdap.html` over `src/bdap.html`. Copy it byte-for-byte. Do not open, read, format, or edit it.
> 2. Do NOT touch `src/main.js`, `src/index.html`, `src/renderer.js`, `package.json`, or any other file. No refactors, no dependency updates, no "improvements".
> 3. Run the app once (`npm start`) and confirm it launches with no errors in the terminal. Then stop.
> 4. Reply with only: the file you replaced, and whether the app launched cleanly.
>
> If anything fails, report the error and stop. Do not try to fix game behavior in Electron code; game changes come from a new bdap.html.

What changed inside bdap.html (for your own checking, Claude Code does not need this):
- prim uses the user's real sprite (walk, blink, idle, plus generated jump).
- real photos and captions on the pinboard, with frames that match each photo's shape; polaroids on the board are bigger and don't overlap (board size unchanged).
- intro text is new ("hello cyrus! welcome to my super duper secret project..."); title bar says cyrus.exe. After nov 12 2026 (real-date mode) it says "it's not your birthday anymore... but you can still look around!!" and still lets him in.
- outro text is new and ends with "replay? y/n" and a typing prompt: one letter max, backspace clears, y + enter replays. The old replay button is gone.
- cake popup: types "shhh! be quiet..." (holds ~3s, fades), then "make a wish, then blow into the mic!". The mic is ignored until the second line starts, so early noise can't blow the candle.
- button labels: "manual blow" (was "blow it out"), "END!" on the end-party confirm (was "end it ♥").
- letter tip: "click the letter to unscramble".

Manual check after it runs: read the intro; open the cake and make noise during "shhh" (bar must not move), then blow after "make a wish"; reach prim mode (view all 3 items, click the big heart) and watch prim walk in and jump; open the pinboard and zoom a photo; end the party, type y + enter to replay.


## Update 2026-11-12: sound effects (download + wire up)

Paste this into Claude Code:

```
Add real sound effects to bdap. Two parts. Do part 1 fully before part 2.

RULES
- Do NOT edit src/bdap.html (compiled export, gets replaced on every update).
- First copy the new design_handoff_bdap_game/app/bdap.html over src/bdap.html (same as other updates).
- The game already calls window.bdapSfx(name) at every sound moment. If that function
  exists and returns anything other than false, the game skips its built-in beep.
  If it returns false (or doesn't exist), the old beep plays. So all sound work lives in a
  NEW file src/sfx.js, injected into the page from main.js. Nothing else in the game changes.

PART 1: download (keep extras, we may swap sounds later)
1. Create sfx_raw/ in the project root.
2. From each Kenney page below (all CC0), find the .zip link, download, unzip into its own
   subfolder named after the pack:
   https://kenney.nl/assets/rpg-audio
   https://kenney.nl/assets/impact-sounds
   https://kenney.nl/assets/interface-sounds
   https://kenney.nl/assets/ui-audio
   https://kenney.nl/assets/casino-audio
   https://kenney.nl/assets/digital-audio
   https://kenney.nl/assets/foley-sounds (skip if it doesn't exist)
   If a link fails, try the same pack on opengameart.org (search "Kenney" + pack name).
3. Keep each License.txt, delete the zips.
4. Write sfx_raw/INDEX.md listing every file per pack; mark footstep / paper / book /
   cloth / click / typing files.
5. A keyboard sound for typing: if sfx_raw/keyboard/ exists (the user adds it from
   freesound), use it. Otherwise use the closest Kenney click and say so.

PART 2: wire up
6. Copy only the files you use into src/sfx/ (keep sfx_raw/ as the library).
7. Write src/sfx.js. It defines window.bdapSfx = (name) => {...}. Preload every file
   with new Audio() (or Web Audio buffers), allow overlapping plays (clone or a small pool),
   pick a random variant per call, randomize pitch slightly (playbackRate 0.92-1.08),
   and return true when it played, false when the name is unknown.
   Names the game sends, and what they should sound like:
   - step_wood    soft wooden footstep inside the cabin (rpg-audio footstep00-09). Quiet, ~0.35 volume.
   - step_snow    snow crunch outside (impact-sounds footstep_snow_000-004). ~0.35 volume.
   - type         one thocky mechanical keypress per character in the terminal intro/outro
                  and the y/n prompt. ~0.5 volume, short.
   - boot_click   clicking the terminal to go in / continue. A satisfying key or switch click.
   - click        every other button/arrow/popup open (interface-sounds click_00x or ui-audio click1). Quiet.
   - envelope_open  the envelope flap opening (rpg-audio bookOpen or a cloth/paper sound).
   - paper_unfold   the letter sliding out and opening (rpg-audio bookFlip1-3).
   - polaroid_pick  picking up a photo on the pinboard (bookFlip / paper).
   - polaroid_drop  putting the photo back (bookPlace or a softer flip).
   Every other name: return false (the game keeps its own chimes and effects for those).
8. In src/main.js, after the window loads, inject sfx.js into the page
   (e.g. webContents.executeJavaScript of the file contents, or a preload that adds a
   <script> pointing at the bundled file). Sound files must load from inside the packaged app.
9. Add sfx_raw/ to the packaging ignore list so the build stays small; ship only src/sfx/.
10. Write src/sfx/CREDITS.md (Kenney, CC0, plus the freesound file author if one is used).
11. Test: npm start, play through once. Report which file you picked for each name.
```

Before running it: if you want a real thocky keyboard, download 3-5 single keypresses from
freesound.org (search "mechanical keyboard single key", filter CC0) into sfx_raw/keyboard/.
