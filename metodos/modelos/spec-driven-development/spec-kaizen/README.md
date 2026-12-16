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

## Definição da stack — 15/12/2026

A leitura das seis specs e a pesquisa de tecnologias atuais foram realizadas com três subagentes. O [índice técnico](01-stack/README.md) reúne a [stack selecionada](01-stack/stack.md), o [design compartilhado](01-stack/design.md), as [fontes oficiais e alternativas de 2026](01-stack/pesquisa-2026.md), a [cobertura dos 84 requisitos e 48 aceites](01-stack/rastreabilidade.md) e as [tarefas técnicas](01-stack/tasks.md).

As escolhas foram elaboradas pelo assistente sob a solicitação de definir a stack. ORD-001 está concluída como revisão documental; ORD-002 está em andamento, com stack e arquitetura compartilhada preparadas. Designs/contratos por funcionalidade e primeiros planos de implementação continuam pendentes. Nenhuma aplicação, instalação de dependências ou disponibilização foi concluída; a homologação técnica do conjunto ocorrerá na inicialização. Consultar o acompanhamento central para o próximo item.

[Voltar ao índice](../README.md)
