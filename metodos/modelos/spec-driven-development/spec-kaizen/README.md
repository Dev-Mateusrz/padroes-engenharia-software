# Kaizen — especificações compartilhadas

## Local oficial

Este diretório é a fonte oficial das novas specs compartilhadas do Kaizen, no repositório `padroes-engenharia-software`.

Decisão registrada em 29/11/2026: preservar a versão anterior em `legacy/spec-kaizen` e iniciar uma nova versão neste diretório.

## Estado atual

A contextualização está consolidada a partir de 15 respostas. O usuário delegou o fechamento das 12 pendências, agora resolvidas e documentadas. As escolhas complementares são identificadas como decisões do assistente sob essa autorização; os relatos originais foram preservados.

- [Contextualização consolidada](00-contexto/contextualizacao.md).
- [Decisões complementares](00-contexto/decisoes-complementares.md), [regras de progresso](00-contexto/regras-de-progresso.md) e [catálogo inicial](00-contexto/catalogo-inicial.md).
- [Contextualização e andamento do levantamento](00-contexto/README.md).
- [Instruções de trabalho](AGENTS.md).
- [Versão anterior para referência](../legacy/spec-kaizen/README.md).

A versão anterior serve para consulta e reutilização seletiva de ideias. Seus requisitos, backlog, stack, status e decisões não são herdados automaticamente.

As implementações permanecem nos repositórios `frontend-kaizen` e `backend-kaizen`. O próximo passo é detalhar as funcionalidades do novo contexto. Arquitetura, planos técnicos, tarefas e implementação serão tratados nas etapas correspondentes.

## Detalhamento funcional

- [Mapa proposto das funcionalidades](02-features/README.md): divisão por capacidade, responsabilidades e fluxo de documentação a partir do Figma.
- [Modelo de spec](_template-feature.md): referência para descrever objetivo, fluxos, informações, requisitos e critérios de aceite de cada parte.
- [001 — Estrutura principal](02-features/001-organizacao-do-percurso/estrutura-principal.md): contextualização exclusiva da composição visual do layout V1.1 — Estrutura Principal no Figma.

A divisão está proposta. Em 02/12/2026, o usuário definiu que desenvolverá as funcionalidades parte a parte no Figma e que os arquivos `.md` serão escritos a partir dessas partes. O detalhamento anterior da Organização do percurso foi removido para recomeçar por esse fluxo. O layout V1.1 — Estrutura Principal tem sua composição visual documentada; os demais layouts terão documentação independente. A contextualização e as decisões já registradas permanecem como base. Os documentos técnicos serão criados quando suas etapas começarem.

[Voltar ao índice](../README.md)
