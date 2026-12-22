// Três estudos de direção comparados em docs/DIRECAO_CRIATIVA.md.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { c } from './lib/tokens.mjs';
import { T, panel, doc, save, monogram, line, rect, path, notch, circle } from './lib/svg.mjs';
import { stack, stackDefs } from './lib/hero.mjs';
import { SECTIONS } from './lib/plates.mjs';
const out = fileURLToPath(new URL('../docs/estudos/', import.meta.url));
const d = JSON.parse(readFileSync(new URL('../data/telemetry.json', import.meta.url), 'utf8'));
const W = 1200, H = 520;

let b = panel(W, H) + line(300, 1, 300, H - 1, c.border, 'stroke-width="1.5"') + monogram(40, 36, 44);
SECTIONS.forEach(([, t], i) => { const y = 132 + i * 40; if (!i) b += rect(24, y - 25, 252, 36, `rx="5" fill="${c.steel}"`); b += T(String(i + 1).padStart(2, '0'), { x: 40, y, size: 15, font: 'mono400', fill: c.electric }) + T(t, { x: 76, y, size: 15.5, font: 'sans400', fill: i ? c.text2 : c.silver }); });
b += T('Felipe Couto', { x: 344, y: 150, size: 100, font: 'sans600', track: -0.05 }) + T('Desenvolvedor Back-end', { x: 350, y: 204, size: 28, font: 'sans400' });
['APIs', 'Automações', 'IA'].forEach((t, i) => { b += path(notch(350 + i * 272, 270, 252, 200, 20, 8), `fill="${c.graphite}" stroke="${c.steelLine}" stroke-width="1.5"`) + T(t, { x: 374, y: 440, size: 28, font: 'sans600' }).replace('<path', `<path transform="translate(${i * 272})"`) + circle(382 + i * 272, 304, 7, `fill="${c.electric}"`); });
save(out + 'midnight-os.svg', doc({ w: W, h: H, title: 'Estudo Midnight OS', body: b }));

b = panel(W, H) + monogram(40, 36, 44) + T('Felipe Couto', { x: 104, y: 68, size: 34, font: 'sans600', track: -0.03 }) + T('Desenvolvedor Back-end', { x: 1160, y: 66, size: 19, font: 'mono400', fill: c.text2, anchor: 'end' }) + line(40, 104, 1160, 104, c.border, 'stroke-width="1.5"');
b += stack({ ox: 330, oy: 290, k: 0.68, gap: 118, labels: ['APIs', 'Automações', 'IA'], labelSize: 20 });
const ys = d.contributions.years, mx = Math.max(...ys.map((y) => y.total));
b += T(String(d.stars), { x: 760, y: 220, size: 90, font: 'sans600', track: -0.05, fill: c.electric }) + T('Stars', { x: 766, y: 252, size: 18, font: 'sans400', fill: c.text2 }) + T(String(d.followers), { x: 970, y: 220, size: 90, font: 'sans600', track: -0.05 }) + T('Followers', { x: 976, y: 252, size: 18, font: 'sans400', fill: c.text2 });
ys.forEach((y, i) => { const h = Math.max(3, (y.total / mx) * 150); b += rect(766 + i * 80, 460 - h, 66, h, `fill="${y.total === mx ? c.accent2 : c.steel}"`) + T(String(y.year), { x: 766 + i * 80, y: 484, size: 15, font: 'mono400', fill: c.text2 }); });
save(out + 'midnight-command-center.svg', doc({ w: W, h: H, title: 'Estudo Midnight Command Center', defs: stackDefs, body: b }));

b = panel(W, H) + T('Felipe', { x: 34, y: 236, size: 280, font: 'sans600', track: -0.065 }) + T('Couto', { x: 392, y: 456, size: 280, font: 'sans600', track: -0.065 }) + monogram(44, 400, 60) + line(840, 60, 1156, 60, c.steelLine, 'stroke-width="2"');
['Desenvolvedor Back-end', 'APIs • Automações • IA'].forEach((t, i) => { b += T(t, { x: 840, y: 100 + i * 34, size: 23, font: 'sans400', fill: i ? c.text2 : c.silver }); });
save(out + 'midnight-editorial.svg', doc({ w: W, h: H, title: 'Estudo Midnight Editorial', body: b }));
