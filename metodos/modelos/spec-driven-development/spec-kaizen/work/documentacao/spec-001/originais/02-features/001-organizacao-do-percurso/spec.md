# SPEC 001 — Organização do percurso

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional. Criada em 01/12/2026.
- Fontes: [contextualização](../../00-contexto/contextualizacao.md), CTX-P04/P06/P10/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md), [regras de progresso](../../00-contexto/regras-de-progresso.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md).
- Decisão expressa nesta rodada: mostrar disciplinas diretamente na área. Registrada na fonte principal do catálogo; não constitui aprovação dos demais detalhamentos abaixo.
- Material de discussão: [proposta de layout e modelagem conceitual](layout-e-modelagem.md). Não representa design técnico aprovado.
- Relações: 002 detalhará aulas e “Continuar estudos”; 003, indicadores; 004, projetos; 006, acesso e recuperação dos dados. Referências ao [mapa](../README.md) indicam funcionalidades ainda planejadas.

## Objetivo e resultado esperado

Permitir montar e reorganizar uma trilha de aprendizado sem refazer cadastros ou perder o que já foi estudado. Ao entrar em Desenvolvimento Web, o usuário identifica suas disciplinas, percorre os agrupamentos e encontra seus conteúdos no caminho atual.

O percurso deve começar com os dados reais preparados e continuar editável. Organizar não exige preencher um programa inteiro antes de estudar.

## Escopo e limites

- Criar, consultar, renomear e reordenar áreas e tópicos; editar informações opcionais dos tópicos.
- Usar tópicos principais como disciplinas e tópicos internos como subtópicos, com profundidade variável.
- Navegar pelo caminho completo e diferenciar aulas diretas de subtópicos.
- Mover tópicos e aulas dentro da mesma área, preservando identidade e vínculos.
- Arquivar e restaurar áreas e ramos, incluindo os efeitos sobre visibilidade, próximos estudos e indicadores.
- Disponibilizar a trilha inicial conforme o catálogo, sem duplicar ou sobrescrever personalizações.

Não há conclusão manual de agrupamentos. Seus estados são derivados pela fonte central de progresso. A edição de aulas e projetos pertence às specs próprias; esta spec define as garantias estruturais que essas operações devem respeitar.

## Histórias do usuário

- US-001-01: Como usuário, quero encontrar disciplinas e subtópicos pelo seu caminho para localizar o conteúdo sem refazer vínculos.
- US-001-02: Como usuário, quero cadastrar um agrupamento apenas com o nome e complementar os detalhes depois para começar rapidamente.
- US-001-03: Como usuário, quero ajustar ordem e posição sem perder marcações para adaptar a trilha ao meu aprendizado.
- US-001-04: Como usuário, quero retirar um ramo da trilha e recuperá-lo depois para reorganizar o escopo sem apagar registros.
- US-001-05: Como usuário, quero começar com o material que forneci para evitar repetir a preparação manual do percurso.

## Fluxos e comportamentos

### Consultar a área e navegar

1. O usuário acessa a lista de áreas ativas, ordenada conforme sua preferência.
2. Ao abrir uma área, encontra seus tópicos principais, apresentados como disciplinas.
3. Ao selecionar um tópico, consulta caminho, nome, informações opcionais, aulas diretas e subtópicos. Pode voltar a qualquer ancestral.
4. Um tópico pode conter simultaneamente aulas diretas e filhos. A apresentação mantém os dois conjuntos identificados, evitando sugerir que aulas diretas pertencem a um subtópico.
5. A ordem de percurso é: tópicos principais em sequência; em cada tópico, aulas diretas em sequência e depois subtópicos, aplicando a mesma regra recursivamente. A posição de projetos não altera essa sequência.

“Continuar estudos” será detalhado em 002, respeitando essa ordem e desconsiderando ramos arquivados. Se não houver aula pendente, não apontar uma aula concluída ou inventar uma pendência. Projetos pendentes continuam independentes.

