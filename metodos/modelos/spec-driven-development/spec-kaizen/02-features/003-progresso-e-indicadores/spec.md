# 003 — Progresso e indicadores

## Identificação

- Estado: spec atualizada para revisão em 14/12/2026; cobertura parcial no protótipo.
- Fontes: [regras de progresso](../../00-contexto/regras-de-progresso.md), [revisão RP-08](../../00-contexto/revisao-prototipo-2026-12-13.md), [001](../001-organizacao-do-percurso/spec.md), [002](../002-aulas-e-estudo/spec.md) e [004](../004-projetos-praticos/spec.md).
- [P] identifica referência demonstrada; [C], indicador previsto. O protótipo não possui um painel completo de indicadores da aplicação.

## Objetivo, escopo e histórias

Permitir entender o que foi concluído e o que falta fazer, distinguindo estudo, projetos e progresso geral. Usar o conjunto ativo atual, sem apagar o histórico de etapas anteriores.

- US-003-01: Como usuário, quero consultar quantidades e progresso de estudo nas áreas e temas.
- US-003-02: Como usuário, quero acompanhar projetos separadamente e consultar o geral da área.
- US-003-03: Como usuário, quero que os indicadores reflitam alterações no percurso sem perder registros anteriores.

## Referência atual e resultado pretendido

Os cards e a tabela de áreas exibem aulas concluídas/total e uma barra de **progresso de estudo**. A tabela também explicita percentual. O cálculo local usa aulas do ramo, com uma casa decimal. Projetos não fazem parte desse percentual observado.

O modelo deriva Pendente/Fazendo/Concluído de aulas e calcula totais do ramo. A exibição desses estados no painel definitivo não deve ser confundida com selos removidos dos cards de áreas.

O produto mantém os indicadores de projetos, áreas concluídas e progresso geral previstos no contexto. Devem ser identificados como indicadores distintos, sem rotular o percentual atual de aulas como se já fosse o geral completo.

