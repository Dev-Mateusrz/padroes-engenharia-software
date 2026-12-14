# 002 — Aulas e acompanhamento do estudo

## Identificação

- Estado: spec atualizada para revisão funcional em 14/12/2026; sem declaração de implementação definitiva.
- Fontes: [revisão do protótipo](../../00-contexto/revisao-prototipo-2026-12-13.md), [decisões do contexto](../../00-contexto/decisoes-complementares.md) e [001](../001-organizacao-do-percurso/spec.md).
- [P] identifica referência atual; [C], capacidade prevista ainda sem fluxo completo demonstrado.
- Relações: hierarquia/ciclo da área em 001, indicadores em 003, vínculos de projetos em 004, datas planejadas em 005 e persistência em 006.

## Objetivo e resultado esperado

Cadastrar e acompanhar aulas diretamente no tema, com baixo esforço: escolher um local, informar título, marcar/desmarcar conclusão e ajustar a sequência sem perder os registros anteriores.

## Escopo e histórias

- US-002-01: Como usuário, quero cadastrar e corrigir o título de uma aula no tema certo.
- US-002-02: Como usuário, quero registrar e reverter a conclusão livremente na lista de aulas.
- US-002-03: Como usuário, quero reordenar ou mover aulas mantendo identidade e progresso.
- US-002-04: Como usuário, quero retomar pendências e preservar informações complementares já cadastradas.

O recorte visível atual é uma lista com alça de ordenação, checkbox, título e ação Editar título. Não exige página individual de aula, descrição na linha nem abas de materiais no editor atual. Metadados e marcações do contexto continuam preservados e identificados como capacidade prevista onde não há controle de interface.

## Informações e validações

| Informação | Preenchimento | Regra |
| --- | --- | --- |
| Título | Obrigatório | Não vazio após remover espaços das extremidades; editar sem criar outra aula. |
| Tema | Obrigatório | Ativo, na área da criação. Área sozinha não é destino de aula. |
| Conclusão | Binária | Pendente/Concluída, manual e reversível, sem iniciar/pausar estudo. |
| Posição | Derivada da sequência | Reordenar entre aulas do mesmo tema; mover tema de origem é outra operação. |
| Descrição, fonte e URL principal | Opcionais, preservadas | Previstas no contexto; o editor atual não apresenta esses campos. |
| Materiais complementares | Lista opcional | Rótulo e URL HTTP/HTTPS; ignorar linha totalmente vazia; URL ausente em linha preenchida ou protocolo inválido deve impedir gravação desse material. |
| Revisar Conteúdo/Terminar o Material | Booleanos independentes | Previstos no modelo/contexto, sem controle atual demonstrado; não alteram conclusão ou percentual. |

## Fluxos

1. Na área, escolher Criar Aula e selecionar um tema ativo em localização pesquisável. Na página de tema, Nova aula já sugere o local atual.
2. Informar título e consultar prévia de nome, caminho e estado. Sem tema selecionado, não permitir confirmar. Salvar retorna à aba Aulas do tema.
3. Editar título pelo botão da linha ou ação correspondente. O local é mostrado; para alterá-lo, usar Mover para.
4. Marcar/desmarcar checkbox diretamente, recalcular contagem/progresso e manter foco na ação. A conclusão registra evento; repetir o mesmo estado não cria outro evento.
5. Reordenar no mesmo tema por arraste antes/depois de uma aula ou Alt + seta para cima/baixo. Nos limites da lista não mover além do agrupamento.
6. Mover para tema ativo da mesma área, preservando os registros e colocando a aula no fim do destino.
7. Endereços antigos de aula encaminham para seu tema; não abrir uma página de estudo removida.

### Entrada de aulas por importação