### Criar e editar

1. Criar área exige nome; criar tópico exige nome e pai ativo, que pode ser área ou tópico.
2. “Nova disciplina” cria um tópico diretamente na área. “Novo subtópico” cria o mesmo tipo de registro dentro do tópico selecionado.
3. Cadastro rápido não exige nível, resumo, aprendizado esperado, aulas ou projetos.
4. Novos agrupamentos entram no fim da lista de irmãos, conforme proposta D-001-02. O usuário pode reordenar depois.
5. Editar nome ou informações preserva a identidade. O caminho apresentado nos registros vinculados passa a refletir o nome atual.
6. Não pedir ao usuário para escolher Pendente/Fazendo/Concluído. Um agrupamento vazio aparece como “Sem aulas” ou “Sem conteúdo”, conforme o escopo, seguindo as regras centrais.

### Reordenar

Reordenar altera somente a posição entre irmãos. Áreas têm ordem própria; tópicos irmãos têm outra; aulas diretas de cada tópico têm outra. Não há uma lista mista que intercale aulas e subtópicos. A numeração visível acompanha a posição atual e não integra o título ou a identidade.

A sequência orienta o estudo e não bloqueia o acesso a outro conteúdo. Reordenar não altera contagens, marcações ou percentuais; pode alterar a próxima aula indicada.

### Mover

1. O usuário seleciona o registro e um destino ativo da mesma área, identificado pelo caminho completo.
2. Para tópicos, o destino é a área ou outro tópico; para aulas, é um tópico. Mover para a área transforma um subtópico em principal sem mudar seu tipo ou identidade.
3. O sistema impede mover um tópico para si, para seus descendentes ou para outra área. Não permite mover aulas diretamente para uma área.
4. A prévia mostra origem, destino e que o ramo acompanha o tópico. A escolha de posição no destino é opcional; sem escolha, usar o fim da sequência.
5. Após confirmação e salvamento, atualizar caminho e ordenação como uma única alteração observável. Não deixar um ramo parcialmente movido.
6. Marcações, datas, links e vínculos explícitos acompanham os registros. Recalcular ancestrais de origem/destino e abrangência dos projetos consolidados; não alterar a conclusão desses projetos.

Movimentação de registro arquivado exige restauração prévia, conforme proposta D-001-03. A escolha do pai deve continuar distinguindo destinos mesmo quando seus nomes coincidem.

### Arquivar

1. O usuário solicita arquivar uma área ou tópico ativo.
2. Antes de confirmar, a interface identifica o ramo e informa que seus conteúdos sairão das visões e indicadores ativos, mantendo dados e marcações. Não usar linguagem de exclusão definitiva.
3. Arquivar um tópico retira seu ramo ativo, inclusive aulas e projetos de origem no ramo. Projetos externos com vínculos explícitos a aulas do ramo mantêm os vínculos; a apresentação do estado dessas aulas será detalhada em 004.
4. Arquivar uma área retira toda a área do percurso ativo. A ação não elimina os registros nem seus eventos anteriores.
5. Registrar evento de arquivamento no item alvo, com data e origem. Descendentes ficam inativos por herança; não simular um evento manual independente em cada um.
6. Recalcular o escopo ativo pela fonte central e atualizar a próxima aula. Se a seleção atual saiu do percurso, voltar ao ancestral ativo mais próximo ou à lista de áreas.

Arquivamentos individuais preexistentes dentro do ramo continuam preservados; o arquivamento de um pai não apaga esses estados.

### Consultar arquivo e restaurar

