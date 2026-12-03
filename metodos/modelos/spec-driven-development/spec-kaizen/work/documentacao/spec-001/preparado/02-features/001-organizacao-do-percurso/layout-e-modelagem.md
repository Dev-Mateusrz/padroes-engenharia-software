# SPEC 001 — proposta de layout e modelagem conceitual

**Estado: referência visual e registro de evolução, 01/12/2026.** Os requisitos e critérios de aceite atuais estão distribuídos nas categorias da [SPEC 001](spec.md). As seções abaixo preservam a cronologia das propostas e não substituem as categorias normativas. A modelagem é conceitual; não define tabelas, framework, endpoints ou arquitetura.

## Prévia ao passar o mouse — versão 4

A [versão 4 no Figma](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=29-3&autoplay-code-preview=29-3) acrescenta a pré-visualização solicitada ao passar o mouse sobre disciplinas, subtópicos e aulas, tanto em cards quanto nas linhas das listagens. É a proposta visual atual.

- A prévia rápida abre após 420 ms de permanência no bloco, sem navegar, escurecer a página ou mover o foco.
- Mostra contexto, caminho e contagens/conteúdo do agrupamento; nas aulas, mostra estado e fonte. O botão Ver prévia completa abre o painel lateral existente.
- O ponteiro pode entrar no painel para consultar ou usar seu botão. Ao sair do bloco e da prévia, o fechamento aguarda 230 ms; Escape fecha imediatamente.
- Passagens rápidas não abrem a prévia. Modais, menus e arraste suspendem o hover; toque não o aciona. O botão explícito de prévia permanece como alternativa para toque e teclado.
- Preferências, navegação, rolagem e redimensionamento removem uma prévia aberta para evitar conteúdo fora do contexto.

Validação em navegador com eventos reais de ponteiro: atraso de abertura, passagem rápida, saída/retorno, permanência sobre o painel, prévia completa, Escape, cards/linhas de disciplinas/subtópicos/aulas, suspensão em modal/arraste e alternativa por toque. Os casos passaram sem exceções de execução; a importação no mesmo arquivo do Figma foi confirmada.

## Evolução interativa no Figma — versão 3

A [versão 3 no Figma](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=23-3&autoplay-code-preview=23-3) atende aos cinco ajustes solicitados pelo usuário na rodada anterior. Permanece disponível no mesmo arquivo para comparação.

1. **Reorganização por arraste:** interação compartilhada entre cards, linhas e a lista provisória do modal Organizar. Inclui alça visível, indicação do alvo, arraste por mouse/toque, Escape para cancelar e alternativa por teclado com Alt + setas. A ordenação alfabética desabilita o arraste até retornar à ordem do percurso. Soltar um conteúdo em outro agrupamento válido na sidebar abre a confirmação de movimentação, com o destino preenchido; mover continua restrito à mesma área. No modal Organizar, arrastar altera apenas a sequência provisória até salvar.
2. **Criação e edição:** formulários com informações essenciais e contexto separados, indicação do local, campos opcionais e prévia ao vivo sem salvar automaticamente. O cadastro de aula permite explorar descrição, fonte, URL principal e materiais complementares, alinhados ao contexto compartilhado e relacionados ao detalhamento futuro da SPEC 002. URLs aceitam HTTP/HTTPS; dados inválidos não deixam uma edição aplicada parcialmente.
3. **Detalhes:** seções de contexto, aprendizado esperado, composição do ramo, caminho navegável, origem, posição, visibilidade ativa e histórico de arquivo/restauração. Estados sem informação convidam ao preenchimento sem simular conteúdo existente.
4. **Pré-visualizações:** painel lateral de consulta para áreas, disciplinas, subtópicos e aulas, sem sair da listagem. Permite percorrer o conteúdo direto, editar o registro ou abrir sua página. Nos formulários, a prévia das alterações é identificada como não salva.
5. **Blocos mais legíveis:** títulos e tipos destacados, posições explícitas, contagens separadas, ações de prévia visíveis, cards de aulas e linhas mais espaçadas. Exibição permite alternar densidade confortável/compacta e mostrar ou ocultar resumo, progresso, caminho e fonte. São preferências de apresentação; não arquivam nem removem registros do percurso.

