# Decisões complementares de contexto

Definidas em 30/11/2026 pelo assistente, por delegação explícita do usuário: “Vou deixar você concluir essas pendencias de forma lógica com a contextualização que dei”.

Estas escolhas completam as respostas 1 a 15 sem atribuí-las ao relato original. Valem como decisões atuais do produto dentro da autorização recebida. Não são um plano técnico nem uma autorização para implementar. Os IDs preservam a rastreabilidade do [mapa de pendências](pendencias.md).

Em 13/12/2026, o usuário solicitou atualizar as specs a partir do protótipo. Os ajustes posteriores estão identificados em [RP-01 a RP-10](revisao-prototipo-2026-12-13.md) e nas [specs](../02-features/README.md). Os requisitos previstos abaixo não devem ser apresentados como fluxos já demonstrados; as regras de arquivo, organização e catálogo foram alinhadas à referência atual.

## CTX-P01 — primeira versão e ordem de construção

Uma primeira versão para uso pessoal no PC, focada em Desenvolvimento Web, inclui a trilha preparada, manutenção da organização, checklist das aulas, indicadores, projetos e resumo diário simples.

Ordem funcional: **organização e aulas → progresso e preservação dos registros → projetos → resumo diário**. O primeiro incremento utilizável reúne as duas primeiras partes; a primeira versão completa inclui as quatro. Essa ordem atende à prioridade da resposta 15 e preserva o escopo das respostas anteriores.

Mobile, áreas acadêmicas, cursos técnicos e recursos colaborativos permanecem para evoluções futuras. Criar outras áreas é permitido no cadastro, sem fornecer trilhas acadêmicas ou funcionalidades específicas para esses públicos na primeira versão.

## CTX-P02 — valor esperado no uso

Considerar o núcleo útil quando o usuário conseguir retomar a trilha, encontrar a próxima aula pendente e registrar seu avanço sem recriar tarefas ou vínculos; criar e reorganizar conteúdos preservando as conclusões; e reabrir a aplicação encontrando os registros anteriores.

Após algumas semanas, avaliar se houve redução percebida do tempo de preparação em comparação ao fluxo anterior, se os indicadores refletem os registros e se o usuário consegue localizar pendências de estudo e prática. São critérios de avaliação do uso, não resultados já medidos nem uma promessa de tempo economizado.

## CTX-P03 — resumo diário

- Aulas e projetos podem receber uma data planejada opcional e uma ação “Planejar para hoje”, diretamente no registro ou na trilha. Planejar não duplica o item nem cria um vínculo adicional com uma tarefa.
- Uma tarefa avulsa é um lembrete de ação com título, data planejada opcional e conclusão manual reversível. Não substitui a aula ou o projeto e não entra nos indicadores de aprendizado.
- Mostrar separadamente **previstos para hoje**, **pendentes de dias anteriores** e **concluídos hoje**, identificando aulas, projetos e tarefas e mantendo o acesso ao registro de origem.
- Concluídos hoje são os itens atualmente concluídos cuja última conclusão ativa foi registrada no dia. Usar o dia local do usuário; desmarcar retira o item dessa lista sem apagar o histórico.
- Replanejar altera a data do mesmo registro. Sem data, o item continua na trilha ou lista correspondente, acessível para planejamento.
- Entregar listas diárias simples; calendário mensal, recorrências, horários, pomodoro, notificações e integrações de agenda ficam fora da primeira versão.

Justificativa: oferecer visão do dia sem reproduzir a manutenção repetitiva de relacionamentos que causava o problema no Notion.

## CTX-P04 — escolha do próximo estudo

Oferecer continuidade na sequência atual da área. Na referência de 13/12/2026, a prévia retoma as aulas pendentes da disciplina associada à última aula acessível registrada; sem pendências nela ou sem visita registrada, usa a próxima disciplina pendente na sequência. Respeitar a ordem dos temas e, em cada tema, visitar primeiro aulas diretas e depois filhos em ordem. O rastreamento de novas visitas ainda precisa de integração, conforme a SPEC-002.

Também permitir consultar as aulas marcadas para revisão e os projetos pendentes, com acesso ao contexto de origem. O usuário pode escolher outro item e estudar fora da ordem. As orientações não bloqueiam acesso nem conclusão e não exigem recomendação por IA, pesquisa ou importação de roadmaps.