1. O arquivo permite localizar áreas e tópicos arquivados, visualizar o caminho e distinguir arquivamento próprio de inatividade herdada.
2. Restaurar um pai retira seu arquivamento próprio e reativa descendentes que não tenham outro bloqueio de arquivamento. Um filho já arquivado individualmente permanece assim.
3. Se houver ancestral arquivado, informar qual é e oferecer acesso a ele. Não apresentar o filho como ativo nem restaurar ancestrais silenciosamente.
4. Restauração preserva identidades, marcações, links, datas e vínculos. O ramo volta ao pai original e à posição anterior; se a posição não puder ser recuperada de forma inequívoca, entra ao fim da lista, conforme proposta D-001-04.
5. Registrar evento de restauração no alvo e recalcular o escopo ativo. Uma queda de percentual após restaurar pendências não desfaz conclusões registradas.

### Disponibilizar a trilha inicial

A preparação segue exclusivamente o [catálogo inicial](../../00-contexto/catalogo-inicial.md): Desenvolvimento Web, 15 disciplinas diretamente na área, seis subtópicos em IA, 234 aulas e quatro projetos preparados. Não reproduzir aqui a ementa inteira.

Todos os itens começam pendentes, sem datas planejadas ou conclusões importadas. Links desconhecidos permanecem vazios. O catálogo identifica as fontes e os títulos originais.

Repetir a preparação não duplica registros, não restaura os que foram arquivados pelo usuário, não muda sua organização e não sobrescreve nomes, marcações ou outros campos editados. Conteúdo inicial não é um modo protegido: o usuário pode reorganizá-lo.

Se a preparação falhar, indicar que não terminou e permitir nova tentativa segura. Não apresentar uma trilha parcial como catálogo integralmente preparado. O mecanismo técnico de repetição, recuperação e identificação da origem será definido no planejamento.

### Estados de interação e falhas

| Situação | Resultado observável |
| --- | --- |
| Carregamento | Indicar carregamento, sem apresentar ausência de dados como estado vazio confirmado. |
| Nenhuma área ativa | Oferecer criar área e acessar arquivo quando houver registros arquivados. Não reaplicar catálogo automaticamente por estar vazio. |
| Área sem tópicos | Informar ausência de disciplinas e oferecer criar uma. |
| Tópico sem aulas nem filhos | Informar que está vazio, com acesso às ações de cadastro pertinentes. |
| Salvando | Identificar a operação em andamento e evitar confirmação duplicada. |
| Sucesso | Atualizar a visão e confirmar que a alteração foi salva. |
| Nome inválido | Manter o formulário preenchido e indicar o campo que requer ajuste. |
| Destino inválido/inativo | Explicar a restrição e permitir escolher outro destino, sem movimento parcial. |
| Falha de leitura | Oferecer tentar novamente sem afirmar que os registros não existem. |
| Falha de gravação | Preservar a entrada para tentativa; manter ou recuperar o estado anterior confirmado. Nunca apresentar sucesso falso. |
| Cancelamento | Manter o estado previamente confirmado e retornar ao contexto de origem. |

## Informações e validações

| Informação | Preenchimento | Regra de negócio |
| --- | --- | --- |
| Identidade de área/tópico | Mantida pelo sistema | Estável, independente de nome, pai, caminho e número visual. |
| Nome de área/tópico | Obrigatório | Não vazio após remover espaços nas extremidades. Nomes repetidos são permitidos na proposta; diferenciar pela posição e pelo caminho. |
| Pai do tópico | Obrigatório | Exatamente um: área ou tópico. Mesma área, sem ciclos. |
| Ordem | Mantida pelo sistema/editável | Sequência explícita entre irmãos do mesmo conjunto; sem empates visíveis. |
| Resumo do tópico | Opcional | Texto de apresentação; não é anotação pessoal de estudo. |
| Aprendizado esperado | Opcional | Orientação textual, sem condição de conclusão. |
| Nível do tópico | Opcional | Básico, Intermediário ou Avançado; ausência permitida; sem bloqueios. |
| Arquivamento próprio | Mantido por ação explícita | Distinguir de inatividade por ancestral; conservar para restauração coerente. |
| Origem no catálogo | Quando preparado | Rastrear o material original e reconhecer o mesmo item em novas tentativas. Não usar só título ou caminho como identidade. |
| Estado e indicadores | Derivados | Fonte principal nas regras centrais; não editáveis neste cadastro. |