Validação: regras de integridade e gravação atômica verificadas em execução; fluxos de regressão anteriores passaram. No Chrome headless foram exercitados arrastes reais de áreas, disciplinas, subtópicos e aulas; arraste por toque no modal; cancelamento; ordenação provisória/confirmada; teclado; movimentação pela sidebar; prévias; edição com materiais; preferências e tela estreita, sem exceções de execução. A importação da versão 3 foi confirmada e sua renderização foi conferida por captura do Figma. Isso não equivale a validar persistência, autenticação ou infraestrutura da aplicação real.

## Evolução interativa no Figma — versão 2

Atende ao pedido anterior do usuário de melhorar o fluxo com modais, caminhos, sidebar, páginas, filtros e edições. A [versão 2 no Figma](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=12-3&autoplay-code-preview=12-3) permanece como etapa anterior para comparação, assim como a primeira versão.

- Páginas de áreas, percurso da área, detalhes do tópico e arquivo, com caminhos navegáveis e retorno pelo navegador.
- Sidebar recolhível com áreas, disciplinas e expansão dos ramos; em telas estreitas, a navegação abre como painel sobreposto.
- Busca local e busca global por nome/caminho, filtros por nível e tipo, chips para remover filtros e alternância entre cards e lista.
- Ordenação alfabética altera somente a apresentação. O modal Organizar modifica a ordem real do percurso, com prévia e confirmação.
- Criação e edição de área/tópico em modais. O usuário pode cancelar, continuar uma edição pendente ou descartar explicitamente.
- Movimento em modal com busca de destinos válidos da mesma área e prévia do novo caminho.
- Arquivamento com resumo do ramo, restauração respeitando arquivos próprios dos filhos, histórico de arquivo/restauração e opção de desfazer a última alteração nesta prévia.
- Cadastro rápido e edição de título das aulas para explorar a organização; acompanhamento do estudo permanece relacionado à SPEC 002.

O protótipo usa os títulos reais das 234 aulas, 15 disciplinas, seis subtópicos de IA e as referências aos quatro projetos preparados. Todos começam pendentes. Os resumos de apresentação são textos demonstrativos coerentes com os títulos, sem adicionar ementas externas. As edições são guardadas no armazenamento local da prévia quando disponível; isso não comprova os requisitos de persistência e recuperação da aplicação real.

Os fluxos de busca, filtros, cards/lista, navegação, edição/descarte/desfazer, criação, movimento, arquivo/restauração, ordem e sidebar passaram por verificação em Chrome headless, em desktop e tela estreita. A importação no Figma foi confirmada; a captura atualizada da prévia remota ainda não estava disponível nesta rodada. A evolução visual não representa aprovação integral da spec.

As seções seguintes preservam a proposta conceitual e as composições exploradas inicialmente.

## Ideia central

Transformar o percurso em um espaço de estudo que também permita organização gradual. A entrada principal é a área; dentro dela, as disciplinas aparecem diretamente, conforme escolha do usuário nesta rodada. “Disciplina” é um tópico principal, e “subtópico” é um tópico que tem outro tópico como pai.

Uma disciplina não precisa ter subtópicos para receber aulas. Nível, resumo e aprendizado esperado podem ser preenchidos depois. O caminho explica a localização sem exigir números no título.

## Composição proposta: árvore e contexto

```text
KAIZEN                              Percurso • Arquivados
Área: Desenvolvimento Web           + Nova área
─────────────────────────────────────────────────────────
DISCIPLINAS                 DESENVOLVIMENTO WEB / TÓPICO
+ Nova disciplina           Nome do tópico        [Editar]
                            Nível opcional • estado derivado
1 Fundamentos Web           Resumo e aprendizado esperado
2 JavaScript e TypeScript
…                           AULAS DIRETAS
15 Inteligência Artificial  Acesso às aulas deste tópico
   Engenharia de Prompt
   Context Engineering      SUBTÓPICOS   [+ Novo subtópico]
   …                        Nome                 [Abrir]
                            [Mover] [Ordenar] [Arquivar]
```