## CTX-P05 — significado de cursos fora do escopo

O Kaizen acompanha um percurso pessoal. Aulas podem referenciar cursos, vídeos, PDFs e documentação externos. Ficam fora desta versão a criação, venda, hospedagem e reprodução de cursos, gestão de turmas, matrículas, professores e certificações.

O conteúdo externo permanece em sua fonte; cadastrar e abrir seus links atende à necessidade descrita. Não haverá upload ou armazenamento dos materiais de estudo nesta versão.

## CTX-P06 — organização do percurso

- **Área** agrupa uma trilha pessoal. Seus elementos são **tópicos**; um tópico dentro de outro é um **subtópico**. “Principal”, “pai” e “filho” descrevem sua posição, sem criar tipos de cadastro diferentes.
- Permitir profundidade variável e tópicos com aulas diretas e/ou subtópicos. Cada tópico tem um único pai, que é uma área ou outro tópico. Não permitir ciclos nem mover um tópico para dentro de um descendente.
- Cada aula pertence a um único tópico. Projetos são associados a um tópico. O caminho completo identifica a origem na trilha e na seção de projetos.
- O usuário pode criar e renomear elementos e mover temas/aulas na mesma área. A interface atual permite reordenação de aulas dentro do tema, mas não ordenação manual de áreas ou controles próprios de reordenação de temas. A sequência existente é preservada; mover coloca o registro no fim do destino sem alterar sua identidade. Não restaurar o arraste de áreas removido.
- Tópicos de qualquer profundidade podem ter resumo, aprendizado esperado e nível. Os níveis Básico, Intermediário e Avançado são informativos; não são fases obrigatórias nem condições de acesso.
- O estado Pendente/Fazendo/Concluído dos tópicos é derivado das aulas, conforme as [regras de progresso](regras-de-progresso.md). Isso não cria estado de início nas aulas.

Justificativa: representar os exemplos recebidos sem exigir o mesmo número de camadas para todos os assuntos.

## CTX-P07 — indicadores e conclusão

Fórmulas, escopos, estados, casos vazios e exemplos estão definidos em [regras de progresso](regras-de-progresso.md), fonte principal desta decisão.

## CTX-P08 — informações e marcações das aulas

Alinhamento ao protótipo atual: o modal de aula expõe apenas título e localização na criação; a linha de estudo é checklist com título, ordenação e edição. Os complementos abaixo continuam preservados no modelo/previstos para o produto, sem exigir a antiga tela individual ou o editor com abas como interface atual. Ver [SPEC-002](../02-features/002-aulas-e-estudo/spec.md).

- Exigir somente título não vazio e tópico de associação no cadastro. Descrição, fonte, links e data planejada são preenchimentos opcionais, para permitir cadastrar rapidamente e complementar depois.
- Fonte é texto que identifica autor, curso, site ou outra origem, com um link opcional. Materiais complementares são uma lista de rótulos e URLs HTTP/HTTPS. Uma URL fornecida deve ser válida; não exigir visita ou verificação automática da fonte.
- “Terminar o Material” e “Revisar Conteúdo” são duas marcações independentes e reversíveis. Podem coexistir, inclusive numa aula concluída. Não são etapas obrigatórias, não alteram o percentual e não mudam automaticamente com o checklist de conclusão.
- Apresentar como orientações iniciais: consultar o material principal; tentar explicar o assunto com as próprias palavras; praticar um exemplo quando aplicável; identificar dúvidas e decidir se precisa revisar. São sugestões de leitura, sem checklist obrigatório.
- Anotações pessoais de estudo permanecem no caderno físico. Descrição da aula e identificação dos materiais não criam um caderno digital.

## CTX-P09 — projetos

