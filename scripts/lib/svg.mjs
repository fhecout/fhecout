import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { c, RADIUS } from './tokens.mjs';

const fonts = JSON.parse(readFileSync(new URL('../fonts/glyphs.json', import.meta.url), 'utf8'));
export const r1 = (n) => Math.round(n * 10) / 10;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function walk(str, font, size, track, cb) {
  const f = fonts[font];
  const k = size / 1000;
  let x = 0;
  const s = [...String(str)];
  s.forEach((ch, i) => {
    const g = f.glyphs[ch];
    if (!g) throw new Error(`Caractere sem contorno: "${ch}" em "${str}". Veja scripts/fonts/build-glyphs.mjs`);
    cb?.(g[1], x);
    x += g[0] * k + (i < s.length - 1 ? track * size + (f.kern[ch + s[i + 1]] || 0) * k : 0);
  });
  return x;
}
export const measure = (str, { font = 'sans500', size = 20, track = 0 } = {}) => walk(str, font, size, track);

/** Texto como contorno: idêntico em qualquer aparelho, sem carregar fonte. */
export function T(str, { x = 0, y = 0, font = 'sans500', size = 20, track = 0, fill = c.silver, anchor = 'start', cls, op } = {}) {
  const w = anchor === 'start' ? 0 : measure(str, { font, size, track });
  const ox = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
  const k = size / 1000;
  let d = '';
  let cx = 0, cy = 0; // posição já arredondada: coordenadas relativas, sem acumular erro
  let sx = 0, sy = 0;
  walk(str, font, size, track, (cmds, gx) => {
    for (const [t, ...p] of cmds) {
      if (t === 'Z') { d += 'z'; cx = sx; cy = sy; continue; }
      const abs = p.map((v, i) => r1(i % 2 ? y + v * k : ox + gx + v * k));
      const rel = abs.map((v, i) => r1(v - (i % 2 ? cy : cx)));
      if (t === 'M') d += `M${abs[0]} ${abs[1]}`;
      else if (t === 'L' && rel[1] === 0) d += `h${rel[0]}`;
      else if (t === 'L' && rel[0] === 0) d += `v${rel[1]}`;
      else d += t.toLowerCase() + rel.map((v, i) => (i && v >= 0 ? ' ' : '') + v).join('');
      [cx, cy] = abs.slice(-2);
      if (t === 'M') { sx = cx; sy = cy; }
    }
  });
  return `<path${cls ? ` class="${cls}"` : ''} fill="${fill}"${op ? ` opacity="${op}"` : ''} d="${d}"/>`;
}

export function wrap(str, width, opts) {
  const lines = [];
  let cur = '';
  for (const w of str.split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && measure(next, opts) > width) { lines.push(cur); cur = w; } else cur = next;
  }
  return [...lines, cur];
}
export const block = (str, width, { y, lh, ...o }) => wrap(str, width, o).map((l, i) => T(l, { ...o, y: y + i * lh })).join('');

export const rect = (x, y, w, h, a = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" ${a}/>`;
export const line = (x1, y1, x2, y2, stroke = c.border, a = '') => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${stroke}" fill="none" ${a}/>`;
export const circle = (x, y, r, a = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" ${a}/>`;
export const path = (d, a = '') => `<path d="${d}" ${a}/>`;
export const poly = (pts, a = '') => `<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" ${a}/>`;
export const icon = (d, x, y, size, fill = c.text2) => `<path transform="translate(${r1(x)} ${r1(y)}) scale(${Math.round((size / 24) * 1000) / 1000})" fill="${fill}" d="${d}"/>`;

/** Retângulo com um canto cortado a 45°, o mesmo corte do monograma. */
export const notch = (x, y, w, h, n = 14, r = 6) =>
  `M${r1(x + r)} ${r1(y)}H${r1(x + w - n)}L${r1(x + w)} ${r1(y + n)}V${r1(y + h - r)}Q${r1(x + w)} ${r1(y + h)} ${r1(x + w - r)} ${r1(y + h)}H${r1(x + r)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - r)}V${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Z`;

/** Monograma FC: o braço do meio do F continua e vira o C. s = altura. */
export function monogram(x, y, s, { f = c.silver, cc = c.electric, w = 0.13, cls = false } = {}) {
  const u = s;
  const sw = s * w;
  const h = sw / 2;
  const F = `M${r1(x + h)} ${r1(y + u)}V${r1(y + u * 0.2)}L${r1(x + u * 0.2)} ${r1(y + h)}H${r1(x + u * 0.8)}`;
  const F2 = `M${r1(x + h)} ${r1(y + u * 0.42)}H${r1(x + u * 0.36)}`;
  const C = `M${r1(x + u * 0.36)} ${r1(y + u * 0.42)}H${r1(x + u)}M${r1(x + u * 0.42)} ${r1(y + u * 0.42)}V${r1(y + u * 0.8)}L${r1(x + u * 0.555)} ${r1(y + u - h)}H${r1(x + u)}`;
  const a = `fill="none" stroke-width="${r1(sw)}" stroke-linejoin="miter"`;
  return `<g ${a}><path${cls ? ' class="mf"' : ''} pathLength="1" d="${F}" stroke="${f}"/><path${cls ? ' class="mf"' : ''} pathLength="1" d="${F2}" stroke="${f}"/><path${cls ? ' class="mc"' : ''} pathLength="1" d="${C}" stroke="${cc}"/></g>`;
}
export const monogramCss = `.mf,.mc{stroke-dasharray:1;animation:draw 1.1s cubic-bezier(.6,0,.2,1) backwards}.mc{animation-delay:.7s}@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`;

/** Pulso de luz que percorre um traçado. Sem animação, some e fica só a linha. */
export const pulse = (d, { dur = 5, delay = 0, len = 6, w = 2.5, stroke = c.electric, rev = false } = {}) =>
  `<path class="${rev ? 'pr' : 'p'}" pathLength="100" d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${len} 200" stroke-dashoffset="${len + 1}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
export const pulseCss = `.p{animation:flow linear infinite}.pr{animation:flow linear infinite reverse}@keyframes flow{to{stroke-dashoffset:-101}}`;

export const panel = (w, h, { fill = c.midnight, r = RADIUS, stroke = c.border } = {}) =>
  `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;

export function doc({ w, h, title, desc = '', defs = '', css = '', body }) {
  const style = css ? `<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title>${desc ? `<desc>${esc(desc)}</desc>` : ''}${style}${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>\n`;
}
export function save(file, svg) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, svg);
}