A importação Markdown de [001](../001-organizacao-do-percurso/spec.md#regras-da-importação-markdown) acrescenta aulas ao conjunto da nova área. As conclusões opcionais seguem REQ-002-16, sem mudar as fórmulas centrais. O contador da aba Aulas considera as aulas diretas do tema, enquanto totais por ramo incluem descendentes; busca não altera esses denominadores.

## Informações e regras

| Indicador | Fonte normativa |
| --- | --- |
| Estudo de área/tema/subtópico | Quantidade de aulas concluídas e total de aulas ativas no ramo; regra central. |
| Projetos por área | Projetos concluídos/total ativo; previsto com o fluxo de 004. |
| Geral por área | Aulas e projetos ativos, sem somar novamente temas derivados. |
| Áreas concluídas | Áreas elegíveis concluídas/total elegível; áreas vazias identificadas separadamente. |
| Histórico | Eventos de marcação/reversão e mudanças de estado aplicáveis; não é gráfico analítico. |

As fórmulas e condições exatas estão somente em [regras-de-progresso.md](../../00-contexto/regras-de-progresso.md). Ao consultar Arquivados/Lixeira, pode-se mostrar o estudo preservado do ramo sem incluí-lo nos agregados do percurso ativo.

## Fluxos

1. Consultar estudo em bloco, tabela ou tema, identificando o escopo.
2. Marcar/desmarcar uma aula e receber contagens e estados atualizados.
3. Criar, mover ou retirar conteúdo do conjunto ativo e recalcular origem/destino e ancestrais afetados.
4. No painel completo previsto, consultar estudo, projetos e geral por área; os indicadores não alteram marcações.
5. Consultar histórico para distinguir uma conclusão anterior do estado ativo atual.

## Requisitos verificáveis

- REQ-003-01 [P] → US-003-01: QUANDO apresentar estudo, O SISTEMA DEVE informar aulas concluídas e total do ramo, com barra/percentual identificáveis e alternativa textual acessível.
- REQ-003-02 [P] → US-003-01: QUANDO calcular tema ou área, O SISTEMA DEVE incluir aulas diretas e descendentes uma vez, sem média simples dos percentuais dos filhos.
- REQ-003-03 [P] → US-003-01: QUANDO não houver aulas, O SISTEMA DEVE apresentar zero e ausência de conteúdo, sem concluir automaticamente o agrupamento.
- REQ-003-04 [P] → US-003-01: QUANDO consultar o estudo de uma área arquivada/na Lixeira, O SISTEMA DEVE preservar suas contagens de aulas e conclusões, sem reativar conteúdos ou contabilizá-la nas áreas ativas.
- REQ-003-05 [P] → US-003-03: QUANDO concluir/desmarcar aula, O SISTEMA DEVE recalcular o estudo dos ancestrais e determinar a conclusão do tema pelas contagens exatas; os projetos não bloqueiam essa conclusão.
- REQ-003-06 [P/C] → US-003-03: QUANDO adicionar, mover, arquivar ou restaurar conteúdo, O SISTEMA DEVE recalcular somente os escopos afetados e preservar as marcações dos registros existentes. A interface atual de arquivo atua sobre áreas.
- REQ-003-07 [P] → US-003-01: ENQUANTO houver busca ou filtros ativos, O SISTEMA DEVE manter o cálculo sobre o conjunto completo do escopo, sem usar apenas as linhas visíveis como denominador.
- REQ-003-08 [C] → US-003-02: QUANDO consultar projetos de uma área, O SISTEMA DEVE apresentar concluídos/total e percentual próprios, sem considerar critérios orientativos como peso de conclusão.
- REQ-003-09 [C] → US-003-02: QUANDO apresentar progresso geral, O SISTEMA DEVE usar as unidades independentes de aulas e projetos e distinguir esse indicador do estudo exibido nos cards/tabela de referência.
- REQ-003-10 [C] → US-003-02: QUANDO todas as unidades ativas de uma área não vazia estiverem concluídas, O SISTEMA DEVE considerá-la concluída; áreas sem unidades ativas devem permanecer fora do denominador de áreas elegíveis.
- REQ-003-11 [C] → US-003-02: QUANDO acrescentar/restaurar pendência em área antes concluída, O SISTEMA DEVE atualizar seu estado atual e preservar o registro de sua conclusão anterior, respeitando a exclusão definitiva de 001.
- REQ-003-12 [P/C] → US-003-03: QUANDO arredondar percentuais para apresentação, O SISTEMA DEVE manter quantidades e decisões de estado pelas contagens exatas. Prioridade, nível e marcas de revisão não alteram o cálculo.
- REQ-003-13 [C] → US-003-03: QUANDO a persistência falhar, O SISTEMA DEVE distinguir resultado da sessão de estado confirmado, sem apresentar alteração não salva como progresso persistido.

## Critérios de aceite

- CA-003-01 → REQ-003-01/02/05: Tema com filhos de duas e oito aulas, sendo duas concluídas, apresenta 2/10 e 20%, não 50%. Concluir todas conclui o tema mesmo com projeto pendente.
- CA-003-02 → REQ-003-03/07: Tema vazio não é concluído; filtrar uma aula dentre dez não muda o denominador de dez.
- CA-003-03 → REQ-003-04/06: Arquivar área com 8/10 aulas mantém esse estudo na coleção de arquivadas, mas retira o ramo dos agregados ativos. Restaurar recupera os dados e recalcula a visão ativa.
- CA-003-04 → REQ-003-08/09 [C]: Com 8/10 aulas e 1/2 projetos, estudo é 80%, projetos 50% e geral 75%; criar mais subtópicos não muda esse resultado.
- CA-003-05 → REQ-003-09/10/12 [C]: Com 10/10 aulas e 1/2 projetos, temas estão concluídos e área ainda não; geral é 91,7%. O percentual do card de estudo pode estar em 100% sem ser confundido com o geral.
- CA-003-06 → REQ-003-06/10/11 [C para o painel completo]: Adicionar uma aula pendente à área concluída reabre os agrupamentos correspondentes e a área sem desmarcar as aulas antigas ou apagar seu histórico.
- CA-003-07 → REQ-003-12/13: Alterar prioridade ou marca de revisão mantém percentuais; falha de salvamento deve indicar que o resultado ainda não é persistência confirmada.

- CA-003-08 → REQ-003-01/02/05/07: Importar um ramo com duas aulas diretas e uma em subtópico, apenas uma marcada, resulta em 0/3 sem importar conclusões ou 1/3 com essa opção. O contador da aba Aulas do tema considera apenas suas duas aulas diretas; filtrar a lista não altera as quantidades de conclusão.

## Fora de escopo e revisão

Não incluir tarefas avulsas no progresso de aprendizado. Não incluir duas vezes aulas por aparecerem em vários projetos nem somar temas como unidades adicionais. Não exigir dashboard de produção porque existe barra no protótipo.

Os indicadores completos e os estados históricos de agrupamentos continuam previstos, não comprovados pela massa demonstrativa. O design deverá definir sua apresentação e integração com 004/006 sem substituir as fórmulas centrais.

[Voltar ao mapa](../README.md)
