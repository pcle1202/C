/* @ds-bundle: {"format":4,"namespace":"BirthdayPixelKit_a2ddff","components":[{"name":"LetterTile","sourcePath":"components/content/LetterTile.jsx"},{"name":"LetterLine","sourcePath":"components/content/LetterTile.jsx"},{"name":"PhotoSlot","sourcePath":"components/content/PhotoSlot.jsx"},{"name":"Polaroid","sourcePath":"components/content/Polaroid.jsx"},{"name":"Sticker","sourcePath":"components/content/Sticker.jsx"},{"name":"TypewriterText","sourcePath":"components/content/TypewriterText.jsx"},{"name":"DialogBox","sourcePath":"components/core/DialogBox.jsx"},{"name":"NavBar","sourcePath":"components/core/NavBar.jsx"},{"name":"PixelAvatar","sourcePath":"components/core/PixelAvatar.jsx"},{"name":"PixelButton","sourcePath":"components/core/PixelButton.jsx"},{"name":"ThoughtBubble","sourcePath":"components/core/ThoughtBubble.jsx"},{"name":"WindowFrame","sourcePath":"components/core/WindowFrame.jsx"}],"sourceHashes":{"components/content/LetterTile.jsx":"73e5780966fe","components/content/PhotoSlot.jsx":"01888c17d3a4","components/content/Polaroid.jsx":"69c67c9bcd10","components/content/Sticker.jsx":"4b400d462ce8","components/content/TypewriterText.jsx":"f28c4d50bf93","components/core/DialogBox.jsx":"58c54f6ef626","components/core/NavBar.jsx":"ca900a3b61f8","components/core/PixelAvatar.jsx":"0793e734f307","components/core/PixelButton.jsx":"1d976440f8d2","components/core/ThoughtBubble.jsx":"27443f952a11","components/core/WindowFrame.jsx":"d4afedf80aef","ui_kits/birthday-app/app.jsx":"b3dd24b6c681","ui_kits/birthday-app/screens.jsx":"5892515ceeff"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BirthdayPixelKit_a2ddff = window.BirthdayPixelKit_a2ddff || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/LetterTile.jsx
try { (() => {
/**
 * One character of the letter, on its own cream pill. Dozens of these rain in and
 * then fly into place to assemble the letter — the app's signature moment.
 */
function LetterTile({
  char,
  rotate = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 22,
      height: 28,
      padding: '0 7px',
      boxSizing: 'border-box',
      background: 'var(--cream-100)',
      border: '1.5px solid var(--border-warm)',
      borderRadius: 12,
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-body)',
      lineHeight: 1,
      color: 'var(--text-strong)',
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      transition: 'transform var(--dur-assemble) var(--ease-out)',
      ...style
    }
  }, char);
}

