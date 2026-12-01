# Contextualização consolidada do Kaizen

Etapa 1 — contexto e mapa dos repositórios. Atualizado em 01/12/2026.

**Status: contextualização consolidada, com as 12 pendências resolvidas sob delegação do usuário.** As definições expressas e a origem dos complementos estão em [definições aprovadas e decisões delegadas](definicoes-aprovadas.md). As 15 respostas e os anexos permanecem preservados.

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
- Aulas em checklist, com descrição, fonte e links complementares.
- Indicadores e conclusão automática dos agrupamentos.
- Projetos de aulas e consolidados, com informações, orientações e links das entregas.
- Resumo diário simples, usando datas planejadas nos próprios itens e tarefas avulsas.
- Preservação dos registros entre acessos, histórico simples e arquivamento reversível.

A sequência de construção é organização/aulas, progresso/preservação, projetos e resumo diário. Organização e progresso formam o primeiro incremento utilizável; as demais partes completam a versão. Ver CTX-P01 em [decisões complementares](decisoes-complementares.md).

## Organização e estudo

Uma área possui tópicos; tópicos dentro de outros são subtópicos, com profundidade variável. Aulas podem existir em qualquer tópico. Isso permite representar Desenvolvimento Web → JavaScript → Fundamentos → Aulas, sem exigir que todos os assuntos tenham o mesmo número de níveis. Em 01/12/2026, o usuário escolheu mostrar disciplinas diretamente na área; disciplina é a apresentação de um tópico principal, sem criar um novo tipo de cadastro.

A ordem é editável e orientativa. “Continuar estudos” aponta para a primeira aula pendente nessa ordem; revisões e projetos pendentes também ficam acessíveis. O usuário pode estudar fora da ordem.

As aulas têm conclusão binária, manual e reversível, sem estado de início. “Terminar o Material” e “Revisar Conteúdo” são marcações independentes da conclusão. Orientações de estudo são opcionais. Título e tópico são o cadastro mínimo; as demais informações podem ser complementadas depois. Anotações pessoais continuam no caderno físico.

Níveis Básico, Intermediário e Avançado são informações do tópico, sem bloquear acesso. Regras completas: CTX-P04, CTX-P06 e CTX-P08 em [decisões complementares](decisoes-complementares.md).

## Projetos, progresso e histórico

O usuário controla a criação e as marcações dos projetos. Projetos de aulas podem abordar itens da mesma área; projetos consolidados reúnem as aulas do tópico de origem e de seus descendentes. Os critérios apenas orientam. Guardar links do repositório e do resultado publicado não é condição para concluir.

Aulas e projetos mantêm conclusões independentes. Tópicos e subtópicos são concluídos pelas aulas correspondentes, independentemente dos projetos. Áreas são concluídas quando todas as suas unidades ativas de estudo e prática estão concluídas.

Os indicadores mostram quantidades e percentuais de aulas e projetos, áreas concluídas e progresso geral por área. Cada aula e projeto tem o mesmo peso no cálculo geral. Tópicos aparecem como agrupamentos derivados, sem contar novamente as mesmas aulas. Escopos vazios não são concluídos automaticamente.

Alterar a organização preserva a identidade dos registros. Novos itens, arquivamentos, restaurações e reversões recalculam o progresso atual, mantendo o histórico. A primeira versão oferece arquivamento reversível em vez de exclusão definitiva.

Fontes principais: [regras de progresso](regras-de-progresso.md) e CTX-P09/CTX-P10 em [decisões complementares](decisoes-complementares.md).

## Uso diário

Definir uma data planejada na própria aula ou projeto, inclusive por “Planejar para hoje”, sem recriar registros ou vínculos diariamente. Tarefas avulsas cobrem ações que não são aulas ou projetos e não entram nos indicadores de aprendizado.

O resumo separa previstos para hoje, pendentes de dias anteriores e concluídos hoje, com acesso aos itens de origem. A primeira versão usa listas simples, sem calendário mensal, recorrência, horários ou pomodoro.

Fonte: CTX-P03 em [decisões complementares](decisoes-complementares.md).

## Conteúdo inicial e limites

Desenvolvimento Web recebe diretamente os 14 blocos do roadmap como disciplinas, com 169 aulas, e a disciplina de IA com seus seis grupos e 65 aulas, além de quatro projetos preparados. Não são preparados agrupamentos intermediários Frontend e Backend. A trilha inicial não duplica os exemplos sobrepostos da entrevista nem inventa uma ementa Backend.

Os itens começam pendentes. Base, Profissional e Especialização são mapeados para Básico, Intermediário e Avançado, com edição permitida. Fontes e títulos permanecem rastreáveis; links desconhecidos ficam vazios. Detalhes: [catálogo inicial](catalogo-inicial.md).

Ficam fora da primeira versão: colaboração, turmas, plataforma de cursos, hospedagem de materiais, certificações, correção automática, execução de projetos/agentes por IA, importação do Notion, migração automática de progresso, calendário avançado e app mobile. Referenciar cursos e materiais externos permanece permitido.

As tecnologias e instruções dos exercícios recebidos descrevem o aprendizado. Não definem a stack do Kaizen nem autorizam construir os exercícios.

## Acesso, fontes e continuidade

Conta pessoal privada, autenticação, recuperação de acesso, persistência confirmada e cópia recuperável dos registros são requisitos da versão. A solução técnica será definida no planejamento; não depende de cache de uma única sessão. Fonte: CTX-P12 em [decisões complementares](decisoes-complementares.md).

As specs oficiais estão em padroes-engenharia-software/metodos/modelos/spec-driven-development/spec-kaizen. O acervo anterior fica em legacy/spec-kaizen apenas como referência. Frontend e backend mantêm repositórios próprios: [mapa dos repositórios](mapa-repositorios.md).

As 12 pendências desta etapa estão [resolvidas e rastreadas](pendencias.md). O próximo trabalho é detalhar as funcionalidades a partir deste contexto e depois realizar seu planejamento técnico. Nenhum código de aplicação foi produzido nesta etapa.

[Voltar ao índice](README.md)
