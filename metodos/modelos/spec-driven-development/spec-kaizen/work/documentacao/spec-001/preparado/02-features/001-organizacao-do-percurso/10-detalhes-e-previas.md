# SPEC 001 / PRE — Detalhes e pré-visualizações

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-PRE; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: Pedidos expressos do usuário por Detalhes, pré-visualização e hover em disciplinas/subtópicos/aulas; [contexto compartilhado](../../00-contexto/contextualizacao.md).
- Dependências e relações: [Navegação](04-paginas-e-navegacao.md) define páginas e caminhos; [formulários](09-formularios-e-validacoes.md) define quando salvar; [arquivo](08-arquivamento-restauracao-e-historico.md) define histórico e visibilidade ativa.
- Correspondência e limite da demonstração: Os três tipos de prévia estão presentes. Hover abrange tópicos principais, subtópicos e aulas, em cards e linhas; áreas têm painel completo por botão. Não há hover em áreas ou arquivos apenas por inferência.

## Objetivo e resultado esperado

Consultar contexto e composição de um conteúdo antes de navegar ou salvar, preservando a localização e sem impor abertura acidental de modais.

## Escopo e limites

Seções de Detalhes; painel completo por ação explícita; prévia rápida por mouse; prévia não salva nos formulários; acesso por toque e teclado.

## Histórias do usuário

- US-001-PRE-01: Como usuário, quero consultar detalhes e prévias para entender o conteúdo sem abandonar a listagem.
- US-001-PRE-02: Como usuário, quero conferir a apresentação do rascunho antes de salvar e evitar prévias que interfiram em edição ou arraste.

## Fluxos e comportamentos

1. Em Detalhes/Sobre a área, consultar contexto, aprendizado esperado quando aplicável, composição, caminho, origem, posição, situação ativa e eventos de arquivo/restauração.
2. Informações ausentes têm estado orientativo; não inventar descrições, aprendizados ou eventos.
3. Pelo botão de prévia, abrir painel lateral; consultar dados e itens diretos, editar o registro ou abrir sua página. A prévia de aula permite consultar sua fonte e materiais válidos.
4. Com mouse sobre um bloco de disciplina/subtópico/aula, aguardar 420 ms antes de abrir uma prévia rápida não modal, sem navegar ou mover o foco.
5. Manter a prévia enquanto o ponteiro estiver no bloco ou no painel. Ao sair de ambos, aguardar 230 ms para fechar; Escape fecha imediatamente. Ver prévia completa abre o painel lateral.
6. Suspender o hover durante menu/modal/arraste e não ativá-lo por toque; conservar ação explícita para toque e teclado. Navegação, mudanças de exibição, rolagem e redimensionamento removem prévias fora de contexto.
7. No formulário, refletir os campos e a localização na prévia do rascunho, identificada como Não salvo. A prévia não altera o registro.

As prévias resumem o conteúdo: a demonstração apresenta no painel completo até cinco aulas diretas e oito filhos, e na prévia rápida até três itens. Indicar que a página contém o restante, sem sugerir que o resumo é o conjunto integral.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Detalhes | Derivados e cadastrados | Usar os campos do item e contagens reais do ramo. |
| Prévia rápida | Somente consulta | Hover de mouse; atrasos atuais 420/230 ms. |
| Prévia completa | Ação explícita | Painel com consulta, navegação e acesso à edição. |
| Prévia do rascunho | Transitória | Dados não salvos claramente identificados. |

## Requisitos verificáveis

- REQ-001-PRE-01 → US-001-PRE-01: AO consultar Detalhes ou uma prévia, O SISTEMA DEVE mostrar contexto e composição coerentes com o registro, diferenciar campos ausentes e oferecer acesso ao caminho ou página.
- REQ-001-PRE-02 → US-001-PRE-01, US-001-PRE-02: AO manter o mouse sobre um bloco elegível, O SISTEMA DEVE abrir a prévia após o atraso, permitir entrada no painel e fechar por saída ou Escape sem capturar o foco.
- REQ-001-PRE-03 → US-001-PRE-02: DURANTE edição, menus, arraste ou toque, O SISTEMA DEVE evitar abertura automática por hover e manter uma alternativa explícita de prévia.
- REQ-001-PRE-04 → US-001-PRE-02: AO preencher um formulário, O SISTEMA DEVE atualizar a prévia do rascunho e informar que o resultado ainda não foi salvo.

## Critérios de aceite

- CA-001-PRE-01 → REQ-001-PRE-01: Dado um tópico sem aprendizado esperado, quando abrir Detalhes, então mostrar ausência orientativa e dados reais de caminho/composição, sem inventar conteúdo.
- CA-001-PRE-02 → REQ-001-PRE-02: Dado um card ou linha elegível, quando manter o mouse pelo atraso, então abrir a prévia; entrar no painel mantém a consulta, sair fecha após tolerância e Escape fecha imediatamente.
- CA-001-PRE-03 → REQ-001-PRE-03: Dado arraste ou formulário aberto, quando atravessar um bloco com o mouse, então não abrir hover; em toque, o botão continua abrindo a prévia completa.
- CA-001-PRE-04 → REQ-001-PRE-04: Dado um formulário de aula, quando preencher título, descrição e fonte, então refletir os valores na prévia Não salvo sem alterar o registro confirmado.

## Fora de escopo

Prévia/reprodução do material externo, geração de resumo por IA, busca externa e gravação automática ao visualizar.

## Decisões novas e pontos de revisão

420/230 ms e os limites de resumo reproduzem a demonstração e devem ser avaliados na revisão de experiência. Não os confundir com tempos de resposta de API ou limites de cadastro.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
