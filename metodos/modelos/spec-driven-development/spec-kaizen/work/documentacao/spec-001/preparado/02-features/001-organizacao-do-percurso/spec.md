# SPEC 001 — Organização do percurso

## Identificação

- Estado: **Spec em elaboração**, organizada por categorias em 01/12/2026; sem aprovação automática de spec, design ou tarefas.
- Objetivo do conjunto: especificar a organização do percurso demonstrada no [Figma atual](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=29-3&autoplay-code-preview=29-3).
- Padrão: [modelo de spec funcional](../../_template-feature.md), aplicado a cada categoria com objetivo, escopo, histórias, fluxos, informações, requisitos, aceite e revisão.
- Fontes compartilhadas: [contextualização](../../00-contexto/contextualizacao.md), [decisões complementares](../../00-contexto/decisoes-complementares.md), [progresso](../../00-contexto/regras-de-progresso.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md).
- Referência visual e evolução anterior: [layout e modelagem](layout-e-modelagem.md). Este índice e as categorias são a fonte normativa da SPEC 001.

## Objetivo e resultado esperado

Permitir criar, localizar e reorganizar áreas, disciplinas, subtópicos e aulas, retirando e recuperando ramos sem refazer cadastros ou perder identidades. Começar com o catálogo real preparado e continuar editando o percurso conforme o aprendizado.

## Escopo e limites

Uma SPEC com arquivos por responsabilidade. Nenhuma categoria cria uma nova spec numerada 002–006. As definições completas ficam no arquivo responsável, com referências para regras compartilhadas.

| Categoria | Arquivo e responsabilidade | Requisitos | Aceites |
| --- | --- | ---: | ---: |
| 001-ARE | [Estrutura do percurso e áreas](01-estrutura-e-areas.md) | 3 | 4 |
| 001-TOP | [Disciplinas, tópicos e subtópicos](02-topicos-e-subtopicos.md) | 3 | 3 |
| 001-AUL | [Aulas e materiais na organização](03-aulas-e-materiais.md) | 3 | 3 |
| 001-NAV | [Páginas, sidebar e caminhos](04-paginas-e-navegacao.md) | 3 | 3 |
| 001-BEX | [Busca, filtros e exibição dos blocos](05-busca-filtros-e-exibicao.md) | 3 | 3 |
| 001-ORD | [Ordem e reorganização por arraste](06-ordem-e-reorganizacao.md) | 4 | 5 |
| 001-MOV | [Movimentação entre agrupamentos](07-movimentacao.md) | 3 | 4 |
| 001-ARQ | [Arquivamento, restauração e histórico](08-arquivamento-restauracao-e-historico.md) | 3 | 4 |
| 001-FOR | [Formulários, criação, edição e validações](09-formularios-e-validacoes.md) | 3 | 3 |
| 001-PRE | [Detalhes e pré-visualizações](10-detalhes-e-previas.md) | 4 | 4 |
| 001-INI | [Disponibilização da trilha inicial](11-trilha-inicial.md) | 3 | 3 |
| 001-PREV | [Preservação, falhas e integrações](12-preservacao-falhas-e-integracoes.md) | 3 | 4 |

O protótipo demonstra as interações e usa dados locais; sua existência não comprova autenticação, persistência de servidor, backup, preparação recuperável do catálogo, indicadores completos ou integração de projetos. As categorias identificam essas diferenças.

## Histórias do usuário

Histórias originais preservadas; cada categoria acrescenta suas histórias específicas:

- US-001-01: Como usuário, quero encontrar disciplinas e subtópicos pelo seu caminho para localizar o conteúdo sem refazer vínculos.
- US-001-02: Como usuário, quero cadastrar um agrupamento apenas com o nome e complementar os detalhes depois para começar rapidamente.
- US-001-03: Como usuário, quero ajustar ordem e posição sem perder marcações para adaptar a trilha ao meu aprendizado.
- US-001-04: Como usuário, quero retirar um ramo da trilha e recuperá-lo depois para reorganizar o escopo sem apagar registros.
- US-001-05: Como usuário, quero começar com o material que forneci para evitar repetir a preparação manual do percurso.

## Fluxos e comportamentos

