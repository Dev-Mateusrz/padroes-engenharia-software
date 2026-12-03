# SPEC 001 / FOR — Formulários, criação, edição e validações

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-FOR; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P06/P08/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedidos por modais de criação/edição com prévia.
- Dependências e relações: Os campos específicos ficam em [áreas](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md) e [aulas](03-aulas-e-materiais.md). A prévia do rascunho pertence a [detalhes e prévias](10-detalhes-e-previas.md); falhas de continuidade a [preservação](12-preservacao-falhas-e-integracoes.md).
- Correspondência e limite da demonstração: Os formulários, a validação de nome/URL e a confirmação de descarte funcionam. Falhas de serviço e salvamento em servidor permanecem requisitos da aplicação real.

## Objetivo e resultado esperado

Criar e editar registros com preenchimento gradual, indicação de contexto e controle explícito sobre salvar, corrigir ou descartar alterações.

## Escopo e limites

Comportamento comum dos formulários de área/tópico/aula; dados mínimos; validação antes de aplicar; campos opcionais; cancelamento; proteção de alterações não salvas.

## Histórias do usuário

- US-001-FOR-01: Como usuário, quero preencher somente o essencial e complementar informações depois.
- US-001-FOR-02: Como usuário, quero corrigir entradas inválidas e escolher entre salvar, continuar editando ou descartar sem perder informação silenciosamente.

## Fluxos e comportamentos

1. Abrir o formulário contextual por Nova área, Nova disciplina, Novo subtópico, Nova aula ou Editar.
2. Distinguir informações essenciais e contexto opcional, com o nome do tipo e a localização identificáveis.
3. Criar área com nome; criar tópico com nome e pai; criar aula com título e tópico. Não exigir descrição, nível, materiais, aulas ou projetos para cadastrar um agrupamento.
4. Na criação, mudar o agrupamento permitido atualiza a apresentação de disciplina/subtópico e a prévia; na edição, a localização atual é informativa e Mover altera o pai.
5. Ao salvar, validar antes de aplicar a alteração inteira. Nome formado apenas por espaços é inválido. Nomes repetidos não são bloqueados na proposta.
6. Com erro, manter o formulário preenchido, explicar a correção e conservar o estado confirmado; com sucesso, atualizar o contexto e informar o resultado.
7. Ao fechar/usar Escape com alterações pendentes, oferecer Continuar editando ou Descartar. Sem alterações, fechar normalmente.

Não salvar automaticamente enquanto o usuário digita. Durante uma gravação real, evitar envio duplicado e não apresentar sucesso antes da confirmação. A navegação por teclado e o foco devem permitir operar os campos, cancelar e reconhecer o contexto resultante. Os detalhes das URLs são regidos pela categoria de aulas, sem validação por visita automática.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Nome/título | Obrigatório | Não vazio após remover espaços nas extremidades; identidade independente. |
| Pai/tópico na criação | Obrigatório quando aplicável | Ativo, compatível e da mesma área; campos por categoria. |
| Rascunho | Transitório | Não alterar o registro confirmado antes de salvar. |
| Erro | Quando houver | Mensagem compreensível e entradas preservadas para correção. |

## Requisitos verificáveis

- REQ-001-02 → US-001-02; US-001-FOR-01: AO cadastrar área ou tópico com dados mínimos válidos, O SISTEMA DEVE salvar sem exigir conteúdo ou metadados opcionais, admitindo aulas e filhos no mesmo tópico.
- REQ-001-FOR-01 → US-001-FOR-02: AO confirmar uma entrada inválida, O SISTEMA DEVE recusar a edição inteira, conservar o estado confirmado e manter o rascunho para correção.
- REQ-001-FOR-02 → US-001-FOR-02: AO solicitar fechamento de formulário alterado, O SISTEMA DEVE permitir continuar editando ou descartar explicitamente, sem salvar silenciosamente.

## Critérios de aceite

- CA-001-02 → REQ-001-02: Dado um pai ativo, quando cadastrar Fundamentos sem nível/resumo, então salvar e permitir aulas/filhos; nome composto só de espaços é recusado.
- CA-001-FOR-01 → REQ-001-FOR-01: Dado um registro confirmado, quando alterar nome e fornecer um material inválido, então manter o registro anterior inteiro e o formulário preenchido para correção.
- CA-001-FOR-02 → REQ-001-FOR-02: Dado um formulário alterado, quando fechar e escolher Continuar editando, então conservar o rascunho; quando escolher Descartar, então fechar mantendo os dados confirmados anteriores.

## Fora de escopo

Salvamento automático do rascunho, colaboração simultânea, campos obrigatórios além do contexto e escolha de componentes/framework.

## Decisões novas e pontos de revisão

D-001-02 mantém cadastro mínimo e nomes repetidos; D-001-06 mantém nível opcional. Este arquivo é a fonte das validações e decisões de confirmação comuns, evitando duplicá-las em cada cadastro.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
