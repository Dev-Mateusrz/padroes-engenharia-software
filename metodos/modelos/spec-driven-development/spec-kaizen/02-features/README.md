# Funcionalidades do Kaizen

**Status: organização proposta; contextualização do layout V1.1 — Estrutura Principal documentada.** Em 02/12/2026, o usuário solicitou a remoção dos documentos do detalhamento anterior da 001 e iniciou a documentação da V1.1 — Estrutura Principal. O contexto está consolidado; os novos arquivos `.md` são produzidos a partir das partes desenvolvidas pelo usuário no Figma.

## Fontes e forma de trabalho

- [Contextualização](../00-contexto/contextualizacao.md): propósito, problema, usuário, escopo e prioridade.
- [Decisões complementares](../00-contexto/decisoes-complementares.md): regras atuais de organização, uso, projetos, histórico e acesso.
- [Regras de progresso](../00-contexto/regras-de-progresso.md) e [catálogo inicial](../00-contexto/catalogo-inicial.md): fontes compartilhadas.
- [Modelo de spec](../_template-feature.md): referência para estruturar a documentação de cada parte.

Cada funcionalidade descreve um resultado para o usuário e reúne o comportamento esperado da aplicação inteira. A divisão entre frontend e backend será definida no planejamento técnico.

## Mapa proposto

| ID | Funcionalidade | Escopo do detalhamento | Relações | Estado |
| --- | --- | --- | --- | --- |
| 001 | Organização do percurso | Áreas, tópicos e subtópicos; ordem, movimentação, arquivamento/restauração e trilha inicial. Primeira parte: [estrutura principal da V1.1](001-organizacao-do-percurso/estrutura-principal.md). As demais partes serão documentadas a partir do Figma. | Base para aulas, projetos e indicadores. | Layout V1.1 documentado |
| 002 | Aulas e acompanhamento do estudo | Cadastro e edição, descrição, fonte, materiais, checklist, marcações complementares, orientações, revisão e continuar estudos. | Usa a organização de 001; alimenta 003 e 005. | Planejada |
| 003 | Progresso e indicadores | Quantidades, percentuais, estados automáticos e recálculo diante das mudanças de escopo, preservando o histórico. | Usa 001 e 002; integra os registros de projetos de 004. | Planejada |
| 004 | Projetos práticos | Cadastro, escopos Aulas/Consolidado, vínculos, orientações, links de entrega, conclusão reversível e histórico. | Usa 001 e 002; alimenta 003 e 005. | Planejada |
| 005 | Planejamento e resumo diário | Datas planejadas, planejar para hoje, tarefas avulsas, itens do dia, atrasados e concluídos hoje. | Reúne aulas de 002 e projetos de 004. Tarefas avulsas não entram em 003. | Planejada |
| 006 | Acesso e continuidade dos dados | Conta pessoal privada, entrada/saída, recuperação de acesso, continuidade entre sessões, cópia de segurança e recuperação dos registros. | Requisito para disponibilizar a versão para uso real. | Planejada |

Os IDs são estáveis e orientam a documentação. A ordem de implementação considerará as dependências e a preparação de acesso e persistência no planejamento técnico.

## Partes documentadas

| Funcionalidade | Parte | Referência do protótipo | Estado |
| --- | --- | --- | --- |
| 001 — Organização do percurso | [Layout V1.1 — Estrutura Principal](001-organizacao-do-percurso/estrutura-principal.md): composição visual da sidebar, do header e da região principal. | V1.1 — Estrutura Principal; camada `72:3`. | Contextualização do layout documentada; sem revisão funcional das interações. |

O documento da V1.1 é restrito à composição visual dessa camada. Cada outro layout terá documentação independente.

## Responsabilidades compartilhadas

- A spec 001 referencia o catálogo inicial e define sua disponibilização sem duplicação; não copia as 234 aulas para dentro dos requisitos.
- A spec 003 referencia as fórmulas centrais. As demais descrevem quando seus eventos exigem recálculo, sem recriar fórmulas próprias.
- Cada spec inclui os efeitos de editar, arquivar e restaurar seus registros, preservação das identidades, falhas de salvamento e eventos de histórico aplicáveis. A recuperação do conjunto de dados pertence a 006.
- A data planejada de aulas e projetos é detalhada em 005 e referenciada em 002/004, mantendo uma fonte principal para essa regra.
- Novos detalhes devem ter origem identificada: contexto vigente, resposta do usuário ou decisão complementar coerente. Uma mudança em regra consolidada deve ser registrada primeiro em sua fonte principal.

## Fluxo de detalhamento a partir do Figma

1. O usuário desenvolve uma parte da funcionalidade no Figma e indica a referência correspondente para documentação.
2. A partir dessa parte, criar um arquivo `.md` com objetivo, comportamentos, informações, regras, estados e critérios de aceite aplicáveis, incluindo a referência ao Figma.
3. Conferir o documento com o contexto vigente e revisar com o usuário as ambiguidades ou decisões relevantes que o protótipo não esclareça. Distinguir o comportamento demonstrado das propostas e das regras ainda não definidas.
4. Atualizar este índice com o documento criado e seu estado real. O detalhamento avança conforme as partes desenvolvidas pelo usuário.

## Estrutura dos documentos

Criar um arquivo `.md` por parte documentada, com nome descritivo, dentro da pasta NNN-nome-da-funcionalidade. Criar a pasta e seus arquivos quando houver uma parte do Figma para documentar; o índice apontará apenas para arquivos existentes. A antiga divisão da 001 em 12 categorias foi removida; a nova divisão acompanhará o desenvolvimento no Figma.

Após revisar a especificação funcional da parte, registrar a solução técnica em design.md na etapa de planejamento e, após sua revisão, as tarefas em tasks.md. Não criar documentos vazios antecipadamente. Decisões técnicas compartilhadas receberão sua fonte na camada 01-arquitetura quando essa etapa começar.

Registrar no índice o estado real de cada funcionalidade ou parte: Planejada, Aguardando desenvolvimento no Figma, Spec em elaboração, Spec revisada, Design em elaboração, Design revisado, Tarefas revisadas ou Implementada e verificada. Um protótipo no Figma e sua documentação não comprovam implementação da aplicação nem aprovação automática das etapas seguintes.

Durante a revisão das specs, apresentar exemplos de fluxos e decisões novas, sem repetir toda a entrevista de contextualização. Perguntar apenas por ambiguidades ou escolhas com efeito relevante; detalhamentos rotineiros podem ser propostos com justificativa.

O primeiro incremento utilizável continua sendo organização, aulas, progresso e preservação dos registros. Projetos e resumo diário completam a primeira versão. Essa organização não altera os limites definidos no contexto.

[Voltar às specs](../README.md)
