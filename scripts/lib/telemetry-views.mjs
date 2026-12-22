import { c, DESK, MOB } from './tokens.mjs';
import { T, r1, line, rect, circle, path, panel, doc, notch, measure } from './svg.mjs';

const nf = new Intl.NumberFormat('pt-BR');
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (iso) => `${+iso.slice(8)} ${MES[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
const RAMP = [c.elevated, c.steel, c.accent2, c.electric, c.highlight];
const LANG = [c.electric, c.silver, c.accent2, c.text2, c.steelLine];

/** Mesma fórmula do cartão original (anuraghazra/github-readme-stats, MIT). */
export function grade(d) {
  const e = (x) => 1 - 2 ** -x, l = (x) => x / (1 + x);
  const r = 1 - (2 * e(d.commitsYear / 250) + 3 * e(d.prs / 50) + e(d.issues / 25) + e(d.reviews / 2) + 4 * l(d.stars / 50) + l(d.followers / 10)) / 12;
  return ['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C'][[1, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100].findIndex((t) => r * 100 <= t)];
}

/* Bento: contadores, estatísticas, sequência e linguagens em um só painel. */
export function overview(d, mobile) {
  const cell = (x, y, w, h, fill = c.bg2) => path(notch(x, y, w, h, 20, 10), `fill="${fill}" stroke="${c.border}" stroke-width="1.5"`);
  const k = mobile ? 1.25 : 1;
  const head = (t, x, y) => T(t, { x, y, size: 20 * k, font: 'sans500', fill: c.text2 });
  const big = (v, x, y, size, fill = c.silver) => T(nf.format(v), { x, y, size, font: 'sans600', track: -0.05, fill });

  const counters = (x, y, w, h) => {
    const half = w / 2;
    return cell(x, y, w, h, c.graphite) + head('Followers', x + 30, y + 46) + big(d.followers, x + 26, y + h - 36, 112) +
      line(x + half, y + 30, x + half, y + h - 30, c.border, 'stroke-width="1.5"') + head('Stars', x + half + 30, y + 46) + big(d.stars, x + half + 26, y + h - 36, 112, c.electric);
  };
  const stats = (x, y, w, h) => {
    const rows = [['Total Stars', d.stars], ['Commits (último ano)', d.commitsYear], ['Pull Requests', d.prs], ['Issues', d.issues], ['Contribuiu com (último ano)', d.contributedTo], ['Nota geral', grade(d)]];
    const lh = (h - 78) / rows.length;
    return cell(x, y, w, h) + head('GitHub Stats', x + 30, y + 46) + rows.map(([t, v], i) => {
      const yy = y + 66 + i * lh;
      return line(x + 30, yy, x + w - 30, yy, c.border, 'stroke-width="1.2"') + T(t, { x: x + 30, y: yy + lh / 2 + 7 * k, size: 20 * k, font: 'sans400' }) + T(typeof v === 'number' ? nf.format(v) : v, { x: x + w - 30, y: yy + lh / 2 + 8 * k, size: 23 * k, font: 'sans600', anchor: 'end' });
    }).join('');
  };
  const streak = (x, y, w, h) => {
    const s = d.contributions, max = Math.max(...s.years.map((v) => v.total), 1);
    let o = cell(x, y, w, h) + head('GitHub Streak', x + 30, y + 46);
    const cols = [['Contribuições', s.total, `desde ${dm(s.first)}`], ['Sequência atual', s.current, s.current === 1 ? 'dia' : 'dias'], ['Maior sequência', s.longest.days, s.longest.from ? `dias, ${dm(s.longest.to)}` : 'dias']];
    const cw = (w - 60) / 3;
    cols.forEach(([t, v, sub], i) => { const cx = x + 30 + i * cw; o += big(v, cx - 3, y + 118 * (mobile ? 1.1 : 1), 62) + T(t, { x: cx, y: y + 148 * (mobile ? 1.1 : 1), size: mobile ? 21 : 18, font: 'sans400' }) + T(sub, { x: cx, y: y + 172 * (mobile ? 1.13 : 1), size: mobile ? 17 : 14.5, font: 'mono400', fill: c.text2, track: mobile ? -0.05 : 0 }); });
    const n = s.years.length, bw = (w - 60 - (n - 1) * 12) / n, base = y + h - 46, mh = h - (mobile ? 330 : 280);
    s.years.forEach((v, i) => { const bx = x + 30 + i * (bw + 12), bh = v.total ? Math.max(4, (v.total / max) * mh) : 2; o += rect(bx, base - bh, bw, bh, `fill="${v.total === max ? c.accent2 : c.steel}"`) + T(String(v.year), { x: bx, y: base + 24, size: mobile ? 18 : 15, font: 'mono400', fill: c.text2 }) + T(nf.format(v.total), { x: bx + bw, y: base - bh - 8, size: mobile ? 19 : 16, font: 'sans500', anchor: 'end' }); });
    return o;
  };
  const langs = (x, y, w, h) => {
    let o = cell(x, y, w, h) + head('Top Languages', x + 30, y + 46), lx = x + 30;
    const W = w - 60 - (d.languages.length - 1) * 4;
    d.languages.forEach((l, i) => { const lw = Math.max(2, (l.share / 100) * W); o += rect(lx, y + 72, lw, 22, `fill="${LANG[i]}"`); lx += lw + 4; });
    const lh = (h - 120) / d.languages.length;
    d.languages.forEach((l, i) => { const yy = y + 108 + (i + 0.5) * lh + 7; o += rect(x + 30, yy - 13 * k, 14, 14 * k, `fill="${LANG[i]}"`) + T(l.name, { x: x + 58, y: yy, size: 20 * k, font: 'sans400' }) + T(`${l.share.toFixed(2).replace('.', ',')}%`, { x: x + w - 30, y: yy, size: 19 * k, font: 'mono400', fill: c.text2, anchor: 'end' }); });
    return o;
  };
  const title = 'GitHub: followers, stars, estatísticas, sequência de contribuições e linguagens mais usadas';
  if (mobile) return doc({ w: MOB, h: 1810, title, body: counters(1, 1, 638, 230) + stats(1, 247, 638, 480) + streak(1, 743, 638, 540) + langs(1, 1299, 638, 510) });
  return doc({ w: DESK, h: 816, title, body: counters(1, 1, 700, 230) + streak(1, 247, 700, 568) + stats(717, 1, 482, 420) + langs(717, 437, 482, 378) });
}

/* Trophies: mesmas categorias e faixas do ryo-ma/github-profile-trophy (MIT). */
const RANKS = ['SSS', 'SS', 'S', 'AAA', 'AA', 'A', 'B', 'C'];
export const trophyList = (d) => [
  ['Stars', d.stars, [2000, 700, 200, 100, 50, 30, 10, 1]], ['Commits', d.commits, [4000, 2000, 1000, 500, 200, 100, 10, 1]], ['Followers', d.followers, [1000, 400, 200, 100, 50, 20, 10, 1]],
  ['Repositories', d.repos, [50, 45, 40, 35, 30, 20, 10, 1]], ['Pull Requests', d.prs, [1000, 500, 200, 100, 50, 20, 10, 1]], ['Issues', d.issues, [1000, 500, 200, 100, 50, 20, 10, 1]], ['Reviews', d.reviews, [70, 57, 45, 30, 20, 8, 3, 1]],
].map(([name, v, t]) => ({ name, v, rank: RANKS[t.findIndex((x) => v >= x)] ?? null }));
export function trophies(d, mobile) {
  const list = trophyList(d);
  const w = mobile ? MOB : DESK, cols = mobile ? 2 : 7, gap = mobile ? 14 : 12;
  const cw = (w - 2 - gap * (cols - 1)) / cols, ch = mobile ? 230 : 226;
  const oct = (cx, cy, r) => 'M' + Array.from({ length: 8 }, (_, k) => `${r1(cx + r * Math.cos((k + 0.5) * Math.PI / 4))} ${r1(cy + r * Math.sin((k + 0.5) * Math.PI / 4))}`).join('L') + 'Z';
  let b = '';
  list.forEach((t, i) => {
    const wide = mobile && i === 6, x = 1 + (i % cols) * (cw + gap), y = 1 + Math.floor(i / cols) * (ch + gap), W = wide ? w - 2 : cw, cx = x + W / 2, on = !!t.rank;
    b += path(notch(x, y, W, ch, 20, 8), `fill="${on ? c.graphite : c.bg2}" stroke="${c.border}" stroke-width="1.5"`);
    b += path(oct(cx, y + 76, 50), `fill="${on ? c.steel : 'none'}" stroke="${on ? c.electric : c.border}" stroke-width="2"`) + path(oct(cx, y + 76, 41), `fill="none" stroke="${on ? c.steelLine : c.border}" stroke-width="1.2"`);
    b += on ? T(t.rank, { x: cx, y: y + 76 + 14, size: t.rank.length > 2 ? 28 : 40, font: 'sans600', track: -0.03, anchor: 'middle' }) : line(cx - 9, y + 76, cx + 9, y + 76, c.muted, 'stroke-width="2.500"');
    b += T(t.name, { x: cx, y: y + 162, size: mobile ? 25 : 19, font: 'sans500', anchor: 'middle' }) + T(nf.format(t.v), { x: cx, y: y + 194, size: mobile ? 23 : 18, font: 'mono400', fill: c.text2, anchor: 'middle' });
  });
  const rows = Math.ceil(list.length / cols);
  return doc({ w, h: 2 + rows * (ch + gap) - gap, title: 'Trophies: ' + list.map((t) => `${t.name} ${t.v}${t.rank ? ` (${t.rank})` : ''}`).join(', '), body: b });
}

const weeksOf = (days) => { const out = []; days.forEach((d) => { const dow = new Date(d.date + 'T00:00Z').getUTCDay(); if (!out.length || dow === 0) out.push([]); out.at(-1).push({ ...d, dow }); }); return out; };

/* Atividade: soma semanal dos últimos 12 meses. */
export function activity(d, mobile) {
  const w = mobile ? MOB : DESK, h = mobile ? 420 : 380;
  const wk = weeksOf(d.days).map((v) => ({ date: v[0].date, n: v.reduce((a, x) => a + x.count, 0) }));
  const max = Math.max(...wk.map((v) => v.n), 4), top = Math.ceil(max / 4) * 4;
  const x0 = mobile ? 66 : 84, x1 = w - (mobile ? 32 : 44), y0 = h - 62, y1 = 96;
  const X = (i) => x0 + (i / (wk.length - 1)) * (x1 - x0), Y = (n) => y0 - (n / top) * (y0 - y1);
  const total = d.days.reduce((a, x) => a + x.count, 0), m31 = d.days.slice(-31).reduce((a, x) => a + x.count, 0);
  const fs = mobile ? 20 : 16;
  let b = panel(w, h, { fill: c.bg2 });
  b += T('Contribuições por semana', { x: 40, y: 54, size: mobile ? 25 : 22, font: 'sans500' });
  b += T(mobile ? `${nf.format(total)} em 12 meses` : `${nf.format(total)} em 12 meses, ${nf.format(m31)} nos últimos 31 dias`, { x: x1, y: 53, size: mobile ? 19 : 17, font: 'mono400', fill: c.text2, anchor: 'end' });
  for (let i = 0; i <= 4; i++) { const v = (top / 4) * i; b += line(x0, Y(v), x1, Y(v), i ? c.border : c.muted, `stroke-width="1.2"${i ? ' opacity=".7"' : ''}`) + T(String(v), { x: x0 - 14, y: Y(v) + 6, size: fs, font: 'mono400', fill: c.text2, anchor: 'end' }); }
  let lm = -1, lx = -99;
  wk.forEach((v, i) => { const m = +v.date.slice(5, 7) - 1; if (m !== lm) { lm = m; if (X(i) - lx > (mobile ? 84 : 60) && X(i) < x1 - 20) { b += T(MES[m], { x: X(i), y: h - 26, size: fs, font: 'mono400', fill: c.text2 }); lx = X(i); } } });
  const l = 'M' + wk.map((v, i) => `${r1(X(i))} ${r1(Y(v.n))}`).join('L');
  b += path(`${l}L${r1(x1)} ${y0}L${x0} ${y0}Z`, 'fill="url(#a)"') + path(l, `fill="none" stroke="${c.electric}" stroke-width="2.500" stroke-linejoin="round"`);
  const pk = wk.reduce((a, v, i) => (v.n > wk[a].n ? i : a), 0);
  if (wk[pk].n) b += circle(X(pk), Y(wk[pk].n), 5.5, `fill="${c.silver}"`) + T(nf.format(wk[pk].n), { x: X(pk) + 13, y: Y(wk[pk].n) + 7, size: fs + 4, font: 'sans600' });
  b += `<circle class="n" cx="${r1(x1)}" cy="${r1(Y(wk.at(-1).n))}" r="5.5" fill="${c.electric}"/>`;
  return doc({ w, h, title: `Atividade: ${total} contribuições nos últimos 12 meses`, css: `.n{animation:n 2.8s ease-in-out infinite}@keyframes n{50%{opacity:.35}}`, defs: `<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.accent2}" stop-opacity=".45"/><stop offset="1" stop-color="${c.accent2}" stop-opacity="0"/></linearGradient>`, body: b });
}

