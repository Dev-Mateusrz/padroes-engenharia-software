# SPEC-001 — Design da organização do percurso

Este desenho registra a implementação solicitada em 18/12/2026. A [spec](spec.md) permanece a fonte dos requisitos e aceites. O [design compartilhado](../../01-stack/design.md) e a [decisão ASP.NET Core/JWT](../../01-stack/backend-dotnet-jwt.md) orientam a solução. O protótipo serve de referência de interação e aparência.

## Responsabilidades

- O backend mantém áreas, temas em hierarquia de pais, ordem entre irmãos, capas e estado de coleção no PostgreSQL. A API exige identidade autenticada e restringe operações ao proprietário.
- O frontend apresenta coleções, formulários e navegação. A preferência de blocos ou tabela pertence ao navegador. A prévia de um rascunho não grava dados.
- Tema, disciplina e tópico usam a mesma identidade. A movimentação conserva o registro e seus descendentes, valida o destino na área ativa e impede ciclos.
- A área conserva sua coleção anterior ao envio à Lixeira. O servidor só aceita exclusão definitiva na Lixeira. A operação remove o ramo da área.
- O importador lê o arquivo local, valida a estrutura antes de apresentar a prévia e envia apenas título, hierarquia, níveis e aulas. A API cria uma área independente em uma transação. Conclusões são opcionais.

## Decisões implementadas

- A propriedade usa o par `iss` e `sub` do JWT validado. Cada consulta restringe a área a essa identidade. Relações entre tema e pai também têm restrição composta pela área no PostgreSQL.
- A revisão da área é um token de concorrência do EF Core. Alterações de estrutura e coleção atualizam a revisão na mesma gravação. Movimentos concorrentes podem retornar conflito para nova tentativa.
- A importação grava área, temas, aulas e conclusões opcionais em uma transação. O Desfazer fica disponível por 20 segundos e é invalidado por alterações posteriores.
- A preparação do catálogo registra a identidade de preparação por proprietário. A marca permanece após exclusão da área, preservando edições e evitando recriação automática.
- A migração inicial é executada explicitamente com `dotnet run --no-build -- --migrate`. Capas preparadas são persistidas como dados de imagem codificados junto à área.

## Contrato e falhas

As operações de áreas ficam sob `/api/v1/areas`. A listagem e o detalhe fornecem identidades e contagens para navegação. Criação, edição, mudança de coleção, temas, movimentação e importação usam operações autenticadas. O OpenAPI da API e os adaptadores de transporte do frontend são a referência para os campos efetivos.

Erros de validação e de gravação devem manter o formulário utilizável. A interface só confirma uma alteração após resposta de sucesso. O desfazer da Lixeira restaura a coleção anterior. A importação explícita pode repetir o mesmo arquivo e gerar outra área.

## Limites e verificação

A prévia consulta visitas registradas pela interface de estudo e apresenta as pendências da disciplina de referência. O gerenciamento de projetos mantém conclusões independentes das aulas. A exclusão informa também projetos arquivados. A autenticação local e a retomada entre sessões foram verificadas no Chrome com PostgreSQL descartável. A validação no ambiente publicado permanece pendente.

Os [trabalhos detalhados](tasks.md) registram verificações e lacunas. O acompanhamento consolidado permanece na [ordem de implementação](../../ordem-de-implementacao.md).
