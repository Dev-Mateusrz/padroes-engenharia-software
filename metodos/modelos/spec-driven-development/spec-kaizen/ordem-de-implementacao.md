# Kaizen — ordem de implementação e acompanhamento

Criada em 14/12/2026. Última atualização em **22/12/2026**.

## Objetivo e autoridade

Organizar contextos, funcionalidades e entregas por dependência, mantendo uma sequência atualizada conforme as tarefas avançam. Esta é a fonte principal da **ordem de execução, dos marcos e do andamento consolidado** do Kaizen.

A sequência foi organizada pelo assistente a partir da solicitação de 14/12/2026 e das prioridades já definidas em [CTX-P01/P02](00-contexto/decisoes-complementares.md) e na [resposta 15](00-contexto/respostas/15-prioridade-da-primeira-entrega.md). Não altera os requisitos funcionais nem declara aprovação de designs ou implementação concluída.

As regras continuam nas [seis specs](02-features/README.md), na [contextualização](00-contexto/contextualizacao.md), nas [regras de progresso](00-contexto/regras-de-progresso.md) e no [catálogo inicial](00-contexto/catalogo-inicial.md). Decisões técnicas pertencem ao design; tarefas executáveis detalhadas pertencem aos respectivos `tasks.md`, quando criados.

## Situação e próximo trabalho

A base local usa ASP.NET Core e sessão revogável por e-mail e senha. A recuperação por código de uso único preserva a identidade e invalida sessões anteriores. Os fluxos de preservação e retomada foram verificados localmente, incluindo restauração de cópia em banco isolado. A rotina externa de backup ainda depende do ambiente de disponibilização. [Design e evidências da SPEC-006](02-features/006-acesso-e-continuidade/tasks.md).

| Item | Estado em 17/12/2026 |
| --- | --- |
| Contexto | Consolidado; decisões complementares e ajustes RP-01 a RP-10 registrados. |
| Specs 001–006 | Detalhadas em 13/12/2026; 001/002/003/006 e mapa atualizados em 14/12/2026 conforme os quatro commits de referência. |
| Protótipo | Referência experimental com cobertura parcial; consultar a [revisão](00-contexto/revisao-prototipo-2026-12-13.md). |
| Frontend e backend definitivos | Dependências instaladas e lockfiles gerados. Builds e comunicação HTTP da base local verificados. PostgreSQL 19 validado pelo driver. |
| Design e tarefas técnicas | [Stack e arquitetura compartilhada](01-stack/README.md) preparadas com pesquisa atual e tarefas técnicas; [SPEC-001](02-features/001-organizacao-do-percurso/design.md) e [SPEC-002](02-features/002-aulas-e-estudo/design.md) detalhadas. Demais designs e tarefas por feature seguem pendentes. |
| Incrementos do produto | SPEC-001 e SPEC-002 implementadas em ambos os repositórios e em validação. Complementos de estudo antecipados a pedido do usuário. I01 e os marcos M1/M2 permanecem pendentes. |
| **Próximo item** | **ORD-005 — validação integrada de continuidade**. Verificar os aceites de gravação nos fluxos e M1 com conta pessoal. |
| **Impedimentos registrados** | Aceite integrado de M1 pendente. Agendamento e armazenamento externo dependem do ambiente. |

ORD-001 foi concluída em 15/12/2026 como revisão documental. ORD-002 segue em andamento. A pedido do usuário, a instalação e a verificação da base local foram antecipadas em ORD-003 em 17/12/2026. A homologação por funcionalidade depende dos designs e contratos correspondentes.

## Ordem dos contextos e incrementos

Os números das specs são identificadores de capacidades, não uma fila rígida. A SPEC-006 começa cedo porque acesso e preservação sustentam as demais. A SPEC-003 tem uma entrega inicial de estudo e uma ampliação após projetos, evitando uma dependência circular entre 003 e 004.