A [importação da SPEC-001](../001-organizacao-do-percurso/spec.md#regras-da-importação-markdown) também cria aulas no tema correspondente e preserva sua sequência. Por padrão, ignora as marcações de conclusão do arquivo e cria aulas pendentes. Ao selecionar explicitamente importar conclusões, somente [x]/[X] vira conclusão, registrada na data da importação pelos mecanismos normais de marcação. O formato não fornece datas históricas, visitas, materiais ou vínculos de projetos.

## Requisitos verificáveis

- REQ-002-01 [P] → US-002-01: QUANDO criar aula, O SISTEMA DEVE exigir título e tema ativo da mesma área, apresentar localização pesquisável e bloquear confirmação sem destino válido.
- REQ-002-02 [P] → US-002-01: QUANDO editar uma aula existente, O SISTEMA DEVE alterar o título no mesmo registro e preservar conclusão, vínculos e metadados não apresentados no formulário.
- REQ-002-03 [P] → US-002-01: ENQUANTO preencher o modal, O SISTEMA DEVE apresentar prévia do título, caminho e estado, sem gravar o rascunho antes da confirmação; cancelamento segue a proteção de descarte de 001.
- REQ-002-04 [P] → US-002-02: QUANDO marcar/desmarcar conclusão, O SISTEMA DEVE atualizar somente a aula selecionada, sua data de conclusão ativa, evento de histórico e indicadores afetados, sem exigir critérios de estudo ou projetos concluídos.
- REQ-002-05 [P] → US-002-02: QUANDO solicitar o mesmo estado de conclusão já registrado, O SISTEMA DEVE manter os dados sem duplicar o evento; ao desmarcar, deve preservar o evento anterior e retirar a data de conclusão ativa.
- REQ-002-06 [P] → US-002-03: QUANDO reordenar aulas, O SISTEMA DEVE restringir a operação ao mesmo tema e preservar identidade, marcações e metadados, com alternativa por teclado e retorno de foco.
- REQ-002-07 [P] → US-002-03: QUANDO mover aula, O SISTEMA DEVE oferecer temas ativos da mesma área, mostrar o novo caminho e preservar a identidade, conclusão e vínculos existentes. Não permitir criação direta na área ou movimentação entre áreas.
- REQ-002-08 [P] → US-002-04: QUANDO buscar aulas na aba do tema, O SISTEMA DEVE filtrar a lista pelo texto sem alterar as marcações nem o denominador do progresso; ausência de resultados deve ser diferenciada de tema sem aulas.
- REQ-002-09 [P] → US-002-04: QUANDO abrir endereço antigo de aula, O SISTEMA DEVE encaminhar à aba Aulas do tema de origem, respeitando indisponibilidade de áreas arquivadas/na Lixeira.
- REQ-002-10 [P/C] → US-002-04: QUANDO consultar a retomada de uma área, O SISTEMA DEVE priorizar pendências na disciplina associada à última aula acessível registrada; sem pendências nela, deve escolher a próxima disciplina pendente na sequência. Sem visita registrada, usar a primeira pendente.
- REQ-002-11 [C] → US-002-04: QUANDO registrar nova visita de estudo, O SISTEMA DEVE salvar a referência sem concluir aula ou projeto. O método existe e tem teste, mas sua integração ao fluxo atual não está demonstrada.
- REQ-002-12 [C] → US-002-04: QUANDO consultar ou atualizar informações complementares da aula, O SISTEMA DEVE manter descrição, fonte e materiais opcionais, validar URLs HTTP/HTTPS e preservar esses dados quando o título for editado pelo modal simplificado.
- REQ-002-13 [C] → US-002-04: QUANDO atribuir/remover Revisar Conteúdo ou Terminar o Material, O SISTEMA DEVE manter as marcações independentes entre si e da conclusão; orientações de estudo não devem bloquear nenhuma marcação.
- REQ-002-14 [P/C] → US-002-02: QUANDO consultar o histórico da aula, O SISTEMA DEVE distinguir conclusão/reversão por data. Os eventos são demonstrados no modelo; sua apresentação ao usuário ainda não tem fluxo completo atual.
- REQ-002-15 [P/C] → US-002-01: QUANDO uma gravação falhar, O SISTEMA DEVE preservar a intenção para recuperação e indicar a falta de persistência; dados mantidos apenas na sessão não podem ser apresentados como salvos definitivamente.

- REQ-002-16 [P] → US-002-01/02: QUANDO criar aulas por importação válida, O SISTEMA DEVE manter título, tema e ordem e iniciá-las pendentes, salvo opção explícita de importar conclusões; nesse caso registrar apenas as marcações [x]/[X] com a data da importação, sem inferir histórico anterior.

## Critérios de aceite

- CA-002-01 → REQ-002-01/03: Criar aula a partir de área sem temas mostra ausência de destino e impede confirmação. Selecionar tema válido e título permite salvar e retorna à aba Aulas.
- CA-002-02 → REQ-002-02/03: Editar título de aula concluída com metadados existentes preserva marcações, fontes e links; descartar o rascunho mantém o título anterior.
- CA-002-03 → REQ-002-04/05: Marcar aula pendente gera uma conclusão; repetir não duplica evento. Desmarcar limpa a data ativa e mantém os dois acontecimentos no histórico.
- CA-002-04 → REQ-002-06/07: Reordenar por arraste e teclado mantém tema e conclusão; arrastar sobre aula de outro tema não reordena. Usar Mover para altera o tema sem criar outra aula.
- CA-002-05 → REQ-002-08/09: Buscar uma aula reduz a lista sem mudar o total do ramo; endereço antigo retorna ao tema. Ramo arquivado não permite estudar por endereço antigo.
- CA-002-06 → REQ-002-10/11 [integração prevista]: Com visitas registradas e pendências na disciplina, retomada mostra esses itens. Ao concluir suas aulas, passa à próxima disciplina; sem pendências, informa conclusão.
- CA-002-07 → REQ-002-12/13 [C]: Fonte em branco é permitida; material com protocolo inválido é rejeitado sem perder o formulário. Marcar revisão numa aula concluída não a desmarca.
- CA-002-08 → REQ-002-14/15 [C para a interface completa]: Histórico apresenta conclusão/reversão e falha de gravação permite recuperação, sem falso sucesso de persistência.

- CA-002-09 → REQ-002-16: Importar arquivo com [ ] e [x] sem habilitar conclusões cria todas pendentes; habilitar a opção conclui somente as marcadas, gera os eventos correspondentes e mantém a ordem e o tema. Editar título depois não perde a conclusão importada.

## Fora do recorte e revisão

Não reintroduzir página individual de aula, editor com abas Informações/Materiais ou rich text como se fizessem parte do fluxo atual. Metadados existentes não devem ser apagados por essa simplificação. Anotações pessoais continuam no caderno.

Revisar a exposição futura de materiais, marcas e histórico no design de 002, preservando os requisitos [C]. Cadastro completo de projetos e planejamento diário têm specs próprias. Não confundir reordenação de aulas observada com o arraste de áreas removido.

## Condição para planejamento

Revisar RP-05 a RP-07 e a diferença entre o modelo de retomada e seu acionamento na interface. O design definirá a apresentação dos complementos ainda sem controle e a persistência definitiva, sem declarar aceites já cumpridos.

[Voltar ao mapa](../README.md)
