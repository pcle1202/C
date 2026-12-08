// Builds src/christmas.html (ch.2) from the design source in "ai/UI mockups for bdap-project/".
//   usage (from the repo root):  node tools/build_christmas.js
// The game itself is the handoff file, unchanged. Art lives in src/assets/, the runtime in src/vendor/.
// Only the edits below are applied. Each must match EXACTLY once or the script aborts without writing.
// Run after any change to "bdap Christmas.dc.html". Swapping art in src/assets/xmas/ needs no rebuild.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const DIR = 'ai/UI mockups for bdap-project';
const SRC = path.join(ROOT, DIR, 'bdap Christmas.dc.html');
const CH1 = path.join(ROOT, 'src', 'bdap.html');
const OUT = path.join(ROOT, 'src', 'christmas.html');
let t = fs.readFileSync(SRC, 'utf8');

function rep(name, find, to) {
  const n = find instanceof RegExp ? (t.match(new RegExp(find.source, 'g')) || []).length : t.split(find).length - 1;
  if (n !== 1) throw new Error(`[${name}] expected exactly 1 match, got ${n}`);
  t = t.replace(find, () => to);
  console.log('ok  ', name);
}

// offline fonts: reuse the DotGothic16 + Indie Flower files already inlined in ch.1
function fonts() {
  const h = fs.readFileSync(CH1, 'utf8');
  const get = (k) => JSON.parse(h.match(new RegExp(`<script type="__bundler/${k}"[^>]*>([\\s\\S]*?)</script>`))[1].trim());
  const manifest = get('manifest');
  const faces = (get('template').match(/@font-face\s*{[^}]*}/g) || []).filter((f) => /'(DotGothic16|Indie Flower)'/.test(f));
  if (!faces.length) throw new Error('no fonts found in src/bdap.html');
  return faces.map((f) => f.replace(/url\("([^"]+)"\)/, (_, id) => {
    const a = manifest[id];
    if (!a || a.compressed) throw new Error('unexpected font entry ' + id);
    return `url("data:${a.mime};base64,${a.data}")`;
  })).join('\n');
}

// runtime: no open-from-disk shim, React loaded locally (support.js would otherwise fetch it from unpkg)
rep('no disk shim', /<script src="\.\/_runtime\/open-from-disk\.js"[^>]*><\/script>/, '');
rep('local runtime', '<script src="./support.js"></script>',
  `<title>cyrus</title>\n<style>\n${fonts()}\n</style>\n` +
  '<script src="vendor/react.js"></script>\n<script src="vendor/react-dom.js"></script>\n<script src="vendor/support.js"></script>');
rep('no font preconnect', '<link rel="preconnect" href="https://fonts.googleapis.com">\n', '');
rep('no google fonts', /<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n/, '');

// strip the test scaffolding: purple page, jump bar, frame shadow. Only the 480x480 square remains.
rep('page background', 'body{margin:0;background:#2A2236}', 'body{margin:0;background:#000;overflow:hidden}');
rep('page wrapper', 'min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px 16px;box-sizing:border-box', 'width:480px;height:480px');
rep('test bar', /  <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:480px;opacity:\.55"[\s\S]*?<\/sc-for>\s*<\/div>\n/, '');
rep('frame shadow', 'touch-action:none;box-shadow:0 0 0 4px #4A3426,0 0 0 8px #8A5A3C,0 14px 0 8px rgba(0,0,0,.35)', 'touch-action:none');

// [1] birthday opens the app's ch.1 (keeps ?realdate=1)
rep('chapter 1 link', "location.href = 'bdap Game.dc.html'", "location.href = 'bdap.html' + location.search");

// ?realdate=1 must be able to lock ch.2 outside december: the demo default would always win
rep('real date lock', '&quot;editor&quot;:&quot;boolean&quot;,&quot;default&quot;:true,', '&quot;editor&quot;:&quot;boolean&quot;,');

// replay (y + enter) must start clean: these flags were missing from fresh(), so a replay kept them
rep('replay reset', "fade: false, jumpAt: 0, drag: null, endIn: '', hov: false }; }",
  "fade: false, jumpAt: 0, drag: null, endIn: '', hov: false, celebrated: false, shown: false, treeTaught: false, shots: 0, cut: false, walkDoor: false, outGoal: null }; }");

fs.writeFileSync(OUT, t);
console.log('written', OUT, t.length);
