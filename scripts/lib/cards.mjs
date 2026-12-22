import { c, DESK, MOB } from './tokens.mjs';
import { T, r1, line, rect, circle, path, panel, doc, notch, icon, measure, wrap, monogram, monogramCss, pulse, pulseCss } from './svg.mjs';
import { brand } from './brand-icons.mjs';

/* ---------- Tech Stack ---------- */
const N = { js: 'JavaScript', ts: 'TypeScript', py: 'Python', node: 'Node.js', express: 'Express', postgres: 'PostgreSQL', sqlite: 'SQLite', git: 'Git', github: 'GitHub', vscode: 'VS Code', electron: 'Electron' };
export const STACK = [
  ['linguagens', 'Linguagens', ['js', 'ts', 'py', 'node']],
  ['backend-dados', 'Backend & Dados', ['node', 'ts', 'express', 'postgres', 'sqlite']],
  ['ferramentas-devops', 'Ferramentas & DevOps', ['git', 'github', 'vscode', 'electron']],
];
export const stackAlt = ([, t, items]) => `${t}: ${items.map((i) => N[i]).join(', ')}`;
const chip = (id, x, y, w, h, s) => path(notch(x, y, w, h, 16, 6), `fill="${c.graphite}" stroke="${c.border}" stroke-width="1.5"`) +
  icon(brand[id], x + (w - s) / 2, y + h * 0.24, s, c.silver) + T(N[id], { x: x + w / 2, y: y + h - 24, size: 20, font: 'sans500', anchor: 'middle', fill: c.text2 });

export function stackModule([, title, items], mobile) {
  if (mobile) {
    const cols = 2, gap = 16, cw = (MOB - 76 - gap) / 2, ch = 132;
    const rowsN = Math.ceil(items.length / cols);
    const h = 128 + rowsN * (ch + gap) + 20;
    let b = panel(MOB, h, { fill: c.bg2 }) + T(title, { x: 38, y: 74, size: 40, font: 'sans600', track: -0.03 });
    b += line(38, 102, MOB - 38, 102, c.steelLine, 'stroke-width="2"');
    items.forEach((id, i) => {
      const last = i === items.length - 1 && items.length % 2;
      const x = 38 + (i % 2) * (cw + gap), y = 128 + Math.floor(i / 2) * (ch + gap);
      b += chip(id, x, y, last ? cw * 2 + gap : cw, ch, 46);
    });
    return doc({ w: MOB, h, title: stackAlt([, title, items]), body: b });
  }
  // Barramento: o título alimenta uma linha e cada tecnologia é um módulo conectado nela.
  const w = DESK, h = 244, x0 = 336, gap = 16;
  const cw = (w - 40 - x0 - gap * (items.length - 1)) / items.length;
  let b = panel(w, h, { fill: c.bg2 });
  wrap(title, 260, { size: 38, font: 'sans600', track: -0.035 }).forEach((l, i, a) => { b += T(l, { x: 44, y: 92 + i * 44 - (a.length - 1) * 8, size: 38, font: 'sans600', track: -0.035 }); });
  const by = 40;
  b += path(`M44 ${by}H${r1(x0 + (cw + gap) * (items.length - 1) + cw / 2)}`, `stroke="${c.steelLine}" stroke-width="2" fill="none"`) + circle(44, by, 5, `fill="${c.electric}"`);
  items.forEach((id, i) => {
    const x = x0 + i * (cw + gap);
    b += line(x + cw / 2, by, x + cw / 2, 68, c.steelLine, 'stroke-width="2"') + circle(x + cw / 2, by, 4, `fill="${c.bg2}" stroke="${c.accent2}" stroke-width="2"`) + chip(id, x, 68, cw, 140, 50);
  });
  return doc({ w, h, title: stackAlt([, title, items]), body: b });
}

