# SPEC 001 / AUL — Aulas e materiais na organização

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-AUL; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P08 nas [decisões complementares](../../00-contexto/decisoes-complementares.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md).
- Dependências e relações: Usa [tópicos](02-topicos-e-subtopicos.md), [formulários](09-formularios-e-validacoes.md), [ordem](06-ordem-e-reorganizacao.md), [movimentação](07-movimentacao.md) e [prévias](10-detalhes-e-previas.md). O [mapa funcional](../README.md) mantém a SPEC 002 responsável pelo acompanhamento do estudo.
- Correspondência e limite da demonstração: Os campos e as operações de organização estão disponíveis. O protótipo começa com as aulas pendentes e não oferece o checklist completo de acompanhamento do estudo.

## Objetivo e resultado esperado

Cadastrar o conteúdo mínimo de uma aula, localizar seus materiais e reorganizá-la no percurso sem exigir o preenchimento integral antes de começar.

## Escopo e limites

Cadastro e edição de título, descrição, fonte, URL principal e materiais complementares; associação a um único tópico. É o recorte demonstrado dentro da organização, não a SPEC 002 completa.

## Histórias do usuário

- US-001-AUL-01: Como usuário, quero cadastrar uma aula com título e tópico para organizar o conteúdo rapidamente.
- US-001-AUL-02: Como usuário, quero informar fontes e materiais depois para consultar o conteúdo na sua origem.

## Fluxos e comportamentos

1. Em Aulas diretas, acionar Nova aula com o tópico de origem identificado.
2. Informar título e, opcionalmente, descrição, fonte e URL do material principal.
3. Adicionar linhas de materiais complementares com rótulo e URL; remover as que não desejar manter.
4. Acompanhar os valores na prévia do formulário e salvar após validação.
5. Consultar a aula em card, lista ou prévia. Links válidos podem abrir sua fonte externa.
6. Editar os campos mantendo identidade e tópico. Usar Mover para trocar a associação.

Uma aula não pode pertencer diretamente à área. A descrição contextualiza o conteúdo e não implementa um caderno de anotações. Material externo permanece na fonte: não há upload, reprodução ou hospedagem de cursos. A lista de materiais não obriga visita ou verificação externa do destino.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Título e tópico | Obrigatórios | Título não vazio e um único tópico ativo. |
| Descrição e fonte | Opcionais | Textos de contexto e identificação do material. |
| URL principal | Opcional | Quando preenchida, aceitar somente HTTP/HTTPS válido. |
| Materiais complementares | Opcionais | Linhas vazias podem ser ignoradas; rótulo preenchido sem URL requer correção ou remoção. Rótulo vazio pode receber Material complementar. |

## Requisitos verificáveis

- REQ-001-AUL-01 → US-001-AUL-01: AO cadastrar uma aula, O SISTEMA DEVE exigir somente título válido e tópico, iniciá-la pendente e inseri-la ao fim das aulas diretas.
- REQ-001-AUL-02 → US-001-AUL-02: AO editar fontes e materiais, O SISTEMA DEVE aceitar campos opcionais, validar URLs informadas e não aplicar parcialmente uma edição inválida.
- REQ-001-AUL-03 → US-001-AUL-02: AO consultar os materiais de uma aula, O SISTEMA DEVE mostrar sua origem e permitir acesso aos links válidos sem exigir sua visita para manter o registro.

## Critérios de aceite

- CA-001-AUL-01 → REQ-001-AUL-01: Dado um tópico ativo, quando salvar uma aula apenas com título, então ela aparece pendente no fim das aulas diretas daquele tópico.
- CA-001-AUL-02 → REQ-001-AUL-02: Dada uma aula existente, quando alterar título e fornecer URL javascript:, então recusar a edição inteira, preservar a entrada para correção e manter o título confirmado anteriormente.
- CA-001-AUL-03 → REQ-001-AUL-02, REQ-001-AUL-03: Dado um material complementar válido, quando salvar e abrir a prévia da aula, então mostrar seu rótulo e link; remover a linha permite salvar sem esse material.

## Fora de escopo

Checklist de conclusão, Terminar o Material, Revisar Conteúdo, datas planejadas, continuar estudos, upload de anexos e execução dos materiais. Serão tratados nas funcionalidades responsáveis.

## Decisões novas e pontos de revisão

Este arquivo é a fonte do recorte já explorado no protótipo. A futura SPEC 002 deve referenciá-lo e evoluí-lo, sem manter uma segunda definição conflitante dos campos.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