Não são definidos limites técnicos de tamanho, estrutura de tabelas, endpoints ou mecanismo de ordenação nesta etapa.

## Requisitos verificáveis

- REQ-001-01 → US-001-01: AO abrir a trilha, O SISTEMA DEVE mostrar disciplinas diretamente na área e permitir navegar por ancestrais e descendentes com o caminho atual identificável.
- REQ-001-02 → US-001-02: AO cadastrar área ou tópico com os dados mínimos válidos, O SISTEMA DEVE salvar sem exigir conteúdo ou metadados opcionais, admitindo aulas e filhos no mesmo tópico.
- REQ-001-03 → US-001-03: AO reordenar, O SISTEMA DEVE atualizar sequência e numeração visual preservando identidade, dados e indicadores; o percurso deve visitar aulas diretas antes dos filhos.
- REQ-001-04 → US-001-03: AO mover um tópico ou aula para destino válido da mesma área, O SISTEMA DEVE preservar dados e vínculos, atualizar caminhos e recalcular escopos afetados sem alterar conclusões manuais.
- REQ-001-05 → US-001-03: AO receber destino cíclico, arquivado, incompatível ou de outra área, O SISTEMA DEVE recusar a alteração inteira com motivo compreensível.
- REQ-001-06 → US-001-04: AO arquivar agrupamento, O SISTEMA DEVE retirar o ramo das visões e indicadores ativos e preservar dados, vínculos, estados anteriores de arquivo e evento da ação.
- REQ-001-07 → US-001-04: AO restaurar agrupamento, O SISTEMA DEVE respeitar os arquivamentos próprios e de ancestrais, preservando marcações e recalculando o escopo ativo.
- REQ-001-08 → US-001-05: AO preparar ou repetir a trilha inicial, O SISTEMA DEVE seguir o catálogo vigente sem duplicar, sobrescrever personalizações ou reativar itens arquivados.
- REQ-001-09 → US-001-01/02: AO carregar ou salvar, O SISTEMA DEVE distinguir carregamento, vazio, sucesso e falha, permitir nova tentativa e não perder silenciosamente entradas.
- REQ-001-10 → US-001-01/03: AO renomear ou reorganizar, O SISTEMA DEVE atualizar os caminhos sem editar o título das aulas/projetos, nem transformar posições em identidades.

## Critérios de aceite

- CA-001-01 → REQ-001-01/08: Dada a preparação concluída, ao abrir Desenvolvimento Web, aparecem 15 disciplinas diretamente na área, seis filhos em IA e os totais de 234 aulas e quatro projetos, conforme o catálogo.
- CA-001-02 → REQ-001-02: Dado um tópico válido, ao cadastrar “Fundamentos” sem nível ou resumo, o registro é salvo e pode receber aulas e subtópicos. “   ” é recusado como nome.
- CA-001-03 → REQ-001-03: Dado um tópico com duas aulas diretas e dois filhos, ao percorrer a sequência, as duas aulas diretas antecedem as aulas dos filhos; trocar a ordem dos filhos muda apenas essa sequência.
- CA-001-04 → REQ-001-03/10: Dados dois irmãos e uma aula concluída, ao trocar sua ordem e renomear o pai, mudam numeração e caminho, mantendo identidades, conclusão e percentuais.
- CA-001-05 → REQ-001-04: Dado um subtópico com aulas concluídas e projetos, ao movê-lo para outro pai da mesma área, o ramo acompanha o registro, mantendo marcações; os ancestrais refletem os novos escopos.
- CA-001-06 → REQ-001-04: Dada uma aula vinculada explicitamente a um projeto e abrangida por um consolidado de origem, ao movê-la para outro ramo da mesma área, o vínculo explícito permanece e o consolidado atualiza sua abrangência sem mudar sua conclusão.
- CA-001-07 → REQ-001-05: Dado A → B → C, tentar mover A para C, A para si mesmo ou C para outra área é recusado sem alterar qualquer pai ou ordem.
- CA-001-08 → REQ-001-06: Dado um ramo com aulas e projetos, ao arquivá-lo, suas unidades deixam os indicadores ativos; dados e evento continuam acessíveis no arquivo.
- CA-001-09 → REQ-001-07: Dado B arquivado individualmente e seu pai A arquivado depois, ao restaurar A, B permanece arquivado; um irmão ativo antes do arquivamento de A volta com suas marcações.
- CA-001-10 → REQ-001-07: Dado A arquivado, ao pedir restauração de um descendente, o sistema identifica A e não informa que o descendente está ativo antes de remover o bloqueio ancestral.
- CA-001-11 → REQ-001-08: Dado o catálogo preparado com um tópico renomeado, uma aula concluída e outro ramo arquivado, ao repetir a preparação, não há duplicação nem perda dessas alterações.
- CA-001-12 → REQ-001-08/09: Dada interrupção da preparação, ao tentar novamente, concluir sem duplicar os itens já criados nem apresentar o estado parcial como sucesso completo.
- CA-001-13 → REQ-001-09: Dada falha ao mover ou salvar nome, informar falha, preservar a entrada e não confirmar mudança parcial; uma nova tentativa usa o estado confirmado.
- CA-001-14 → REQ-001-02/06/07: Dada área vazia ou cujo último ramo foi arquivado, mostrar estado vazio sem conclusão automática nem nova preparação automática; permitir restaurar o ramo existente.