| Ordem | Incremento e contexto | Resultado observável | Dependência de entrada | Condição de saída |
| --- | --- | --- | --- | --- |
| I00 | Revisão e planejamento compartilhado | Escopo revisado, decisões técnicas registradas e tarefas rastreáveis. | Contexto e specs atuais. | ORD-001/002 concluídas. |
| I01 | Acesso e continuidade — 006 | Conta privada, recuperação de acesso e gravações confirmadas entre sessões. | I00. | ORD-003 a ORD-005 concluídas. |
| I02 | Organização do percurso — 001 | Criar/editar áreas, temas e subtópicos; navegar e localizar conteúdos. | I01. | ORD-006/007 concluídas. |
| I03 | Estudo e progresso inicial — 002 + 003 | Cadastrar aulas, concluir/reverter, reorganizar e consultar progresso de estudo correto. | I02. | ORD-008 a ORD-011 concluídas. |
| I04 | Preservação, catálogo e retomada — 001 + 002 + 006 | Retomar a trilha preparada, recuperar registros e usar arquivo/lixeira com segurança. **Primeiro incremento utilizável.** | I03. | ORD-012 a ORD-016 concluídas e marco M1 verificado. |
| I05 | Complementos do estudo — 002 | Consultar/editar materiais e marcas independentes e consultar histórico simples. | M1. | ORD-017 concluída. |
| I06 | Prática em projetos — 004 | Cadastrar projetos, relacionar aulas, concluir/reabrir e preservar vínculos. | I05. | ORD-018/019 concluídas. |
| I07 | Indicadores completos — 003 | Consultar projetos, geral por área e áreas concluídas, separados do estudo. | I06. | ORD-020 concluída. |
| I08 | Planejamento e resumo diário — 005 | Planejar itens existentes e consultar hoje, atrasados e concluídos; manter tarefas avulsas. | I07. | ORD-021 a ORD-023 concluídas. |
| I09 | Consolidação da primeira versão | Fluxos integrados conferidos, recuperação verificada e documentação coerente. | I08 e todos os itens anteriores concluídos. | ORD-024 concluída e marco M2 verificado. |

Esta é a ordem padrão de entrega. O design pode permitir preparação de itens independentes antes, desde que suas dependências estejam satisfeitas e a mudança seja registrada aqui. Nenhuma antecipação dispensa os marcos. Complementos e projetos permanecem no escopo da primeira versão, mesmo que não sejam necessários para M1.

## Registro das frentes de trabalho

Cada `ORD` identifica uma frente estável de planejamento ou entrega. Os itens abaixo organizam o trabalho; o detalhamento técnico ocorrerá em `tasks.md` após o design. **Depende de** significa que os itens indicados devem estar concluídos antes de iniciar a execução da frente. Requisitos citados são referências à spec da coluna, sem copiar sua definição.

Destino: **Specs** = fonte oficial compartilhada; **FE** = `frontend-kaizen`; **BE** = `backend-kaizen`. São destinos de responsabilidade, não atribuições a pessoas. Contratos e regras comuns ficam nas specs; cada implementação fica em seu [repositório](00-contexto/mapa-repositorios.md).

