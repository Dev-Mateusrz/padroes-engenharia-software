# SPEC 001 / NAV — Páginas, sidebar e caminhos

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-NAV; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: [Contextualização](../../00-contexto/contextualizacao.md), CTX-P06 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedidos do usuário por páginas, caminhos e sidebar.
- Dependências e relações: Usa [áreas](01-estrutura-e-areas.md) e [tópicos](02-topicos-e-subtopicos.md). Listagens são detalhadas em [busca e exibição](05-busca-filtros-e-exibicao.md); remoção do percurso em [arquivo](08-arquivamento-restauracao-e-historico.md).
- Correspondência e limite da demonstração: As páginas e os caminhos são navegáveis. A sidebar pode ser recolhida no desktop e abre como painel sobreposto em tela estreita. A expansão demonstrativa possui proteção de profundidade, sem definir limite funcional para o modelo.

## Objetivo e resultado esperado

Permitir localizar um conteúdo e reconhecer sua posição no percurso, alternando entre visão geral e detalhe sem perder os ancestrais.

## Escopo e limites

Minhas áreas, percurso da área, página do tópico e Arquivados; sidebar, expansão de ramos, breadcrumbs, retorno ao pai e histórico do navegador.

## Histórias do usuário

- US-001-NAV-01: Como usuário, quero navegar pelo percurso e seus ancestrais para localizar conteúdo sem reconstruir relações.
- US-001-NAV-02: Como usuário, quero recolher a navegação ou abrir sua versão sobreposta para aproveitar a área de leitura.

## Fluxos e comportamentos

1. Minhas áreas apresenta os percursos ativos. Abrir uma área apresenta suas disciplinas.
2. Abrir um tópico apresenta aulas diretas, subtópicos e Detalhes em seções identificadas.
3. A sidebar destaca a localização atual e permite abrir áreas e tópicos; ramos com filhos podem ser expandidos e recolhidos.
4. O breadcrumb apresenta a área e os ancestrais. Selecionar um ancestral ou Voltar ao pai abre seu contexto.
5. Voltar e avançar no navegador acompanham a navegação entre páginas.
6. Recolher a sidebar no desktop amplia a leitura; em tela estreita, abrir e fechar o painel sem tornar o conteúdo inacessível.

Não confundir uma seção sem aulas com uma seção sem subtópicos. Um conteúdo ausente/inativo oferece acesso ao arquivo, sem simular uma página ativa vazia. Recolher navegação não altera registros. A navegação por teclado deve conservar foco perceptível e informar o contexto resultante.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Página atual | Derivada | Reflete o registro aberto e sua situação ativa. |
| Caminho | Derivado | Área e ancestrais atuais, incluindo mudanças de nome e pai. |
| Expansão/recolhimento | Preferência de interface | Não altera a hierarquia nem o arquivo. |
| Aulas diretas e filhos | Grupos distintos | Mesma divisão que sustenta a regra central de percurso. |

## Requisitos verificáveis

- REQ-001-01 → US-001-01; US-001-NAV-01: AO abrir a trilha, O SISTEMA DEVE mostrar disciplinas diretamente na área e permitir navegar por ancestrais e descendentes com o caminho atual identificável.
- REQ-001-NAV-01 → US-001-NAV-01: AO abrir um tópico, O SISTEMA DEVE distinguir suas aulas diretas, seus subtópicos e os detalhes, preservando o acesso ao agrupamento pai.
- REQ-001-NAV-02 → US-001-NAV-02: AO recolher ou abrir a sidebar, O SISTEMA DEVE manter o acesso às páginas e ao conteúdo, inclusive em tela estreita.

## Critérios de aceite

- CA-001-NAV-01 → REQ-001-01: Dada Desenvolvimento Web com a disciplina IA e seus grupos, quando abrir Engenharia de Prompt, então mostrar seu caminho e permitir voltar à disciplina e à área.
- CA-001-NAV-02 → REQ-001-NAV-01: Dado um tópico com aulas diretas e filhos, quando alternar as seções, então mostrar conjuntos separados sem apresentar as aulas diretas como pertencentes a um filho.
- CA-001-NAV-03 → REQ-001-NAV-02: Dado um percurso aberto, quando recolher a sidebar no desktop ou fechar o painel em tela estreita, então manter o conteúdo disponível e permitir reabrir a navegação.

## Fora de escopo

Calendário, painel de planejamento diário, administração de usuários e navegação de projetos ainda não detalhada em 004.

## Decisões novas e pontos de revisão

A composição atual é a sidebar com páginas e caminhos, evoluída nas versões 2 a 4. A alternativa inicial por níveis permanece como referência visual anterior, sem representar dois fluxos obrigatórios do produto.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
