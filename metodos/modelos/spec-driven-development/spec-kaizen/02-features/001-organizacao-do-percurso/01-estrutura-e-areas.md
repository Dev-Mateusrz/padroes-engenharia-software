# SPEC 001 / ARE — Estrutura do percurso e áreas

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-ARE; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P06/P11 nas [decisões complementares](../../00-contexto/decisoes-complementares.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md). A escolha de disciplinas diretamente na área foi expressa pelo usuário em 01/12/2026.
- Dependências e relações: [Tópicos](02-topicos-e-subtopicos.md) definem a hierarquia interna; [formulários](09-formularios-e-validacoes.md) concentram cadastro mínimo e cancelamento; [ordem](06-ordem-e-reorganizacao.md) e [arquivo](08-arquivamento-restauracao-e-historico.md) definem essas operações.
- Correspondência e limite da demonstração: Cadastro, edição, cards/lista, cor e composição vazia funcionam na demonstração. Os dados são locais à prévia; isso não estabelece disponibilidade em servidor.

## Objetivo e resultado esperado

Permitir separar percursos de aprendizado em áreas independentes, começando com uma estrutura vazia ou com o catálogo preparado, sem exigir o cadastro prévio de todo o conteúdo.

## Escopo e limites

Área como raiz; listagem de áreas ativas; criação, consulta e edição; identificação visual; composição vazia. Disciplina é um tópico principal e subtópico é um tópico filho. Cada aula pertence a um único tópico. Não há exigência de um nível intermediário Frontend/Backend.

## Histórias do usuário

- US-001-ARE-01: Como usuário, quero criar áreas independentes para separar meus percursos sem misturar seus conteúdos.
- US-001-ARE-02: Como usuário, quero começar uma área vazia e complementar sua descrição depois para organizar o aprendizado gradualmente.

## Fluxos e comportamentos

1. Abrir Minhas áreas e consultar somente as áreas ativas na ordem do percurso ou na ordenação visual escolhida.
2. Acionar Nova área; preencher nome, descrição opcional e identificação visual; confirmar no formulário comum.
3. A área é criada ao fim da sequência e pode ser aberta mesmo sem disciplinas, aulas ou projetos.
4. Consultar a composição da área e cadastrar a primeira disciplina quando desejar.
5. Editar nome, descrição ou identificação visual sem alterar os demais percursos ou criar outro registro.

Sem áreas ativas, distinguir a situação vazia de uma falha de leitura e oferecer criar uma área e consultar o arquivo. Se houver conteúdo arquivado, não preparar automaticamente outro catálogo. Áreas vazias não são concluídas automaticamente; o cálculo é definido pelas [regras de progresso](../../00-contexto/regras-de-progresso.md).

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Nome | Obrigatório | Regra de nome no formulário comum; não usar nome como identidade. |
| Descrição | Opcional | Contextualiza o percurso e pode ser complementada depois. |
| Identificação visual | Opcional | Opções demonstradas: verde, azul e âmbar; não mudar conteúdo ou ordem. |
| Identidade e ordem | Mantidas pelo sistema | Independentes de nome, cor e quantidade de registros. |

## Requisitos verificáveis

- REQ-001-ARE-01 → US-001-ARE-01, US-001-ARE-02: AO criar uma área com os dados mínimos válidos, O SISTEMA DEVE aceitar sua composição vazia e permitir complementá-la posteriormente.
- REQ-001-ARE-02 → US-001-ARE-01: AO listar áreas, O SISTEMA DEVE apresentar as áreas ativas e distinguir ausência de áreas de falha de leitura.
- REQ-001-ARE-03 → US-001-ARE-02: AO editar uma área, O SISTEMA DEVE preservar sua identidade e a associação de seus conteúdos, sem modificar outros percursos.

## Critérios de aceite

- CA-001-ARE-01 → REQ-001-ARE-01: Dado nenhum conteúdo cadastrado, quando criar Idiomas apenas com nome válido, então a área é criada e permanece disponível para receber disciplinas.
- CA-001-ARE-02 → REQ-001-ARE-03: Dadas duas áreas, quando editar o nome e a cor de uma, então seus registros continuam associados à mesma área e a outra não é alterada.
- CA-001-ARE-03 → REQ-001-ARE-02: Dada falha ao consultar áreas, quando abrir Minhas áreas, então distinguir o erro de uma lista vazia e não preparar outro catálogo como resposta à falha.
- CA-001-14 → REQ-001-02, REQ-001-06, REQ-001-07: Dada uma área vazia ou cujo último ramo foi arquivado, quando consultá-la, então mostrar estado vazio sem conclusão ou preparação automática; permitir criar conteúdo ou acessar a restauração do ramo existente.

## Fora de escopo

Permissões por área, compartilhamento, turmas, múltiplos usuários e transferência de conteúdo entre áreas.

## Decisões novas e pontos de revisão

A identificação visual segue o protótipo. A área vazia e o vínculo de identidade seguem o contexto. A descrição desta categoria não cria uma conclusão manual da área.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
