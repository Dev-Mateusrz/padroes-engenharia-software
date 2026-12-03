# SPEC 001 / PREV — Preservação, falhas e integrações

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-PREV; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P07/P09/P10/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md), [regras de progresso](../../00-contexto/regras-de-progresso.md) e [mapa funcional](../README.md).
- Dependências e relações: Categoria transversal às demais. O cadastro é validado em [formulários](09-formularios-e-validacoes.md); os eventos e a inatividade pertencem a [arquivo](08-arquivamento-restauracao-e-historico.md); preparação recuperável a [trilha inicial](11-trilha-inicial.md).
- Correspondência e limite da demonstração: Há dados e preferências em armazenamento local quando disponível, aviso de falha de gravação e desfazer da última alteração durante aviso de cerca de sete segundos. Não há autenticação, banco, backup ou recuperação entre dispositivos. Dados locais ausentes/incompatíveis podem retornar ao conjunto inicial; isso não atende à recuperação segura exigida para uso real.

## Objetivo e resultado esperado

Garantir que alterações confirmadas sejam coerentes e recuperáveis, distinguindo a demonstração local das obrigações de continuidade da aplicação real.

## Escopo e limites

Identidade e dados preservados; estados vazios/carregamento/salvamento/falha; repetição segura; desfazer temporário; efeitos sobre progresso, projetos, aulas e continuidade.

## Histórias do usuário

- US-001-PREV-01: Como usuário, quero reconhecer o que foi salvo e corrigir falhas sem perder dados silenciosamente.
- US-001-PREV-02: Como usuário, quero reorganizar sem perder vínculos e recuperar uma alteração recente quando me enganar.

## Fluxos e comportamentos

1. Distinguir carregamento de ausência confirmada e falha de leitura; oferecer nova tentativa sem interpretar erro como lista vazia.
2. Na gravação, indicar a operação em andamento, evitar confirmação duplicada e atualizar a visão somente com o estado confirmado ou claramente identificado como não confirmado.
3. Se falhar, informar o problema, manter a entrada para nova tentativa e não apresentar um movimento parcial como sucesso.
4. Na prévia, se o armazenamento local falhar, informar que a mudança está apenas na sessão; não prometer continuidade após fechá-la.
5. Oferecer desfazer a última alteração disponível durante o aviso temporário; restaurar o estado anterior, sem apresentar uma pilha ilimitada de desfazer.
6. Reorganização deve preservar identidade, campos, marcações e vínculos. Mudanças de escopo exigem recálculo pelas fontes centrais.

Integrações: 002 é responsável por checklist, revisão e continuar estudos; 003 implementará os indicadores e estados completos sem dupla contagem; 004 preservará vínculos explícitos e atualizará consolidados; 005 cuidará das datas planejadas; 006 definirá acesso privado, continuidade, backup e recuperação. A demonstração apresenta contagens de aulas e referências de projetos, sem provar essas funcionalidades completas. Não definir stack, contratos ou armazenamento de produção nesta categoria.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Identidade | Estável | Não derivar de posição, nome ou caminho. |
| Estado confirmado | Obrigatório para uso real | Distinguir de rascunho e de alteração mantida apenas na sessão. |
| Desfazer | Última alteração disponível | Janela demonstrativa de cerca de sete segundos; não é backup nem histórico completo. |
| Eventos e vínculos | Preservados conforme fonte | O comportamento de desfazer diante de histórico durável precisa de revisão; a prévia recupera o estado anterior inteiro. |

## Requisitos verificáveis

- REQ-001-09 → US-001-01, US-001-02; US-001-PREV-01: AO carregar ou salvar, O SISTEMA DEVE distinguir carregamento, vazio, sucesso e falha, permitir nova tentativa e não perder silenciosamente entradas.
- REQ-001-PREV-01 → US-001-PREV-02: AO renomear, reordenar, mover, arquivar ou restaurar, O SISTEMA DEVE conservar identidades e dados aplicáveis e solicitar o recálculo dos escopos afetados às funcionalidades responsáveis.
- REQ-001-PREV-02 → US-001-PREV-02: AO disponibilizar desfazer, O SISTEMA DEVE informar sua disponibilidade temporária e restaurar o estado anterior da última alteração elegível, sem confundi-lo com restauração do arquivo ou backup.

## Critérios de aceite

- CA-001-13 → REQ-001-09: Dada falha ao mover ou salvar nome, quando a operação não for confirmada, então informar falha, preservar a entrada e impedir sucesso parcial; a nova tentativa usa o estado confirmado.
- CA-001-PREV-01 → REQ-001-09: Dada falha de leitura, quando abrir a área, então mostrar erro e tentar novamente, sem semear outro catálogo nem afirmar que não existem dados.
- CA-001-PREV-02 → REQ-001-PREV-01: Dados registros com marcações, links e vínculos, quando reorganizar sua localização, então manter os mesmos registros e validar o recálculo nas integrações de 002/003/004.
- CA-001-PREV-03 → REQ-001-PREV-02: Dada uma alteração recém-aplicada com Desfazer disponível, quando acioná-lo, então recuperar o estado anterior da última alteração; após a janela, não oferecer recuperação ilimitada.

## Fora de escopo

Implementar nesta spec autenticação, backup, banco, sincronização, motor completo de progresso, projetos consolidados ou planejamento diário.

## Decisões novas e pontos de revisão

Revisar a janela de desfazer e sua relação com histórico durável antes do planejamento. Não promover as limitações de armazenamento local a decisões de produto. Os testes executados anteriormente no protótipo não são evidência de integração de servidor ou dos aceites de recuperação do catálogo.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
