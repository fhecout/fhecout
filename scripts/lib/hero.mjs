import { c, DESK, MOB } from './tokens.mjs';
import { T, r1, line, circle, poly, path, panel, doc, monogram, monogramCss, pulse, pulseCss, measure } from './svg.mjs';

const C30 = Math.cos(Math.PI / 6);
const iso = (ox, oy, k) => (x, y, z = 0) => [ox + (x - y) * C30 * k, oy + (x + y) * 0.5 * k - z * k];
const D = (pts) => 'M' + pts.map((p) => p.map(r1).join(' ')).join('L');

/** Três camadas em isometria: APIs, Automações e IA, ligadas por traços. */
export function stack({ ox, oy, k, labels, gap = 150, labelSize = 26, labelX }) {
  const P = iso(ox, oy, k);
  const S = 300;
  const t = 12;
  let o = '';
  const slab = (z, top, edge) => {
    const a = P(0, 0, z), b = P(S, 0, z), d = P(S, S, z), e = P(0, S, z);
    const d2 = P(S, S, z - t), b2 = P(S, 0, z - t), e2 = P(0, S, z - t);
    return poly([e, d, d2, e2], `fill="${c.bg2}" stroke="${edge}" stroke-width="1.2"`) +
      poly([d, b, b2, d2], `fill="${c.midnight}" stroke="${edge}" stroke-width="1.2"`) +
      poly([a, b, d, e], `fill="url(#${top})" stroke="${edge}" stroke-width="1.5"`);
  };
  const seg = (z, pts, stroke, w = 2, a = '') => path(D(pts.map(([x, y]) => P(x, y, z))), `fill="none" stroke="${stroke}" stroke-width="${w}" ${a}`);
  const dot = (z, x, y, r, fill) => {
    const [px, py] = P(x, y, z);
    return `<ellipse cx="${r1(px)}" cy="${r1(py)}" rx="${r1(r * k * 1.22)}" ry="${r1(r * k * 0.71)}" fill="${fill}"/>`;
  };
  const risers = [[60, 240], [150, 150], [240, 60], [240, 240]];
  const riser = (z0, z1, delay) => risers.map(([x, y], i) => {
    const d = D([P(x, y, z0), P(x, y, z1)]);
    return path(d, `stroke="${c.steel}" stroke-width="1.5" fill="none"`) + (i % 2 === delay % 2 ? pulse(d, { dur: 3.2, delay: -(i * 0.9 + delay), len: 22, w: 2.5 }) : '');
  }).join('');

  // APIs: linhas de rotas, cada uma com um trecho ativo
  o += slab(0, 'g0', c.steel);
  for (let i = 0; i < 9; i++) {
    const y = 36 + i * 28.5;
    const w = [210, 150, 228, 120, 190, 228, 96, 170, 210][i];
    o += seg(0, [[36, y], [264, y]], c.border, 1.2) + seg(0, [[36, y], [36 + w, y]], i === 2 || i === 5 ? c.accent2 : c.steelLine, 3);
  }
  o += riser(0, gap - t, 0);
  // Automações: fluxo com desvios
  o += slab(gap, 'g1', c.steelLine);
  const flows = [[[36, 60], [110, 60], [110, 150], [264, 150]], [[36, 240], [150, 240], [150, 150]], [[110, 60], [240, 60], [240, 240], [190, 240]]];
  o += flows.map((f) => seg(gap, f, c.accent2, 2, 'opacity=".75"')).join('');
  for (const [x, y] of [[36, 60], [36, 240], [264, 150], [190, 240]]) o += dot(gap, x, y, 7, c.silver);
  for (const [x, y] of [[110, 60], [150, 150], [240, 150]]) o += dot(gap, x, y, 10, c.electric);
  o += riser(gap, 2 * gap - t, 1);
  // IA: rede em camadas
  o += slab(2 * gap, 'g2', c.accent2);
  const L = [[50, [75, 150, 225]], [125, [45, 115, 185, 255]], [200, [75, 150, 225]], [262, [150]]];
  let net = '';
  for (let i = 0; i < L.length - 1; i++) for (const y0 of L[i][1]) for (const y1 of L[i + 1][1]) net += D([P(L[i][0], y0, 2 * gap), P(L[i + 1][0], y1, 2 * gap)]);
  o += path(net, `fill="none" stroke="${c.electric}" stroke-width="1" opacity=".38"`);
  const hot = [[50, 150], [125, 115], [200, 225], [262, 150]].map(([x, y]) => P(x, y, 2 * gap));
  o += path(D(hot), `fill="none" stroke="${c.highlight}" stroke-width="2"`) + pulse(D(hot), { dur: 3.2, delay: -1, len: 12, w: 4, stroke: c.silver });
  L.forEach(([x, ys], i) => ys.forEach((y) => { o += dot(2 * gap, x, y, i === 3 ? 13 : 8, i === 3 ? c.silver : c.electric); }));

  labels.forEach((label, i) => {
    const [x, y] = P(S, 0, i * gap);
    const lx = labelX ?? x + 36;
    o += line(x + 6, y, lx - 12, y, c.muted, 'stroke-width="1.2"') + circle(x, y, 3.5, `fill="${c.silver}"`);
    o += T(label, { x: lx, y: y + labelSize * 0.35, size: labelSize, font: 'sans500' });
  });
  return o;
}
export const stackDefs =
  `<linearGradient id="g0" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.graphite}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient>` +
  `<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.elevated}"/><stop offset="1" stop-color="${c.graphite}"/></linearGradient>` +
  `<linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1E3A5F"/><stop offset="1" stop-color="${c.graphite}"/></linearGradient>` +
  `<radialGradient id="glow"><stop stop-color="${c.steel}" stop-opacity=".75"/><stop offset="1" stop-color="${c.steel}" stop-opacity="0"/></radialGradient>`;

