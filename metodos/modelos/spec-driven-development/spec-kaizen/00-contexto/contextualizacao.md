# Contextualização consolidada do Kaizen

Etapa 1 — contexto e mapa dos repositórios. Base consolidada em 30/11/2026; alinhada ao protótipo em 13/12/2026.

**Status: contextualização consolidada, com as 12 pendências resolvidas sob delegação do usuário.** As definições expressas e a origem dos complementos estão em [definições aprovadas e decisões delegadas](definicoes-aprovadas.md). As 15 respostas e os anexos permanecem preservados.

A [revisão do protótipo](revisao-prototipo-2026-12-13.md) registra os ajustes posteriores solicitados e sua cobertura. As [seis specs](../02-features/README.md) distinguem o fluxo atual dos comportamentos previstos, sem declarar uma implementação definitiva.

## Propósito e usuário

Organizar o aprendizado contínuo e acompanhar estudo e aplicação prática. O usuário inicial é o próprio proponente, com foco profissional em Desenvolvimento Web e acesso pelo PC.

A primeira versão é uma aplicação web privada para uso pessoal. Mobile e funcionalidades específicas de áreas acadêmicas e cursos técnicos ficam para evoluções futuras.

## Problema e resultado esperado

O usuário organizava os estudos no Notion com tarefas no calendário e um acervo separado de aulas e tópicos. Precisava cadastrar conteúdos, vinculá-los repetidamente às tarefas e manter o progresso manualmente. Relata preparação de quase uma hora, reduzindo o tempo disponível para estudar.

O Kaizen deve permitir retomar a trilha, localizar o próximo estudo, registrar o avanço e reorganizar o percurso preservando o que já foi feito. O acompanhamento de projetos completa a visão da prática. O valor será avaliado pela redução percebida do esforço e pela confiabilidade dos registros, sem presumir um ganho de tempo já medido.

Fontes: [resposta 1](respostas/01-organizacao-atual.md), [resposta 2](respostas/02-dificuldades-e-anotacoes.md) e CTX-P02 em [decisões complementares](decisoes-complementares.md).

## Primeira versão e prioridade

A prioridade é **o sistema de progressão e a criação de áreas, tópicos, subtópicos e aulas**.

A primeira versão completa inclui:

- Trilha de Desenvolvimento Web pré-preparada e organização editável.
- Aulas em checklist com cadastro simplificado de título/localização. Descrição, fonte, materiais e marcações continuam preservados e previstos, mas sem fluxo completo de edição no protótipo atual.
- Indicadores e conclusão automática dos agrupamentos.
- Projetos de aulas e consolidados, com informações, orientações e links das entregas.
- Resumo diário simples, usando datas planejadas nos próprios itens e tarefas avulsas.
- Preservação dos registros entre acessos, histórico simples, arquivamento e lixeira de áreas; exclusão definitiva apenas após confirmação própria na lixeira.

A sequência de construção é organização/aulas, progresso/preservação, projetos e resumo diário. Organização e progresso formam o primeiro incremento utilizável; as demais partes completam a versão. Ver CTX-P01 em [decisões complementares](decisoes-complementares.md).

## Organização e estudo

Uma área possui tópicos; tópicos dentro de outros são subtópicos, com profundidade variável. Aulas podem existir em qualquer tópico. Isso permite representar Desenvolvimento Web → Backend → JavaScript → Fundamentos → Aulas, sem exigir que todos os assuntos tenham o mesmo número de níveis.

A sequência é orientativa. O protótipo permite reordenar aulas dentro do tema e mover temas/aulas na mesma área; não apresenta ordenação manual de áreas nem controles próprios de reordenação de temas. A prévia de área retoma pendências da disciplina da última aula registrada ou da próxima disciplina pendente. Revisões e projetos pendentes continuam previstos, sem fluxo completo demonstrado. O usuário pode estudar fora da ordem.

As aulas têm conclusão binária, manual e reversível, sem estado de início. “Terminar o Material” e “Revisar Conteúdo” são marcações independentes da conclusão. Orientações de estudo são opcionais. Título e tópico são o cadastro mínimo; as demais informações podem ser complementadas depois. Anotações pessoais continuam no caderno físico.

