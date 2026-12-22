# Manutenção

Só precisa de Node.js 20 ou mais novo. Não há pacotes para instalar.

| Quero | Como |
|---|---|
| Mudar um texto | Edite o `README.md` direto |
| Mudar cor, título ou card | Edite `scripts/lib/` e rode `node scripts/build-assets.mjs` |
| Atualizar os números agora | `node scripts/build-telemetry.mjs`, ou "Run workflow" na aba Actions |
| Redesenhar painéis sem internet | `node scripts/build-telemetry.mjs --offline` |
| Conferir tudo | `node scripts/check.mjs` |
| Testar também os links | `node scripts/check.mjs --links` (o LinkedIn responde 999 a robôs, é normal) |

Não edite os SVGs de `assets/` à mão: o próximo build sobrescreve.

## Onde fica cada coisa

- `scripts/lib/hero.mjs`: hero
- `scripts/lib/plates.mjs`: títulos de seção, faixas do Foco Atual, divisor e ícones
- `scripts/lib/cards.mjs`: Tech Stack, formação, certificações, linha do tempo, contatos, footer
- `scripts/lib/nautilus.mjs`: banner e arquitetura
- `scripts/lib/telemetry-views.mjs`: painéis de GitHub Analytics e snake

## Tarefas comuns

**Nova certificação:** inclua em `CERTS` (e em `PATHS`, se for uma área nova) em `cards.mjs`, na tabela de Formação do README e no `alt` da imagem.

**Nova tecnologia:** inclua em `STACK` e `N` em `cards.mjs`. O logo vai em `brand-icons.mjs` (o `d` do ícone no Simple Icons). Atualize o `alt`.

**Novo emprego:** escreva um novo `<details>` no README e ajuste `timeline()` em `cards.mjs`.

**Mudou um texto original de propósito:** atualize também `docs/README.original.md`. É ele que o `check.mjs` usa como referência, e o workflow para se faltar algo.

**Erro "Caractere sem contorno":** inclua o caractere em `scripts/fonts/build-glyphs.mjs` e siga as instruções do topo do arquivo.

## Workflow

`.github/workflows/main.yml` substitui o antigo gerador da snake, no mesmo arquivo.

- Roda uma vez por dia, às 03h17 de Curitiba, e quando você mandar.
- Usa só o token automático do GitHub, com permissão de escrita neste repositório.
- Faz um commit do robô quando algum número ou o calendário muda.
- Se a coleta falhar, não grava nada. O README segue com os últimos painéis.
- O branch `output` antigo não é mais usado. Pode ser apagado quando você quiser.

## De onde vêm os números

- **Followers, stars, repositórios e linguagens:** API do GitHub, repositórios próprios, sem forks.
- **Commits, issues, PRs e reviews:** busca do GitHub, só o que é público.
- **Contribuições, sequência, atividade e snake:** calendário público do perfil.
- **Nota geral:** fórmula do github-readme-stats.
- **Trophies:** faixas do github-profile-trophy.
- **Profile Views:** contador externo (komarev). O GitHub não oferece esse número, então este é o único componente que ainda depende de terceiros.
