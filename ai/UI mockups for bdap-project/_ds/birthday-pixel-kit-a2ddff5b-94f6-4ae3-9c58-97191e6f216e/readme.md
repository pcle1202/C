# Birthday Pixel Kit

Design system for **bdap** — a small, single-purpose Electron desktop app: a
birthday surprise built as a tiny cozy game. It is not a product with users; it
is a gift for one person. Every decision below serves that: soft, warm, low-stakes,
handmade.

The app is a **fixed square 480x480 window, not resizable**. It is dressed as a
retro desktop window: a pinstriped title bar with three decorative window buttons
(`_`, `□`, `x`) and an address strip beneath it, so it reads as a little program
you opened rather than a web page — no scrolling, no responsive layout, no viewport
units, nothing that reflows. Chrome eats 54px off the top and the nav bar 48px off
the bottom, leaving a **480x378 content region** that every screen fills edge to edge.

> The shipped `bdap/src/main.js` still says `480x640`. The system targets 480x480
> per the brief; update `BrowserWindow` to match.

Five sequential screens, navigated only by a permanent back/next arrow bar pinned
to the bottom:

1. **Intro** — typewriter welcome, centered in a dialog box.
2. **Cake** — mirrored webcam feed with a birthday-hat overlay, a flickering candle
   blown out via the microphone, then confetti.
3. **Letter** — a letter that assembles itself one character-tile at a time.
4. **Photos** — five polaroids scattered at odd angles; click to expand, click again
   to flip and read the note on the back.
5. **Outro** — typewriter sign-off with pixel stars and hearts fading in.

Two persistent elements sit above every screen: a **40px pixel avatar** of the
recipient in the bottom-right corner, and a **thought bubble** that appears after
~2-3 seconds of inactivity hinting what to click next.

## Sources

- **Codebase:** `bdap/` — mounted read-only local folder (Electron app).
  - `src/main.js` — window geometry, media permissions.
  - `src/index.html` — all shipped CSS: screen backgrounds, nav bar, buttons, thought
    bubble, polaroid front/back/flip. Every colour and size in `tokens/` is lifted from here.
  - `src/renderer.js` — 1640 lines: screen router, canvas cake/candle/hat/avatar drawing,
    mic blow detection, matter.js letter assembly, polaroid interaction cycle, outro
    typewriter + decor. Timings, easings, and the sprite palette come from here.
  - `CLAUDE.md` — the author's own task notes for the cake screen.
- **No Figma file, no design system, no slide deck, no logo** was provided.
- **No brand mark exists.** Where a logo would go, the project renders its name in
  plain Press Start 2P (see `thumbnail.html`). Nothing was drawn or invented.

## Font substitution — please confirm

The app links **Press Start 2P** from Google Fonts and ships no local binary, so
`tokens/fonts.css` `@import`s the Google Fonts CSS2 stylesheet — the same
mechanism `bdap/src/index.html` already uses. That is the real, correct typeface —
not a substitute — but an Electron app that should work offline needs the binary
vendored. **Drop a `PressStart2P-Regular.woff2` into
`assets/fonts/` and repoint `tokens/fonts.css` if you want offline builds.**

---

## Content fundamentals

**Voice: one person writing to one person, in lowercase, out loud.**

- **All lowercase, always.** `"blow the candle!"`, `"that's it!!"`, `"happy birthday"`.
  Capitals appear nowhere in the shipped copy. No title case, no sentence case.
- **First person to second person.** "i" and "you", never "we", never a brand voice.
  `"i am so lucky / to have you"`, `"i hope you liked it :)"`.
- **Short lines, hard-broken by hand.** The window is 480px wide and the type is a
  bitmap face, so every line is authored to fit: `"you mean so much"` / `"to me"`.
  Lines break on meaning, not on width. Nothing wraps automatically.
- **Punctuation is emotional, not grammatical.** Doubled exclamation marks
  (`"that's it!!"`), trailing `:)`, commas dropped at line ends, no full stops at
  the end of a thought.
