# Relatório do redesign

## Antes e depois

| Item | Antes | Depois |
|---|---|---|
| Imagens de serviços externos | 33 | 1 (contador de visitas) |
| Painéis quebrados | 3 (Trophies, Atividade e Snake) | 0 |
| Cores | Roxo, lilás, laranja e azul Microsoft | Azul-marinho, grafite, azul aço, azul elétrico e prata |
| Celular | As mesmas imagens, encolhidas | Versão própria para cada painel |
| Nomes das tecnologias | Só ícones, sem texto | Ícone, nome e texto alternativo |
| Execuções do workflow | Até 120 por dia, por erro no agendamento | 1 por dia |

## O que mudou de forma, sem mudar o conteúdo

- Os emojis de títulos e tópicos viraram ícones próprios.
- Profile Views, Followers e Stars foram do topo para GitHub Analytics.
- Na tabela de Formação, o provedor ficou abaixo do curso. Com três colunas, a última saía da tela no celular.
- A tabela do Nautilus virou uma lista com ícones, pelo mesmo motivo.
- As três frases da animação de digitação aparecem juntas. A animação só muda o destaque.
- O gráfico de atividade mostra 12 meses, por semana. O serviço antigo mostrava só os últimos 31 dias.
- Trophies mostra sete categorias fixas, com as mesmas faixas do serviço original. Sem pontuação, a categoria aparece vazia.

## Limitações do GitHub

- README não roda JavaScript e não tem efeito de passar o mouse.
- Imagens não carregam fontes externas. Os textos dos SVGs viraram contorno.
- Texto dentro de imagem não é selecionável. Textos corridos, cursos e tópicos ficaram em Markdown.
- Os painéis escuros são os mesmos no tema claro. O texto ao redor acompanha o tema.
- O índice automático do GitHub não lista os títulos de seção, porque eles são imagens com texto alternativo.

## Checklist de preservação

Conferido por `node scripts/check.mjs`, que procura cada trecho do original no README novo.

- [x] Nome, username, cargos, empresas e datas
- [x] Sobre mim, com todos os parágrafos e tópicos
- [x] Tecnologias e categorias
- [x] Cursos, certificações e provedores
- [x] Nautilus: descrição e funcionalidades
- [x] Artean e Freelancer, com todos os parágrafos
- [x] Indicadores do GitHub, Trophies e Contribution Snake
- [x] Foco Atual
- [x] Contatos e links
- [x] Frase do footer
- [x] Nada inventado, resumido ou removido por repetição
- [x] Sem cores violetas
- [x] Assets, workflow e design system documentados

## Sugestões de texto, não aplicadas

1. **Nautilus e TypeScript:** o README cita TypeScript na stack, mas o repositório só tem arquivos `.js` e `.jsx`. Um recrutador técnico pode notar.
2. **Artean:** o emprego terminou em dez de 2025, mas um parágrafo diz "presta apoio direto". O passado seria "prestou".
3. **Gmail:** o botão diz Gmail, mas o endereço é do Hotmail. "Email" seria mais exato.
4. **Node.js em Linguagens:** Node.js é um ambiente de execução. Ele já aparece em Backend & Dados.
5. **Arquivos soltos:** `4518857_python_icon.png` e `5968252.png`, na raiz, não são usados no README. Não apaguei.