const LINES = ['Desenvolvedor Back-end', 'Node.js | TypeScript | Python | PostgreSQL', 'Explorando IA e Agentes Autônomos'];
const LABELS = ['APIs', 'Automações', 'IA'];
const lineCss = `.lt{animation:lt 9s infinite}@keyframes lt{0%,30%,100%{fill:${c.silver}}36%,94%{fill:${c.text2}}}.ln{animation:ln 9s infinite}@keyframes ln{0%,30%{opacity:1}36%,94%{opacity:.0}100%{opacity:1}}.l1{animation-delay:-6s}.l2{animation-delay:-3s}`;

function rows({ x, y, w, size, lh }) {
  return LINES.map((l, i) => {
    const yy = y + i * lh;
    return line(x, yy - lh * 0.64, x + w, yy - lh * 0.64, c.border, 'stroke-width="1.2"') +
      T(l, { x, y: yy, size, font: 'mono400', fill: i ? c.text2 : c.silver, cls: `lt l${i}` }) +
      `<g class="ln l${i}"${i ? ' opacity="0"' : ''}><rect x="${r1(x + measure(l, { size, font: 'mono400' }) + 8)}" y="${r1(yy - size * 0.78)}" width="${r1(size * 0.55)}" height="${r1(size)}" fill="${c.electric}"/></g>`;
  }).join('');
}

export function hero(mobile) {
  const css = monogramCss + pulseCss + lineCss;
  const title = 'Felipe Couto. Desenvolvedor Back-end. APIs, Automações, IA.';
  const desc = LINES.join('. ');
  if (mobile) {
    const w = MOB, h = 1130;
    const body = panel(w, h) + `<ellipse cx="320" cy="690" rx="360" ry="300" fill="url(#glow)"/>` +
      monogram(44, 44, 50, { cls: true }) + T('fhecout', { x: 596, y: 80, size: 26, font: 'mono400', fill: c.text2, anchor: 'end' }) +
      T('Felipe', { x: 38, y: 236, size: 148, font: 'sans600', track: -0.05 }) + T('Couto', { x: 38, y: 366, size: 148, font: 'sans600', track: -0.05 }) +
      T('Desenvolvedor Back-end', { x: 44, y: 432, size: 38, font: 'sans400', track: -0.01 }) +
      stack({ ox: 232, oy: 722, k: 0.72, gap: 145, labels: LABELS, labelSize: 27, labelX: 452 }) +
      rows({ x: 44, y: 1002, w: 552, size: 21, lh: 42 });
    return doc({ w, h, title, desc, css, defs: stackDefs, body });
  }
  const w = DESK, h = 640;
  const body = panel(w, h) + `<ellipse cx="850" cy="320" rx="460" ry="330" fill="url(#glow)"/>` +
    monogram(56, 52, 46, { cls: true }) + T('fhecout', { x: 122, y: 85, size: 21, font: 'mono400', fill: c.text2 }) +
    T('Felipe', { x: 48, y: 268, size: 172, font: 'sans600', track: -0.055 }) + T('Couto', { x: 48, y: 416, size: 172, font: 'sans600', track: -0.055 }) +
    T('Desenvolvedor Back-end', { x: 56, y: 482, size: 34, font: 'sans400', track: -0.01 }) +
    stack({ ox: 772, oy: 336, k: 0.84, gap: 150, labels: LABELS, labelSize: 24 }) +
    rows({ x: 56, y: 536, w: 480, size: 17.5, lh: 32 });
  return doc({ w, h, title, desc, css, defs: stackDefs, body });
}