/** A whole line of the letter, tile by tile. Spaces become gaps, not tiles. */
function LetterLine({
  text,
  gap = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap,
      ...style
    }
  }, [...text].map((ch, i) => ch === ' ' ? /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 8
    }
  }) : /*#__PURE__*/React.createElement(LetterTile, {
    key: i,
    char: ch
  })));
}
Object.assign(__ds_scope, { LetterTile, LetterLine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/LetterTile.jsx", error: String((e && e.message) || e) }); }

// components/content/PhotoSlot.jsx
try { (() => {
/** 120x120 image window inside a polaroid — pastel tint + label until art is dropped in. */
function PhotoSlot({
  src,
  tint = 'var(--photo-tint-1)',
  label = 'photo\nhere',
  size = 'var(--polaroid-img)',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      background: tint,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--taupe-600)',
      textAlign: 'center',
      lineHeight: 'var(--lh-body)',
      whiteSpace: 'pre-line',
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      imageRendering: 'pixelated'
    }
  }) : label);
}
Object.assign(__ds_scope, { PhotoSlot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PhotoSlot.jsx", error: String((e && e.message) || e) }); }

// components/content/Polaroid.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Physical polaroid: 144x172 white board, 120x120 image window, handwritten-slot
 * caption below, and a note on the back. Click cycles closed -> expanded -> flipped.
 */
function Polaroid({
  src,
  tint = 'var(--photo-tint-1)',
  caption,
  note,
  rotate = 0,
  expanded = false,
  flipped = false,
  seen = false,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      width: 'var(--polaroid-w)',
      height: 'var(--polaroid-h)',
      cursor: 'pointer',
      perspective: 600,
      position: 'relative',
      transform: expanded ? 'scale(1.4)' : `rotate(${rotate}deg)`,
      transition: `transform var(--dur-move) var(--ease-snap)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      position: 'relative',
      transformStyle: 'preserve-3d',
      transform: flipped ? 'rotateY(180deg)' : 'none',
      transition: 'transform var(--dur-flip) ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      boxSizing: 'border-box',
      background: 'var(--surface-photo)',
      padding: 'var(--pad-polaroid)',
      borderRadius: 'var(--radius-photo)',
      boxShadow: 'var(--shadow-photo)',
      backfaceVisibility: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PhotoSlot, {
    src: src,
    tint: tint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 5,
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-muted)',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      overflow: 'hidden'
    }
  }, caption)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      boxSizing: 'border-box',
      background: 'var(--surface-panel-warm)',
      borderRadius: 'var(--radius-photo)',
      boxShadow: 'var(--shadow-photo)',
      backfaceVisibility: 'hidden',
      transform: 'rotateY(180deg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-note)',
      textAlign: 'center',
      whiteSpace: 'pre-line',
      lineHeight: 'var(--lh-loose)'
    }
  }, note))), seen && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -8,
      right: -6,
      fontSize: 14,
      color: 'var(--heart-2)',
      pointerEvents: 'none',
      zIndex: 1
    }
  }, "\u2665"));
}
Object.assign(__ds_scope, { Polaroid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Polaroid.jsx", error: String((e && e.message) || e) }); }

// components/content/Sticker.jsx
try { (() => {
/** Star and heart decor sprites, drawn as CSS pixel blocks so they stay on-grid. */
const STAR = ['..X..', 'XXXXX', '.XXX.', '.X.X.', 'X...X'];
const HEART = ['XX.XX', 'XXXXX', 'XXXXX', '.XXX.', '..X..'];
function Sticker({
  type = 'star',
  color,
  size = 20,
  style
}) {
  const rows = type === 'heart' ? HEART : STAR;
  const fill = color || (type === 'heart' ? 'var(--heart-1)' : 'var(--star-2)');
  const cell = Math.round(size / 5);
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(5, ${cell}px)`,
      gridTemplateRows: `repeat(5, ${cell}px)`,
      ...style
    }
  }, rows.flatMap((row, y) => [...row].map((ch, x) => /*#__PURE__*/React.createElement("div", {
    key: x + '-' + y,
    style: {
      background: ch === 'X' ? fill : 'transparent'
    }
  }))));
}
Object.assign(__ds_scope, { Sticker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Sticker.jsx", error: String((e && e.message) || e) }); }

// components/content/TypewriterText.jsx
try { (() => {
const {
  useEffect,
  useState
} = React;
/** Character-by-character reveal with a blinking block caret. Intro + outro screens. */
function TypewriterText({
  lines = [],
  charMs = 75,
  size = 'var(--fs-body)',
  color = 'var(--text-body)',
  align = 'center',
  onDone,
  style
}) {
  const total = lines.join('').length;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    setShown(0);
    const id = setInterval(() => setShown(n => {
      if (n >= total) {
        clearInterval(id);
        onDone && onDone();
        return n;
      }
      return n + 1;
    }), charMs);
    return () => clearInterval(id);
  }, [lines.join('|'), charMs, total]);
  let used = 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: size,
      lineHeight: 'var(--lh-loose)',
      color,
      textAlign: align,
      whiteSpace: 'pre',
      ...style
    }
  }, lines.map((line, i) => {
    const n = Math.max(0, Math.min(line.length, shown - used));
    used += line.length;
    const active = shown < total && n > 0 && n <= line.length && shown - (used - line.length) <= line.length;
    return /*#__PURE__*/React.createElement("div", {
      key: i
    }, line.slice(0, n), active && n < line.length && /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-block',
        width: 2,
        height: 12,
        background: 'var(--text-accent)',
        verticalAlign: 'middle',
        marginLeft: 2,
        animation: 'caret-blink var(--caret-blink) step-end infinite'
      }
    }));
  }));
}
Object.assign(__ds_scope, { TypewriterText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TypewriterText.jsx", error: String((e && e.message) || e) }); }

// components/core/DialogBox.jsx
try { (() => {
const frame = (c, s = 4) => `0 -${s}px 0 0 ${c},0 ${s}px 0 0 ${c},-${s}px 0 0 0 ${c},${s}px 0 0 0 ${c}`;

/** RPG dialog panel: outer notched stroke, inner cream inset, 4px gold corner studs. */
function DialogBox({
  children,
  title,
  tone = 'pink',
  studs = true,
  width,
  align = 'left',
  style
}) {
  const line = tone === 'warm' ? 'var(--border-warm)' : tone === 'strong' ? 'var(--border-strong)' : 'var(--border-default)';
  const fill = tone === 'warm' ? 'var(--surface-panel-warm)' : 'var(--surface-panel)';
  const stud = {
    position: 'absolute',
    width: 4,
    height: 4,
    background: 'var(--gold-400)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width,
      background: fill,
      boxShadow: frame(line),
      padding: 'var(--space-4)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 4,
      boxShadow: 'inset 0 0 0 2px var(--pink-100)',
      pointerEvents: 'none'
    }
  }), studs && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...stud,
      top: 4,
      left: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...stud,
      top: 4,
      right: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...stud,
      bottom: 4,
      left: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...stud,
      bottom: 4,
      right: 4
    }
  })), title && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -10,
      left: 20,
      zIndex: 1,
      background: fill,
      boxShadow: frame(line, 2),
      padding: '5px 9px',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-accent)',
      lineHeight: 'var(--lh-tight)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-loose)',
      color: 'var(--text-body)',
      textAlign: align,
      textWrap: 'pretty'
    }
  }, children));
}
Object.assign(__ds_scope, { DialogBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/DialogBox.jsx", error: String((e && e.message) || e) }); }

// components/core/PixelAvatar.jsx
try { (() => {
const frame = (c, s = 4) => `0 -${s}px 0 0 ${c},0 ${s}px 0 0 ${c},-${s}px 0 0 0 ${c},${s}px 0 0 0 ${c}`;

/**
 * 40px sprite slot for the persistent corner avatar. Renders `src` (your own
 * pixel art, image-rendering: pixelated) or, with no src, a 10x10 block grid
 * placeholder showing the intended silhouette to draw against.
 */
const GRID = ['..HHHHHH..', '.HHHHHHHH.', '.HSSSSSSH.', '.SSEESEES.', '.SSSSSSSS.', '.SBSMMMSBS', '..SSSSSS..', '..CCCCCC..', '..C.CC.C..', '..........'];
const MAP = {
  H: 'var(--sprite-ink)',
  S: 'var(--sprite-skin)',
  E: 'var(--sprite-ink)',
  M: 'var(--rose-600)',
  B: 'var(--heart-3)',
  C: 'var(--rose-400)'
};
function PixelAvatar({
  src,
  size = 40,
  idle = true,
  alt = 'avatar',
  style
}) {
  const common = {
    width: size,
    height: size,
    imageRendering: 'pixelated',
    animation: idle ? 'pixel-bob 2400ms var(--steps-4) infinite' : undefined,
    ...style
  };
  if (src) return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: common
  });
  const cell = size / 10;
  return /*#__PURE__*/React.createElement("div", {
    "aria-label": alt,
    style: {
      ...common,
      display: 'grid',
      gridTemplateColumns: `repeat(10, ${cell}px)`,
      gridTemplateRows: `repeat(10, ${cell}px)`
    }
  }, GRID.flatMap((row, y) => [...row].map((ch, x) => /*#__PURE__*/React.createElement("div", {
    key: x + '-' + y,
    style: {
      background: MAP[ch] || 'transparent'
    }
  }))));
}
Object.assign(__ds_scope, { PixelAvatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PixelAvatar.jsx", error: String((e && e.message) || e) }); }

// components/core/PixelButton.jsx
try { (() => {
const {
  useState
} = React;
const frame = (c, s = 4) => `0 -${s}px 0 0 ${c},0 ${s}px 0 0 ${c},-${s}px 0 0 0 ${c},${s}px 0 0 0 ${c}`;
const SIZES = {
  sm: {
    font: 'var(--fs-micro)',
    pad: '6px 10px'
  },
  md: {
    font: 'var(--fs-body)',
    pad: 'var(--space-btn-y) var(--space-btn-x)'
  },
  lg: {
    font: 'var(--fs-title)',
    pad: '10px 20px'
  }
};
const SKIN = {
  primary: {
    fill: 'var(--surface-btn)',
    line: 'var(--border-default)',
    text: 'var(--text-accent)',
    hoverFill: 'var(--surface-btn-hover)',
    hoverLine: 'var(--border-strong)',
    hoverText: 'var(--text-emphasis)'
  },
  secondary: {
    fill: 'var(--cream-100)',
    line: 'var(--border-warm)',
    text: 'var(--text-strong)',
    hoverFill: 'var(--cream-50)',
    hoverLine: 'var(--rose-800)',
    hoverText: 'var(--text-strong)'
  },
  gold: {
    fill: 'var(--gold-300)',
    line: 'var(--gold-600)',
    text: 'var(--text-on-gold)',
    hoverFill: 'var(--gold-400)',
    hoverLine: 'var(--gold-600)',
    hoverText: 'var(--text-strong)'
  },
  ghost: {
    fill: 'transparent',
    line: 'var(--border-soft)',
    text: 'var(--text-body)',
    hoverFill: 'var(--pink-100)',
    hoverLine: 'var(--border-default)',
    hoverText: 'var(--text-accent)'
  }
};
function PixelButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  pulsing = false,
  block = false,
  style
}) {
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const k = SKIN[variant] || SKIN.primary;
  const on = hover && !disabled;
  const line = disabled ? 'var(--border-disabled)' : on ? k.hoverLine : k.line;
  const shadowColor = disabled ? 'transparent' : 'var(--rose-300)';
  const lift = down && !disabled;
  return /*#__PURE__*/React.createElement("button", {
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: s.font,
      lineHeight: 'var(--lh-tight)',
      padding: s.pad,
      width: block ? '100%' : undefined,
      background: disabled ? 'var(--surface-btn-disabled)' : on ? k.hoverFill : k.fill,
      color: disabled ? 'var(--text-disabled)' : on ? k.hoverText : k.text,
      border: 0,
      borderRadius: 0,
      boxShadow: frame(line) + (lift ? '' : `, ${4}px ${4}px 0 0 ${shadowColor}`),
      transform: lift ? 'translate(4px, 4px)' : 'none',
      cursor: disabled ? 'default' : 'pointer',
      transition: `background var(--dur-hover), color var(--dur-hover), box-shadow var(--dur-hover)`,
      animation: pulsing && !disabled ? 'pixel-pulse var(--dur-pulse) var(--ease-inout) infinite' : undefined,
      userSelect: 'none',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { PixelButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PixelButton.jsx", error: String((e && e.message) || e) }); }

// components/core/NavBar.jsx
try { (() => {
/** Permanent bottom bar: back on the left, next on the right, nothing between. */
function NavBar({
  onBack,
  onNext,
  canBack = true,
  canNext = true,
  pulseNext = false,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: 'var(--nav-h)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--screen-pad)',
      background: 'var(--surface-nav)',
      borderTop: 'var(--nav-rule)',
      boxSizing: 'border-box',
      zIndex: 5,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PixelButton, {
    size: "lg",
    disabled: !canBack,
    onClick: onBack
  }, "\u2190"), /*#__PURE__*/React.createElement("div", {
    style: {
      visibility: canNext ? 'visible' : 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PixelButton, {
    size: "lg",
    onClick: onNext,
    pulsing: pulseNext
  }, "\u2192")));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/core/ThoughtBubble.jsx
try { (() => {
const frame = (c, s = 4) => `0 -${s}px 0 0 ${c},0 ${s}px 0 0 ${c},-${s}px 0 0 0 ${c},${s}px 0 0 0 ${c}`;

/** Idle hint bubble that appears near the avatar. Tail is 3 stepped pixel squares. */
function ThoughtBubble({
  children,
  visible = true,
  side = 'right',
  style
}) {
  const dot = {
    position: 'absolute',
    background: 'var(--surface-panel)',
    boxShadow: frame('var(--border-default)', 2)
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: visible ? 'inline-block' : 'none',
      background: 'var(--surface-panel)',
      boxShadow: frame('var(--border-default)', 2),
      padding: '7px 10px',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      lineHeight: 'var(--lh-snug)',
      color: 'var(--text-accent)',
      whiteSpace: 'nowrap',
      animation: 'bubble-in 200ms var(--ease-snap) both',
      ...style
    }
  }, children, /*#__PURE__*/React.createElement("div", {
    style: {
      ...dot,
      width: 8,
      height: 8,
      bottom: -10,
      [side]: 20
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...dot,
      width: 4,
      height: 4,
      bottom: -20,
      [side]: 14
    }
  }));
}
Object.assign(__ds_scope, { ThoughtBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ThoughtBubble.jsx", error: String((e && e.message) || e) }); }

// components/core/WindowFrame.jsx
try { (() => {
const frame = (c, s = 4) => `0 -${s}px 0 0 ${c},0 ${s}px 0 0 ${c},-${s}px 0 0 0 ${c},${s}px 0 0 0 ${c}`;

/**
 * Retro desktop-window chrome: pinstriped title bar with three chunky (non-functional)
 * window buttons, plus an address strip. Wraps the whole 480x480 app.
 */
function ChromeButton({
  glyph,
  fill,
  line
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 16,
      height: 16,
      background: fill,
      boxShadow: frame(line, 2),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-pixel)',
      fontSize: 6,
      lineHeight: 1,
      color: 'var(--text-strong)',
      cursor: 'default'
    }
  }, glyph);
}
function WindowFrame({
  title = 'birthday.exe',
  address = 'C:/love/birthday.exe',
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'var(--window-w)',
      height: 'var(--window-h)',
      position: 'relative',
      background: 'var(--surface-app)',
      overflow: 'hidden',
      boxShadow: frame('var(--border-chrome)') + ', 8px 8px 0 0 var(--lilac-200)',
      animation: 'win-open 260ms var(--ease-snap) both',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--titlebar-h)',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '0 4px 0 6px',
      background: 'var(--surface-titlebar)',
      borderBottom: '2px solid var(--border-chrome)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 10,
      height: 10,
      background: 'var(--heart-1)',
      clipPath: 'polygon(20% 0,40% 0,50% 20%,60% 0,80% 0,100% 30%,50% 100%,0 30%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      position: 'relative',
      height: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(var(--lilac-200) 0 2px, transparent 2px 4px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: -2,
      transform: 'translateX(-50%)',
      padding: '0 8px',
      background: 'var(--surface-titlebar)',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      lineHeight: '16px',
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(ChromeButton, {
    glyph: "_",
    fill: "var(--pink-100)",
    line: "var(--border-default)"
  }), /*#__PURE__*/React.createElement(ChromeButton, {
    glyph: "\u25A1",
    fill: "var(--mint-100)",
    line: "var(--border-default)"
  }), /*#__PURE__*/React.createElement(ChromeButton, {
    glyph: "x",
    fill: "var(--pink-200)",
    line: "var(--border-strong)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--urlbar-h)',
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      padding: '0 6px',
      background: 'var(--surface-urlbar)',
      borderBottom: '2px solid var(--border-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 6,
      color: 'var(--text-accent)'
    }
  }, "\u2190 \u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 16,
      background: 'var(--mint-100)',
      boxShadow: 'inset 0 0 0 2px var(--border-soft)',
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 5px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      background: 'var(--gold-400)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 6,
      color: 'var(--text-note)',
      whiteSpace: 'nowrap'
    }
  }, address)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 6,
      color: 'var(--heart-2)',
      animation: 'twinkle 1400ms steps(2,end) infinite'
    }
  }, "\u2665")), children);
}
Object.assign(__ds_scope, { WindowFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/WindowFrame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/birthday-app/app.jsx
try { (() => {
/* The window shell: retro chrome, 480x480 square, persistent avatar + idle hint, bottom nav. */
const {
  PixelAvatar,
  ThoughtBubble,
  NavBar,
  WindowFrame
} = window.BirthdayPixelKit_a2ddff;
const HINTS = ['click \u2192 to continue!', 'blow out the candle!', 'put the letter together!', 'tap a photo, then flip!', 'thanks for playing :)'];
const TITLES = ['birthday.exe', 'cake.exe', 'letter.txt', 'photos/', 'bye.exe'];
function App() {
  const [i, setI] = React.useState(0);
  const [blown, setBlown] = React.useState(false);
  const [assembled, setAssembled] = React.useState(false);
  const [ready, setReady] = React.useState({});
  const [idle, setIdle] = React.useState(false);
  React.useEffect(() => {
    let t;
    const bump = () => {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), 2000 + Math.random() * 1000);
    };
    bump();
    window.addEventListener('mousemove', bump);
    window.addEventListener('click', bump);
    return () => {
      clearTimeout(t);
      window.removeEventListener('mousemove', bump);
      window.removeEventListener('click', bump);
    };
  }, [i]);
  const done = i === 0 ? ready[0] : i === 1 ? blown : i === 2 ? assembled : true;
  return /*#__PURE__*/React.createElement(WindowFrame, {
    title: TITLES[i],
    address: 'C:/love/' + TITLES[i]
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 'var(--content-h)'
    }
  }, i === 0 && /*#__PURE__*/React.createElement(IntroScreen, {
    onDone: () => setReady(r => ({
      ...r,
      0: true
    }))
  }), i === 1 && /*#__PURE__*/React.createElement(CakeScreen, {
    blown: blown,
    onBlow: () => setBlown(true)
  }), i === 2 && /*#__PURE__*/React.createElement(LetterScreen, {
    assembled: assembled,
    onAssemble: () => setAssembled(true)
  }), i === 3 && /*#__PURE__*/React.createElement(PhotosScreen, null), i === 4 && /*#__PURE__*/React.createElement(OutroScreen, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 'var(--bubble-inset-right)',
      bottom: 'var(--bubble-inset-bottom)',
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(ThoughtBubble, {
    visible: idle,
    side: "right"
  }, HINTS[i])), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 'var(--avatar-inset-right)',
      bottom: 'var(--avatar-inset-bottom)',
      zIndex: 61
    }
  }, /*#__PURE__*/React.createElement(PixelAvatar, {
    size: 60
  }))), /*#__PURE__*/React.createElement(NavBar, {
    canBack: i > 0,
    canNext: i < 4,
    pulseNext: !!done && i < 4,
    onBack: () => setI(n => Math.max(0, n - 1)),
    onNext: () => setI(n => Math.min(4, n + 1))
  }));
}
Object.assign(window, {
  App
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/birthday-app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/birthday-app/screens.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* All five screens of the birthday app, sized for the 480x378 content region
   inside the retro WindowFrame. Composed from design-system primitives. */

const {
  PixelButton,
  DialogBox,
  ThoughtBubble,
  PixelAvatar,
  NavBar,
  WindowFrame,
  Polaroid,
  PhotoSlot,
  LetterTile,
  LetterLine,
  TypewriterText,
  Sticker
} = window.BirthdayPixelKit_a2ddff;
const SCREEN = {
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  animation: 'screen-in 260ms var(--ease-snap) both'
};

/* checkerboard + scallop trim used to fill dead space cutely */
function Scallop({
  color = 'var(--rose-300)',
  top
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      [top ? 'top' : 'bottom']: 0,
      height: 8,
      background: `repeating-linear-gradient(90deg, ${color} 0 8px, transparent 8px 16px)`
    }
  });
}
function Checker({
  color = 'var(--pink-100)',
  size = 8,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: `repeating-conic-gradient(${color} 0% 25%, transparent 0% 50%) 0 0 / ${size * 2}px ${size * 2}px`,
      ...style
    }
  });
}

/* ── 1. INTRO ── */
function IntroScreen({
  onDone
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...SCREEN,
      background: 'var(--surface-app)',
      flexDirection: 'column',
      gap: 20,
      paddingBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Checker, {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement(Scallop, {
    top: true,
    color: "var(--rose-300)"
  }), /*#__PURE__*/React.createElement(Scallop, {
    color: "var(--rose-300)"
  }), [{
    x: 26,
    y: 34,
    t: 'star',
    c: 'var(--star-3)',
    s: 20,
    d: 0
  }, {
    x: 424,
    y: 28,
    t: 'heart',
    c: 'var(--heart-3)',
    s: 25,
    d: 300
  }, {
    x: 30,
    y: 250,
    t: 'heart',
    c: 'var(--heart-1)',
    s: 25,
    d: 600
  }, {
    x: 216,
    y: 330,
    t: 'star',
    c: 'var(--star-1)',
    s: 20,
    d: 900
  }, {
    x: 232,
    y: 20,
    t: 'star',
    c: 'var(--star-2)',
    s: 15,
    d: 1200
  }].map((d, i) => /*#__PURE__*/React.createElement(Sticker, {
    key: i,
    type: d.t,
    color: d.c,
    size: d.s,
    style: {
      position: 'absolute',
      left: d.x,
      top: d.y,
      animation: `twinkle 1600ms steps(2,end) ${d.d}ms infinite, bob-soft 3200ms ease-in-out ${d.d}ms infinite`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-title)',
      color: 'var(--text-emphasis)',
      letterSpacing: 0,
      animation: 'bob-soft 2400ms ease-in-out infinite'
    }
  }, "\u2665 happy birthday \u2665"), /*#__PURE__*/React.createElement(DialogBox, {
    width: 400,
    align: "center",
    tone: "pink",
    title: "a surprise",
    style: {
      padding: '26px 18px'
    }
  }, /*#__PURE__*/React.createElement(TypewriterText, {
    charMs: 62,
    onDone: onDone,
    size: "var(--fs-screen)",
    color: "var(--text-strong)",
    lines: ['welcome to your', 'birthday surprise', '', 'i made this for you']
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-disabled)',
      animation: 'blink-slow 1600ms steps(2,end) infinite'
    }
  }, "press \u2192 when ready"));
}

/* ── 2. CAKE ── */
function CakeScreen({
  blown,
  onBlow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...SCREEN,
      background: 'var(--pink-75)',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      height: 'var(--cam-h)',
      background: 'var(--pink-250)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 6,
      left: 8,
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--rose-500)',
      opacity: 0.75
    }
  }, "\u25CF live webcam"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 104,
      animation: 'wiggle 3000ms ease-in-out infinite'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 0,
      height: 0,
      margin: '0 auto',
      borderLeft: '52px solid transparent',
      borderRight: '52px solid transparent',
      borderBottom: '84px solid var(--hat-red)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 112,
      height: 10,
      marginLeft: -4,
      background: 'var(--hat-brim)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -8,
      left: '50%',
      marginLeft: -6,
      width: 12,
      height: 12,
      background: 'var(--gold-400)',
      animation: 'twinkle 1200ms steps(2,end) infinite'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at 50% 45%, rgba(253,240,245,0) 26%, rgba(253,220,235,0.6) 82%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 16,
      textAlign: 'center',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-emphasis)',
      visibility: blown ? 'hidden' : 'visible',
      animation: 'bob-soft 1400ms ease-in-out infinite'
    }
  }, "blow the candle!"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 8,
      background: 'repeating-linear-gradient(90deg, var(--rose-400) 0 8px, transparent 8px 16px)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 'calc(100% - var(--cam-h))',
      background: 'linear-gradient(var(--pink-75), var(--pink-250))',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 132,
      margin: '72px auto 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 60,
      top: -44,
      width: 12,
      height: 22,
      background: 'var(--cake-frosting)',
      boxShadow: 'inset -3px 0 0 0 var(--pink-200)'
    }
  }), !blown ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 56,
      top: -66,
      width: 20,
      height: 26,
      background: 'var(--flame-outer)',
      borderRadius: '50% 50% 50% 50% / 62% 62% 38% 38%',
      animation: 'flame 220ms steps(2,end) infinite alternate'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 62,
      top: -58,
      width: 8,
      height: 14,
      background: 'var(--flame-inner)',
      borderRadius: '50%',
      animation: 'flame 220ms steps(2,end) infinite alternate'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 42,
      top: -80,
      width: 48,
      height: 48,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255,209,102,0.5), rgba(255,209,102,0))',
      animation: 'glow 1600ms ease-in-out infinite'
    }
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 62,
      top: -72,
      width: 8,
      height: 28,
      background: 'var(--smoke)',
      animation: 'smoke 2200ms linear infinite'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14,
      background: 'var(--cake-frosting)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      background: 'var(--cake-body)',
      boxShadow: 'inset 0 -8px 0 0 rgba(212,144,122,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      background: 'var(--cake-plate)',
      margin: '0 -10px'
    }
  })), !blown ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(PixelButton, {
    variant: "gold",
    size: "md",
    onClick: onBlow
  }, "simulate blow")) : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-emphasis)',
      animation: 'pop-in 320ms var(--ease-snap) both'
    }
  }, "\u2665 happy birthday \u2665")), blown && /*#__PURE__*/React.createElement(Confetti, null));
}
function Confetti() {
  const bits = React.useMemo(() => Array.from({
    length: 80
  }, (_, i) => ({
    x: Math.random() * 100,
    d: Math.random() * 1.4,
    s: 4 + Math.round(Math.random() * 2) * 4,
    c: `var(--confetti-${1 + i % 6})`,
    r: Math.random() > 0.5
  })), []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      zIndex: 40
    }
  }, bits.map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'absolute',
      left: b.x + '%',
      top: -20,
      width: b.s,
      height: b.r ? b.s : b.s / 2,
      background: b.c,
      borderRadius: b.r ? '50%' : 0,
      animation: `confetti-fall 2400ms linear ${b.d}s forwards`
    }
  })));
}