/* ---------- Formação ---------- */
export const PATHS = [
  ['Microsoft Learn', 'microsoft', ['Conceitos de IA', 'Machine Learning', 'NLP', 'Fala / Voz', 'Visão Computacional', 'Extração de Dados', 'Agentes de IA']],
  ['AWS', 'aws', ['Prompt Engineering']],
  ['Anthropic', 'anthropic', ['Fluência em IA', 'Protocolos de Agentes']],
];
export function learning(mobile) {
  const title = 'Áreas de formação por provedor. ' + PATHS.map(([p, , a]) => `${p}: ${a.join(', ')}`).join('. ');
  if (mobile) {
    let y = 40, b = '';
    for (const [p, ic, areas] of PATHS) {
      b += icon(brand[ic], 38, y, 34, c.silver) + T(p, { x: 90, y: y + 28, size: 32, font: 'sans600', track: -0.02 });
      const y0 = y + 48;
      y = y0 + 34;
      areas.forEach((a, i) => { b += line(55, y - 8, 92, y - 8, c.steelLine, 'stroke-width="2"') + circle(96, y - 8, 7, `fill="${c.bg2}" stroke="${c.electric}" stroke-width="2.500"`) + T(a, { x: 122, y, size: 27, font: 'sans400', fill: c.silver }); y += 48; });
      b += line(55, y0, 55, y - 56, c.steelLine, 'stroke-width="2"');
      y += 22;
    }
    return doc({ w: MOB, h: y, title, body: panel(MOB, y, { fill: c.bg2 }) + b });
  }
  const w = DESK, h = 440;
  let b = panel(w, h, { fill: c.bg2 });
  const lane = (x, y, step, [p, ic, areas], css = '') => {
    b += icon(brand[ic], x, y, 32, c.silver) + T(p, { x: x + 46, y: y + 25, size: 27, font: 'sans600', track: -0.02 });
    const ly = y + 78;
    b += path(`M${x + 8} ${ly}H${x + 8 + step * (areas.length - 1)}`, `stroke="${c.steelLine}" stroke-width="2" fill="none"`);
    areas.forEach((a, i) => {
      const nx = x + 8 + i * step;
      b += circle(nx, ly, 8, `fill="${c.bg2}" stroke="${c.electric}" stroke-width="2.500"`);
      wrap(a, step - 14, { size: 19, font: 'sans400' }).forEach((l, j) => { b += T(l, { x: nx - 8, y: ly + 38 + j * 25, size: 19, font: 'sans400' }); });
    });
  };
  lane(44, 40, 160, PATHS[0]);
  b += line(44, 224, w - 44, 224, c.border, 'stroke-width="1.5"');
  lane(44, 258, 200, PATHS[1]);
  lane(524, 258, 200, PATHS[2]);
  return doc({ w, h, title, body: b });
}

/* ---------- Certificações ---------- */
export const CERTS = {
  anthropic: ['Anthropic', 'anthropic', [['AI Fluency', 'Framework & Foundations'], ['Introduction to', 'Model Context Protocol']]],
  microsoft: ['Microsoft Learn', 'microsoft', [['Conceitos de', 'IA'], ['Conceitos de', 'Machine Learning'], ['Conceitos de', 'NLP'], ['Conceitos de', 'Fala de IA'], ['Conceitos de', 'Visão Computacional'], ['Conceitos de', 'Extração de Dados'], ['Applied Skill', 'Criar um Agente de IA']]],
  aws: ['AWS', 'aws', [['Foundations of', 'Prompt Engineering']]],
};
export const certAlt = ([p, , l]) => `Certificações ${p}: ${l.map((x) => x.join(' ')).join('; ')}`;
export function certs(cert, mobile) {
  const [, ic, list] = cert;
  const w = mobile ? MOB : DESK, gap = mobile ? 14 : 16;
  const card = (x, y, cw, ch, [a, b]) => {
    const s = mobile ? 28 : 25;
    let o = path(notch(x, y, cw, ch, 30, 8), `fill="${c.graphite}" stroke="${c.steel}" stroke-width="1.5"`) + path(`M${r1(x + cw - 30)} ${r1(y)}L${r1(x + cw)} ${r1(y + 30)}`, `stroke="${c.electric}" stroke-width="2.500"`);
    o += icon(brand[ic], x + 26, y + 26, 28, c.text2) + T(a, { x: x + 68, y: y + 47, size: mobile ? 23 : 19, font: 'sans400', fill: c.text2 });
    return o + T(b, { x: x + 26, y: y + ch - 28, size: s, font: 'sans600', track: -0.02 });
  };
  let b = '', h;
  if (mobile) {
    const ch = 126;
    list.forEach((l, i) => { b += card(1, 1 + i * (ch + gap), w - 2, ch, l); });
    h = 2 + list.length * (ch + gap) - gap;
  } else {
    const ch = 132;
    // Microsoft: 4 + 3. A segunda linha tem módulos mais largos.
    const rows = list.length > 4 ? [list.slice(0, 4), list.slice(4)] : [list];
    rows.forEach((r, j) => { const cw = (w - 2 - gap * (r.length - 1)) / r.length; r.forEach((l, i) => { b += card(1 + i * (cw + gap), 1 + j * (ch + gap), cw, ch, l); }); });
    h = 2 + rows.length * (ch + gap) - gap;
  }
  return doc({ w, h, title: certAlt(cert), body: b });
}

