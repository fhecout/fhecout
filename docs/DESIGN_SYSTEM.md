# Design system: Midnight Engineering

Os valores vivem em [`scripts/lib/tokens.mjs`](../scripts/lib/tokens.mjs). Mude lá e rode `node scripts/build-assets.mjs`.

## Cores

| Token | Hex | Uso |
|---|---|---|
| `midnight` | `#080D14` | Fundo dos painéis principais |
| `bg2` | `#0D1520` | Fundo dos painéis de conteúdo |
| `graphite` | `#111827` | Cards dentro de painéis |
| `elevated` | `#162131` | Itens dentro de cards e células vazias |
| `border` | `#243447` | Bordas e linhas de apoio |
| `steel` | `#1E3A5F` | Preenchimento em destaque |
| `steelLine` | `#2F5585` | Linhas finas em azul aço |
| `accent2` | `#3B82F6` | Linhas ativas e ícones no texto |
| `electric` | `#60A5FA` | Destaque: números, nós, pulsos |
| `highlight` | `#93C5FD` | Pico de intensidade |
| `silver` | `#E2E8F0` | Texto principal |
| `text2` | `#94A3B8` | Texto de apoio |
| `muted` | `#64748B` | Só linhas e eixos, nunca texto |

`steelLine` é a única cor fora da lista do briefing: o azul aço original some em linhas de 1,5 px sobre Midnight.

Proibido: roxo, violeta, lavanda, lilás, magenta e rosa. O `scripts/check.mjs` recusa qualquer cor fora da faixa de azuis.

## Tipografia

| Papel | Fonte | Peso | Espaçamento |
|---|---|---|---|
| Nome e títulos | Geist | 600 | -0,045 a -0,055 em |
| Títulos de card | Geist | 600 | -0,02 em |
| Texto em SVG | Geist | 400 e 500 | 0 |
| Informação técnica | IBM Plex Mono | 400 e 500 | 0 |

O GitHub não carrega fontes externas em imagens. Por isso todo texto em SVG vira contorno, e fica igual em qualquer aparelho. O texto corrido do README usa a fonte do próprio GitHub.

## Espaço, bordas e fundo

- Largura do desenho: 1200 no desktop, 640 no celular.
- Margem interna: 40 a 56 no desktop, 36 a 44 no celular.
- Espaço entre cards: 12 a 16.
- Raio: 14 nos painéis, 6 a 10 nos cards.
- Canto cortado a 45°: 14 a 30, sempre no canto superior direito.
- Borda: 1,5 px. Borda em `electric` só no elemento principal.
- Brilho: só no hero, no Nautilus e no footer.

## Iconografia

- Logos de terceiros: Simple Icons, em uma cor só (`silver`, `text2` ou `electric`).
- Ícones no texto: linha de 1,6 px, 20 x 20, em `accent2`, legível nos temas claro e escuro.
- Sem emojis como ícone.

## Movimento

- CSS dentro do SVG. Sem JavaScript.
- Movimento só onde há fluxo: hero, Nautilus, telemetria, snake, divisor e footer.
- Pulsos de 3 a 8 segundos, sem flashes.
- Sem animação, a composição continua completa.
- `prefers-reduced-motion` desliga tudo.

## Cards e diagramas

- O tamanho segue o conteúdo. Nunca corte texto para caber.
- Nó = card com canto cortado. Só um nó principal, em `steel`.
- Seta aponta para quem recebe. Toda ligação precisa existir no código do projeto: a lista com os arquivos está em [`scripts/lib/nautilus.mjs`](../scripts/lib/nautilus.mjs).

## Dados

- Só dados reais do GitHub. Zero aparece como zero.
- Escala de intensidade: `elevated`, `steel`, `accent2`, `electric`, `highlight`.
- Rótulo e valor sempre em texto. A cor nunca é a única pista.
- Eixo sempre a partir de zero.

## Acessibilidade

- Toda imagem com conteúdo tem `alt`. Ícones decorativos têm `alt=""`.
- Texto longo fica em Markdown.
- Texto em SVG com pelo menos 11 px depois de reduzido na tela.
- `text2` sobre `graphite` tem contraste de 6,9:1. `silver` sobre `midnight`, 15,8:1.