| ID | Incremento | Entrega e referência normativa | Depende de | Destino | Estado |
| --- | --- | --- | --- | --- | --- |
| ORD-001 | I00 | Revisar fluxos e aceites de 001–006, RP-01 a RP-10 e diferenças entre protótipo e produto; registrar decisões funcionais ainda necessárias, sem reabrir definições já resolvidas. | — | Specs | Concluída — revisão documental em 15/12/2026 |
| ORD-002 | I00 | Registrar design compartilhado e designs por funcionalidade: arquitetura, contratos, identidades, eventos, persistência, acesso, disponibilização, recuperação e validação. Detalhar os primeiros `tasks.md` com vínculos a REQ/CA e ORD; completar os demais antes de seu incremento. | ORD-001 | Specs | Em andamento — stack e design compartilhado preparados; detalhamento por feature pendente |
| ORD-003 | I01 | Inicializar FE/BE conforme design, estabelecer comunicação e registrar comandos reais de execução e verificação nos repositórios. | ORD-002. Instalação da base local antecipada a pedido do usuário. | FE + BE | Em andamento. Arquitetura inicial, documentação, agentes, builds, proxy e PostgreSQL local verificados. |
| ORD-004 | I01 | Implementar entrada, saída, proteção dos registros e recuperação da mesma conta pessoal. [006](02-features/006-acesso-e-continuidade/spec.md): REQ-03/04. | ORD-003 | FE + BE | Em validação. Recuperação por código, identidade preservada e revogação de sessão verificadas com PostgreSQL descartável. |
| ORD-005 | I01 | Estabelecer persistência confirmada e tratamento recuperável de falha; dados inválidos não são substituídos por exemplos. Preferência de exibição não bloqueia conteúdo. [006](02-features/006-acesso-e-continuidade/spec.md): REQ-05/06/09/11; aplicar a cada fluxo posterior. | ORD-004 | FE + BE | Em validação. Falha e nova tentativa verificadas no formulário de área. Validação integrada dos demais fluxos pendente. |
| ORD-006 | I02 | Criar/editar áreas, prioridade, capas e blocos/tabela com rascunho protegido, validações e teclado/foco. [001](02-features/001-organizacao-do-percurso/spec.md): REQ-01 a 04/10/18; completar coleções em ORD-012. | ORD-005 | FE + BE | Em validação — implementação antecipada; [tarefas](02-features/001-organizacao-do-percurso/tasks.md). Continuidade depende de ORD-005. |
| ORD-007 | I02 | Criar temas/subtópicos, navegar, buscar e mover na mesma área sem ciclos; manter identidade e descendentes. [001](02-features/001-organizacao-do-percurso/spec.md): REQ-05 a 10/15. | ORD-006 | FE + BE | Em validação — hierarquia e importação implementadas; [evidências](02-features/001-organizacao-do-percurso/tasks.md). |
| ORD-008 | I03 | Criar/editar aulas com título e tema; preservar dados complementares e rascunhos; busca e redirecionamento de endereços antigos. [002](02-features/002-aulas-e-estudo/spec.md): REQ-01 a 03/08/09/15. | ORD-007 | FE + BE | Em validação — API e interface implementadas e testadas localmente. |
| ORD-009 | I03 | Concluir/reverter aula, registrar data ativa e eventos sem duplicação; preservar histórico para consulta posterior. [002](02-features/002-aulas-e-estudo/spec.md): REQ-04/05. | ORD-008 | FE + BE | Em validação — API e interface implementadas e testadas localmente. |
| ORD-010 | I03 | Reordenar aulas por arraste/teclado e mover entre temas da mesma área, preservando registros. [002](02-features/002-aulas-e-estudo/spec.md): REQ-06/07. | ORD-009 | FE + BE | Em validação — API e interface implementadas e testadas localmente. |
| ORD-011 | I03 | Exibir estudo do ramo e estados derivados, com contagens exatas, vazios, filtros e recalculação dos escopos afetados. [003](02-features/003-progresso-e-indicadores/spec.md): REQ-01 a 07/12/13; integrar arquivo em ORD-012. | ORD-010 | FE + BE | Parcial — estudo do ramo e contagens verificados; indicadores completos dependem de projetos e validação integrada. |
| ORD-012 | I04 | Completar coleções, arquivar, lixeira, desfazer, restaurar e excluir definitivamente áreas, incluindo confirmação, ramo e eventos. Revalidar acesso antigo e estudo preservado. [001](02-features/001-organizacao-do-percurso/spec.md): REQ-01/11 a 15; [006](02-features/006-acesso-e-continuidade/spec.md): REQ-10. Integrar projetos e resumo quando existirem. | ORD-011 | FE + BE | Parcial — ciclo da área verificado; revalidar com estudo, projetos e continuidade. |
| ORD-013 | I04 | Preparar área/temas e 234 aulas do catálogo, pendentes, sem duplicar nem sobrescrever edições ou ressuscitar exclusões. [001](02-features/001-organizacao-do-percurso/spec.md): REQ-17; [006](02-features/006-acesso-e-continuidade/spec.md): REQ-08. Os quatro projetos serão completados em ORD-019. | ORD-012 | Specs + FE + BE | Parcial — catálogo de aulas preparado e testado com concorrência; validar continuidade na conta real. |
| ORD-014 | I04 | Integrar visitas reais e prévia de retomada: última disciplina acessível ou próxima pendente, incluindo vazio/concluído. [001](02-features/001-organizacao-do-percurso/spec.md): REQ-16; [002](02-features/002-aulas-e-estudo/spec.md): REQ-10/11. | ORD-013 | FE + BE | Validada localmente com conta real e PostgreSQL descartável; [evidências](02-features/001-organizacao-do-percurso/tasks.md). |
| ORD-015 | I04 | Implementar e verificar cópia recuperável e restauração, rejeitando cópia inválida e preservando IDs, relações, marcações e histórico. Registrar rotina e retenção conforme design. [006](02-features/006-acesso-e-continuidade/spec.md): REQ-07/09; ampliar a cobertura a cada novo tipo de registro. | ORD-014 | FE + BE | A fazer |
| ORD-016 | I04 | Verificar M1 em integração e registrar evidências do núcleo utilizável; corrigir falhas bloqueantes antes de concluir. | ORD-015 | Specs + FE + BE | A fazer |
| ORD-017 | I05 | Disponibilizar materiais/metadados opcionais, Revisar Conteúdo/Terminar o Material, acesso às aulas marcadas e histórico de conclusão/reversão. Definir apresentação no design sem reintroduzir telas removidas. [002](02-features/002-aulas-e-estudo/spec.md): REQ-12 a 15; CTX-P04. | ORD-016 | FE + BE | Em validação — antecipação solicitada pelo usuário; metadados, marcas e histórico disponíveis. |
| ORD-018 | I06 | Criar/editar/consultar projetos com origem, escopo Aulas/Consolidado, vínculos e informações opcionais; validar URLs. [004](02-features/004-projetos-praticos/spec.md): REQ-01 a 04/06/07/11. | ORD-017 | FE + BE | Validada localmente. [Evidências](02-features/004-projetos-praticos/tasks.md). |
| ORD-019 | I06 | Concluir/reabrir e arquivar/restaurar projetos, sem alterar aulas; integrar ciclo da área e eventos, completar quatro projetos do catálogo e incluir projetos na recuperação. [004](02-features/004-projetos-praticos/spec.md): REQ-05/08 a 11. Preparar atualização dos indicadores para ORD-020. | ORD-018 | FE + BE | Validada localmente. [Evidências](02-features/004-projetos-praticos/tasks.md). |
| ORD-020 | I07 | Integrar e apresentar indicadores próprios de projetos, geral da área e áreas elegíveis concluídas; preservar conclusões históricas e recalcular após alterações. [003](02-features/003-progresso-e-indicadores/spec.md): REQ-08 a 13; [004](02-features/004-projetos-praticos/spec.md): REQ-10. | ORD-019 | FE + BE | Em validação — indicadores de área e independência de projetos verificados localmente. |
| ORD-021 | I08 | Definir, remover e replanejar datas nos próprios itens, inclusive Planejar para hoje, sem duplicação. [005](02-features/005-planejamento-diario/spec.md): REQ-01/02/06/12. | ORD-020 | FE + BE | Validada localmente. [Evidências](02-features/005-planejamento-diario/tasks.md). |
| ORD-022 | I08 | Listar hoje/atrasados/concluídos hoje; tratar reversão, dia local, ausência de data, origem, arquivo/lixeira e mudança de dia. [005](02-features/005-planejamento-diario/spec.md): REQ-03 a 07/10 a 12. | ORD-021 | FE + BE | Validada localmente. [Evidências](02-features/005-planejamento-diario/tasks.md). |
| ORD-023 | I08 | Criar/editar/concluir tarefas avulsas e integrá-las ao resumo sem mudar indicadores de aprendizado; incluir datas/tarefas na recuperação. [005](02-features/005-planejamento-diario/spec.md): REQ-08/09 e aceites integrados. | ORD-022 | FE + BE | Validada localmente. [Evidências](02-features/005-planejamento-diario/tasks.md). |
| ORD-024 | I09 | Verificar M2, cobrir aceites pendentes e integrações entre as seis specs; conferir acesso, falhas, recuperação e comandos/documentação de operação. Registrar a condição de disponibilização conforme design. | ORD-023 | Specs + FE + BE | A fazer |

