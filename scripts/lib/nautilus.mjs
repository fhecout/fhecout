import { c, DESK, MOB } from './tokens.mjs';
import { T, r1, line, rect, circle, path, panel, doc, notch, pulse, pulseCss, icon } from './svg.mjs';
import { shell } from './plates.mjs';

export function banner(mobile) {
  const w = mobile ? MOB : DESK, h = mobile ? 700 : 470;
  const s = mobile ? shell(330, 470, 300, { chambers: 22, rot: 0.25 }) : shell(850, 276, 322, { chambers: 22, rot: 0.25 });
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" fill="url(#n)" stroke="${c.border}" stroke-width="1.5"/><g clip-path="url(#k)">`;
  b += path(s.spiral, `fill="none" stroke="${c.accent2}" stroke-width="2.500"`) + path(`M${s.mouth.map((p) => p.map(r1).join(' ')).join('L')}`, `stroke="${c.accent2}" stroke-width="2.500"`);
  b += path(s.septa.join(''), `fill="none" stroke="${c.steelLine}" stroke-width="2"`);
  b += path('M' + s.centers.map((p) => p.map(r1).join(' ')).join('L'), `fill="none" stroke="${c.electric}" stroke-width="1.2" stroke-dasharray="2 6" opacity=".8"`);
  b += s.centers.map(([x, y], i) => circle(x, y, Math.max(2.5, 9 - i * 0.42), `fill="${i % 3 === 0 ? c.silver : c.electric}"`)).join('');
  b += pulse(s.spiral, { dur: 8, len: 7, w: 5, stroke: c.highlight }) + '</g>';
  b += mobile
    ? T('Nautilus', { x: 36, y: 128, size: 118, font: 'sans600', track: -0.055 }) + T('Agente de IA pessoal, local-first', { x: 42, y: 180, size: 30, font: 'sans400', fill: c.silver })
    : T('Nautilus', { x: 48, y: 258, size: 136, font: 'sans600', track: -0.055 }) + T('Agente de IA pessoal, local-first', { x: 56, y: 314, size: 29, font: 'sans400', fill: c.silver });
  return doc({ w, h, title: 'Nautilus — Agente de IA pessoal, local-first', css: pulseCss, defs: `<clipPath id="k"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="13"/></clipPath><radialGradient id="n" cx="${mobile ? 0.5 : 0.72}" cy="${mobile ? 0.68 : 0.5}" r=".6"><stop stop-color="#15294A"/><stop offset="1" stop-color="${c.midnight}"/></radialGradient>`, body: b });
}

/*
 * Arquitetura. Cada ligação foi conferida no código de fhecout/Nautilus:
 *  Electron → Express        electron/main.js importa startNautilusServer
 *  Interface ⇄ Express       src/ui/main.jsx chama POST /api/chat; src/server.js responde text/event-stream
 *  Express → Agent           src/server.js importa core/Agent.js
 *  Agent ⇄ Ollama            src/core/Agent.js importa ollama
 *  Agent → Agent Team        src/core/Agent.js importa core/subagents.js
 *  Agent → Ferramentas       src/core/Agent.js importa executeTool de tools/index.js
 *  Ferramentas → Safe Mode   sqliteManager, fileManager e archiveManager chamam requireConfirmation
 *  Agent → Black Box         src/core/AgentLedger.js, data/agent-ledger.sqlite
 *  Agent ⇄ Memória           src/core/memory.js, data/memory.sqlite
 *  Express → Rotinas         src/server.js chama startAutomationScheduler
 *  Rotinas → Ferramentas     src/core/automations.js importa executeTool
 *  Rotinas → Problem Radar   src/core/automations.js importa scanProject
 */
const TEAM = ['Architect', 'Security', 'Research', 'Executor', 'Critic', 'Decision'];
export const archAlt = 'Arquitetura do Nautilus. A interface desktop em Electron e React conversa com o servidor local em Express 5, que responde por streaming SSE. O servidor aciona o agente, que usa modelos no Ollama, o Agent Team, as ferramentas, a memória persistente e a Black Box, ambas em SQLite. As ferramentas passam pelo Safe Mode. As rotinas agendadas acionam as ferramentas e o Problem Radar.';

export function architecture(mobile) {
  const w = mobile ? MOB : DESK;
  const ts = mobile ? 27 : 23, ss = mobile ? 21 : 17;
  let edges = '', nodes = '', pulses = '', labels = '';
  const node = (x, y, nw, nh, t, sub, hot) => {
    nodes += path(notch(x, y, nw, nh, 16, 6), `fill="${hot ? c.steel : c.graphite}" stroke="${hot ? c.electric : c.steelLine}" stroke-width="${hot ? 2 : 1.5}"`);
    nodes += T(t, { x: x + 20, y: y + nh / 2 - (sub ? 4 : -8), size: ts, font: 'sans600', track: -0.02 });
    if (sub) nodes += T(sub, { x: x + 20, y: y + nh / 2 + (mobile ? 28 : 23), size: ss, font: 'mono400', fill: hot ? c.silver : c.text2 });
  };
  // seta = ponta no destino
  const head = (x, y, dir) => { const a = 7; const p = { r: [[-a, -a * 0.8], [0, 0], [-a, a * 0.8]], l: [[a, -a * 0.8], [0, 0], [a, a * 0.8]], d: [[-a * 0.8, -a], [0, 0], [a * 0.8, -a]], u: [[-a * 0.8, a], [0, 0], [a * 0.8, a]] }[dir]; edges += path('M' + p.map(([i, j]) => `${r1(x + i)} ${r1(y + j)}`).join('L'), `fill="none" stroke="${c.electric}" stroke-width="2"`); };
  const edge = (d, x, y, dir, pl) => { edges += path(d, `fill="none" stroke="${c.steelLine}" stroke-width="2"`); head(x, y, dir); if (pl !== undefined) pulses += pulse(d, { dur: 4, delay: pl, len: 10, w: 3 }); };
  const lab = (t, x, y, anchor = 'middle') => { labels += T(t, { x, y, size: mobile ? 20 : 15.5, font: 'mono400', fill: c.text2, anchor }); };
  let h;

  if (!mobile) {
    h = 700;
    const nw = 226, nh = 104, X = [44, 339, 634, 930], y1 = 66, y2 = 290, y3 = 540, m = y1 + nh / 2;
    edge(`M${X[0] + nw} ${m - 14}H${X[1] - 3}`, X[1] - 3, m - 14, 'r', -0.2); lab('chat', X[0] + nw + 34, m - 26);
    edge(`M${X[1]} ${m + 14}H${X[0] + nw + 3}`, X[0] + nw + 3, m + 14, 'l', -2.2); lab('SSE', X[0] + nw + 34, m + 36);
    edge(`M${X[1] + nw} ${m}H${X[2] - 3}`, X[2] - 3, m, 'r', -1);
    edge(`M${X[2] + nw} ${m - 14}H${X[3] - 3}`, X[3] - 3, m - 14, 'r', -1.6);
    edge(`M${X[3]} ${m + 14}H${X[2] + nw + 3}`, X[2] + nw + 3, m + 14, 'l');
    edge(`M${X[1] + 60} ${y1 + nh}V${y2 - 3}`, X[1] + 60, y2 - 3, 'd');
    edge(`M${X[1]} ${y2 + nh / 2}H${X[0] + nw + 3}`, X[0] + nw + 3, y2 + nh / 2, 'l');
    edge(`M${X[1] + nw} ${y2 + nh / 2}H${X[2] - 3}`, X[2] - 3, y2 + nh / 2, 'r');
    edge(`M${X[2] + 113} ${y1 + nh}V${y2 - 3}`, X[2] + 113, y2 - 3, 'd', -3); lab('tool calling', X[2] + 126, 236, 'start');
    edge(`M${X[2] + 113} ${y2 + nh}V${y3 - 3}`, X[2] + 113, y3 - 3, 'd', -0.5);
    edge(`M${X[2] + 200} ${y1 + nh}V206H${X[3] + 113}V${y2 - 3}`, X[3] + 113, y2 - 3, 'd', -2.4);
    // barramento de dados: Agent → Black Box e Memória. O vão evita cruzar a ligação Rotinas → Ferramentas.
    const gx = X[2] - 34, gy = 478;
    edges += path(`M${X[2] + 26} ${y1 + nh}V206H${gx}V${y2 + nh / 2 - 9}M${gx} ${y2 + nh / 2 + 9}V${gy}H${X[0] + 113}V${y3 - 3}M${X[1] + 113} ${gy}V${y3 - 3}`, `fill="none" stroke="${c.steelLine}" stroke-width="2"`);
    head(X[0] + 113, y3 - 3, 'd'); head(X[1] + 113, y3 - 3, 'd');
    pulses += pulse(`M${gx} ${gy - 60}V${gy}H${X[0] + 113}V${y3 - 3}`, { dur: 4, delay: -1.2, len: 8, w: 3 });
    node(X[0], y1, nw, nh, 'Interface desktop', 'Electron + React');
    node(X[1], y1, nw, nh, 'Servidor local', 'Express 5');
    node(X[2], y1, nw, nh, 'Agente', 'Node.js 22', true);
    node(X[3], y1, nw, nh, 'Modelo de IA', 'Ollama');
    node(X[0], y2, nw, nh, 'Problem Radar', 'varre o código');
    node(X[1], y2, nw, nh, 'Rotinas', 'agendadas');
    node(X[2], y2, nw, nh, 'Ferramentas', 'modulares');
    node(X[0], y3, nw, nh, 'Memória', 'persistente, SQLite');
    node(X[1], y3, nw, nh, 'Black Box', 'SQLite');
    node(X[2], y3, nw, nh, 'Safe Mode', 'confirmação');
    nodes += path(notch(X[3], y2, nw, y3 + nh - y2, 16, 6), `fill="${c.graphite}" stroke="${c.steelLine}" stroke-width="1.5"`) + T('Agent Team', { x: X[3] + 20, y: y2 + 44, size: ts, font: 'sans600', track: -0.02 });
    TEAM.forEach((t, i) => { const y = y2 + 72 + i * 45; nodes += rect(X[3] + 16, y, nw - 32, 36, `rx="4" fill="${c.elevated}"`) + circle(X[3] + 34, y + 18, 4, `fill="${c.electric}"`) + T(t, { x: X[3] + 50, y: y + 24, size: 18, font: 'sans400' }); });
  } else {
    h = 1424;
    const L = 84, W = 482, half = 230, R = L + W - half, nh = 104, sp = 42, rs = 604;
    const y = { ui: 40, srv: 196, rot: 352, ag: 508, ol: 664, team: 820, tool: 1086, mem: 1270 };
    const mid = (k) => y[k] + nh / 2;
    edge(`M${L + 140} ${y.ui + nh}V${y.srv - 3}`, L + 140, y.srv - 3, 'd', -0.4); lab('chat', L + 124, y.ui + nh + 33, 'end');
    edge(`M${L + 260} ${y.srv}V${y.ui + nh + 3}`, L + 260, y.ui + nh + 3, 'u', -2.2); lab('SSE', L + 276, y.ui + nh + 33, 'start');
    edge(`M${R + 115} ${y.srv + nh}V${y.rot - 3}`, R + 115, y.rot - 3, 'd');
    edge(`M${R} ${mid('rot')}H${L + half + 3}`, L + half + 3, mid('rot'), 'l');
    edge(`M${L} ${mid('srv')}H${sp}V${mid('ag') - 20}H${L - 3}`, L - 3, mid('ag') - 20, 'r', -1);
    edge(`M${R + half} ${mid('rot')}H${rs}V${mid('tool')}H${R + half + 3}`, R + half + 3, mid('tool'), 'l');
    edge(`M${L + 140} ${y.ag + nh}V${y.ol - 3}`, L + 140, y.ol - 3, 'd', -1.6);
    edge(`M${L + 260} ${y.ol}V${y.ag + nh + 3}`, L + 260, y.ag + nh + 3, 'u');
    const tb = y.tool - 26, mb = y.mem - 40;
    edges += path(`M${L} ${mid('ag') + 20}H${sp}V${mb}H${R + 115}V${y.mem - 3}M${L + 115} ${mb}V${y.mem - 3}`, `fill="none" stroke="${c.steelLine}" stroke-width="2"`);
    head(R + 115, y.mem - 3, 'd'); head(L + 115, y.mem - 3, 'd');
    edge(`M${sp} ${y.team + 60}H${L - 3}`, L - 3, y.team + 60, 'r');
    edge(`M${sp} ${tb}H${R + 115}V${y.tool - 3}`, R + 115, y.tool - 3, 'd');
    pulses += pulse(`M${L} ${mid('ag') + 20}H${sp}V${mb}H${R + 115}V${y.mem - 3}`, { dur: 6, delay: -1, len: 5, w: 3 });
    edge(`M${R} ${mid('tool')}H${L + half + 3}`, L + half + 3, mid('tool'), 'l', -0.5);
    node(L, y.ui, W, nh, 'Interface desktop', 'Electron 42 + React 19');
    node(L, y.srv, W, nh, 'Servidor local', 'Express 5');
    node(L, y.rot, half, nh, 'Problem Radar', 'varre o código');
    node(R, y.rot, half, nh, 'Rotinas', 'agendadas');
    node(L, y.ag, W, nh, 'Agente', 'Node.js 22', true);
    node(L, y.ol, W, nh, 'Modelo de IA', 'Ollama');
    nodes += path(notch(L, y.team, W, 214, 16, 6), `fill="${c.graphite}" stroke="${c.steelLine}" stroke-width="1.5"`) + T('Agent Team', { x: L + 20, y: y.team + 44, size: ts, font: 'sans600', track: -0.02 });
    TEAM.forEach((t, i) => { const cw = (W - 44) / 2, x = L + 16 + (i % 2) * (cw + 12), yy = y.team + 64 + Math.floor(i / 2) * 46; nodes += rect(x, yy, cw, 38, `rx="4" fill="${c.elevated}"`) + circle(x + 18, yy + 19, 4, `fill="${c.electric}"`) + T(t, { x: x + 34, y: yy + 27, size: 23, font: 'sans400' }); });
    node(R, y.tool, half, nh, 'Ferramentas', 'tool calling');
    node(L, y.tool, half, nh, 'Safe Mode', 'confirmação');
    node(L, y.mem, half, nh, 'Memória', 'SQLite');
    node(R, y.mem, half, nh, 'Black Box', 'SQLite');
  }
  return doc({ w, h, title: 'Arquitetura do Nautilus', desc: archAlt, css: pulseCss, body: panel(w, h) + edges + pulses + nodes + labels });
}
