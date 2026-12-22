# Funcionalidades do Kaizen

Atualizado em 14/12/2026 a partir da cópia de trabalho de [prototipo-kaizen](../work/prototipo-kaizen/README.md), incluindo suas alterações locais. As seis specs estão detalhadas para revisão funcional; nenhuma é declarada implementada em produção.

## Fontes e classificação

- [Contextualização](../00-contexto/contextualizacao.md), [decisões complementares](../00-contexto/decisoes-complementares.md), [regras de progresso](../00-contexto/regras-de-progresso.md) e [catálogo inicial](../00-contexto/catalogo-inicial.md).
- [Revisão do protótipo](../00-contexto/revisao-prototipo-2026-12-13.md): evidências, divergências e mudanças que atualizam o contexto anterior.
- [Modelo de spec](../_template-feature.md): estrutura documental.
- [Stack e design compartilhado](../01-stack/README.md): seleção técnica e pesquisa de 15/12/2026, sem substituir os requisitos funcionais.

**[P]** identifica referência do protótipo, com a limitação de cobertura informada. **[C]** identifica comportamento mantido do contexto sem fluxo completo demonstrado. Requisitos e critérios de aceite são comportamento especificado; a cobertura do protótipo não substitui sua verificação no produto.

**[P/C]** indica referência parcial: há uma base demonstrada, mas o comportamento completo ou sua garantia definitiva ainda é previsto. A limitação é descrita no requisito e na revisão central.

## Specs

| ID | Funcionalidade | Documento | Cobertura do protótipo | Estado |
| --- | --- | --- | --- | --- |
| 001 | Organização do percurso | [spec.md](001-organizacao-do-percurso/spec.md) | Áreas, temas/subtópicos em lista, importação Markdown com prévia, busca, capas, prioridade, movimentação, arquivo e lixeira. | Spec atualizada para revisão |
| 002 | Aulas e acompanhamento do estudo | [spec.md](002-aulas-e-estudo/spec.md) | Checklist, título, localização, reordenação e conclusões opcionais por importação; complementos parcialmente apenas no modelo. | Spec atualizada para revisão |
| 003 | Progresso e indicadores | [spec.md](003-progresso-e-indicadores/spec.md) | Progresso de estudo; painel geral e progresso de projetos ainda previstos. | Spec atualizada para revisão |
| 004 | Projetos práticos | [spec.md](004-projetos-praticos/spec.md) | Massa e contagens demonstrativas; fluxo de gestão previsto. | Spec atualizada para revisão |
| 005 | Planejamento e resumo diário | [spec.md](005-planejamento-diario/spec.md) | Sem fluxo diário; comportamento previsto no contexto. | Spec atualizada para revisão |
| 006 | Acesso e continuidade dos dados | [spec.md](006-acesso-e-continuidade/spec.md) | Estado local e avisos de falha; conta e recuperação definitiva previstas. | Spec atualizada para revisão |

O detalhamento da SPEC-001 está em [design.md](001-organizacao-do-percurso/design.md) e [tasks.md](001-organizacao-do-percurso/tasks.md). A implementação antecipada está em validação, com integrações pendentes das demais specs.

Os números identificam capacidades documentais, não a distribuição atual das pastas do código experimental. A concentração do protótipo em SPEC-001 não transfere para ela a responsabilidade normativa das outras cinco specs.

## Evoluções de referência de 14/12/2026

- ead821e: lista de subtópicos alinhada à de temas; SPEC-001, REQ-001-07 e CA-001-10.
- 5389a27: importação Markdown; SPEC-001, REQ-001-19 a 21; SPEC-002, REQ-002-16; reflexos nos indicadores de 003 e limites de continuidade de 006.
- 4c2d1f5: padrão transversal de rolagem para páginas, sidebar, modais e listas, nos dois eixos. Barras finas, trilho transparente e indicador arredondado cinza esverdeado com estados de interação; respeitar cores forçadas do sistema. Os 8 px são referência visual onde o navegador suporta a personalização; nos demais, usar o suporte nativo. O ajuste não cria uma nova funcionalidade nem substitui validação de acessibilidade.
- bf2b2d9: evidências e limitações de validação no [acompanhamento central](../ordem-de-implementacao.md). É atualização documental, sem nova implementação de acompanhamento do estudo e sem conclusão de frentes do produto definitivo.

Os commits registram lint, 51 testes e build aprovados na entrega de importação; esta atualização documental não os executa novamente. Validação visual da importação completa e das barras permanece com as limitações descritas no acompanhamento. Specs 004/005 não mudam: projetos e planejamento diário não são importados nem implementados por esses commits.

## Responsabilidades e dependências

- 001 define hierarquia, áreas, temas, acesso ao ramo e ciclo de vida de áreas. 002 define aulas e sua ordem. Movimentação usa as restrições compartilhadas da área, sem duplicar regras de identidade.
- 003 usa os eventos de 001/002 e os projetos de 004 para os indicadores completos. O primeiro incremento pode exibir estudo sem simular um cadastro de projetos inexistente.
- 004 usa a área/tema de origem e aulas de 001/002; não depende de concluir estudo nem exige prática para concluir aulas.
- 005 reúne aulas e projetos existentes e define as datas planejadas e tarefas avulsas. É a fonte dessa regra para 002/004.
- 006 define conta, persistência e recuperação para disponibilizar a aplicação. Cada spec trata validação e falhas de suas operações; o produto exige os requisitos de continuidade mesmo que a prévia local os simplifique.
- O catálogo tem fonte central; não copiar as 234 aulas para dentro dos requisitos. 001 especifica sua disponibilização e 004 seus projetos.

## Fluxo de trabalho

Seguir a [ordem de implementação e acompanhamento](../ordem-de-implementacao.md), fonte dos incrementos, dependências e estados consolidados. Revisar primeiro 001/002 e os ajustes RP-01 a RP-10. Revisar 003 para os indicadores e 004–006 para os fluxos ainda não demonstrados. Depois registrar a solução técnica em design.md e as tarefas em tasks.md quando essas etapas forem iniciadas.

Os tasks.md detalharão as frentes ORD do plano; seus avanços devem atualizar o acompanhamento central na mesma entrega. A ordem antecipa a base transversal de 006 e divide 003 entre estudo e indicadores completos, preservando a prioridade de organização/aulas/progresso antes de projetos e resumo diário.

A atualização funcional de 14/12/2026 não criou design ou código definitivo. Em 15/12/2026, a [definição técnica compartilhada](../01-stack/README.md) acrescentou stack, arquitetura e tarefas de planejamento; os designs e tasks.md por feature continuam pendentes. Critérios com marcação [C] descrevem a entrega pretendida e não aprovam telas que ainda não existem. Uma mudança de comportamento deve atualizar a fonte principal e as specs afetadas.

[Voltar às specs](../README.md)