Consultar áreas → abrir o percurso → criar/editar agrupamentos e aulas → localizar por navegação/busca/prévias → ajustar a sequência ou o pai → arquivar e restaurar. Formulários, erros, estados vazios e efeitos colaterais estão descritos nas categorias responsáveis, sem reproduzir seus fluxos neste índice.

## Informações e validações

| Definição | Fonte principal |
| --- | --- |
| Raiz, disciplina/subtópico e dados específicos | [Áreas](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md), [aulas](03-aulas-e-materiais.md) |
| Nome mínimo, rascunho, validação inteira e descarte | [Formulários](09-formularios-e-validacoes.md) |
| Identidade, falhas e continuidade | [Preservação e integrações](12-preservacao-falhas-e-integracoes.md) |
| Fórmulas e composição inicial | Fontes compartilhadas de progresso e catálogo indicadas na identificação |

## Requisitos verificáveis

IDs originais mantidos e realocados; as definições completas e os novos IDs estão nos respectivos arquivos:

| IDs anteriores | Categoria responsável |
| --- | --- |
| REQ-001-01 | [Páginas e navegação](04-paginas-e-navegacao.md#requisitos-verificáveis) |
| REQ-001-02 | [Formulários](09-formularios-e-validacoes.md#requisitos-verificáveis) |
| REQ-001-03 | [Ordem](06-ordem-e-reorganizacao.md#requisitos-verificáveis) |
| REQ-001-04, REQ-001-05 | [Movimentação](07-movimentacao.md#requisitos-verificáveis) |
| REQ-001-06, REQ-001-07 | [Arquivo e restauração](08-arquivamento-restauracao-e-historico.md#requisitos-verificáveis) |
| REQ-001-08 | [Trilha inicial](11-trilha-inicial.md#requisitos-verificáveis) |
| REQ-001-09 | [Preservação e falhas](12-preservacao-falhas-e-integracoes.md#requisitos-verificáveis) |
| REQ-001-10 | [Tópicos e caminhos](02-topicos-e-subtopicos.md#requisitos-verificáveis) |

## Critérios de aceite

Os 14 IDs originais permanecem definidos nas categorias: 01/11/12 em Trilha inicial; 02 em Formulários; 03/04 em Ordem; 05/06/07 em Movimentação; 08/09/10 em Arquivo; 13 em Preservação; 14 em Áreas. Os novos aceites usam CA-001-CATEGORIA-NN e apontam para requisitos explícitos.

Aceites que dependem de servidor, inicialização recuperável ou projetos completos são condições futuras de entrega, identificadas nos arquivos; não são apresentados como testes já aprovados da aplicação real.

## Fora de escopo

Movimentação entre áreas, múltiplos pais, exclusão definitiva, turmas, colaboração, hospedagem de cursos, geração de ementas por IA e importação do Notion. As responsabilidades de estudo (002), progresso completo (003), projetos (004), resumo diário (005) e acesso/continuidade (006) permanecem no [mapa de funcionalidades](../README.md).

## Decisões novas e pontos de revisão

| ID | Origem e registro atual |
| --- | --- |
| D-001-01 | Usuário: disciplinas diretamente na área; fonte no catálogo. |
| D-001-02 | Proposta: cadastro/movimento ao fim e nomes repetidos; categorias de áreas/tópicos/formulários/movimentação. |
| D-001-03 | Proposta: restaurar antes de editar/mover; categorias de arquivo e movimentação. |
| D-001-04 | Proposta: preservar posição recuperável e arquivos próprios dos filhos; categoria de arquivo. |
| D-001-05 | Confirmação de movimento/arquivo e alternativa por teclado; arraste acrescentado por pedido expresso do usuário. |
| D-001-06 | Nível opcional e aulas diretas antes dos filhos; categorias de tópicos e ordem. |

O movimento atual insere ao fim; a posição opcional citada na primeira redação foi retirada para corresponder ao protótipo. A revisão deve resolver os limites da busca global, os tempos de hover/resumo, a janela de desfazer e sua relação com histórico durável. Não transformar limitações locais da demonstração em decisões de produção.

## Condição para iniciar o planejamento

Revisar as 12 categorias e suas dependências, registrar a aceitação ou os ajustes das propostas e resolver decisões funcionais bloqueantes. Somente depois iniciar o design técnico e, na etapa correspondente, as tarefas. Esta reorganização documental não define stack, endpoints, banco ou arquitetura.

[Voltar ao mapa de funcionalidades](../README.md)