/* ---------- Experiência ---------- */
export function timeline(mobile) {
  const w = mobile ? MOB : DESK, h = mobile ? 400 : 312;
  const x0 = mobile ? 40 : 48, x1 = w - (mobile ? 44 : 60);
  const Y = (y, m = 0) => x0 + ((y + m / 12 - 2023) / 3.18) * (x1 - x0);
  const ay = h - (mobile ? 74 : 66);
  let b = panel(w, h, { fill: c.bg2 });
  b += line(x0, ay, x1, ay, c.muted, 'stroke-width="1.5"');
  for (let m = 0; m <= 36; m++) b += line(Y(2023, m), ay, Y(2023, m), ay + (m % 12 ? 7 : 16), c.muted, 'stroke-width="1.5"');
  for (const y of mobile ? [2023, 2024, 2025] : [2023, 2024, 2025, 2026]) b += T(String(y), { x: Y(y), y: ay + 42, size: mobile ? 23 : 19, font: 'mono400', fill: c.text2 });
  const s = mobile ? 27 : 26, a = Y(2023, 3), z = Y(2025, 12);
  const by = mobile ? 122 : 94;
  b += T('Artean Tecnologia', { x: a, y: by - 44, size: s + 4, font: 'sans600', track: -0.02 }) + T('abr de 2023 – dez de 2025', { x: a, y: by - 14, size: mobile ? 23 : 18, font: 'mono400', fill: c.text2 });
  b += path(notch(a, by, z - a, 34, 14, 3), `fill="${c.steel}" stroke="${c.accent2}" stroke-width="1.5"`) + rect(a, by, 7, 34, `fill="${c.electric}"`);
  b += line(a, by + 34, a, ay, c.border, 'stroke-width="1.5" stroke-dasharray="3 5"') + line(z, by + 34, z, ay, c.border, 'stroke-width="1.5" stroke-dasharray="3 5"');
  // Freelancer: o README só diz "Atualmente". Sem data de início, fica um ponto, não uma barra.
  const fy = ay - (mobile ? 74 : 54);
  b += line(x1, fy, x1, ay, c.accent2, 'stroke-width="1.5"') + circle(x1, ay, 6, `fill="${c.electric}"`) + `<circle class="now" cx="${x1}" cy="${fy}" r="9" fill="${c.electric}"/>`;
  const fw = measure('Freelancer', { size: s + 4, font: 'sans600', track: -0.02 });
  b += T('Freelancer', { x: x1 - 26, y: fy + (mobile ? -2 : 9), size: s + 4, font: 'sans600', track: -0.02, anchor: 'end' });
  b += T('Atualmente', mobile ? { x: x1 - 26, y: fy + 28, size: 23, font: 'mono400', fill: c.text2, anchor: 'end' } : { x: x1 - 26 - fw - 18, y: fy + 8, size: 18, font: 'mono400', fill: c.text2, anchor: 'end' });
  return doc({ w, h, title: 'Linha do tempo: Artean Tecnologia, abr de 2023 – dez de 2025. Freelancer, atualmente.', css: `.now{animation:now 3s ease-in-out infinite}@keyframes now{50%{opacity:.4}}`, body: b });
}

