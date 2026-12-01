# Funcionalidades do Kaizen

**Status: organização proposta; SPEC 001 em elaboração.** O contexto está consolidado. A primeira spec está organizada em 12 categorias funcionais, com requisitos e aceites por arquivo e referência visual para revisão; as demais continuam planejadas.

## Fontes e forma de trabalho

- [Contextualização](../00-contexto/contextualizacao.md): propósito, problema, usuário, escopo e prioridade.
- [Decisões complementares](../00-contexto/decisoes-complementares.md): regras atuais de organização, uso, projetos, histórico e acesso.
- [Regras de progresso](../00-contexto/regras-de-progresso.md) e [catálogo inicial](../00-contexto/catalogo-inicial.md): fontes compartilhadas.
- [Modelo de spec](../_template-feature.md): estrutura de cada detalhamento.

Cada funcionalidade descreve um resultado para o usuário e reúne o comportamento esperado da aplicação inteira. A divisão entre frontend e backend será definida no planejamento técnico.

## Mapa proposto

| ID | Funcionalidade | Escopo do detalhamento | Relações | Estado |
| --- | --- | --- | --- | --- |
| [001](001-organizacao-do-percurso/spec.md) | Organização do percurso | Índice e 12 categorias: estrutura/cadastros, navegação, busca/exibição, ordem, movimentação, arquivo, formulários, detalhes/prévias, trilha inicial e preservação. [Referência visual](001-organizacao-do-percurso/layout-e-modelagem.md). | Base para aulas, projetos e indicadores. | Spec em elaboração |
| 002 | Aulas e acompanhamento do estudo | Cadastro e edição, descrição, fonte, materiais, checklist, marcações complementares, orientações, revisão e continuar estudos. | Usa a organização de 001; alimenta 003 e 005. | Planejada |
| 003 | Progresso e indicadores | Quantidades, percentuais, estados automáticos e recálculo diante das mudanças de escopo, preservando o histórico. | Usa 001 e 002; integra os registros de projetos de 004. | Planejada |
| 004 | Projetos práticos | Cadastro, escopos Aulas/Consolidado, vínculos, orientações, links de entrega, conclusão reversível e histórico. | Usa 001 e 002; alimenta 003 e 005. | Planejada |
| 005 | Planejamento e resumo diário | Datas planejadas, planejar para hoje, tarefas avulsas, itens do dia, atrasados e concluídos hoje. | Reúne aulas de 002 e projetos de 004. Tarefas avulsas não entram em 003. | Planejada |
| 006 | Acesso e continuidade dos dados | Conta pessoal privada, entrada/saída, recuperação de acesso, continuidade entre sessões, cópia de segurança e recuperação dos registros. | Requisito para disponibilizar a versão para uso real. | Planejada |

Os IDs são estáveis e orientam a documentação. A ordem de implementação considerará as dependências e a preparação de acesso e persistência no planejamento técnico.

## Responsabilidades compartilhadas

- A spec 001 referencia o catálogo inicial e define sua disponibilização sem duplicação; não copia as 234 aulas para dentro dos requisitos.
- A spec 003 referencia as fórmulas centrais. As demais descrevem quando seus eventos exigem recálculo, sem recriar fórmulas próprias.
- Cada spec inclui os efeitos de editar, arquivar e restaurar seus registros, preservação das identidades, falhas de salvamento e eventos de histórico aplicáveis. A recuperação do conjunto de dados pertence a 006.
- A data planejada de aulas e projetos é detalhada em 005 e referenciada em 002/004, mantendo uma fonte principal para essa regra.
- Novos detalhes devem ter origem identificada: contexto vigente, resposta do usuário ou decisão complementar coerente. Uma mudança em regra consolidada deve ser registrada primeiro em sua fonte principal.

## Estrutura dos documentos

Dentro de cada pasta NNN-nome-da-funcionalidade, criar spec.md quando começar o detalhamento. O índice apontará para o arquivo assim que ele existir. Por solicitação do usuário, a SPEC 001 usa spec.md como índice e arquivos por categoria, cada um seguindo as seções do modelo; os requisitos têm uma única definição canônica e preservam os IDs anteriores.

Após revisar a spec, criar design.md para a solução técnica; após revisar o design, criar tasks.md para as tarefas de implementação. Não criar esses documentos vazios antecipadamente. Decisões técnicas compartilhadas receberão sua fonte na camada 01-arquitetura quando essa etapa começar.

Registrar no índice o estado real de cada funcionalidade: Planejada, Spec em elaboração, Spec revisada, Design em elaboração, Design revisado, Tarefas revisadas ou Implementada e verificada. Uma proposta de divisão não equivale a uma spec aprovada.

## Ordem sugerida de detalhamento

Começar por 001 e depois 002, que estabelecem os elementos que o usuário cria e acompanha. Em seguida, detalhar 003 para tornar o progresso verificável, 004 para especificar a prática e 005 para reunir o uso diário. A spec 006 completa os fluxos de acesso e continuidade antes do planejamento técnico da primeira entrega utilizável.

Durante a revisão das specs, apresentar exemplos de fluxos e decisões novas, sem repetir toda a entrevista de contextualização. Perguntar apenas por ambiguidades ou escolhas com efeito relevante; detalhamentos rotineiros podem ser propostos com justificativa.

O primeiro incremento utilizável continua sendo organização, aulas, progresso e preservação dos registros. Projetos e resumo diário completam a primeira versão. Essa organização não altera os limites definidos no contexto.

[Voltar às specs](../README.md)