- Exigir título e um tópico de origem. Objetivo, descrição do que fazer, critérios orientativos, sugestões extras, links do repositório e do resultado publicado e data planejada são opcionais no cadastro, para preenchimento gradual.
- Distinguir o escopo **Aulas** e **Consolidado**. No primeiro, associar aulas da mesma área, com seleção inicial das aulas do tópico de origem e possibilidade de ajustar. Mostrar o caminho de cada aula selecionada. No consolidado, abranger as aulas ativas do tópico e de todos os descendentes automaticamente.
- Um consolidado acompanha mudanças nessa abrangência, sem alterar sua marcação de conclusão. Os dois escopos continuam associados a um único tópico e aparecem na mesma seção de projetos, organizados pelo caminho da trilha.
- Projetos têm checklist binário Pendente/Concluído, manual e reversível, seguindo a lógica das aulas. Critérios são uma lista de orientações editável; não geram percentual próprio nem bloqueiam conclusão. Repositório, publicação e aulas vinculadas também não são exigências para concluir.
- Um tópico pode ter vários projetos e pode ser cadastrado antes de ter projetos. Um mesmo conteúdo pode ser abordado em vários projetos, que são registros distintos de prática.
- Não alterar aulas ao concluir projetos, nem projetos ao concluir aulas. Não exigir prática concluída para concluir tópicos.

Justificativa: manter informação suficiente para acompanhar a prática sem transformar o sistema em um avaliador ou executor de projetos.

## CTX-P10 — alterações, arquivo e histórico

- Preservar a identidade dos registros ao renomear, reordenar e mover. As marcações, links, datas e vínculos existentes acompanham o registro.
- Permitir mover aulas e tópicos dentro da mesma área. Para esta versão, movimentação entre áreas fica fora do escopo; evita criar regras adicionais para projetos consolidados entre percursos distintos.
- Ao mover uma aula dentro da área, preservar seus vínculos explícitos com projetos e atualizar o caminho apresentado. Consolidados refletem o novo conjunto do ramo automaticamente. Não modificar a conclusão dos projetos em nenhum desses casos.
- Adicionar uma aula inicia um registro pendente e recalcula os agrupamentos. Não apagar as conclusões já registradas das demais aulas e projetos.
- Desmarcar uma conclusão altera o estado atual e registra a reversão. Não apagar o evento anterior. Refazer um estudo usa desmarcar/marcar; necessidade de revisão pode ser sinalizada sem desmarcar.
- No recorte atual de áreas, permitir arquivamento e envio à Lixeira com preservação do ramo. Restaurar da Lixeira devolve à seção anterior; não há prazo automático para restauração. Exclusão definitiva só ocorre na Lixeira após confirmação específica e remove área, descendentes, projetos associados e eventos desse ramo, sem Desfazer. Essa atualização RP-03 substitui o limite anterior de somente arquivamento. Arquivamento individual de temas/aulas não tem controle atual demonstrado.
- Guardar histórico simples dos eventos de conclusão/reversão e arquivamento/restauração, com data e origem, enquanto o registro existir. Exclusão definitiva confirmada remove os eventos do ramo. Não exigir auditoria de toda edição nem gráficos históricos nesta versão; os eventos locais não comprovam uma interface completa de histórico.
- Os indicadores mostram o estado ativo atual; o histórico mostra o que aconteceu. Um percentual pode diminuir após adicionar ou restaurar pendências, sem apagar o aprendizado já registrado.

## CTX-P11 — conteúdo inicial

O mapeamento do roadmap, dos exemplos e dos projetos está definido em [catálogo inicial](catalogo-inicial.md). As fontes originais permanecem intactas, sem carregar as regras do legado.

## CTX-P12 — acesso e preservação dos dados

- Aplicação web privada para uma única conta pessoal inicialmente, com autenticação e recuperação de acesso. Não haverá cadastro público ou colaboração nesta versão.
- Atender navegador no PC; o mesmo conjunto de dados poderá atender mobile numa evolução posterior. Não vincular os registros a uma única sessão ou ao cache de um navegador.
- Persistir alterações confirmadas entre acessos. Informar salvamento e falhas; uma falha não pode ser apresentada como sucesso nem perder silenciosamente uma alteração. Permitir tentar novamente.
- Exigir cópia de segurança recuperável dos registros, incluindo vínculos e histórico. Recuperação deve preservar identidades e estados; não é uma importação de dados do Notion.
- Inicialização da trilha deve ser repetível sem duplicar conteúdo nem sobrescrever edições e conclusões. Não inferir progresso pessoal de imagens ou checklists de referência.

Hospedagem, mecanismo de autenticação, persistência, rotina de backup, recuperação e comandos serão escolhidos no planejamento técnico. Os requisitos de acesso e preservação estão definidos; a implementação dessas soluções não pertence à contextualização.

[Voltar ao contexto](README.md)
