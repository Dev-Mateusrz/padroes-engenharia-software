# SPEC 001 / BEX — Busca, filtros e exibição dos blocos

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-BEX; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: Pedidos do usuário por filtros, listagens legíveis e opções de visibilidade; CTX-P02 em [decisões complementares](../../00-contexto/decisoes-complementares.md).
- Dependências e relações: Usa [navegação](04-paginas-e-navegacao.md). A ordem real é definida em [reorganização](06-ordem-e-reorganizacao.md); visibilidade ativa em [arquivo](08-arquivamento-restauracao-e-historico.md); consulta sem sair da listagem em [prévias](10-detalhes-e-previas.md).
- Correspondência e limite da demonstração: Busca e preferências estão disponíveis. A busca global demonstrativa limita a lista a 60 resultados e não oferece paginação; a cobertura de grandes conjuntos precisa ser revisada antes do planejamento.

## Objetivo e resultado esperado

Localizar conteúdo e ajustar sua leitura sem mudar o percurso ou retirar registros do escopo ativo.

## Escopo e limites

Busca local e global; filtros de nível/tipo/abrangência; etiquetas removíveis; cards/lista; ordenação visual; densidade e informações opcionais dos blocos.

## Histórias do usuário

- US-001-BEX-01: Como usuário, quero buscar e filtrar conteúdo para localizar um assunto sem percorrer toda a árvore.
- US-001-BEX-02: Como usuário, quero ajustar a densidade e as informações dos blocos para ler o percurso com clareza.

## Fluxos e comportamentos

1. Digitar na busca local para filtrar a listagem atual por nome/caminho; comparar resultados sem alterar os registros.
2. Nas listagens de tópicos, selecionar Básico, Intermediário, Avançado ou todos os níveis. No arquivo, selecionar tipo e arquivamentos diretos ou ramo completo.
3. Remover uma etiqueta de filtro ou limpar os filtros. Diferenciar nenhum resultado de inexistência de conteúdo.
4. Abrir a busca global pelo cabeçalho ou Ctrl/Command + K. Mostrar registros ativos com seus caminhos, desconsiderando caixa e acentos.
5. Selecionar um resultado abre seu contexto; para aula, a prévia permite consultar o registro no tópico de origem.
6. Alternar cards/lista, ordem do percurso/Nome A–Z e Exibição. A ordenação alfabética é somente visual.
7. Em Exibição, escolher densidade confortável/compacta e mostrar ou ocultar resumo, progresso, caminho e fonte das aulas.

Os blocos distinguem tipo, título, posição, metadados e ações. Preferências de leitura não arquivam conteúdos, não alteram contagens e não escondem pendências do escopo. Não apresentar filtros por status, área ou qualquer outro campo apenas porque existe suporte interno: só os controles realmente definidos nesta categoria fazem parte da proposta.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Busca | Opcional | Nome/caminho; ignorar diferença de caixa e acentos; não buscar projetos nesta categoria. |
| Filtros | Opcionais | Nível nos tópicos; tipo e abrangência no arquivo. |
| Ordenação visual | Seleção | Ordem do percurso ou Nome A–Z; sem modificar a sequência salva. |
| Exibição | Preferência | Cards/lista; densidade; resumo, progresso, caminho e fonte visíveis conforme escolha. |

## Requisitos verificáveis

- REQ-001-BEX-01 → US-001-BEX-01: AO aplicar uma busca ou filtro, O SISTEMA DEVE atualizar os resultados, indicar o contexto consultado e permitir retirar os filtros sem editar registros.
- REQ-001-BEX-02 → US-001-BEX-01: AO usar a busca global, O SISTEMA DEVE localizar áreas, tópicos e aulas ativos por nome/caminho e apresentar acesso ao contexto de origem.
- REQ-001-BEX-03 → US-001-BEX-02: AO alternar exibição ou ordenação visual, O SISTEMA DEVE preservar a ordem real, os vínculos, as marcações e a situação ativa dos registros.

## Critérios de aceite

- CA-001-BEX-01 → REQ-001-BEX-01: Dadas disciplinas de níveis distintos, quando buscar JavaScript ou selecionar Avançado, então mostrar somente os resultados correspondentes e permitir limpar a seleção.
- CA-001-BEX-02 → REQ-001-BEX-02: Dado conteúdo ativo com acessibilidade no nome, quando buscar ACESSIBILIDADE, então encontrá-lo com seu caminho; um ramo arquivado não aparece na busca ativa.
- CA-001-BEX-03 → REQ-001-BEX-03: Dada uma sequência personalizada, quando escolher Nome A–Z, alternar cards/lista ou ocultar o resumo, então a sequência salva e os registros não mudam; retornar à ordem do percurso recupera a sequência.

## Fora de escopo

Pesquisa na internet, busca dentro de materiais externos, pesquisa de projetos e filtros ainda não definidos na interface.

## Decisões novas e pontos de revisão

A decisão sobre resultados globais acima do limite demonstrativo permanece para revisão. Os três níveis e as preferências reproduzem a experiência solicitada; a solução técnica de armazenamento das preferências não é definida aqui.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