Na coluna de referências, `REQ-03/04` significa os requisitos `REQ-006-03/04` quando a spec indicada é 006; a mesma convenção vale para as demais linhas. O detalhamento técnico deve usar os IDs completos.

As referências [P] de armazenamento da prévia em 006 são evidência histórica. Não exigem reutilizar suas chaves locais ou arquitetura no produto; os aceites definitivos precisam comprovar as garantias [C].

## Marcos de entrega

### M1 — primeiro incremento utilizável

**Estado: A fazer.** Exige I00–I04 concluídos e evidências de que o usuário consegue:

- Entrar na conta privada, recuperar acesso e reabrir registros confirmados em outra sessão.
- Encontrar a trilha inicial, criar áreas/temas/subtópicos/aulas e navegar sem reconstruir vínculos.
- Concluir/reverter e reorganizar aulas preservando identidade, dados e eventos; consultar progresso de estudo e retomar pendências.
- Arquivar, enviar à lixeira, desfazer/restaurar e confirmar exclusão definitiva com efeitos restritos ao ramo informado.
- Reconhecer falha de gravação, recuperar preenchimento e restaurar uma cópia válida sem substituição silenciosa por exemplos.

Projetos e resumo diário entram nos incrementos seguintes. Indicadores de M1 devem identificar estudo; não apresentar a ausência do fluxo de projetos como implementação do indicador geral completo. Materiais, marcas e consulta completa de histórico continuam pendentes até I05; a preservação desses dados e dos eventos já é obrigatória em M1.

