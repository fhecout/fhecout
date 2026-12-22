import { c, DESK, MOB } from './tokens.mjs';
import { T, r1, line, rect, circle, path, poly, panel, doc, monogram, notch, icon } from './svg.mjs';

const S = (d, col = c.steelLine, w = 2, a = '') => path(d, `fill="none" stroke="${col}" stroke-width="${w}" ${a}`);

/** Espiral logarítmica do náutilo, com câmaras. Devolve traçado, septos e centros. */
export function shell(cx, cy, R, { turns = 2.6, chambers = 26, b = 0.176, rot = 0 } = {}) {
  const at = (th, off = 0) => {
    const r = R * Math.exp(-b * th) * (1 - off);
    return [cx + r * Math.cos(-th + rot), cy + r * Math.sin(-th + rot)];
  };
  const inner = 1 - Math.exp(-b * 2 * Math.PI); // a parede interna é a volta seguinte
  const max = turns * 2 * Math.PI;
  const pts = [];
  for (let th = 0; th <= max; th += 0.07) pts.push(at(th));
  const spiral = 'M' + pts.map((p) => p.map(r1).join(' ')).join('L');
  const septa = [], centers = [];
  for (let i = 0; i < chambers; i++) {
    const th = 0.42 + i * 0.34;
    if (th > max - 2 * Math.PI) break;
    const a = at(th), z = at(th + 2 * Math.PI), m = at(th + 0.2, inner * 0.5);
    septa.push(`M${a.map(r1).join(' ')}Q${m.map(r1).join(' ')} ${z.map(r1).join(' ')}`);
    centers.push(at(th + 0.26, inner * 0.46));
  }
  return { spiral, septa, centers, mouth: [at(0), at(2 * Math.PI)] };
}

// Cada seção tem um instrumento próprio, desenhado em uma caixa de 300 x 120.
const inst = {
  sobre: (x, y) => S(`M${x} ${y + 60}H${x + 300}`, c.border) + `<g opacity=".95">${monogram(x + 180, y, 120, { f: c.steelLine, cc: c.accent2, w: 0.11 })}</g>`,
  stack: (x, y) => [0, 1, 2].map((i) => { const w = [300, 220, 260][i]; return path(notch(x + 300 - w, y + 4 + i * 40, w, 30, 10, 3), `fill="${[c.graphite, c.elevated, c.steel][i]}" stroke="${c.steelLine}" stroke-width="1.5"`) + [0, 1, 2, 3].map((j) => rect(x + 300 - w + 14 + j * 24, y + 15 + i * 40, 14, 8, `fill="${i === 2 && j === 1 ? c.electric : c.steelLine}"`)).join(''); }).join(''),
  formacao: (x, y) => S(`M${x} ${y + 112}H${x + 70}V${y + 78}H${x + 140}V${y + 44}H${x + 210}V${y + 10}H${x + 300}`) + [[70, 78], [140, 44], [210, 10]].map(([a, b], i) => circle(x + a, y + b, 7, `fill="${i === 2 ? c.electric : c.midnight}" stroke="${i === 2 ? c.electric : c.accent2}" stroke-width="2"`)).join(''),
  projeto: (x, y) => { const s = shell(x + 216, y + 66, 84, { chambers: 20 }); return S(s.spiral, c.accent2) + S(s.septa.join(''), c.steelLine, 1.5); },
  experiencia: (x, y) => S(`M${x} ${y + 80}H${x + 300}`) + Array.from({ length: 13 }, (_, i) => S(`M${x + i * 25} ${y + 80}v${i % 4 ? 8 : 18}`)).join('') + rect(x + 25, y + 34, 200, 22, `fill="${c.steel}"`) + rect(x + 219, y + 34, 6, 22, `fill="${c.electric}"`) + circle(x + 300, y + 80, 7, `fill="${c.electric}"`),
  certificacoes: (x, y) => [0, 1, 2].map((i) => { const cx = x + 92 + i * 84, cy = y + 60, o = (r) => Array.from({ length: 8 }, (_, k) => [cx + r * Math.cos((k + 0.5) * Math.PI / 4), cy + r * Math.sin((k + 0.5) * Math.PI / 4)]); return poly(o(40), `fill="${c.bg2}" stroke="${c.steelLine}" stroke-width="2"`) + poly(o(28), `fill="none" stroke="${c.steelLine}" stroke-width="1.2"`) + poly(o(9), `fill="${i === 1 ? c.electric : c.steelLine}"`); }).join(''),
  analytics: (x, y) => [18, 30, 22, 46, 38, 64, 52, 40, 78, 60, 96, 72].map((h, i) => rect(x + i * 25.4, y + 112 - h, 16, h, `fill="${i === 10 ? c.electric : c.steel}"`)).join('') + S(`M${x} ${y + 113}H${x + 300}`),
  foco: (x, y) => { const cx = x + 238, cy = y + 60; return circle(cx, cy, 54, `fill="none" stroke="${c.steelLine}" stroke-width="2"`) + circle(cx, cy, 30, `fill="none" stroke="${c.accent2}" stroke-width="2"`) + circle(cx, cy, 6, `fill="${c.electric}"`) + S(`M${x} ${cy}H${cx - 42}M${cx} ${y - 2}v24M${cx} ${y + 98}v24M${cx + 42} ${cy}h20`); },
  conecte: (x, y) => S(`M${x + 24} ${y + 92}H${x + 110}L${x + 170} ${y + 32}H${x + 272}`, c.accent2) + S(`M${x + 24} ${y + 32}H${x + 90}M${x + 190} ${y + 92}H${x + 272}`, c.steelLine) + [[12, 92, 1], [284, 32, 1], [12, 32, 0], [284, 92, 0]].map(([a, b, h]) => circle(x + a, y + b, 11, `fill="${h ? c.steel : c.midnight}" stroke="${h ? c.electric : c.steelLine}" stroke-width="2"`)).join(''),
};

