# SPEC-002 — Design de aulas e estudo

A [spec](spec.md) define os requisitos e aceites. A [ordem de implementação](../../ordem-de-implementacao.md) mantém as dependências e o estado consolidado. A implementação está dividida entre os repositórios de API e interface.

## Responsabilidades

- A API mantém aulas no tema, ordem, conclusão ativa, eventos, complementos e visitas. A identidade JWT restringe a área ao proprietário.
- A conclusão recebe o estado desejado. Repetir o estado atual não gera evento. Reverter limpa a data ativa e preserva os eventos.
- Mover valida o tema de destino na mesma área ativa e posiciona a aula ao fim. Reordenar exige os identificadores do tema uma única vez.
- Visitas são gravadas por ação explícita de estudo. A retomada considera o tema atual da última aula visitada e, sem pendências nele, percorre a sequência dos temas. Sem visita, começa pela primeira disciplina pendente.
- A interface mantém a lista de aulas no tema, com busca, checkbox, ações e ordenação por arraste ou Alt + setas. A prévia e a navegação comum não registram visitas. Endereços antigos resolvem para a aba Aulas do tema ativo.
- Informações e histórico ficam em painel auxiliar. Descrição, fonte, URL, materiais e marcas são independentes da conclusão. URLs de materiais são validadas no cliente e na API.

## Contrato e persistência

As rotas autenticadas ficam sob `/api/v1/areas/{id}`. A API oferece edição de título em `PUT /lessons/{lessonId}`, conclusão e movimento em `PATCH /lessons/{lessonId}/completion` e `/move`, ordem em `PATCH /topics/{topicId}/lessons/order`, visita em `POST /lessons/{lessonId}/visit`, retomada em `GET /resume` e complementos em `PUT /lessons/{lessonId}/metadata`. A consulta de aula em `GET /lessons/{lessonId}` inclui histórico e complementos.

A migração incremental preserva as aulas existentes. Alterações usam a revisão da área para detectar concorrência. Uma resposta de sucesso ocorre após a gravação. A interface mantém a intenção quando há falha e permite nova tentativa.

## Limites

A autenticação com emissor real e a continuidade entre sessões dependem da SPEC-006. O progresso mostrado considera aulas do ramo, sem antecipar projetos ou o indicador geral da SPEC-003. A validação integrada utiliza identidade de teste e banco descartável.

[Tarefas e evidências](tasks.md)
