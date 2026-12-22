// Atualiza os painéis de GitHub Analytics com dados reais.
//   node scripts/build-telemetry.mjs            coleta no GitHub e desenha
//   node scripts/build-telemetry.mjs --offline  só redesenha com data/telemetry.json
// Se a coleta falhar, nada é gravado: o README continua com os últimos painéis válidos.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { collect } from './lib/github.mjs';
import { save } from './lib/svg.mjs';
import { overview, trophies, activity, snake } from './lib/telemetry-views.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const file = root + 'data/telemetry.json';
const offline = process.argv.includes('--offline');
const d = offline ? JSON.parse(readFileSync(file, 'utf8')) : await collect(process.env.PROFILE_USER || 'fhecout');

// Desenha tudo na memória antes de gravar, para nunca deixar metade atualizada.
const out = Object.entries({ overview, trophies, activity, snake }).flatMap(([n, fn]) => [[n, fn(d, false)], [`${n}-mobile`, fn(d, true)]]);
for (const [n, svg] of out) save(`${root}assets/analytics/${n}.svg`, svg);
if (!offline) writeFileSync(file, JSON.stringify(d, null, 1) + '\n');
console.log(`Telemetria de ${d.updated}: ${d.stars} stars, ${d.followers} followers, ${d.contributions.total} contribuições.`);