export const SECTIONS = [
  ['sobre', 'Sobre mim'], ['stack', 'Tech Stack'], ['formacao', 'Formação em IA'], ['projeto', 'Projeto em Destaque'], ['experiencia', 'Experiência'],
  ['certificacoes', 'Certificações por Provedor'], ['analytics', 'GitHub Analytics'], ['foco', 'Foco Atual'], ['conecte', 'Conecte-se'],
];

export function plate(i, mobile) {
  const [key, title] = SECTIONS[i];
  const n = String(i + 1).padStart(2, '0');
  if (mobile) {
    const w = MOB, h = 190;
    const long = title.length > 20;
    const size = long ? 45 : 58;
    return doc({ w, h, title, body: panel(w, h) + T(n, { x: 38, y: 60, size: 26, font: 'mono500', fill: c.electric }) + T(title, { x: 35, y: 146, size, font: 'sans600', track: -0.04 }) + `<g transform="translate(452 24) scale(.5)">${inst[key](0, 0)}</g>` });
  }
  const w = DESK, h = 184;
  const size = title.length > 20 ? 58 : 82;
  return doc({ w, h, title, body: panel(w, h) + T(n, { x: 50, y: 112, size: 24, font: 'mono500', fill: c.electric }) + T(title, { x: 112, y: 119, size, font: 'sans600', track: -0.045 }) + inst[key](848, 32) });
}