Níveis Básico, Intermediário e Avançado são informações do tópico, sem bloquear acesso. Regras completas: CTX-P04, CTX-P06 e CTX-P08 em [decisões complementares](decisoes-complementares.md).

## Projetos, progresso e histórico

O usuário controla a criação e as marcações dos projetos. Projetos de aulas podem abordar itens da mesma área; projetos consolidados reúnem as aulas do tópico de origem e de seus descendentes. Os critérios apenas orientam. Guardar links do repositório e do resultado publicado não é condição para concluir.

Aulas e projetos mantêm conclusões independentes. Tópicos e subtópicos são concluídos pelas aulas correspondentes, independentemente dos projetos. Áreas são concluídas quando todas as suas unidades ativas de estudo e prática estão concluídas.

Os indicadores pretendidos mostram aulas, projetos, áreas concluídas e geral por área, com peso igual para aulas/projetos no geral e sem contar temas novamente. No protótipo atual, cards/tabela exibem somente progresso de estudo pelas aulas; isso não é o indicador geral completo. Escopos vazios não são concluídos automaticamente.

Alterar a organização preserva identidades e marcações. Arquivamento, envio à lixeira e restauração de áreas mantêm os registros. A exclusão definitiva pela lixeira remove o ramo e seus eventos, sem Desfazer; essa decisão posterior substitui o limite inicial de somente arquivamento para áreas.

Fontes principais: [regras de progresso](regras-de-progresso.md) e CTX-P09/CTX-P10 em [decisões complementares](decisoes-complementares.md).

## Uso diário

Definir uma data planejada na própria aula ou projeto, inclusive por “Planejar para hoje”, sem recriar registros ou vínculos diariamente. Tarefas avulsas cobrem ações que não são aulas ou projetos e não entram nos indicadores de aprendizado.

O resumo separa previstos para hoje, pendentes de dias anteriores e concluídos hoje, com acesso aos itens de origem. A primeira versão usa listas simples, sem calendário mensal, recorrência, horários ou pomodoro.

Fonte: CTX-P03 em [decisões complementares](decisoes-complementares.md).

## Conteúdo inicial e limites

Na referência atual, Desenvolvimento Web recebe diretamente os 14 temas e 169 aulas da fonte e o tema 15 de IA com seis subtópicos e 65 aulas: 21 agrupamentos e 234 aulas. Quatro projetos são registros demonstrativos. O catálogo não cria pais obrigatórios Frontend/Backend; a hierarquia variável permite ao usuário organizar outros agrupamentos sem duplicar a massa inicial.

Os itens começam pendentes. Base, Profissional e Especialização são mapeados para Básico, Intermediário e Avançado, com edição permitida. Fontes e títulos permanecem rastreáveis; links desconhecidos ficam vazios. Detalhes: [catálogo inicial](catalogo-inicial.md).

Ficam fora da primeira versão: colaboração, turmas, plataforma de cursos, hospedagem de materiais, certificações, correção automática, execução de projetos/agentes por IA, importação do Notion, migração automática de progresso, calendário avançado e app mobile. Referenciar cursos e materiais externos permanece permitido.

As tecnologias e instruções dos exercícios recebidos descrevem o aprendizado. Não definem a stack do Kaizen nem autorizam construir os exercícios.

## Acesso, fontes e continuidade

Conta pessoal privada, autenticação, recuperação de acesso, persistência confirmada e cópia recuperável dos registros são requisitos da versão. A solução técnica será definida no planejamento; não depende de cache de uma única sessão. Fonte: CTX-P12 em [decisões complementares](decisoes-complementares.md).

As specs oficiais estão em padroes-engenharia-software/metodos/modelos/spec-driven-development/spec-kaizen. O acervo anterior fica em legacy/spec-kaizen apenas como referência. Frontend e backend mantêm repositórios próprios: [mapa dos repositórios](mapa-repositorios.md).

As 12 pendências originais estão [resolvidas e rastreadas](pendencias.md). Os ajustes posteriores e limites de cobertura estão na [revisão do protótipo](revisao-prototipo-2026-12-13.md). As specs foram atualizadas para revisão; o planejamento técnico e a implementação definitiva continuam em etapas próprias.

[Voltar ao índice](README.md)