- **No emoji.** Ever. Warmth is carried by two typed characters instead: `♥`
  (ends every polaroid note; also the "you've read this" marker) and `:)`.
- **Instructions are imperatives of two to four words.** `"blow the candle!"`,
  `"click → to continue!"`, `"make a wish!"`. Always with an exclamation mark; the
  app never sounds like it's giving orders.
- **Nothing explains itself.** No labels, no headings, no help text, no "welcome to
  the app". The screen shows one thing and the avatar hints at the next click.
- **The recipient's name is a slot.** Shipped copy carries `[name]` placeholders
  (`"happy birthday [name]!"`) — keep them as slots in any new copy.
- **Length ceiling:** thought bubble ≤ 28 characters; polaroid caption ≤ 16
  characters (it must not wrap); polaroid note 4 lines max; letter line ≤ 16 characters.

**Vibe:** Stardew Valley warmth and RPG dialog-box furniture, but pink and soft
instead of fantasy-adventure. Cozy, slightly clumsy on purpose, handmade. Never
slick, never corporate, never ironic.

---

## Visual foundations

**Colour.** One family: cream → pink → dusty rose, with soft gold as the only
accent. There are **no dark backgrounds anywhere** — the darkest surface in the
system is `--pink-250` (#F2DCE8). Ink is dusty rose, not black: `--text-body`
#9A6070, `--text-strong` #7A4040. Each screen gets exactly one flat background
tint (`--pink-50` intro/outro, `--pink-75`→`--pink-250` cake, `--warm-50` letter,
`--cool-50` photos) — the cool blue tint on the photos screen is the single
temperature break, and it is deliberate: it makes the white polaroids pop.
Saturated colour is quarantined: the six `--confetti-*` hues appear only in the
confetti burst, and the five `--photo-tint-*` pastels only inside empty photo
frames. Hand-drawn pixel art draws from a separate fixed `--sprite-*` palette.

**Type.** Press Start 2P at six sizes and nothing else — no second family, no
weights, no italics. It is a bitmap face, so sizes must land on whole pixels:
6 / 8 / 9 / 12 / 16 / 20px. Never letter-space it (`--tracking: 0`); it is already
wide. Leading is generous because pixel glyphs are dense: 1.8 for screen copy,
2.0 for notes and letter body, 1.6 only for the one-line thought bubble.

**Spacing.** Everything is a multiple of the 4px pixel unit (`--px`). Two odd
values survive from the shipped app and are kept verbatim rather than snapped to
the grid: button padding `7px 16px` and polaroid padding `10px 12px 0`.

**Backgrounds.** Flat tints. No photography, no illustration, no repeating pattern,
no texture, no grain. Two gradients exist in the whole system, both on the cake
screen: a vertical `--pink-75`→`--pink-250` under the cake, and a soft pink radial
vignette over the webcam feed that fades the live video into the UI so it doesn't
read as a rectangle of reality pasted onto a game.

**Borders — the signature.** Chunky 4px strokes with **notched corners**, built
from four hard box-shadows (`--pixel-frame`) rather than `border`, so the corner
pixel is cut away. That cut corner is the whole trick: it reads as drawn on a grid
instead of as a CSS box. Three weights: `--pixel-frame` (4px, default),
`--pixel-frame-strong` (emphasis), `--pixel-frame-soft` (2px, quiet dividers).
Dialog boxes add a 2px inner inset line and 4px gold corner studs.

**Corner radii.** Effectively zero. Chrome is square, full stop. Exactly two
exceptions, both because the object is a *thing* rather than an interface:
`--radius-photo` 2px on polaroid boards, and the 12px pill on letter tiles
(inherited verbatim from the shipped letter screen).

**Shadows.** Hard, unblurred, always on the 4px grid: `--drop-1` (`4px 4px 0`) sits
under buttons at rest; pressing translates the button `+4px, +4px` and removes the
shadow, so it visibly sinks into the page. `--drop-2` (`8px 8px 0`) for a raised
panel. Inner shadows are 4px bands, not gradients (`--inset-highlight`,
`--inset-shade`). **One soft shadow exists in the entire system** —
`--shadow-photo` (`3px 6px 18px rgba(0,0,0,.22)`) — and it is reserved for
polaroids, which are physical photographs, not chrome.

**Cards.** There are no cards. There are dialog boxes (square, notched 4px stroke,
inner inset, gold studs, flat fill) and polaroids (white board, 2px radius, soft
blurred shadow, tilted). Nothing else is a container.

**Hover.** Fill lightens *toward pink*, stroke darkens, text goes hot pink:
`--pink-100`→`--pink-200`, `--rose-400`→`--rose-500`, `--rose-600`→`--hot-pink`,
over 150ms. No opacity changes, no scale on hover.

**Press.** Translate `+4px, +4px` and drop the offset shadow — a physical
button-into-board push, 80ms. Never a colour-only press state, never a shrink.

**Disabled.** Desaturate one step and keep the element visible:
`--surface-btn-disabled`, `--border-disabled`, `--text-disabled`, cursor default,
no shadow. The back arrow on screen 1 is disabled, not hidden. The next arrow on
screen 5 is *hidden*, not disabled — the app never offers a dead end.

**Animation.** Snap and step, nothing slow or floaty. Overshoot for anything that
pops into place (`--ease-snap`, `cubic-bezier(0.34,1.56,0.64,1)` — polaroid expand,
400ms); cubic ease-out for the letter assembly (600ms per tile, 8ms stagger);
`steps(2)` / `steps(4)` for sprite loops so pixel art never interpolates. The
typewriter runs 75ms per character with a 530ms caret blink. Fades are used in
exactly one place — outro stickers appearing 160ms apart. The next arrow pulses
(scale 1.45, 750ms loop) once a screen's interaction is complete; only one thing
pulses at a time.

**Transparency and blur.** No blur, no backdrop-filter, no glass. Transparency
appears twice: the webcam vignette, and the avatar's blush at 35% alpha.

**Layout rules.** Fixed square 480x480, `overflow: hidden`. Title bar 28px, address
strip 26px, nav bar 48px — screens live in the 480x378 region between them and are
absolutely positioned siblings that swap, never scroll. The avatar is pinned to the
content region's bottom-right (`right: 10px / bottom: 6px`, 60px tall) with its
bubble directly above it (`bottom: 66px`). No screen may leave large dead space:
flat tints are broken up with 8px scalloped trim and a faint 8px checkerboard.

**Pattern.** Two decorative fills, both built from CSS gradients on the 8px grid:
an **8px scalloped dash trim** along a screen's top or bottom edge, and a **faint
checkerboard** (8-10px squares, 35-50% opacity) behind flat screens. Never both at
full strength on the same surface, and never over a photo or the webcam feed.

**Imagery.** Warm, live, and slightly washed. The webcam feed is mirrored and
veiled by a pink vignette. Photo placeholders are pastel. Any real photo dropped
into a `PhotoSlot` renders `image-rendering: pixelated` on purpose, so
photography sits inside the pixel world rather than fighting it.

---

## Iconography

**There is no icon set, and the system should not gain one.** The shipped app uses
zero SVG files, zero icon fonts, zero PNG icons. It uses exactly four glyphs:

| Glyph | Unicode | Use |
| --- | --- | --- |
| `←` | U+2190 | back arrow, nav bar, 16px |
| `→` | U+2192 | next arrow, nav bar, 16px; also inside hint copy |
| `♥` | U+2665 | ends every polaroid note; corner marker on a read polaroid |
| `:)` | ASCII | the only "face" in the app |

Rendered in Press Start 2P at 16px, they *are* pixel glyphs — which is why no icon
library is needed or wanted. **Do not add Lucide, Heroicons, or any CDN icon set**;
a stroked vector icon next to this type would break the illusion immediately. If a
new symbol is genuinely required, it should be drawn as pixel art and shipped as a
PNG sprite, not as an SVG.

**Emoji are never used.** Everything else pictorial is a hand-drawn pixel sprite:
the avatar, the birthday hat, the cake, the candle, the stars and hearts. `Sticker`
and `PixelAvatar` render CSS block-grid placeholders so you can see the intended
silhouette and size, then replace them with your own art.

### Assets

`assets/` holds no logos or illustrations, because the sources contained none.
The pixel art you draw belongs in `assets/sprites/` at these sizes:

| Sprite | Size | Palette |
| --- | --- | --- |
| avatar idle (2-4 frames) | 60x60 (10x10 @6x) | `--sprite-skin`, `--sprite-ink`, `--sprite-blush` |
| birthday hat | 112x94 | `--hat-red`, `--hat-brim` |
| cake + plate | 132x66 | `--cake-body`, `--cake-frosting`, `--cake-plate` |
| candle flame (2 frames) | 20x28 | `--flame-outer`, `--flame-inner` |
| star / heart | 20-25px (5x5 @4-5x) | `--star-1..3`, `--heart-1..3` |

---

## Components

Grounded in what the app actually contains; nothing speculative.

**`components/core/`** — app chrome
- **PixelButton** — the only button: notched 4px frame, hard offset shadow, sinks on press. Variants primary / secondary / gold / ghost; sizes sm / md / lg; disabled and pulsing states.
- **NavBar** — the permanent 52px bottom bar (back disables, next hides).
- **DialogBox** — RPG text panel: notched stroke, inner inset line, gold corner studs, optional title tab.
- **ThoughtBubble** — the avatar's idle hint, with a 3-square stepped tail.
- **PixelAvatar** — sprite slot (60px in the app) with a 4-step idle bob; block-grid placeholder until real art lands.
- **WindowFrame** — the retro desktop-window shell: pinstriped title bar, three decorative window buttons, address strip.

**`components/content/`** — screen content
- **Polaroid** — 144x172 flippable photo with caption and back note; soft shadow, natural tilt.
- **PhotoSlot** — the 120x120 pastel image window inside a polaroid.
- **LetterTile** / **LetterLine** — the per-character cream pill and a full assembled line.
- **TypewriterText** — character-by-character reveal with a blinking block caret.
- **Sticker** — pixel star and heart decor.

### Intentional additions
- **WindowFrame** — the shipped app uses the real OS title bar. The brief asks for
  visible retro window chrome, so the shell is drawn in-app; its buttons are
  deliberately non-functional.
- **DialogBox** — the shipped app has no dialog-box component; its screens draw text
  straight onto canvas. It is added because the brief asks for RPG chunky-bordered
  dialog boxes as the system's container, and every other component borrows its stroke.
- **PhotoSlot**, **Sticker**, **PixelAvatar** — extracted from canvas drawing code in
  `renderer.js` into components so the placeholder geometry is explicit and easy to
  swap for real sprites.

### Intentional deviation from the shipped app
Shipped buttons and bubbles use `border-radius: 8-10px` with 2px borders. This
system replaces them with the notched 4px pixel frame, per the brief's ask for
chunky pixel borders. All colours, sizes, timings, and geometry are otherwise
lifted verbatim from `bdap/`.

---

## Index

| Path | What it is |
| --- | --- |
| `styles.css` | the one file consumers link — `@import` list only |
| `tokens/colors.css` | base ramps, sprite palette, confetti, semantic aliases |
| `tokens/typography.css` | Press Start 2P scale, leading, type rules |
| `tokens/spacing.css` | 4px unit, window geometry, component dimensions |
| `tokens/borders.css` | pixel frame system, hard shadows, the one radius |
| `tokens/motion.css` | durations, easings, keyframes |
| `tokens/fonts.css` | `@font-face` (Google Fonts CDN — see substitution note) |
| `guidelines/*.card.html` | 19 foundation specimen cards (Colors, Type, Spacing, Brand) |
| `components/core/` | WindowFrame, PixelButton, NavBar, DialogBox, ThoughtBubble, PixelAvatar |
| `components/content/` | Polaroid, PhotoSlot, LetterTile, TypewriterText, Sticker |
| `ui_kits/birthday-app/` | click-through recreation of all five screens (`index.html`) |
| `thumbnail.html` | project tile |
| `SKILL.md` | Agent Skills entry point |
