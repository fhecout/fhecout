// Verifica o README: conteúdo original preservado, assets válidos e paleta.
//   node scripts/check.mjs           rápido, sem internet
//   node scripts/check.mjs --links   também testa os links externos
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (f) => readFileSync(root + f, 'utf8');
const errors = [];
const fail = (m) => errors.push(m);

/* 1. Conteúdo: cada trecho do README original precisa existir no atual. */
const entity = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const norm = (s) => entity(s).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}.%/@+#]+/gu, ' ').replace(/[.:]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
const visible = (md) => md.replace(/<!--[\s\S]*?-->/g, '\n')
  .replace(/<img[^>]*?alt="([^"]*)"[^>]*>/g, '\n$1\n').replace(/!\[([^\]]*)\]\([^)]*\)/g, '\n$1\n').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '\n');
const original = read('docs/README.original.md');
const current = read('README.md');
const now = ` ${norm(visible(current).replace(/\n/g, ' '))} `;

const wanted = new Set();
// textos, listas, tabelas e títulos
for (const l of original.replace(/<!--[\s\S]*?-->/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/<img[^>]*>/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').split('\n')) {
  for (const cell of l.trim().startsWith('|') ? l.split('|') : [l.replace(/^[#\s-]+/, '')]) { const t = norm(cell); if (t) wanted.add(t); }
}
// textos que estavam dentro de imagens (shields.io, capsule-render, typing-svg, skillicons)
for (const [, b] of original.matchAll(/img\.shields\.io\/badge\/([^?)]+)/g)) {
  const p = decodeURIComponent(b).split('-').slice(0, -1).join(' ').replace(/_/g, ' ');
  wanted.add(norm(p));
}
const q = (name) => [...original.matchAll(new RegExp(`[?&]${name}=([^&"]+)`, 'g'))].map((m) => decodeURIComponent(m[1].replace(/\+/g, ' ')));
[...q('text'), ...q('desc'), ...q('lines').flatMap((l) => l.split(';'))].forEach((t) => wanted.add(norm(t)));
const NAMES = { js: 'JavaScript', ts: 'TypeScript', py: 'Python', nodejs: 'Node.js', express: 'Express', postgres: 'PostgreSQL', sqlite: 'SQLite', git: 'Git', github: 'GitHub', vscode: 'VS Code', electron: 'Electron' };
q('i').flatMap((l) => l.split(',')).forEach((t) => wanted.add(norm(NAMES[t] ?? t)));
['Profile Views', 'Followers', 'Stars', 'GitHub Stats', 'GitHub Streak', 'Top Languages'].forEach((t) => wanted.add(norm(t)));
for (const t of wanted) if (!now.includes(` ${t} `)) fail(`Conteúdo original ausente: "${t}"`);

/* 2. Links originais (fora os serviços de imagem) seguem com o mesmo destino. */
const links = (md) => new Set([...md.matchAll(/(?:\]\(|href=")((?:https?:|mailto:)[^)"]+)/g)].map((m) => m[1]).filter((u) => !/shields\.io|komarev|git\.io\/typing-svg/.test(u)));
const cur = links(current);
for (const u of links(original)) if (!cur.has(u)) fail(`Link original ausente: ${u}`);

/* 3. Assets. */
const used = new Set([...current.matchAll(/(?:src|srcset)="(assets\/[^"]+)"/g)].map((m) => m[1]));
for (const f of used) if (!existsSync(root + f)) fail(`Arquivo não encontrado: ${f}`);
for (const img of current.match(/<img[^>]*>/g) ?? []) if (!/ alt="/.test(img)) fail(`Imagem sem alt: ${img}`);
const hue = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const M = Math.max(r, g, b), d = M - Math.min(r, g, b); return !d || d / M < 0.2 ? null : ((M === r ? (g - b) / d + 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6) * 60; };
let bytes = 0, n = 0;
for (const e of readdirSync(root + 'assets', { recursive: true }).filter((f) => f.endsWith('.svg'))) {
  const s = read('assets/' + e), size = statSync(root + 'assets/' + e).size;
  bytes += size; n++;
  if (!/^<svg[^>]+viewBox=/.test(s)) fail(`SVG sem viewBox: ${e}`);
  if (/<script|<foreignObject|\son\w+=|(?:href|src)="(?!#)|url\((?!#)|@import/i.test(s)) fail(`SVG com recurso externo ou script: ${e}`);
  if (/NaN|undefined|Infinity/.test(s)) fail(`SVG com valor inválido: ${e}`);
  if (size > 150_000) fail(`SVG acima de 150 KB: ${e}`);
  for (const h of new Set(s.match(/#[0-9a-f]{6}\b/gi))) { const v = hue(h); if (v !== null && (v < 190 || v > 235)) fail(`Cor fora da paleta em ${e}: ${h}`); }
}

/* 4. Links externos: avisa, sem falhar, porque alguns sites recusam robôs. */
if (process.argv.includes('--links')) {
  for (const u of new Set([...cur, ...(current.match(/https:\/\/komarev[^)]+/g) ?? [])].filter((x) => x.startsWith('http')))) {
    const r = await fetch(u, { signal: AbortSignal.timeout(20000) }).then((x) => x.status, (e) => e.message);
    console.log(`${r === 200 ? 'ok   ' : 'AVISO'} ${r} ${u}`);
  }
}

if (errors.length) { console.error(errors.map((e) => `- ${e}`).join('\n')); console.error(`\n${errors.length} problema(s).`); process.exit(1); }
console.log(`Tudo certo: ${wanted.size} trechos do original conferidos, ${links(original).size} links preservados, ${n} SVGs (${Math.round(bytes / 1024)} KB).`);
