// Gera todos os SVGs estáticos do README em assets/. Uso: node scripts/build-assets.mjs
import { fileURLToPath } from 'node:url';
import { save } from './lib/svg.mjs';
import { hero } from './lib/hero.mjs';
import { plate, SECTIONS, focusStrip, FOCUS, divider, inlineIcons } from './lib/plates.mjs';
import * as k from './lib/cards.mjs';
import { banner, architecture } from './lib/nautilus.mjs';

const A = fileURLToPath(new URL('../assets/', import.meta.url));
const both = (name, fn) => { save(`${A}${name}.svg`, fn(false)); save(`${A}${name}-mobile.svg`, fn(true)); };

both('banners/hero', hero);
both('banners/footer', k.footer);
save(A + 'branding/monogram.svg', k.mark());
save(A + 'branding/signature.svg', k.signature());
save(A + 'dividers/trace.svg', divider());
SECTIONS.forEach(([key], i) => both(`sections/${String(i + 1).padStart(2, '0')}-${key}`, (m) => plate(i, m)));
FOCUS.forEach((f) => both(`components/foco-${f[0]}`, (m) => focusStrip(f, m)));
k.STACK.forEach((s) => both(`components/stack-${s[0]}`, (m) => k.stackModule(s, m)));
both('components/formacao', k.learning);
both('components/timeline', k.timeline);
Object.entries(k.CERTS).forEach(([key, v]) => both(`components/cert-${key}`, (m) => k.certs(v, m)));
k.BUTTONS.forEach((b) => save(`${A}components/botao-${b[0]}.svg`, k.button(b)));
k.CONTACTS.forEach((x) => save(`${A}components/contato-${x[0]}.svg`, k.contact(x)));
both('projects/nautilus/banner', banner);
both('projects/nautilus/architecture', architecture);
Object.entries(inlineIcons).forEach(([n, svg]) => save(`${A}icons/${n}.svg`, svg));
console.log('Assets gerados em assets/');