/* ---------- Contatos ---------- */
const pin = 'M12 23S4 15.500 4 9.500a8 8 0 0 1 16 0C20 15.500 12 23 12 23zm0-10.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6z';
const mail = 'M2 4h20v16H2zm2.300 2L12 12l7.700-6zM4 8.200V18h16V8.200l-8 6.200z';
export const BUTTONS = [['local', 'Curitiba, Brasil', pin], ['linkedin', 'LinkedIn', brand.linkedin], ['email', 'Email', mail], ['github', 'GitHub', brand.github]];
export function button([, label, ic]) {
  const w = 162, h = 46;
  const tw = measure(label, { size: 15, font: 'sans500' });
  const x = (w - 18 - 10 - tw) / 2;
  return doc({ w, h, title: label, body: path(notch(0.75, 0.75, w - 1.5, h - 1.5, 10, 6), `fill="${c.graphite}" stroke="${c.steelLine}" stroke-width="1.2" fill-rule="evenodd"`) + icon(ic, x, h / 2 - 9, 18, c.electric).replace('<path', '<path fill-rule="evenodd"') + T(label, { x: x + 28, y: h / 2 + 5.4, size: 15, font: 'sans500' }) });
}
export const CONTACTS = [['gmail', 'Gmail', 'feliperafaeldocouto@hotmail.com'], ['linkedin', 'LinkedIn', 'in/felipe-couto-93a86a254'], ['github', 'GitHub', 'github.com/fhecout'], ['instagram', 'Instagram', 'instagram.com/fhecout']];
export function contact([id, label, sub]) {
  const w = 410, h = 104;
  return doc({ w, h, title: `${label}: ${sub}`, body: path(notch(1, 1, w - 2, h - 2, 18, 10), `fill="${c.bg2}" stroke="${c.border}" stroke-width="1.5"`) + rect(22, 24, 56, 56, `rx="6" fill="${c.graphite}" stroke="${c.steel}" stroke-width="1.2"`) + icon(brand[id], 38, 40, 24, c.electric) + T(label, { x: 98, y: 49, size: 22, font: 'sans600', track: -0.02 }) + T(sub, { x: 98, y: 74, size: 14, font: 'mono400', fill: c.text2 }) + path(`M${w - 46} 58l14 -14M${w - 43} 44h11v11`, `fill="none" stroke="${c.electric}" stroke-width="2"`) });
}

/* ---------- Marca e encerramento ---------- */
export const mark = () => doc({ w: 256, h: 256, title: 'Monograma FC de Felipe Couto', body: `<rect width="256" height="256" rx="40" fill="${c.midnight}"/>` + monogram(56, 56, 144) });
export const signature = () => doc({ w: 420, h: 96, title: 'Assinatura fhecout', body: `<rect width="420" height="96" rx="14" fill="${c.midnight}"/>` + monogram(24, 22, 52) + T('fhecout', { x: 100, y: 64, size: 50, font: 'sans600', track: -0.045 }) });

export function footer(mobile) {
  const w = mobile ? MOB : DESK, h = mobile ? 420 : 360;
  const cx = w / 2, s = mobile ? 116 : 124, my = mobile ? 74 : 62;
  const jy = my + s * 0.42; // as trilhas chegam na linha que une F e C
  const L = [], R = [];
  for (let i = -3; i <= 3; i++) {
    const y = jy + i * (mobile ? 13 : 15), far = jy + i * (mobile ? 30 : 29);
    const k = Math.abs(far - y), gx = s / 2 + 40 + (3 - Math.abs(i)) * 0;
    L.push(`M0 ${r1(far)}H${r1(cx - gx - 40 - k)}L${r1(cx - gx - 40)} ${r1(y)}H${r1(cx - gx)}`);
    R.push(`M${r1(cx + gx)} ${r1(y)}H${r1(cx + gx + 40)}L${r1(cx + gx + 40 + k)} ${r1(far)}H${w}`);
  }
  const all = [...L, ...R];
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" fill="url(#f)" stroke="${c.border}" stroke-width="1.5"/>`;
  b += path(all.join(''), `fill="none" stroke="${c.steelLine}" stroke-width="1.5" opacity=".8"`);
  b += [[0, 0], [2, -2.2], [5, -4], [8, -1.2], [10, -3.3], [12, -4.8]].map(([i, d]) => pulse(all[i], { dur: 5.5, delay: d, len: 9 })).join('');
  b += monogram(cx - s / 2, my, s, { cls: true });
  b += T('fhecout', { x: cx, y: h - (mobile ? 66 : 52), size: mobile ? 62 : 66, font: 'sans600', track: -0.05, anchor: 'middle' });
  return doc({ w, h, title: 'Felipe Couto, fhecout', css: monogramCss + pulseCss, defs: `<radialGradient id="f" cx=".5" cy=".3" r=".75"><stop stop-color="#132743"/><stop offset="1" stop-color="${c.midnight}"/></radialGradient>`, body: b });
}