## Fora de escopo

Movimentação entre áreas; múltiplos pais; árvore de profundidade fixa; exclusão definitiva; edição em lote; importação do Notion; geração de ementa por IA; execução de projetos; bloqueio por nível; cadastro de cursos hospedados; calendário; auditoria de toda edição; stack, banco, contratos e tarefas técnicas.

Checklist das aulas, marcações de revisão e continuidade de estudo serão detalhados em 002. Fórmulas permanecem na fonte central usada por 003. O protótipo de discussão não comprova persistência, autenticação ou preparação real do catálogo.

## Decisões novas e pontos de revisão

| ID | Origem/estado | Detalhamento e justificativa |
| --- | --- | --- |
| D-001-01 | Usuário, definido em 01/12/2026 | Disciplinas diretamente na área, sem Frontend/Backend na preparação inicial. Fonte principal: catálogo inicial. |
| D-001-02 | Proposta para revisão | Cadastros e movimentos sem posição explícita entram ao fim; nomes repetidos são permitidos para não bloquear reorganizações. |
| D-001-03 | Proposta para revisão | Registro arquivado é consultável, mas exige restauração antes de edição estrutural; destino precisa estar ativo. Reduz ambiguidade sobre o escopo. |
| D-001-04 | Proposta para revisão | Restaurar preserva posição anterior quando recuperável; senão, insere ao fim. Arquivamentos próprios dos filhos sobrevivem ao ciclo do pai. |
| D-001-05 | Proposta para revisão | Confirmar arquivamento e mostrar origem/destino antes de mover; ações de ordenação também devem funcionar por teclado, sem depender de arrastar. |
| D-001-06 | Proposta para revisão | Permitir manter níveis em branco e apresentar aulas diretas antes dos subtópicos, em grupos separados coerentes com a regra central de percurso. |

O layout oferece duas composições da mesma regra: árvore persistente e navegação por níveis. A composição final e os detalhamentos propostos ainda precisam de revisão. Não há aprovação implícita de requisito novo pela simples geração desta spec.

## Condição para iniciar o planejamento

Revisar esta spec, os casos de arquivamento/restauração e a composição visual; resolver ou aceitar explicitamente os detalhamentos novos; registrar o resultado da revisão. Depois, elaborar design.md com solução técnica. Não há stack, plano técnico ou implementação de aplicação nesta entrega.

[Voltar ao mapa de funcionalidades](../README.md)