O esquema é ilustrativo: o catálogo completo e sua ordem estão na [fonte principal](../../00-contexto/catalogo-inicial.md). As reticências não representam aulas ou tópicos a serem criados.

| Região | Conteúdo | Finalidade |
| --- | --- | --- |
| Navegação superior | Percurso e acesso ao arquivo | Tornar reversível a retirada de conteúdo sem encher a trilha de itens inativos. |
| Cabeçalho da área | Nome, troca de área quando houver várias, criação de área | Manter claro qual percurso está sendo reorganizado. |
| Navegação lateral | Disciplinas e ramos expansíveis na ordem atual | Localizar conteúdo e perceber a hierarquia. |
| Caminho | Área e ancestrais do tópico selecionado | Voltar ao contexto anterior e distinguir nomes semelhantes. |
| Cabeçalho do tópico | Nome, nível opcional e edição | Explicar o assunto sem obrigar metadados. |
| Conteúdo | Aulas diretas primeiro, subtópicos depois | Expressar a mesma ordem usada para continuar os estudos. |
| Ações estruturais | Criar, mover, ordenar, arquivar | Reorganizar preservando os registros. |

Não colocar um painel geral de métricas acima da trilha. Os indicadores necessários aparecem no contexto do item e seguirão 003. Não usar um botão manual “Concluir disciplina”. Projetos terão acesso pelo seu contexto em 004, sem virar uma etapa obrigatória entre aulas.

## Alternativa: navegação por níveis

Abrir a área mostra uma lista ordenada de disciplinas. Abrir uma disciplina substitui a lista pelo seu conteúdo, com caminho e retorno visíveis. Essa composição reduz a árvore permanentemente exposta e mantém as mesmas regras de cadastro, movimento e arquivo.

A árvore favorece visualizar ramos em um PC. A lista por níveis deixa o conteúdo selecionado ocupar mais espaço. As duas composições devem preservar acesso por teclado, níveis opcionais e profundidade variável. A escolha é visual e não muda o modelo.

## Formulários e ações

| Ação | Proposta de apresentação | Dados ou confirmação |
| --- | --- | --- |
| Nova área | Formulário curto | Nome obrigatório. |
| Nova disciplina | Formulário com área já identificada | Nome obrigatório; detalhes opcionais. |
| Novo subtópico | Mesmo formulário, mostrando pai e caminho | Nome obrigatório; detalhes opcionais. |
| Editar tópico | Painel ou formulário contextual | Nome, resumo, aprendizado esperado e nível opcional. |
| Mover | Seleção de destino por caminho | Somente destinos válidos da área; prévia de origem/destino e posição opcional. |
| Ordenar | Ações “Subir” e “Descer” | Posições de irmãos; primeira/última posições desabilitam a ação impossível. Arrastar pode complementar depois. |
| Arquivar | Confirmação contextual | Nome e ramo afetado; retirada dos indicadores ativos e possibilidade de restauração. |
| Restaurar | Ação no arquivo | Caminho de retorno e eventual ancestral que precisa ser restaurado. |

Preservar os dados do formulário diante de falha. Ao fechar uma edição com mudanças não salvas, oferecer continuar editando ou descartar. Após fechar uma ação, devolver o foco ao controle de origem ou ao item resultante. Não exigir confirmação extra para simples reordenação.

## Modelagem dos conceitos

```mermaid
flowchart TD
    Area[Área] -->|contém tópicos principais ordenados| Topico[Tópico]
    Topico -->|pode conter tópicos filhos ordenados| Topico
    Topico -->|contém aulas diretas ordenadas| Aula[Aula — SPEC 002]
    Topico -->|é origem de projetos| Projeto[Projeto — SPEC 004]
    Projeto -->|escopo Aulas: vínculos explícitos na mesma área| Aula
    Projeto -->|escopo Consolidado: abrange aulas do ramo| Topico
    Catalogo[Catálogo inicial] -.->|identifica origem dos registros preparados| Area
    Evento[Evento de arquivo ou restauração] -.->|refere-se ao alvo estável| Topico
    Evento -.->|também pode ter área como alvo| Area
```

