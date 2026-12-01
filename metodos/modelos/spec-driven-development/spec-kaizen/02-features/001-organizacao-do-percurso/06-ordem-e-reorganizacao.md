# SPEC 001 / ORD — Ordem e reorganização por arraste

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-ORD; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P04/P06/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedido explícito por segurar e arrastar, com interação modular.
- Dependências e relações: A distinção entre irmãos é definida em [tópicos](02-topicos-e-subtopicos.md). Trocar o pai pertence a [movimentação](07-movimentacao.md). A ordenação alfabética é definida em [exibição](05-busca-filtros-e-exibicao.md); desfazer em [preservação](12-preservacao-falhas-e-integracoes.md).
- Correspondência e limite da demonstração: Arraste direto, ordenação provisória e Alt + setas funcionam. A sequência das aulas antes dos filhos está definida no contexto; a recomendação automática Continuar estudos não foi implementada.

## Objetivo e resultado esperado

Adaptar a sequência de estudo com arraste ou teclado, mantendo os mesmos registros e permitindo experimentar uma ordem antes de confirmá-la.

## Escopo e limites

Sequências separadas de áreas, tópicos irmãos e aulas diretas; alças; indicadores de posição; mouse/toque; cancelamento; modal Organizar; alternativa por teclado.

## Histórias do usuário

- US-001-ORD-01: Como usuário, quero segurar e arrastar conteúdos para ajustar a sequência sem refazer seus cadastros.
- US-001-ORD-02: Como usuário, quero experimentar uma ordem e usar controles de teclado para realizar a mesma organização.

## Fluxos e comportamentos

1. Segurar a alça de um card ou linha; arrastar para antes/depois de um irmão. Destacar registro e posição pretendida.
2. Soltar em posição válida aplica a ordem e oferece desfazer; soltar sem alvo válido ou usar Escape cancela o gesto.
3. Em Organizar, ajustar uma lista provisória por arraste ou Subir/Descer. Aplicar somente ao salvar; cancelar preserva a sequência confirmada.
4. Com a alça focada, Alt + setas reordena; Enter permite acessar Organizar. As bordas não permitem ultrapassar o primeiro/último item.
5. Desabilitar o arraste enquanto Nome A–Z estiver ativo e oferecer retorno à ordem do percurso.

Cada conjunto é ordenado entre irmãos do mesmo tipo. Não intercalar aulas e subtópicos em uma lista única. O percurso definido visita tópicos principais em ordem, aulas diretas do tópico primeiro e filhos depois, recursivamente. A numeração acompanha a posição e não compõe o título. A sequência orienta o estudo, sem bloquear acesso fora da ordem. O termo modular descreve a consistência da interação entre cards, linhas e modal, não uma escolha de biblioteca.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Posição | Mantida pelo sistema/editável | Sem empates visíveis no mesmo conjunto; independente da identidade. |
| Alvo do arraste | Transitório | Irmão compatível e posição antes/depois; não um novo pai. |
| Ordem provisória | Opcional | Só substitui a sequência confirmada após Salvar ordem. |
| Ordenação alfabética | Somente visual | Desabilita arraste até retornar à ordem do percurso. |

## Requisitos verificáveis

- REQ-001-03 → US-001-03; US-001-ORD-01: AO reordenar, O SISTEMA DEVE atualizar sequência e numeração visual preservando identidade, dados e indicadores; o percurso definido deve visitar aulas diretas antes dos filhos.
- REQ-001-ORD-01 → US-001-ORD-01: DURANTE arraste válido, O SISTEMA DEVE indicar a posição pretendida, aceitar mouse/toque e permitir cancelar sem alteração.
- REQ-001-ORD-02 → US-001-ORD-02: AO organizar no modal, O SISTEMA DEVE manter uma ordem provisória até confirmação e oferecer alternativa de teclado.
- REQ-001-ORD-03 → US-001-ORD-01, US-001-ORD-02: ENQUANTO a visualização estiver em ordem alfabética, O SISTEMA DEVE impedir o arraste e informar como retornar à sequência editável.

## Critérios de aceite

- CA-001-03 → REQ-001-03: Dado um tópico com duas aulas diretas e dois filhos, quando consultar a sequência definida de estudo, então as aulas diretas antecedem os filhos; reordenar filhos muda somente sua parte da sequência.
- CA-001-04 → REQ-001-03, REQ-001-10: Dados irmãos e uma aula concluída, quando reordenar os irmãos e renomear o pai, então mudam posições e caminho, mantendo identidades, conclusão e percentuais.
- CA-001-ORD-01 → REQ-001-ORD-01: Dadas disciplinas na ordem HTML/CSS e JavaScript, quando arrastar JavaScript para antes da primeira e soltar, então a nova ordem é aplicada; Escape antes de soltar preserva a ordem anterior.
- CA-001-ORD-02 → REQ-001-ORD-02: Dada a sequência confirmada, quando arrastar no modal e cancelar, então não alterar a ordem; ao salvar a mesma proposta, então aplicá-la. Repetir a organização por teclado deve preservar os mesmos registros.
- CA-001-ORD-03 → REQ-001-ORD-03: Dada Nome A–Z, quando tentar iniciar arraste, então a ação fica indisponível; retornar à ordem do percurso habilita a reorganização.

## Fora de escopo

Ordenação automática por IA, mistura entre tipos e transferência de pai sem confirmação de movimentação.

## Decisões novas e pontos de revisão

D-001-05 exige alternativa sem arraste. Os testes do protótipo exercitaram mouse, toque no modal, teclado, cancelamento e ordens provisórias; isso não valida uma integração de progresso ou recomendação automática.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
