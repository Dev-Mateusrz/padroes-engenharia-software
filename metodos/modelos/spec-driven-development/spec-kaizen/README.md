# Kaizen — especificações compartilhadas

## Local oficial

Este diretório é a fonte oficial das novas specs compartilhadas do Kaizen, no repositório `padroes-engenharia-software`.

Decisão registrada em 29/11/2026: preservar a versão anterior em `legacy/spec-kaizen` e iniciar uma nova versão neste diretório.

## Estado atual

A contextualização está consolidada a partir de 15 respostas. O usuário delegou o fechamento das 12 pendências, agora resolvidas e documentadas. As escolhas complementares são identificadas como decisões do assistente sob essa autorização; os relatos originais foram preservados.

Em 13/12/2026, as seis specs foram detalhadas/atualizadas a partir da cópia de trabalho do protótipo. A pasta oficial de funcionalidades não estava presente neste checkout e foi reconstruída. Os documentos estão para revisão funcional e distinguem referência demonstrada de comportamento ainda previsto.

- [Contextualização consolidada](00-contexto/contextualizacao.md).
- [Decisões complementares](00-contexto/decisoes-complementares.md), [regras de progresso](00-contexto/regras-de-progresso.md) e [catálogo inicial](00-contexto/catalogo-inicial.md).
- [Contextualização e andamento do levantamento](00-contexto/README.md).
- [Mapa e specs das seis funcionalidades](02-features/README.md).
- [Ordem de implementação e acompanhamento das tarefas](ordem-de-implementacao.md): incrementos, dependências, marcos e andamento consolidado; atualizar junto com o avanço do trabalho.
- [Revisão do protótipo e diferenças de cobertura](00-contexto/revisao-prototipo-2026-12-13.md).
- [Instruções de trabalho](AGENTS.md).
- A versão anterior é referência histórica; a antiga pasta `../legacy/spec-kaizen` não está presente no checkout examinado em 13/12/2026 e pode ser consultada no histórico Git.

A versão anterior serve para consulta e reutilização seletiva de ideias. Seus requisitos, backlog, stack, status e decisões não são herdados automaticamente.

As implementações definitivas permanecem nos repositórios `frontend-kaizen` e `backend-kaizen`. O [protótipo local](work/prototipo-kaizen/README.md) é referência de experimentação; sua concentração sob SPEC-001 não determina a separação funcional das specs. A [ordem de implementação](ordem-de-implementacao.md) organiza os próximos passos: revisão dos detalhamentos, planejamento técnico e entregas por dependência, distinguindo o primeiro incremento utilizável da versão completa.

[Voltar ao índice](../README.md)
