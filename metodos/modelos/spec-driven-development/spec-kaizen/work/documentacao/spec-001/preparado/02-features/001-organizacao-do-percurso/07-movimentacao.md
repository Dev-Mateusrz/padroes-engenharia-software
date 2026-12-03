# SPEC 001 / MOV — Movimentação entre agrupamentos

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-MOV; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P06/P09/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md).
- Dependências e relações: Usa a estrutura de [tópicos](02-topicos-e-subtopicos.md) e a confirmação dos [formulários](09-formularios-e-validacoes.md). Reordenação é uma categoria [separada](06-ordem-e-reorganizacao.md). As garantias de projetos constam em [integrações](12-preservacao-falhas-e-integracoes.md).
- Correspondência e limite da demonstração: As mudanças de pai e as restrições estruturais funcionam. A demonstração contém referências de projetos, mas não implementa a integração completa de vínculos explícitos e projetos consolidados.

## Objetivo e resultado esperado

Alterar a localização de uma aula ou ramo dentro da área, mantendo o conteúdo e sua identidade e permitindo conferir o destino antes de aplicar.

## Escopo e limites

Movimento por menu ou arraste para sidebar; destinos ativos; busca de destinos; prévia de caminho; preservação do ramo e garantias de integração.

## Histórias do usuário

- US-001-MOV-01: Como usuário, quero mover uma aula ou ramo para ajustar o agrupamento sem perder o trabalho registrado.
- US-001-MOV-02: Como usuário, quero conferir o novo caminho para evitar colocar um conteúdo no lugar errado.

## Fluxos e comportamentos

1. Acionar Mover para... no menu ou arrastar para um agrupamento válido na sidebar.
2. Mostrar origem e nome do registro, permitindo buscar um destino da mesma área pelo caminho.
3. Para tópico, oferecer área ou tópico; para aula, somente tópico. Não oferecer o próprio registro, descendentes, destinos inativos ou outra área.
4. Selecionar o destino e atualizar a prévia do caminho. No gesto pela sidebar, preencher a proposta, sem aplicá-la silenciosamente.
5. Confirmar; o registro entra no fim da sequência do destino. Cancelar mantém o pai e a ordem confirmados.
6. Atualizar caminhos e escopos afetados como uma alteração observável inteira. Os descendentes acompanham um tópico movido.

Mover um subtópico para a área o apresenta como disciplina sem criar outra identidade. A edição de nome não substitui o fluxo de movimento. Registros arquivados exigem restauração antes de movimento. Preservar marcações, datas, links e vínculos explícitos; recalcular a abrangência de consolidados sem mudar sua conclusão. Essas duas últimas integrações não estão comprovadas pela demonstração.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Origem | Derivada | Pai e caminho atuais. |
| Destino | Obrigatório | Ativo, da mesma área e compatível com o tipo, sem ciclo. |
| Posição no destino | Definida nesta proposta | Inserir ao fim; reordenar depois. A posição opcional da primeira redação não é um controle implementado. |
| Identidade e ramo | Preservados | Não duplicar registros para simular o movimento. |

## Requisitos verificáveis

- REQ-001-04 → US-001-03; US-001-MOV-01: AO mover tópico ou aula para destino válido da mesma área, O SISTEMA DEVE preservar dados e vínculos, atualizar caminhos e recalcular escopos afetados sem alterar conclusões manuais.
- REQ-001-05 → US-001-03; US-001-MOV-01: AO receber destino cíclico, arquivado, incompatível ou de outra área, O SISTEMA DEVE recusar a alteração inteira com motivo compreensível.
- REQ-001-MOV-01 → US-001-MOV-02: AO propor movimento por menu ou sidebar, O SISTEMA DEVE mostrar origem/destino e aguardar confirmação antes de alterar o pai.

## Critérios de aceite

- CA-001-05 → REQ-001-04: Dado um subtópico com aulas e projetos, quando movê-lo para outro pai da mesma área, então o ramo acompanha o registro, preservando identidades e marcações e atualizando os ancestrais.
- CA-001-06 → REQ-001-04: Dada uma aula com vínculo explícito a projeto e abrangida por consolidado, quando movê-la para outro ramo da mesma área, então manter o vínculo explícito e atualizar a abrangência do consolidado sem mudar sua conclusão. Este aceite depende da integração com 004.
- CA-001-07 → REQ-001-05: Dado A → B → C, quando tentar mover A para C, A para si, C para outra área ou uma aula diretamente para a área, então recusar sem alterar pai ou ordem.
- CA-001-MOV-01 → REQ-001-MOV-01: Dada uma aula em HTML/CSS, quando soltá-la sobre JavaScript na sidebar, então abrir a proposta preenchida; somente confirmar aplica o destino, e cancelar preserva a origem.

## Fora de escopo

Movimento entre áreas, cópia, múltiplos pais e seleção de posição no mesmo movimento nesta versão.

## Decisões novas e pontos de revisão

A versão atual usa inserção ao fim e reordenação posterior. É um ajuste rastreado da primeira redação, que citava posição opcional, agora retirado do escopo desta categoria para corresponder ao protótipo.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