/* ── 3. LETTER ── */
const LETTER = ['dear you,', 'you mean so much', 'to me', 'i am so lucky', 'to have you here', 'happy birthday', 'i love you'];
function LetterScreen({
  assembled,
  onAssemble
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...SCREEN,
      background: 'var(--warm-50)',
      flexDirection: 'column',
      padding: 'var(--screen-pad)'
    }
  }, /*#__PURE__*/React.createElement(Scallop, {
    top: true,
    color: "var(--clay-500)"
  }), assembled ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'center',
      animation: 'pop-in 340ms var(--ease-snap) both'
    }
  }, LETTER.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      animation: `tile-drop 460ms var(--ease-snap) ${i * 70}ms both`
    }
  }, /*#__PURE__*/React.createElement(LetterLine, {
    text: l
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-note)'
    }
  }, "\u2665 forever yours \u2665")) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 448,
      height: 346
    }
  }, LETTER.join('').split('').map((ch, i) => /*#__PURE__*/React.createElement(LetterTile, {
    key: i,
    char: ch,
    rotate: Math.round((Math.random() - 0.5) * 44),
    style: {
      position: 'absolute',
      left: Math.random() * 410,
      top: 190 + Math.random() * 145,
      animation: `tile-rain 700ms var(--ease-out) ${i * 8}ms both`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 54,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-strong)',
      marginBottom: 18
    }
  }, "a letter for you"), /*#__PURE__*/React.createElement(PixelButton, {
    variant: "secondary",
    size: "md",
    onClick: onAssemble
  }, "put it together"))));
}