### M2 — primeira versão completa

**Estado: A fazer.** Exige todos os incrementos concluídos, critérios de aceite aplicáveis das seis specs verificados no produto e evidências integradas de:

- Complementos de estudo e histórico simples acessíveis, preservando o fluxo simplificado de aulas.
- Projetos de aulas/consolidados e os quatro projetos preparados, com conclusão independente e vínculos preservados.
- Indicadores de estudo, projetos, geral e áreas concluídas coerentes com as fórmulas centrais, sem duplicar unidades.
- Datas planejadas nos próprios itens, resumo diário e tarefas avulsas sem afetar o progresso do aprendizado.
- Arquivo, lixeira, exclusão definitiva, restauração e recuperação abrangendo também projetos, datas e tarefas conforme suas relações.
- Acesso privado, falhas recuperáveis, navegação por teclado/foco, estados vazios e continuidade entre sessões conferidos nos fluxos finais.

Concluir M2 registra o resultado da implementação e sua validação. Publicação ou disponibilização deve respeitar a autorização vigente e as condições definidas no design; não é presumida por uma linha concluída neste plano.

## Estados e evidências

| Estado | Quando usar |
| --- | --- |
| A fazer | Trabalho ainda não iniciado; pode aguardar dependências normais da sequência. |
| Em andamento | Execução iniciada, com dependências cumpridas e responsável/escopo registrados no detalhamento. |
| Em validação | Implementação ou documento preparado, aguardando as verificações aplicáveis. |
| Concluída | Entrega e dependências atendidas; evidência e data registradas. |
| Bloqueada | Impedimento concreto registrado com causa, ação necessária e responsável pela resolução, quando conhecido. |
| Cancelada | Retirada por decisão explícita registrada; exige revisar impacto nos requisitos, dependências e marcos. |

Uma frente só fica Concluída quando todas as suas tarefas necessárias estiverem concluídas e seus aceites verificados. Código preparado ou merge isolado não comprovam aceite funcional. Uma frente Cancelada não satisfaz automaticamente uma dependência nem retira requisito da versão. Se houver regressão, reabrir o item afetado e reavaliar os marcos.

Não calcular um percentual global pela quantidade de frentes: elas têm tamanhos diferentes. O andamento deve indicar entregas verificadas, trabalho ativo e próximo item executável.

## Como atualizar com o avanço das tarefas

