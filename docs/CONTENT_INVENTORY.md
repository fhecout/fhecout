# Inventário do conteúdo original

Referência: [`README.original.md`](README.original.md), cópia exata do README antes do redesign. O `node scripts/check.mjs` compara os dois.

## Seções

| Original | Agora |
|---|---|
| Banner com nome, cargo e áreas | Hero |
| Animação de digitação (3 frases) | Três linhas no hero, todas sempre visíveis |
| Location, LinkedIn, Email, GitHub | Botões abaixo do hero |
| Profile Views, Followers, Stars | 07 GitHub Analytics |
| Sobre mim: 2 parágrafos e 4 tópicos | 01 |
| Tech Stack: 3 categorias, 13 itens | 02 |
| Formação em IA: introdução e 10 cursos | 03 |
| Projeto em Destaque: Nautilus | 04 |
| Experiência: Artean e Freelancer | 05 |
| Certificações por Provedor: 10 | 06 |
| GitHub Analytics | 07 |
| Foco Atual: 4 categorias, 9 tópicos | 08 |
| Conecte-se: 4 contatos | 09 |
| Frase e rodapé | Frase em texto e footer |

## Tecnologias

- **Linguagens:** JavaScript, TypeScript, Python, Node.js
- **Backend & Dados:** Node.js, TypeScript, Express, PostgreSQL, SQLite
- **Ferramentas & DevOps:** Git, GitHub, VS Code, Electron
- **Artean:** AWS, Python, Node.js, TypeScript, Dart, Flutter, Delphi
- **Freelancer:** Node.js, TypeScript, Express, Python, N8N, Automação, IA

## Formação e certificações

- **Microsoft Learn (7):** Conceitos de IA, Machine Learning, NLP, Fala / Voz, Visão Computacional, Extração de Dados, Agentes de IA
- **AWS (1):** Foundations of Prompt Engineering (Português)
- **Anthropic (2):** AI Fluency: Framework & Foundations, Introduction to Model Context Protocol

## Nautilus

Descrição, Stack, Destaques, Segurança, Observabilidade, Automação, Repositório, Problem Radar e Decision Room.

## Experiência

- **Artean Tecnologia:** Desenvolvedor Back-end, tempo integral, abr de 2023 – dez de 2025, 2 anos 9 meses, Curitiba, PR. Seis parágrafos.
- **Freelancer:** Desenvolvimento de Aplicativos e Automações, atualmente, remoto. Três parágrafos.

## Links

- https://www.linkedin.com/in/felipe-couto-93a86a254/
- mailto:feliperafaeldocouto@hotmail.com
- https://github.com/fhecout
- https://github.com/fhecout/Nautilus
- https://www.instagram.com/fhecout/

## Componentes externos do original

| Serviço | Uso | Situação em 22/12/2026 | Agora |
|---|---|---|---|
| capsule-render | Banner e rodapé | Funcionando | SVG próprio |
| readme-typing-svg | Digitação | Funcionando | SVG próprio |
| skillicons.dev | Ícones | Funcionando | SVG próprio |
| shields.io | Badges | Funcionando | SVG próprio |
| komarev | Profile Views | Funcionando | Mantido, em azul |
| github-readme-stats | Stats e linguagens | Funcionando | SVG próprio |
| streak-stats | Sequência | Funcionando | SVG próprio |
| github-profile-trophy | Trophies | **Erro 402** | SVG próprio |
| activity-graph | Atividade | **Erro 402** | SVG próprio |
| Platane/snk | Snake | **Erro 404**: o arquivo `-dark.svg` nunca foi gerado | SVG próprio |

## Cores do original, removidas

`0f0c29` `302b63` `24243e` `D6C9FF` `B39DFF` `4c2889` `6f42c1` `0078D4` `FF9900` `0d1117` `c9d1d9`, e os temas `radical` e `redical`.

## Workflow do original

`main.yml` ("Generate Datas") gerava a snake. O agendamento `* */12 * * *` disparava a cada minuto das 0h e das 12h, até 120 vezes por dia, e não a cada 12 horas como dizia o comentário.