/* ── 4. PHOTOS ── */
const PHOTOS = [{
  cx: 106,
  cy: 104,
  rot: -12,
  caption: 'make a wish!',
  note: 'the candle\nwent out &\nwe cheered so\nloud for you ♥',
  tint: 'var(--photo-tint-1)'
}, {
  cx: 366,
  cy: 96,
  rot: 9,
  caption: 'best day ever',
  note: 'remember this\nday forever.\nyou deserve\nall the love ♥',
  tint: 'var(--photo-tint-2)'
}, {
  cx: 236,
  cy: 190,
  rot: -3,
  caption: 'you & me always',
  note: 'no matter what\nlife brings, i\nwill always\nhave ur back ♥',
  tint: 'var(--photo-tint-3)'
}, {
  cx: 100,
  cy: 274,
  rot: 13,
  caption: 'birthday crew',
  note: 'these people\nlove you so\nmuch more than\nwords say ♥',
  tint: 'var(--photo-tint-4)'
}, {
  cx: 372,
  cy: 268,
  rot: -9,
  caption: 'forever memories',
  note: 'one day we will\nlook back and\nsmile at how\nyoung we were ♥',
  tint: 'var(--photo-tint-5)'
}];
function PhotosScreen() {
  const [active, setActive] = React.useState(-1);
  const [flipped, setFlipped] = React.useState(-1);
  const [seen, setSeen] = React.useState([]);
  function click(i) {
    if (active !== i) {
      setActive(i);
      setFlipped(-1);
      return;
    }
    if (flipped !== i) {
      setFlipped(i);
      setSeen(s => s.includes(i) ? s : [...s, i]);
      return;
    }
    setActive(-1);
    setFlipped(-1);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...SCREEN,
      background: 'var(--cool-50)',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement(Checker, {
    color: "var(--lilac-200)",
    size: 10,
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.35
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--rose-600)'
    }
  }, "tap a photo \xB7 tap again to flip"), PHOTOS.map((p, i) => {
    const open = active === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: 'absolute',
        zIndex: open ? 50 : 2,
        left: open ? 168 : p.cx - 72,
        top: open ? 103 : p.cy - 86,
        transition: 'left var(--dur-move) var(--ease-snap), top var(--dur-move) var(--ease-snap)',
        animation: `pop-in 320ms var(--ease-snap) ${i * 80}ms both`
      }
    }, /*#__PURE__*/React.createElement(Polaroid, _extends({}, p, {
      rotate: p.rot,
      expanded: open,
      flipped: flipped === i,
      seen: seen.includes(i),
      onClick: () => click(i)
    })));
  }));
}