Este documento deve ser atualizado **na mesma entrega de trabalho** sempre que uma tarefa começar, mudar de estado, for validada, encontrar impedimento ou alterar dependências/escopo. Quem executar a tarefa é responsável por manter esse registro coerente; não depender de uma solicitação posterior do usuário.

1. Consultar a sequência, a spec e o design do incremento antes de iniciar; confirmar dependências e autorizações já existentes.
2. Ao detalhar o trabalho, criar/atualizar `design.md` e `tasks.md` na pasta da feature correspondente e referenciá-los aqui. Registrar decisões compartilhadas no design comum. Esses arquivos são previstos e ainda não existem nesta etapa.
3. Em cada tarefa detalhada, registrar ID estável, ORD de origem, REQ/CA completos, repositório, dependências, estado e responsável quando atribuído. Usar IDs distintos por feature; a tarefa detalhada é a fonte do seu estado individual.
4. Atualizar o estado consolidado da frente e preencher seu registro de execução abaixo com links para tarefas, revisão/código/commit ou PR, data e verificações realizadas. Para verificações manuais, descrever cenário e resultado; não copiar resultados antigos do protótipo como prova do produto.
5. Ao concluir um incremento, verificar a condição de saída; ao atingir M1/M2, registrar suas evidências e data. Sem evidência suficiente, manter Em validação.
6. Se houver mudança funcional, atualizar primeiro a fonte normativa afetada e depois ordem, tarefas e marcos. Preservar IDs e histórico; novas frentes recebem novos IDs, sem renumerar as existentes.
7. Atualizar a data no topo, a situação atual, o próximo item executável e o histórico abaixo. Registrar o que foi feito e o que continua pendente, inclusive quando só houver entrega em um dos repositórios.

O acompanhamento é mantido junto ao trabalho executado. Este arquivo não cria monitoramento automático ou agendamento.

### Registros de execução

A execução documental e técnica está registrada abaixo. Manter o detalhamento individual no `tasks.md` vinculado.