/** Faixa de categoria usada em Foco Atual. Um traço por tópico da lista. */
const focusIcon = {
  Aprendendo: (x, y) => S(`M${x} ${y + 34}h14v-12h14v-12h14v-10`, c.electric, 3),
  Construindo: (x, y) => S(`M${x} ${y + 12}l21 -12l21 12v22l-21 12l-21 -12zM${x} ${y + 12}l21 12l21 -12M${x + 21} ${y + 24}v22`, c.electric, 3),
  Explorando: (x, y) => S(`M${x + 21} ${y}a21 21 0 1 0 .01 0M${x + 30} ${y + 12}l-5 13l-13 5l5 -13z`, c.electric, 3),
  'Aberto a': (x, y) => S(`M${x + 16} ${y + 4}H${x}v38h38v-16M${x + 24} ${y}h18v18M${x + 42} ${y}L${x + 18} ${y + 24}`, c.electric, 3),
};
export const FOCUS = [['aprendendo', 'Aprendendo', 4], ['construindo', 'Construindo', 2], ['explorando', 'Explorando', 1], ['aberto-a', 'Aberto a', 2]];
export function focusStrip([, title, n], mobile) {
  const w = mobile ? MOB : DESK, h = mobile ? 104 : 96;
  const right = w - (mobile ? 36 : 44);
  const tx = mobile ? 104 : 116;
  const end = right - n * 26;
  const start = tx + (mobile ? 250 : 270);
  let b = path(notch(1, 1, w - 2, h - 2, 26, 12), `fill="${c.bg2}" stroke="${c.border}" stroke-width="1.5"`);
  b += focusIcon[title](mobile ? 38 : 46, h / 2 - 22) + T(title, { x: tx, y: h / 2 + 13, size: 38, font: 'sans600', track: -0.03 });
  b += line(start, h / 2, end - 14, h / 2, c.border, 'stroke-width="1.5"');
  for (let i = 0; i < n; i++) b += rect(end + i * 26 + 6, h / 2 - 15, 12, 30, `fill="${c.steelLine}"`);
  return doc({ w, h, title, body: b });
}

/** Divisor em forma de trilha de circuito. Fundo transparente: serve nos dois temas. */
export function divider() {
  const d = 'M0 20H430L450 8H750L770 20H1200';
  return doc({
    w: 1200, h: 28, title: 'Divisor',
    css: `.t{animation:t 7s ease-in-out infinite}@keyframes t{from{stroke-dashoffset:14}to{stroke-dashoffset:-100}}`,
    body: S(d, c.muted, 1.5, 'opacity=".55"') + `<path class="t" pathLength="100" d="${d}" fill="none" stroke="${c.accent2}" stroke-width="3" stroke-dasharray="14 200" stroke-dashoffset="-43"/>`,
  });
}

// Ícones de linha (20 x 20) para o texto. O azul tem contraste nos temas claro e escuro.
const L = (d) => `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="${c.accent2}" stroke-width="1.6" stroke-linecap="square">${d}</svg>\n`;
export const inlineIcons = {
  construindo: L('<path d="M2.5 6 10 2l7.5 4v8L10 18l-7.5-4zM2.5 6 10 10l7.5-4M10 10v8"/>'),
  aprofundando: L('<path d="M2 17h5v-5h5V7h5V2"/>'),
  local: L('<path d="M10 18S3.5 12.500 3.500 8a6.500 6.500 0 0 1 13 0c0 4.500-6.500 10-6.500 10z"/><circle cx="10" cy="8" r="2"/>'),
  aberto: L('<path d="M8 4H3v13h13v-5M11 3h6v6M17 3 9 11"/>'),
  periodo: L('<path d="M3 4.500h14V17H3zM3 8.500h14M7 2v4M13 2v4"/>'),
  stack: L('<path d="m10 2 8 4-8 4-8-4zM2 10l8 4 8-4M2 14l8 4 8-4"/>'),
  destaques: L('<path d="M10 2v5M10 13v5M2 10h5M13 10h5"/><circle cx="10" cy="10" r="3"/>'),
  seguranca: L('<path d="M10 2 3.500 4.500V10c0 4 3 6.500 6.500 8 3.500-1.500 6.500-4 6.500-8V4.500z"/>'),
  observabilidade: L('<path d="M2 11h4l2.500-7 3 12L14 9l1 2h3"/>'),
  automacao: L('<circle cx="10" cy="10" r="7.500"/><path d="M10 5.500V10l3 2"/>'),
  repositorio: L('<circle cx="5" cy="4.500" r="2"/><circle cx="5" cy="15.500" r="2"/><circle cx="15" cy="7" r="2"/><path d="M5 6.500v7M15 9c0 3-10 1.500-10 4.500"/>'),
};