/*
 * Contribution Snake. Sai pela esquerda, busca o dia com contribuição mais
 * próximo, come, segue para o próximo e sai pela direita. No celular o ano é
 * dividido em duas faixas para as células não ficarem minúsculas.
 */
export function snake(d, mobile) {
  const wk = weeksOf(d.days), LEN = 7, STEP = 0.11;
  const per = mobile ? Math.ceil(wk.length / 2) : wk.length;
  const w = mobile ? MOB : DESK, pitch = (w - (mobile ? 64 : 80)) / per, size = pitch * 0.8, x0 = mobile ? 32 : 40, band = 9;
  const bands = Math.ceil(wk.length / per), rows = bands * band - 2;
  const ty = mobile ? 74 : 72, X = (i) => x0 + i * pitch, Y = (j) => ty + j * pitch;
  const cells = [];
  wk.forEach((v, i) => v.forEach((x) => cells.push({ x: i % per, y: Math.floor(i / per) * band + x.dow, ...x })));
  const targets = new Map(cells.filter((x) => x.count).map((x) => [`${x.x},${x.y}`, x]));

  // Busca em largura, sem inverter o sentido nem passar pelo próprio corpo.
  const route = (path, goal) => {
    const [sx, sy] = path.at(-1), body = new Set(path.slice(-LEN).map(String)), q = [[sx, sy]], from = new Map([[`${sx},${sy}`, null]]);
    while (q.length) {
      const [a, e] = q.shift();
      if (a === goal[0] && e === goal[1]) { const out = []; let k = `${a},${e}`; while (from.get(k)) { out.unshift(k.split(',').map(Number)); k = from.get(k); } return out; }
      const dx = goal[0] - a, dirs = Math.abs(dx) > 0 ? [[Math.sign(dx), 0], [0, 1], [0, -1], [-Math.sign(dx), 0]] : [[0, 1], [0, -1], [1, 0], [-1, 0]];
      for (const [i, j] of dirs) { const n = [a + i, e + j], key = `${n}`; if (n[0] < -1 || n[0] > per || n[1] < -1 || n[1] > rows || from.has(key) || body.has(key)) continue; from.set(key, `${a},${e}`); q.push(n); }
    }
    return [];
  };
  const P = [];
  for (let i = -LEN - 1; i <= 0; i++) P.push([i, -1]);
  const eaten = new Map(), left = new Map(targets);
  while (left.size) {
    const [hx, hy] = P.at(-1);
    let best = null, bd = 1e9;
    for (const t of left.values()) { const k = Math.abs(t.x - hx) + Math.abs(t.y - hy) * 1.2; if (k < bd) { bd = k; best = t; } }
    const r = route(P, [best.x, best.y]);
    if (!r.length) { left.delete(`${best.x},${best.y}`); continue; }
    for (const s of r) { P.push(s); const k = `${s}`; if (left.has(k)) { eaten.set(k, P.length - 1); left.delete(k); } }
  }
  const [, ey] = P.at(-1), out = Math.min(Math.floor(Math.max(ey, 0) / band) * band + 7, rows);
  P.push(...route(P, [per, out]));
  for (let i = 1; i <= LEN + 2; i++) P.push([per + i, P.at(-1)[1]]);

  const n = P.length - 1, rest = 14, tot = n + rest, dur = r1(tot * STEP * (mobile ? 1 : 1));
  const pc = (i) => `${Math.round((i / tot) * 10000) / 100}%`;
  const tr = ([a, e]) => `transform:translate(${r1(a * pitch)}px,${r1(e * pitch)}px)`;
  let kf = '';
  P.forEach((p, i) => { const a = P[i - 1], z = P[i + 1]; if (!a || !z || (z[0] - p[0]) !== (p[0] - a[0]) || (z[1] - p[1]) !== (p[1] - a[1])) kf += `${pc(i)}{${tr(p)}}`; });
  kf += `100%{${tr(P[n])}}`;
  let css = `@keyframes s{${kf}}.s{animation:s ${dur}s linear infinite both}.e{animation:${dur}s linear infinite}`;
  let b = panel(w, Math.round(Y(rows) + (mobile ? 74 : 62)), { fill: c.midnight });
  const H = Math.round(Y(rows) + (mobile ? 74 : 62));
  const a = `width="${r1(size)}" height="${r1(size)}" rx="${r1(size * 0.18)}"`;
  let base = '', hot = '', id = 0;
  for (const x of cells) {
    base += `<use href="#c" x="${r1(X(x.x))}" y="${r1(Y(x.y))}"/>`;
    if (!x.count) continue;
    const at = eaten.get(`${x.x},${x.y}`);
    const cls = at === undefined ? '' : ` class="e" style="animation-name:e${id}"`;
    if (at !== undefined) { css += `@keyframes e${id}{0%,${pc(at)}{opacity:1}${pc(at + 1.5)},${pc(n + 6)}{opacity:0}100%{opacity:1}}`; id++; }
    hot += `<rect x="${r1(X(x.x))}" y="${r1(Y(x.y))}" ${a} fill="${RAMP[Math.max(1, x.level)]}"${cls}/>`;
  }
  b += `<g fill="${RAMP[0]}">${base}</g>` + hot;
  let body = '';
  for (let k = LEN - 1; k >= 0; k--) {
    const s = size * (1 - k * 0.055), o = (size - s) / 2;
    // Sem animação, a snake repousa no corredor acima da grade.
    body += `<g class="s" style="animation-delay:${r1(k * STEP * 100) / 100}s" transform="translate(${r1((LEN - k) * pitch)} ${r1(-pitch)})"><rect x="${r1(X(0) + o)}" y="${r1(Y(0) + o)}" width="${r1(s)}" height="${r1(s)}" rx="${r1(s * 0.28)}" fill="${k === 0 ? c.silver : c.electric}" opacity="${r1((1 - k * 0.1) * 10) / 10}"/></g>`;
  }
  b += `<g clip-path="url(#v)">${body}</g>`;
  const fs = mobile ? 19 : 16;
  let lm = -1, lx = -99;
  wk.forEach((v, i) => { const m = +v[0].date.slice(5, 7) - 1; if (i % per === 0) lx = -99; if (m === lm) return; lm = m; const x = X(i % per); if (x - lx < 60 || x > w - 70) return; lx = x; b += T(MES[m], { x, y: i < per ? 36 : H - 24, size: fs, font: 'mono400', fill: c.text2 }); });
  if (!mobile) {
    const rx = w - 40, ly = H - 34;
    const mw = measure('mais', { size: 15, font: 'mono400' });
    b += T('mais', { x: rx, y: ly + 12, size: 15, font: 'mono400', fill: c.text2, anchor: 'end' });
    RAMP.forEach((f, i) => { b += rect(rx - mw - 14 - (5 - i) * 20, ly, 15, 15, `rx="3" fill="${f}"${i ? '' : ` stroke="${c.border}"`}`); });
    b += T('menos', { x: rx - mw - 14 - 5 * 20 - 10, y: ly + 12, size: 15, font: 'mono400', fill: c.text2, anchor: 'end' });
  }
  const total = d.days.reduce((s, x) => s + x.count, 0);
  return doc({ w, h: H, title: `Contribution Snake: ${total} contribuições nos últimos 12 meses`, css, defs: `<rect id="c" ${a}/><clipPath id="v"><rect x="2" y="2" width="${w - 4}" height="${H - 4}" rx="13"/></clipPath>`, body: b });
}