O ciclo desenhado em Tópico representa a relação entre instâncias pai/filho, sem autorizar que um registro seja seu próprio ancestral. A origem de um projeto é sempre um tópico; a abrangência depende de seu escopo. O catálogo também rastreia a origem de tópicos, aulas e projetos preparados, omitidos no desenho para legibilidade.

| Conceito | Informações essenciais | Invariantes |
| --- | --- | --- |
| Área | Identidade, nome, ordem, arquivamento próprio | Raiz de um percurso. Pode estar vazia; pode ter várias disciplinas. |
| Tópico | Identidade, nome, pai, ordem, nível/resumo/aprendizado opcionais, arquivamento próprio | Exatamente um pai: uma área ou outro tópico. Um único caminho até a área; sem ciclos. |
| Disciplina | Nome de apresentação de tópico principal | Não é entidade ou camada adicional. |
| Subtópico | Nome de apresentação de tópico filho | Mesmas propriedades de tópico, em qualquer profundidade. |
| Aula | Identidade e tópico de associação; demais regras em 002 | Um único tópico. Sua conclusão não muda com o endereço na trilha. |
| Projeto | Identidade, tópico de origem e escopo; demais regras em 004 | Vínculos explícitos preservados; consolidados acompanham o ramo. |
| Origem do catálogo | Referência estável ao item original e fonte | Reconhecer itens mesmo após renomear, mover ou arquivar. Não confundir origem com identidade pessoal. |
| Evento de arquivo/restauração | Ação, alvo e data | Registrar ação no alvo e preservar eventos anteriores. Não exigir auditoria de toda edição. |

Estado derivado, caminho e numeração visual são informações calculadas a partir dos registros. Este documento não decide se esses dados serão armazenados ou calculados sob demanda.

## Efeitos das mudanças

| Mudança | O que muda | O que se preserva |
| --- | --- | --- |
| Renomear | Nome e caminho apresentado aos descendentes/vínculos | Identidade, ordem, conclusões e indicadores. |
| Reordenar | Posição, numeração e potencial próxima aula | Identidade, pai, vínculos, contagens e percentuais. |
| Mover tópico | Pai, caminho e escopos dos ancestrais/consolidados | Identidade e todo o ramo, marcações e vínculos explícitos. |
| Mover aula | Tópico, caminho e escopos derivados | Identidade, conclusão e vínculos explícitos. |
| Arquivar | Atividade efetiva do ramo e escopo dos indicadores | Registros, marcações, vínculos e histórico. |
| Restaurar | Visibilidade ativa quando não houver outro bloqueio; indicadores | Identidades e marcações anteriores, incluindo arquivos próprios de descendentes. |

**Ativo efetivo** significa não ter arquivamento próprio nem qualquer ancestral arquivado. “Arquivado por pertencer a um ramo” deve ser distinguível de “Arquivado individualmente”.

Exemplo: arquivar Engenharia de Prompt e depois arquivar Inteligência Artificial não deve transformar os dois em um único estado. Ao restaurar IA, Engenharia de Prompt continua arquivada. Os demais grupos que estavam ativos retornam com suas marcações.

## Escopo da demonstração visual

A primeira prévia usa uma amostra de oito aulas para explorar duas composições. A versão 2 no Figma usa os títulos completos do catálogo e os fluxos descritos no início deste documento. Ambas representam protótipos para discussão; a fonte principal da preparação continua sendo o catálogo inicial.

Os dados da demonstração são locais à prévia. Não há login, banco, garantia de persistência entre acessos, geração de aulas, cálculo integral de progresso ou integração entre frontend e backend. A demonstração serve para avaliar navegação e organização; os comportamentos exigidos do produto estão na spec.

## Pontos de revisão

- Preferir árvore persistente ou navegação por níveis para o uso no PC.
- Avaliar clareza dos termos “disciplina”, “tópico” e “subtópico” na interface.
- Revisar as propostas D-001-02 a D-001-06 na spec, especialmente restauração de filhos arquivados individualmente.
- Depois da revisão funcional e visual, iniciar o planejamento técnico no documento próprio.

[Voltar à spec](spec.md)