/* ── 5. OUTRO ── */
function OutroScreen() {
  const [done, setDone] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...SCREEN,
      background: 'var(--surface-app)',
      flexDirection: 'column',
      gap: 20,
      paddingBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Checker, {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement(Scallop, {
    top: true,
    color: "var(--rose-300)"
  }), /*#__PURE__*/React.createElement(Scallop, {
    color: "var(--rose-300)"
  }), done && [{
    x: 44,
    y: 54,
    t: 'star',
    c: 'var(--star-1)',
    s: 25
  }, {
    x: 408,
    y: 44,
    t: 'heart',
    c: 'var(--heart-1)',
    s: 25
  }, {
    x: 214,
    y: 22,
    t: 'star',
    c: 'var(--star-2)',
    s: 20
  }, {
    x: 52,
    y: 282,
    t: 'heart',
    c: 'var(--heart-2)',
    s: 20
  }, {
    x: 396,
    y: 246,
    t: 'star',
    c: 'var(--star-3)',
    s: 20
  }, {
    x: 224,
    y: 320,
    t: 'heart',
    c: 'var(--heart-3)',
    s: 25
  }].map((d, i) => /*#__PURE__*/React.createElement(Sticker, {
    key: i,
    type: d.t,
    color: d.c,
    size: d.s,
    style: {
      position: 'absolute',
      left: d.x,
      top: d.y,
      opacity: 0,
      animation: `pop-in 340ms var(--ease-snap) ${i * 150}ms forwards, bob-soft 3000ms ease-in-out ${i * 150}ms infinite`
    }
  })), /*#__PURE__*/React.createElement(DialogBox, {
    width: 392,
    align: "center",
    tone: "pink",
    studs: true,
    style: {
      padding: '22px 18px'
    }
  }, /*#__PURE__*/React.createElement(TypewriterText, {
    charMs: 70,
    onDone: () => setDone(true),
    size: "var(--fs-screen)",
    color: "var(--text-accent)",
    lines: ["that's it!!", 'i hope you liked it :)', '', 'happy birthday!']
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-pixel)',
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-note)',
      opacity: done ? 1 : 0,
      transition: 'opacity 400ms'
    }
  }, "\u2665 made just for you \u2665"));
}
Object.assign(window, {
  IntroScreen,
  CakeScreen,
  LetterScreen,
  PhotosScreen,
  OutroScreen,
  Confetti,
  Scallop,
  Checker,
  SCREEN
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/birthday-app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.LetterTile = __ds_scope.LetterTile;

__ds_ns.LetterLine = __ds_scope.LetterLine;

__ds_ns.PhotoSlot = __ds_scope.PhotoSlot;

__ds_ns.Polaroid = __ds_scope.Polaroid;

__ds_ns.Sticker = __ds_scope.Sticker;

__ds_ns.TypewriterText = __ds_scope.TypewriterText;

__ds_ns.DialogBox = __ds_scope.DialogBox;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.PixelAvatar = __ds_scope.PixelAvatar;

__ds_ns.PixelButton = __ds_scope.PixelButton;

__ds_ns.ThoughtBubble = __ds_scope.ThoughtBubble;

__ds_ns.WindowFrame = __ds_scope.WindowFrame;

})();