| Frente | Tarefas e responsável | Evidência da entrega | Verificações e resultado | Impedimento/próxima ação | Atualização |
| --- | --- | --- | --- | --- | --- |
| ORD-001 | [TSK-STK-001](01-stack/tasks.md); agente principal e três subagentes de pesquisa | [Revisão e matriz](01-stack/rastreabilidade.md), seis specs, contexto, RP-01 a RP-10 e importação lidos | Conferência documental: 84 requisitos e 48 aceites cobertos, sem IDs ausentes ou desconhecidos; revisão não identificou decisão funcional bloqueante para selecionar a stack. | Concluída documentalmente; fluxos previstos ainda exigem design e aceite no produto. | 15/12/2026 |
| ORD-002 | [TSK-STK-002/003 concluídas; 004/005 pendentes](01-stack/tasks.md); agente principal, pesquisas e revisão por três subagentes | [Stack](01-stack/stack.md), [design compartilhado](01-stack/design.md) e [pesquisa oficial de 2026](01-stack/pesquisa-2026.md) | Fontes/release/peers revisados; revisão cruzada incorporou lock por área também nas conclusões concorrentes. Links locais e cobertura documental conferidos; sem testes de aplicação, instalação ou deploy. | Completar designs/contratos e primeiros tasks.md de features. Homologar dependências reais em ORD-003. | 15/12/2026 |
| ORD-003 | TSK-STK-012, agente principal | [Arquitetura inicial dos checkouts](01-stack/tasks.md#verificação-da-arquitetura-inicial) | Builds, lint, tipagem, formatação, proxy e smoke HTTP com e sem PostgreSQL passaram. | Validar workflows no remoto, cliente gerado e emissor OIDC real quando houver contratos e ambiente de produto. | 17/12/2026 |
| ORD-003 | TSK-STK-013, agente principal e um subagente para mapear o protótipo | [Estrutura de navegação do frontend](01-stack/tasks.md) | Lint, build e validação no navegador em desktop e celular passaram. | Integrar o layout às funcionalidades conforme suas specs. | 18/12/2026 |
| ORD-004 | TSK-STK-014, agente principal e um subagente | [Prévia local do perfil](01-stack/tasks.md) | Formulários e navegação verificados em desktop e celular. O axe passou nos estados testados. | A implementação de autenticação e persistência depende do design da SPEC-006. | 18/12/2026 |
| ORD-004 | TSK-STK-014, agente principal | Retirada da prévia de perfil no frontend, na branch `feature/remove-tela-perfil`. | Lint, tipagem e build passaram. Playwright verificou redirecionamento de `/perfil` para `/areas`, abertura do menu por teclado e ausência de link de perfil em desktop e celular. | REQ-006-03/04 e CA-006-03 continuam previstos para ORD-004. | 18/12/2026 |
| ORD-006/007/012/013/014 | [TSK-001-01 a 08](02-features/001-organizacao-do-percurso/tasks.md), agente principal e dois subagentes | [Design](02-features/001-organizacao-do-percurso/design.md); frontend e backend em `feature/organizacao-do-percurso`. | Build, lint e tipagem do frontend, 13 testes de parser e sete testes Playwright com API simulada passaram, incluindo axe no formulário móvel. Backend verificado com PostgreSQL 19 e JWT de teste, incluindo isolamento e concorrência. | Revalidar com login real, visitas, estudo e projetos quando as specs correspondentes forem integradas. | 18/12/2026 |
| ORD-003/004 | TSK-STK-013 e TSK-STK-015 | [Layout e entrada por token](01-stack/tasks.md) | Chrome verificou menu e tema em desktop e celular, rejeição e aceite do token, retorno à rota e saída. Axe passou nos estados testados. | Validar emissor real e implementar recuperação da conta para completar CA-006-03. | 22/12/2026 |
| ORD-004 | TSK-STK-016 | [Entrada por senha e sessão por cookie](01-stack/tasks.md) | Smoke HTTP confirmou entrada pelos dois identificadores, revogação, anti-CSRF e limite de tentativas. | Completar recuperação de acesso e verificar CA-006-03 com conta provisionada. | 22/12/2026 |

| ORD-008/009/010/011/014/017 | [TSK-002-01 a 07](02-features/002-aulas-e-estudo/tasks.md), agente principal e dois subagentes | [Design da SPEC-002](02-features/002-aulas-e-estudo/design.md), API e interface | Suíte HTTP com PostgreSQL descartável e JWT de teste passou. Tipagem, lint, build e 15 testes Vitest passaram. Playwright de estudo com API simulada passou. | Validar com emissor real e continuidade da SPEC-006. Indicadores de projetos permanecem na SPEC-003/004. | 18/12/2026 |

| ORD-003/013/019/021 | Infraestrutura de persistência, agente principal | Backend `docs/guias/persistencia-postgres.md` | Migrações em PostgreSQL 19 descartável e suíte HTTP com JWT de teste passaram. Catálogo prepara quatro projetos e vínculos; preferência da interface usa a API. | Aplicar migrações ao destino após cópia de segurança. Projetos e resumo diário ainda exigem interface e aceite; contas já preparadas não recebem projetos automaticamente. | 18/12/2026 |
| ORD-004/005 | TSK-006-01/02 | [Design e evidências da SPEC-006](02-features/006-acesso-e-continuidade/tasks.md) | Smoke com PostgreSQL descartável confirmou código de uso único, nova senha, mesma identidade e sessão anterior revogada. Chrome confirmou formulário de recuperação e nova tentativa após falha de gravação. | Validar os demais fluxos e o marco M1. | 22/12/2026 |
| ORD-006/007/012/014/018/019 | [TSK-001-01 a 08](02-features/001-organizacao-do-percurso/tasks.md) | [Evidências locais](02-features/001-organizacao-do-percurso/tasks.md#evidências-de-22122026) | Chrome com conta real confirmou foco, descarte, visita, retomada e projeto. Smoke confirmou totais ativos e arquivados. | Validar no ambiente publicado e concluir a avaliação dos marcos. | 22/12/2026 |

### Histórico de mudanças do plano

| Data | Mudança | Efeito na sequência |
| --- | --- | --- |
| 14/12/2026 | Plano inicial criado a partir do contexto, seis specs, revisão do protótipo e inspeção dos checkouts definitivos. | I00–I09 e ORD-001–024 cadastrados como A fazer; próximo item ORD-001. |
| 15/12/2026 | Revisão integral das seis specs e pesquisa de stack atual com três subagentes; definição técnica e arquitetura compartilhada adicionadas em 01-stack. | ORD-001 concluída documentalmente; ORD-002 em andamento; próximo item detalhar designs/contratos e tarefas por feature. ORD-003–024 e marcos M1/M2 continuam A fazer. |
| 22/12/2026 | Layout ajustado com referência ao SMS-GIPE e tela de entrada por token integrada ao frontend. | ORD-004 em andamento. Validação com emissor real e recuperação continuam pendentes. |
| 17/12/2026 | Instalação local das versões estáveis compatíveis e validação da base de frontend, backend e PostgreSQL. | ORD-003 em andamento por solicitação do usuário. [Evidência da instalação](01-stack/tasks.md#verificação-da-instalação-local). |

Atualização documental em 14/12/2026: mapa de funcionalidades e SPEC-001/002/003/006 alinhados a ead821e, 4c2d1f5, 5389a27 e bf2b2d9. Importação especificada em REQ-001-19 a 21 e REQ-002-16, com critérios para hierarquia, limites, conclusões e reimportação. Rolagem registrada como padrão transversal no mapa. Sem avanço dos estados ORD ou dos marcos; próximo item permanece ORD-001, agora incluindo a revisão desses requisitos de importação antes de planejar sua entrega definitiva.

[Voltar às specs](README.md) · [Mapa das funcionalidades](02-features/README.md)

Atualização de referência do protótipo: subtópicos passaram a usar a lista de TEMAS (nome, aulas do ramo e navegação). SPEC-001, REQ-001-07 atualizado por solicitação do usuário. ORD-007 permanece A fazer no produto definitivo. Validação: lint e 47 testes passaram; conferência visual no navegador pendente.

Ajuste visual do protótipo: barras de rolagem globais com trilho verde suave, indicador arredondado e estados hover/ativo na paleta do Kaizen; inclui rolagem horizontal e cores de alto contraste. Build aprovado. Conferência visual bloqueada por falha de associação da aba à sessão do navegador. Frentes do produto definitivo permanecem inalteradas.

Revisão visual solicitada: barras mais finas (8 px), trilho transparente e indicador cinza esverdeado com hover e arraste suaves. Substitui a paleta anterior. Build aprovado; validação visual permanece pendente.

Evolução autorizada do protótipo: importação de área por Markdown, com prévia, hierarquia, níveis, validação, conclusão opcional e Desfazer. Fonte de formato e limites: work/prototipo-kaizen/README.md e docs/modelo-roadmap.md. Lint, 51 testes e build aprovados. Modal conferido visualmente; seleção de arquivo via automação bloqueada pela permissão de arquivos locais da extensão do Chrome. Nenhuma frente do produto definitivo foi concluída por essa experimentação.

Registro dos commits organizados: ead821e (lista de subtópicos), 4c2d1f5 (barras de rolagem) e 5389a27 (importação Markdown, testes e exemplos Web/Android). Verificação final: lint, 51 testes e build aprovados; npm run check interrompido no format:check por diferenças de formatação em 100 arquivos preexistentes fora das alterações desta entrega.


## Verificação de preservação em 22/12/2026

- ORD-012/013/014 permaneceram em validação integrada. A suíte PostgreSQL descartável verificou ciclo de áreas, exclusão, catálogo, concorrência e retomada. O navegador com API simulada verificou os fluxos de interface.
- ORD-015 teve cópia JSON e restauração verificadas com conflitos, vínculos, tarefas, eventos e compatibilidade de versão. O ensaio administrativo de exportação criptografada e restauração em banco isolado passou. Guia em backend-kaizen/docs/guias/backup-e-restauracao.md.
- Tipagem, lint, 20 testes unitários e 13 testes Playwright passaram com Chrome instalado. Agendamento externo, armazenamento independente, alertas e medição de RPO/RTO dependem do ambiente real.
