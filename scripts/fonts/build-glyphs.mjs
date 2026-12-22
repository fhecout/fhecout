// Converte Geist e IBM Plex Mono em contornos (glyphs.json).
// Só precisa rodar de novo se faltar algum caractere. Uso:
//   npm i --prefix /tmp/fontes opentype.js@1.3.4 @fontsource/geist-sans @fontsource/ibm-plex-mono
//   node scripts/fonts/build-glyphs.mjs /tmp/fontes/node_modules
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2]);
const opentype = createRequire(root + '/')('opentype.js');
const files = {
  sans400: '@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff',
  sans500: '@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff',
  sans600: '@fontsource/geist-sans/files/geist-sans-latin-600-normal.woff',
  mono400: '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff',
  mono500: '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff',
};
let chars = '';
for (let c = 32; c < 127; c++) chars += String.fromCharCode(c);
chars += 'ÀÁÂÃÇÉÊÍÓÔÕÚÜàáâãçéêíóôõúüºª·•–—“”';

const out = {};
for (const [key, file] of Object.entries(files)) {
  const buf = readFileSync(`${root}/${file}`);
  const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  const k = 1000 / font.unitsPerEm;
  const glyphs = {};
  for (const ch of chars) {
    const g = font.charToGlyph(ch);
    if (!g.index) { console.warn(key, 'sem', ch); continue; }
    const cmds = g.path.commands.map(({ type, ...p }) => {
      const n = (v) => Math.round(v * k);
      if (type === 'Z') return ['Z'];
      if (type === 'C') return ['C', n(p.x1), n(-p.y1), n(p.x2), n(-p.y2), n(p.x), n(-p.y)];
      if (type === 'Q') return ['Q', n(p.x1), n(-p.y1), n(p.x), n(-p.y)];
      return [type, n(p.x), n(-p.y)];
    });
    glyphs[ch] = [Math.round(g.advanceWidth * k), cmds];
  }
  const kern = {};
  if (key.startsWith('sans')) {
    for (const a of chars) for (const b of chars) {
      const v = Math.round(font.getKerningValue(font.charToGlyph(a), font.charToGlyph(b)) * k);
      if (v) kern[a + b] = v;
    }
  }
  out[key] = { glyphs, kern };
  console.log(key, Object.keys(glyphs).length, 'glifos', Object.keys(kern).length, 'pares');
}
writeFileSync(new URL('./glyphs.json', import.meta.url), JSON.stringify(out));
