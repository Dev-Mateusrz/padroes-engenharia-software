# 005 — Planejamento e resumo diário

## Identificação

- Estado: spec atualizada para revisão em 13/12/2026; **sem fluxo diário no protótipo atual**.
- Fonte: [CTX-P03/P04](../../00-contexto/decisoes-complementares.md) e [revisão do protótipo](../../00-contexto/revisao-prototipo-2026-12-13.md).
- Dependências: aulas de 002, projetos de 004, hierarquia/ciclo de áreas de 001 e persistência de 006.
- Os requisitos são [C], mantidos do contexto. Retomada do percurso não é evidência de agenda, tarefa ou resumo diário implementado.

## Objetivo, escopo e histórias

Mostrar o que estudar ou praticar no dia sem recriar tarefas para cada aula/projeto nem manter relacionamentos manuais repetitivos.

- US-005-01: Como usuário, quero planejar uma aula ou projeto existente para um dia.
- US-005-02: Como usuário, quero consultar previstos, atrasados e concluídos hoje.
- US-005-03: Como usuário, quero registrar pequenas tarefas avulsas sem alterar os indicadores de aprendizado.

O escopo é uma visão diária em listas. O protótipo atual possui apenas rotas de áreas/temas/aulas; não há tela, menu ou modelo de tarefas/datas que demonstre este fluxo.

## Informações e validações

| Informação | Preenchimento | Regra |
| --- | --- | --- |
| Data planejada da aula/projeto | Opcional | Data civil válida; é propriedade do próprio registro. |
| Título de tarefa | Obrigatório | Texto não vazio; tarefa não substitui uma aula ou projeto. |
| Data planejada da tarefa | Opcional | Mesma interpretação de dia local; sem horário ou recorrência. |
| Conclusão | Manual e reversível | Aula/projeto usa seu estado original; tarefa usa estado próprio. |
| Tipo e origem | Identificáveis | Diferenciar tarefa, aula e projeto; preservar o caminho para área/tema quando houver. |

## Fluxos previstos

1. No contexto de uma aula/projeto, definir data ou usar Planejar para hoje. Atualizar o registro existente.
2. Abrir o resumo e distinguir previstos para hoje, pendências de dias anteriores e itens atualmente concluídos cuja última conclusão ativa foi hoje.
3. Abrir o item original para estudar, praticar ou editar; concluir/reabrir pela ação do respectivo tipo.
4. Replanejar sem duplicar registros ou apagar eventos anteriores. Remover data mantém o item no percurso/lista de origem.
5. Criar e concluir tarefa avulsa como ação de organização, sem contabilizá-la como aprendizado.

## Requisitos verificáveis

- REQ-005-01 [C] → US-005-01: QUANDO planejar aula/projeto, O SISTEMA DEVE alterar somente sua data planejada, sem criar outra aula, projeto ou tarefa vinculada automaticamente.
- REQ-005-02 [C] → US-005-01: QUANDO usar Planejar para hoje, O SISTEMA DEVE usar a data local do usuário e preservar conteúdo, vínculos, histórico e conclusão existentes.
- REQ-005-03 [C] → US-005-02: QUANDO consultar o dia, O SISTEMA DEVE listar separadamente itens não concluídos previstos para hoje, não concluídos com data anterior e atualmente concluídos cuja última conclusão ativa ocorreu hoje.
- REQ-005-04 [C] → US-005-02: QUANDO desmarcar conclusão, O SISTEMA DEVE retirar o item de Concluídos hoje e reapresentá-lo segundo sua data planejada, sem apagar o evento anterior.
- REQ-005-05 [C] → US-005-02: QUANDO um item não tiver data, O SISTEMA DEVE mantê-lo acessível na origem, sem tratá-lo como atrasado. Se for concluído hoje, ele pode aparecer em Concluídos hoje pelo evento de conclusão.
- REQ-005-06 [C] → US-005-01: QUANDO replanejar ou remover data, O SISTEMA DEVE refletir a nova classificação no resumo e preservar a identidade do registro.
- REQ-005-07 [C] → US-005-02: QUANDO apresentar aula/projeto, O SISTEMA DEVE identificar seu tipo e caminho de origem e permitir acesso ao registro existente; não exigir página individual de aula removida na referência atual de 002.
- REQ-005-08 [C] → US-005-03: QUANDO criar/editar tarefa avulsa, O SISTEMA DEVE exigir título, aceitar data opcional e permitir marcar/desmarcar conclusão, com preservação dos registros confirmados.
- REQ-005-09 [C] → US-005-03: QUANDO uma tarefa for concluída ou alterada, O SISTEMA DEVE manter inalterados os percentuais de aulas, projetos e geral da área.
- REQ-005-10 [C] → US-005-02: ENQUANTO uma área/ramo estiver arquivado ou na Lixeira, O SISTEMA DEVE omitir seus itens do resumo ativo, preservando datas para restauração; exclusão definitiva remove seus registros conforme 001.
- REQ-005-11 [C] → US-005-02: QUANDO mudar o dia local, O SISTEMA DEVE atualizar a classificação sem alterar as datas planejadas e sem reabrir conclusões antigas.
- REQ-005-12 [C] → US-005-01: QUANDO não houver itens ou houver falha de gravação, O SISTEMA DEVE distinguir estado vazio de erro, preservar o preenchimento para nova tentativa e não confirmar uma data não persistida.

## Critérios de aceite previstos

- CA-005-01 → REQ-005-01/02/06: Planejar uma aula para hoje e depois para amanhã mantém um único registro e remove a pendência da lista de hoje.
- CA-005-02 → REQ-005-03/04/05: Aula de ontem pendente aparece em atrasados; concluí-la hoje a move para Concluídos hoje. Desmarcar a devolve a atrasados. Aula sem data não fica atrasada.
- CA-005-03 → REQ-005-03/11: Ao mudar o dia, pendência antes prevista para hoje passa a atrasada e conclusão de ontem deixa Concluídos hoje sem perder sua conclusão.
- CA-005-04 → REQ-005-07/10: Abrir aula planejada conduz ao contexto do tema. Arquivar sua área a retira do resumo; restaurar recupera a classificação pela data existente.
- CA-005-05 → REQ-005-08/09: Concluir tarefa avulsa não altera os indicadores da área; título vazio é rejeitado mantendo o formulário.
- CA-005-06 → REQ-005-12: Dia sem itens informa ausência de planejamento; falha ao salvar data é apresentada como erro recuperável, não como dia vazio ou sucesso.

## Fora de escopo e condição para planejamento

Calendário mensal, recorrência, metas de horas, pomodoro, notificações, sincronização com agenda externa ou geração de plano por IA. Essas capacidades não devem ser inferidas de capturas antigas do Notion.

O design definirá localização do resumo e das ações de data sem fingir que foram validadas no protótipo atual. O planejamento técnico deve tratar o dia local, persistência e atualização de estado antes de implementar os aceites.

[Voltar ao mapa](../README.md)
