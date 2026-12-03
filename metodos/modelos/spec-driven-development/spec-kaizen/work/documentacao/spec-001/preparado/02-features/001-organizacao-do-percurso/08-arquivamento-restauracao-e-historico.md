# SPEC 001 / ARQ — Arquivamento, restauração e histórico

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-ARQ; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e [regras de progresso](../../00-contexto/regras-de-progresso.md).
- Dependências e relações: [Busca e exibição](05-busca-filtros-e-exibicao.md) define filtros do arquivo; [detalhes](10-detalhes-e-previas.md) mostra os eventos; [preservação](12-preservacao-falhas-e-integracoes.md) define desfazer e falhas.
- Correspondência e limite da demonstração: Arquivo, bloqueio ancestral, restauração e eventos de arquivo/restauração funcionam na prévia. Indicadores completos e vínculos de projetos continuam dependentes das integrações responsáveis.

## Objetivo e resultado esperado

Retirar conteúdo do percurso ativo e recuperá-lo depois, sem apagar registros ou perder decisões de arquivo realizadas em descendentes.

## Escopo e limites

Arquivo de áreas, tópicos e aulas; confirmação; inatividade herdada; consulta do arquivo; restauração; eventos no alvo; efeitos sobre escopo ativo.

## Histórias do usuário

- US-001-ARQ-01: Como usuário, quero arquivar um ramo para ajustar o escopo sem excluir registros.
- US-001-ARQ-02: Como usuário, quero restaurar conteúdos preservando marcações e arquivos próprios de descendentes.

## Fluxos e comportamentos

1. Solicitar Arquivar em um registro ativo e conferir o conteúdo/ramo afetado.
2. Confirmar para retirar o alvo e seus descendentes das visões e contagens ativas; cancelar mantém o estado anterior.
3. Guardar o evento no item alvo com data. Descendentes inativos por herança não recebem eventos manuais simulados.
4. No arquivo, consultar caminho e distinguir arquivamento próprio de inatividade pelo agrupamento. Filtrar somente alvos diretos ou incluir o ramo completo.
5. Solicitar restauração; se houver ancestral arquivado, identificá-lo e oferecer sua restauração primeiro, sem reativar ancestrais silenciosamente.
6. Restaurar o alvo e recalcular o escopo. Filhos arquivados individualmente continuam arquivados.

Um registro está efetivamente ativo quando não possui arquivo próprio nem ancestral arquivado. Preservar identidades, campos, links e marcações. O registro permanece associado ao seu agrupamento; a estrutura conserva a ordem disponível, sem permitir escolher um novo destino pelo arquivo. Para o produto, quando não for possível recuperar a posição, D-001-04 propõe retorno ao fim. Projetos com origem no ramo saem do escopo ativo; vínculos externos devem ser preservados pela integração.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Arquivamento próprio | Ação explícita | Independente do estado dos ancestrais. |
| Inatividade herdada | Derivada | Indicar qual agrupamento impede a ativação. |
| Evento | Gerado no alvo | Ação, data e registro de origem; preservar os eventos anteriores nas operações confirmadas. |
| Restauração | Reversível | Manter pai, identidade e marcações; respeitar outros arquivos próprios. |

## Requisitos verificáveis

- REQ-001-06 → US-001-04; US-001-ARQ-01: AO arquivar agrupamento, O SISTEMA DEVE retirar o ramo das visões e indicadores ativos e preservar dados, vínculos, arquivos próprios anteriores e evento da ação.
- REQ-001-07 → US-001-04; US-001-ARQ-02: AO restaurar agrupamento, O SISTEMA DEVE respeitar os arquivamentos próprios e de ancestrais, preservando marcações e recalculando o escopo ativo.
- REQ-001-ARQ-01 → US-001-ARQ-01, US-001-ARQ-02: AO consultar o arquivo ou histórico, O SISTEMA DEVE distinguir alvos diretos de inatividade herdada e registrar ações de arquivo/restauração no alvo, sem inventar auditoria de toda edição.

## Critérios de aceite

- CA-001-08 → REQ-001-06: Dado um ramo com aulas e projetos, quando arquivá-lo, então suas unidades saem do escopo ativo e os registros e o evento permanecem consultáveis.
- CA-001-09 → REQ-001-07: Dado B arquivado individualmente e seu pai A arquivado depois, quando restaurar A, então B continua arquivado e os irmãos anteriormente ativos retornam com suas marcações.
- CA-001-10 → REQ-001-07: Dado A arquivado, quando pedir a restauração de um descendente, então identificar A e não apresentar o descendente como ativo enquanto houver esse bloqueio.
- CA-001-ARQ-01 → REQ-001-ARQ-01: Dado um ramo arquivado, quando incluir o ramo completo no arquivo, então os filhos indicam inatividade pelo agrupamento; o histórico distingue ações próprias de efeitos herdados.

## Fora de escopo

Exclusão definitiva, lixeira com expiração, edição estrutural de arquivados e auditoria de toda alteração.

## Decisões novas e pontos de revisão

D-001-03 exige restaurar antes de editar/mover. D-001-04 preserva arquivos próprios dos filhos. Desfazer é a recuperação temporária do estado anterior da demonstração; sua integração com histórico durável é revisada na categoria 12.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
