from pathlib import Path
import json, re

BASE = Path(__file__).resolve().parent
OUT = BASE / 'preparado'
FEATURE = OUT / '02-features/001-organizacao-do-percurso'
FEATURE.mkdir(parents=True, exist_ok=True)
docs = []

def add(code, name, title, *, objective, scope, prototype, sources, relations, stories, flows, info, reqs, acceptance, outside, decisions):
    docs.append(dict(code=code, name=name, title=title, objective=objective, scope=scope, prototype=prototype, sources=sources, relations=relations, stories=stories, flows=flows, info=info, reqs=reqs, acceptance=acceptance, outside=outside, decisions=decisions))

add('ARE','01-estrutura-e-areas.md','Estrutura do percurso e áreas',
    objective='Permitir separar percursos de aprendizado em áreas independentes, começando com uma estrutura vazia ou com o catálogo preparado, sem exigir o cadastro prévio de todo o conteúdo.',
    scope='Área como raiz; listagem de áreas ativas; criação, consulta e edição; identificação visual; composição vazia. Disciplina é um tópico principal e subtópico é um tópico filho. Cada aula pertence a um único tópico. Não há exigência de um nível intermediário Frontend/Backend.',
    prototype='Cadastro, edição, cards/lista, cor e composição vazia funcionam na demonstração. Os dados são locais à prévia; isso não estabelece disponibilidade em servidor.',
    sources='CTX-P06/P11 nas [decisões complementares](../../00-contexto/decisoes-complementares.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md). A escolha de disciplinas diretamente na área foi expressa pelo usuário em 01/12/2026.',
    relations='[Tópicos](02-topicos-e-subtopicos.md) definem a hierarquia interna; [formulários](09-formularios-e-validacoes.md) concentram cadastro mínimo e cancelamento; [ordem](06-ordem-e-reorganizacao.md) e [arquivo](08-arquivamento-restauracao-e-historico.md) definem essas operações.',
    stories=[('US-001-ARE-01','Como usuário, quero criar áreas independentes para separar meus percursos sem misturar seus conteúdos.'),('US-001-ARE-02','Como usuário, quero começar uma área vazia e complementar sua descrição depois para organizar o aprendizado gradualmente.')],
    flows='''1. Abrir Minhas áreas e consultar somente as áreas ativas na ordem do percurso ou na ordenação visual escolhida.
2. Acionar Nova área; preencher nome, descrição opcional e identificação visual; confirmar no formulário comum.
3. A área é criada ao fim da sequência e pode ser aberta mesmo sem disciplinas, aulas ou projetos.
4. Consultar a composição da área e cadastrar a primeira disciplina quando desejar.
5. Editar nome, descrição ou identificação visual sem alterar os demais percursos ou criar outro registro.

Sem áreas ativas, distinguir a situação vazia de uma falha de leitura e oferecer criar uma área e consultar o arquivo. Se houver conteúdo arquivado, não preparar automaticamente outro catálogo. Áreas vazias não são concluídas automaticamente; o cálculo é definido pelas [regras de progresso](../../00-contexto/regras-de-progresso.md).''',
    info=[('Nome','Obrigatório','Regra de nome no formulário comum; não usar nome como identidade.'),('Descrição','Opcional','Contextualiza o percurso e pode ser complementada depois.'),('Identificação visual','Opcional','Opções demonstradas: verde, azul e âmbar; não mudar conteúdo ou ordem.'),('Identidade e ordem','Mantidas pelo sistema','Independentes de nome, cor e quantidade de registros.')],
    reqs=[('REQ-001-ARE-01','AO criar uma área com os dados mínimos válidos, O SISTEMA DEVE aceitar sua composição vazia e permitir complementá-la posteriormente.','US-001-ARE-01/02'),('REQ-001-ARE-02','AO listar áreas, O SISTEMA DEVE apresentar as áreas ativas e distinguir ausência de áreas de falha de leitura.','US-001-ARE-01'),('REQ-001-ARE-03','AO editar uma área, O SISTEMA DEVE preservar sua identidade e a associação de seus conteúdos, sem modificar outros percursos.','US-001-ARE-02')],
    acceptance=[('CA-001-ARE-01','REQ-001-ARE-01','Dado nenhum conteúdo cadastrado, quando criar Idiomas apenas com nome válido, então a área é criada e permanece disponível para receber disciplinas.'),('CA-001-ARE-02','REQ-001-ARE-03','Dadas duas áreas, quando editar o nome e a cor de uma, então seus registros continuam associados à mesma área e a outra não é alterada.'),('CA-001-ARE-03','REQ-001-ARE-02','Dada falha ao consultar áreas, quando abrir Minhas áreas, então distinguir o erro de uma lista vazia e não preparar outro catálogo como resposta à falha.'),('CA-001-14','REQ-001-02, REQ-001-06, REQ-001-07','Dada uma área vazia ou cujo último ramo foi arquivado, quando consultá-la, então mostrar estado vazio sem conclusão ou preparação automática; permitir criar conteúdo ou acessar a restauração do ramo existente.')],
    outside='Permissões por área, compartilhamento, turmas, múltiplos usuários e transferência de conteúdo entre áreas.',
    decisions='A identificação visual segue o protótipo. A área vazia e o vínculo de identidade seguem o contexto. A descrição desta categoria não cria uma conclusão manual da área.')

add('TOP','02-topicos-e-subtopicos.md','Disciplinas, tópicos e subtópicos',
    objective='Representar assuntos com diferentes níveis de agrupamento, permitindo aprofundar o percurso sem exigir que todas as disciplinas tenham a mesma estrutura.',
    scope='Tópicos principais e filhos; aulas diretas coexistindo com subtópicos; nome, resumo, aprendizado esperado e nível; identidade estável e caminho derivado da posição.',
    prototype='Criação e edição funcionam no protótipo. O modelo admite profundidade variável; a árvore lateral demonstrativa possui uma proteção de expansão, que não define um limite funcional de profundidade para o produto.',
    sources='CTX-P06/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md); escolha do usuário por disciplinas diretamente na área.',
    relations='Usa [áreas](01-estrutura-e-areas.md) e [formulários](09-formularios-e-validacoes.md). Mudanças de pai pertencem a [movimentação](07-movimentacao.md); estados e percentuais seguem as [regras centrais](../../00-contexto/regras-de-progresso.md).',
    stories=[('US-001-TOP-01','Como usuário, quero criar disciplinas e subtópicos para representar a organização real dos assuntos.'),('US-001-TOP-02','Como usuário, quero ajustar nomes e orientações sem perder os conteúdos já associados.')],
    flows='''1. Em uma área, Nova disciplina inicia o cadastro de um tópico principal.
2. Em um tópico, Novo subtópico inicia o mesmo cadastro com o pai preenchido.
3. Na criação, selecionar um agrupamento ativo da área; o nome de apresentação e a prévia acompanham a escolha.
4. Salvar apenas com os dados mínimos ou complementar resumo, aprendizado esperado e nível.
5. Consultar separadamente as aulas diretas e os subtópicos. Um conjunto vazio não impede cadastrar itens no outro.
6. Editar informações sem mudar a identidade ou os títulos dos descendentes.

Cada tópico tem exatamente um pai, que é uma área ou outro tópico. Disciplina e subtópico não são tipos independentes de cadastro. O nível não cria etapas obrigatórias nem condiciona acesso. Nomes repetidos são admitidos na proposta; o caminho e a posição diferenciam os registros. O estado do tópico não é escolhido manualmente.''',
    info=[('Nome e pai','Obrigatórios','Dados mínimos regidos pelo formulário comum; pai único e válido.'),('Resumo','Opcional','Texto de apresentação do assunto, sem criar um caderno pessoal.'),('Aprendizado esperado','Opcional','Orientação de aprendizado; não é condição de conclusão.'),('Nível','Opcional','Básico, Intermediário, Avançado ou não definido.'),('Caminho','Derivado','Área e ancestrais atuais, sem usá-lo como identidade.')],
    reqs=[('REQ-001-TOP-01','AO cadastrar um tópico, O SISTEMA DEVE associá-lo a um único pai válido e permitir aulas diretas e filhos no mesmo agrupamento.','US-001-TOP-01'),('REQ-001-TOP-02','AO preencher ou omitir nível, resumo ou aprendizado esperado, O SISTEMA DEVE permitir salvar sem criar bloqueios de estudo.','US-001-TOP-01/02'),('REQ-001-10','AO renomear ou reorganizar, O SISTEMA DEVE atualizar os caminhos sem editar os títulos das aulas/projetos, nem transformar posições em identidades.','US-001-03; US-001-TOP-02')],
    acceptance=[('CA-001-TOP-01','REQ-001-TOP-01','Dada a disciplina JavaScript, quando criar Fundamentos como filho, então ele é apresentado como subtópico e pode receber aulas e outros filhos.'),('CA-001-TOP-02','REQ-001-TOP-02','Dado um tópico sem nível, quando salvá-lo com nome válido, então o registro é aceito e permanece acessível.'),('CA-001-TOP-03','REQ-001-10','Dado um pai com aulas e descendentes, quando renomeá-lo, então os caminhos mostram o novo nome e os títulos e identidades dos conteúdos permanecem.')],
    outside='Múltiplos pais, classificação automática de assuntos, duplicação de conteúdo entre ramos e estados de início nas aulas.',
    decisions='D-001-02 propõe permitir nomes repetidos. D-001-06 mantém nível opcional. Não interpretar a quantidade de níveis exibida na demonstração como uma nova regra de hierarquia fixa.')

add('AUL','03-aulas-e-materiais.md','Aulas e materiais na organização',
    objective='Cadastrar o conteúdo mínimo de uma aula, localizar seus materiais e reorganizá-la no percurso sem exigir o preenchimento integral antes de começar.',
    scope='Cadastro e edição de título, descrição, fonte, URL principal e materiais complementares; associação a um único tópico. É o recorte demonstrado dentro da organização, não a SPEC 002 completa.',
    prototype='Os campos e as operações de organização estão disponíveis. O protótipo começa com as aulas pendentes e não oferece o checklist completo de acompanhamento do estudo.',
    sources='CTX-P08 nas [decisões complementares](../../00-contexto/decisoes-complementares.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md).',
    relations='Usa [tópicos](02-topicos-e-subtopicos.md), [formulários](09-formularios-e-validacoes.md), [ordem](06-ordem-e-reorganizacao.md), [movimentação](07-movimentacao.md) e [prévias](10-detalhes-e-previas.md). O [mapa funcional](../README.md) mantém a SPEC 002 responsável pelo acompanhamento do estudo.',
    stories=[('US-001-AUL-01','Como usuário, quero cadastrar uma aula com título e tópico para organizar o conteúdo rapidamente.'),('US-001-AUL-02','Como usuário, quero informar fontes e materiais depois para consultar o conteúdo na sua origem.')],
    flows='''1. Em Aulas diretas, acionar Nova aula com o tópico de origem identificado.
2. Informar título e, opcionalmente, descrição, fonte e URL do material principal.
3. Adicionar linhas de materiais complementares com rótulo e URL; remover as que não desejar manter.
4. Acompanhar os valores na prévia do formulário e salvar após validação.
5. Consultar a aula em card, lista ou prévia. Links válidos podem abrir sua fonte externa.
6. Editar os campos mantendo identidade e tópico. Usar Mover para trocar a associação.

Uma aula não pode pertencer diretamente à área. A descrição contextualiza o conteúdo e não implementa um caderno de anotações. Material externo permanece na fonte: não há upload, reprodução ou hospedagem de cursos. A lista de materiais não obriga visita ou verificação externa do destino.''',
    info=[('Título e tópico','Obrigatórios','Título não vazio e um único tópico ativo.'),('Descrição e fonte','Opcionais','Textos de contexto e identificação do material.'),('URL principal','Opcional','Quando preenchida, aceitar somente HTTP/HTTPS válido.'),('Materiais complementares','Opcionais','Linhas vazias podem ser ignoradas; rótulo preenchido sem URL requer correção ou remoção. Rótulo vazio pode receber Material complementar.')],
    reqs=[('REQ-001-AUL-01','AO cadastrar uma aula, O SISTEMA DEVE exigir somente título válido e tópico, iniciá-la pendente e inseri-la ao fim das aulas diretas.','US-001-AUL-01'),('REQ-001-AUL-02','AO editar fontes e materiais, O SISTEMA DEVE aceitar campos opcionais, validar URLs informadas e não aplicar parcialmente uma edição inválida.','US-001-AUL-02'),('REQ-001-AUL-03','AO consultar os materiais de uma aula, O SISTEMA DEVE mostrar sua origem e permitir acesso aos links válidos sem exigir sua visita para manter o registro.','US-001-AUL-02')],
    acceptance=[('CA-001-AUL-01','REQ-001-AUL-01','Dado um tópico ativo, quando salvar uma aula apenas com título, então ela aparece pendente no fim das aulas diretas daquele tópico.'),('CA-001-AUL-02','REQ-001-AUL-02','Dada uma aula existente, quando alterar título e fornecer URL javascript:, então recusar a edição inteira, preservar a entrada para correção e manter o título confirmado anteriormente.'),('CA-001-AUL-03','REQ-001-AUL-02/03','Dado um material complementar válido, quando salvar e abrir a prévia da aula, então mostrar seu rótulo e link; remover a linha permite salvar sem esse material.')],
    outside='Checklist de conclusão, Terminar o Material, Revisar Conteúdo, datas planejadas, continuar estudos, upload de anexos e execução dos materiais. Serão tratados nas funcionalidades responsáveis.',
    decisions='Este arquivo é a fonte do recorte já explorado no protótipo. A futura SPEC 002 deve referenciá-lo e evoluí-lo, sem manter uma segunda definição conflitante dos campos.')

add('NAV','04-paginas-e-navegacao.md','Páginas, sidebar e caminhos',
    objective='Permitir localizar um conteúdo e reconhecer sua posição no percurso, alternando entre visão geral e detalhe sem perder os ancestrais.',
    scope='Minhas áreas, percurso da área, página do tópico e Arquivados; sidebar, expansão de ramos, breadcrumbs, retorno ao pai e histórico do navegador.',
    prototype='As páginas e os caminhos são navegáveis. A sidebar pode ser recolhida no desktop e abre como painel sobreposto em tela estreita. A expansão demonstrativa possui proteção de profundidade, sem definir limite funcional para o modelo.',
    sources='[Contextualização](../../00-contexto/contextualizacao.md), CTX-P06 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedidos do usuário por páginas, caminhos e sidebar.',
    relations='Usa [áreas](01-estrutura-e-areas.md) e [tópicos](02-topicos-e-subtopicos.md). Listagens são detalhadas em [busca e exibição](05-busca-filtros-e-exibicao.md); remoção do percurso em [arquivo](08-arquivamento-restauracao-e-historico.md).',
    stories=[('US-001-NAV-01','Como usuário, quero navegar pelo percurso e seus ancestrais para localizar conteúdo sem reconstruir relações.'),('US-001-NAV-02','Como usuário, quero recolher a navegação ou abrir sua versão sobreposta para aproveitar a área de leitura.')],
    flows='''1. Minhas áreas apresenta os percursos ativos. Abrir uma área apresenta suas disciplinas.
2. Abrir um tópico apresenta aulas diretas, subtópicos e Detalhes em seções identificadas.
3. A sidebar destaca a localização atual e permite abrir áreas e tópicos; ramos com filhos podem ser expandidos e recolhidos.
4. O breadcrumb apresenta a área e os ancestrais. Selecionar um ancestral ou Voltar ao pai abre seu contexto.
5. Voltar e avançar no navegador acompanham a navegação entre páginas.
6. Recolher a sidebar no desktop amplia a leitura; em tela estreita, abrir e fechar o painel sem tornar o conteúdo inacessível.

Não confundir uma seção sem aulas com uma seção sem subtópicos. Um conteúdo ausente/inativo oferece acesso ao arquivo, sem simular uma página ativa vazia. Recolher navegação não altera registros. A navegação por teclado deve conservar foco perceptível e informar o contexto resultante.''',
    info=[('Página atual','Derivada','Reflete o registro aberto e sua situação ativa.'),('Caminho','Derivado','Área e ancestrais atuais, incluindo mudanças de nome e pai.'),('Expansão/recolhimento','Preferência de interface','Não altera a hierarquia nem o arquivo.'),('Aulas diretas e filhos','Grupos distintos','Mesma divisão que sustenta a regra central de percurso.')],
    reqs=[('REQ-001-01','AO abrir a trilha, O SISTEMA DEVE mostrar disciplinas diretamente na área e permitir navegar por ancestrais e descendentes com o caminho atual identificável.','US-001-01; US-001-NAV-01'),('REQ-001-NAV-01','AO abrir um tópico, O SISTEMA DEVE distinguir suas aulas diretas, seus subtópicos e os detalhes, preservando o acesso ao agrupamento pai.','US-001-NAV-01'),('REQ-001-NAV-02','AO recolher ou abrir a sidebar, O SISTEMA DEVE manter o acesso às páginas e ao conteúdo, inclusive em tela estreita.','US-001-NAV-02')],
    acceptance=[('CA-001-NAV-01','REQ-001-01','Dada Desenvolvimento Web com a disciplina IA e seus grupos, quando abrir Engenharia de Prompt, então mostrar seu caminho e permitir voltar à disciplina e à área.'),('CA-001-NAV-02','REQ-001-NAV-01','Dado um tópico com aulas diretas e filhos, quando alternar as seções, então mostrar conjuntos separados sem apresentar as aulas diretas como pertencentes a um filho.'),('CA-001-NAV-03','REQ-001-NAV-02','Dado um percurso aberto, quando recolher a sidebar no desktop ou fechar o painel em tela estreita, então manter o conteúdo disponível e permitir reabrir a navegação.')],
    outside='Calendário, painel de planejamento diário, administração de usuários e navegação de projetos ainda não detalhada em 004.',
    decisions='A composição atual é a sidebar com páginas e caminhos, evoluída nas versões 2 a 4. A alternativa inicial por níveis permanece como referência visual anterior, sem representar dois fluxos obrigatórios do produto.')

add('BEX','05-busca-filtros-e-exibicao.md','Busca, filtros e exibição dos blocos',
    objective='Localizar conteúdo e ajustar sua leitura sem mudar o percurso ou retirar registros do escopo ativo.',
    scope='Busca local e global; filtros de nível/tipo/abrangência; etiquetas removíveis; cards/lista; ordenação visual; densidade e informações opcionais dos blocos.',
    prototype='Busca e preferências estão disponíveis. A busca global demonstrativa limita a lista a 60 resultados e não oferece paginação; a cobertura de grandes conjuntos precisa ser revisada antes do planejamento.',
    sources='Pedidos do usuário por filtros, listagens legíveis e opções de visibilidade; CTX-P02 em [decisões complementares](../../00-contexto/decisoes-complementares.md).',
    relations='Usa [navegação](04-paginas-e-navegacao.md). A ordem real é definida em [reorganização](06-ordem-e-reorganizacao.md); visibilidade ativa em [arquivo](08-arquivamento-restauracao-e-historico.md); consulta sem sair da listagem em [prévias](10-detalhes-e-previas.md).',
    stories=[('US-001-BEX-01','Como usuário, quero buscar e filtrar conteúdo para localizar um assunto sem percorrer toda a árvore.'),('US-001-BEX-02','Como usuário, quero ajustar a densidade e as informações dos blocos para ler o percurso com clareza.')],
    flows='''1. Digitar na busca local para filtrar a listagem atual por nome/caminho; comparar resultados sem alterar os registros.
2. Nas listagens de tópicos, selecionar Básico, Intermediário, Avançado ou todos os níveis. No arquivo, selecionar tipo e arquivamentos diretos ou ramo completo.
3. Remover uma etiqueta de filtro ou limpar os filtros. Diferenciar nenhum resultado de inexistência de conteúdo.
4. Abrir a busca global pelo cabeçalho ou Ctrl/Command + K. Mostrar registros ativos com seus caminhos, desconsiderando caixa e acentos.
5. Selecionar um resultado abre seu contexto; para aula, a prévia permite consultar o registro no tópico de origem.
6. Alternar cards/lista, ordem do percurso/Nome A–Z e Exibição. A ordenação alfabética é somente visual.
7. Em Exibição, escolher densidade confortável/compacta e mostrar ou ocultar resumo, progresso, caminho e fonte das aulas.

Os blocos distinguem tipo, título, posição, metadados e ações. Preferências de leitura não arquivam conteúdos, não alteram contagens e não escondem pendências do escopo. Não apresentar filtros por status, área ou qualquer outro campo apenas porque existe suporte interno: só os controles realmente definidos nesta categoria fazem parte da proposta.''',
    info=[('Busca','Opcional','Nome/caminho; ignorar diferença de caixa e acentos; não buscar projetos nesta categoria.'),('Filtros','Opcionais','Nível nos tópicos; tipo e abrangência no arquivo.'),('Ordenação visual','Seleção','Ordem do percurso ou Nome A–Z; sem modificar a sequência salva.'),('Exibição','Preferência','Cards/lista; densidade; resumo, progresso, caminho e fonte visíveis conforme escolha.')],
    reqs=[('REQ-001-BEX-01','AO aplicar uma busca ou filtro, O SISTEMA DEVE atualizar os resultados, indicar o contexto consultado e permitir retirar os filtros sem editar registros.','US-001-BEX-01'),('REQ-001-BEX-02','AO usar a busca global, O SISTEMA DEVE localizar áreas, tópicos e aulas ativos por nome/caminho e apresentar acesso ao contexto de origem.','US-001-BEX-01'),('REQ-001-BEX-03','AO alternar exibição ou ordenação visual, O SISTEMA DEVE preservar a ordem real, os vínculos, as marcações e a situação ativa dos registros.','US-001-BEX-02')],
    acceptance=[('CA-001-BEX-01','REQ-001-BEX-01','Dadas disciplinas de níveis distintos, quando buscar JavaScript ou selecionar Avançado, então mostrar somente os resultados correspondentes e permitir limpar a seleção.'),('CA-001-BEX-02','REQ-001-BEX-02','Dado conteúdo ativo com acessibilidade no nome, quando buscar ACESSIBILIDADE, então encontrá-lo com seu caminho; um ramo arquivado não aparece na busca ativa.'),('CA-001-BEX-03','REQ-001-BEX-03','Dada uma sequência personalizada, quando escolher Nome A–Z, alternar cards/lista ou ocultar o resumo, então a sequência salva e os registros não mudam; retornar à ordem do percurso recupera a sequência.')],
    outside='Pesquisa na internet, busca dentro de materiais externos, pesquisa de projetos e filtros ainda não definidos na interface.',
    decisions='A decisão sobre resultados globais acima do limite demonstrativo permanece para revisão. Os três níveis e as preferências reproduzem a experiência solicitada; a solução técnica de armazenamento das preferências não é definida aqui.')

add('ORD','06-ordem-e-reorganizacao.md','Ordem e reorganização por arraste',
    objective='Adaptar a sequência de estudo com arraste ou teclado, mantendo os mesmos registros e permitindo experimentar uma ordem antes de confirmá-la.',
    scope='Sequências separadas de áreas, tópicos irmãos e aulas diretas; alças; indicadores de posição; mouse/toque; cancelamento; modal Organizar; alternativa por teclado.',
    prototype='Arraste direto, ordenação provisória e Alt + setas funcionam. A sequência das aulas antes dos filhos está definida no contexto; a recomendação automática Continuar estudos não foi implementada.',
    sources='CTX-P04/P06/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedido explícito por segurar e arrastar, com interação modular.',
    relations='A distinção entre irmãos é definida em [tópicos](02-topicos-e-subtopicos.md). Trocar o pai pertence a [movimentação](07-movimentacao.md). A ordenação alfabética é definida em [exibição](05-busca-filtros-e-exibicao.md); desfazer em [preservação](12-preservacao-falhas-e-integracoes.md).',
    stories=[('US-001-ORD-01','Como usuário, quero segurar e arrastar conteúdos para ajustar a sequência sem refazer seus cadastros.'),('US-001-ORD-02','Como usuário, quero experimentar uma ordem e usar controles de teclado para realizar a mesma organização.')],
    flows='''1. Segurar a alça de um card ou linha; arrastar para antes/depois de um irmão. Destacar registro e posição pretendida.
2. Soltar em posição válida aplica a ordem e oferece desfazer; soltar sem alvo válido ou usar Escape cancela o gesto.
3. Em Organizar, ajustar uma lista provisória por arraste ou Subir/Descer. Aplicar somente ao salvar; cancelar preserva a sequência confirmada.
4. Com a alça focada, Alt + setas reordena; Enter permite acessar Organizar. As bordas não permitem ultrapassar o primeiro/último item.
5. Desabilitar o arraste enquanto Nome A–Z estiver ativo e oferecer retorno à ordem do percurso.

Cada conjunto é ordenado entre irmãos do mesmo tipo. Não intercalar aulas e subtópicos em uma lista única. O percurso definido visita tópicos principais em ordem, aulas diretas do tópico primeiro e filhos depois, recursivamente. A numeração acompanha a posição e não compõe o título. A sequência orienta o estudo, sem bloquear acesso fora da ordem. O termo modular descreve a consistência da interação entre cards, linhas e modal, não uma escolha de biblioteca.''',
    info=[('Posição','Mantida pelo sistema/editável','Sem empates visíveis no mesmo conjunto; independente da identidade.'),('Alvo do arraste','Transitório','Irmão compatível e posição antes/depois; não um novo pai.'),('Ordem provisória','Opcional','Só substitui a sequência confirmada após Salvar ordem.'),('Ordenação alfabética','Somente visual','Desabilita arraste até retornar à ordem do percurso.')],
    reqs=[('REQ-001-03','AO reordenar, O SISTEMA DEVE atualizar sequência e numeração visual preservando identidade, dados e indicadores; o percurso definido deve visitar aulas diretas antes dos filhos.','US-001-03; US-001-ORD-01'),('REQ-001-ORD-01','DURANTE arraste válido, O SISTEMA DEVE indicar a posição pretendida, aceitar mouse/toque e permitir cancelar sem alteração.','US-001-ORD-01'),('REQ-001-ORD-02','AO organizar no modal, O SISTEMA DEVE manter uma ordem provisória até confirmação e oferecer alternativa de teclado.','US-001-ORD-02'),('REQ-001-ORD-03','ENQUANTO a visualização estiver em ordem alfabética, O SISTEMA DEVE impedir o arraste e informar como retornar à sequência editável.','US-001-ORD-01/02')],
    acceptance=[('CA-001-03','REQ-001-03','Dado um tópico com duas aulas diretas e dois filhos, quando consultar a sequência definida de estudo, então as aulas diretas antecedem os filhos; reordenar filhos muda somente sua parte da sequência.'),('CA-001-04','REQ-001-03, REQ-001-10','Dados irmãos e uma aula concluída, quando reordenar os irmãos e renomear o pai, então mudam posições e caminho, mantendo identidades, conclusão e percentuais.'),('CA-001-ORD-01','REQ-001-ORD-01','Dadas disciplinas na ordem HTML/CSS e JavaScript, quando arrastar JavaScript para antes da primeira e soltar, então a nova ordem é aplicada; Escape antes de soltar preserva a ordem anterior.'),('CA-001-ORD-02','REQ-001-ORD-02','Dada a sequência confirmada, quando arrastar no modal e cancelar, então não alterar a ordem; ao salvar a mesma proposta, então aplicá-la. Repetir a organização por teclado deve preservar os mesmos registros.'),('CA-001-ORD-03','REQ-001-ORD-03','Dada Nome A–Z, quando tentar iniciar arraste, então a ação fica indisponível; retornar à ordem do percurso habilita a reorganização.')],
    outside='Ordenação automática por IA, mistura entre tipos e transferência de pai sem confirmação de movimentação.',
    decisions='D-001-05 exige alternativa sem arraste. Os testes do protótipo exercitaram mouse, toque no modal, teclado, cancelamento e ordens provisórias; isso não valida uma integração de progresso ou recomendação automática.')

add('MOV','07-movimentacao.md','Movimentação entre agrupamentos',
    objective='Alterar a localização de uma aula ou ramo dentro da área, mantendo o conteúdo e sua identidade e permitindo conferir o destino antes de aplicar.',
    scope='Movimento por menu ou arraste para sidebar; destinos ativos; busca de destinos; prévia de caminho; preservação do ramo e garantias de integração.',
    prototype='As mudanças de pai e as restrições estruturais funcionam. A demonstração contém referências de projetos, mas não implementa a integração completa de vínculos explícitos e projetos consolidados.',
    sources='CTX-P06/P09/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md).',
    relations='Usa a estrutura de [tópicos](02-topicos-e-subtopicos.md) e a confirmação dos [formulários](09-formularios-e-validacoes.md). Reordenação é uma categoria [separada](06-ordem-e-reorganizacao.md). As garantias de projetos constam em [integrações](12-preservacao-falhas-e-integracoes.md).',
    stories=[('US-001-MOV-01','Como usuário, quero mover uma aula ou ramo para ajustar o agrupamento sem perder o trabalho registrado.'),('US-001-MOV-02','Como usuário, quero conferir o novo caminho para evitar colocar um conteúdo no lugar errado.')],
    flows='''1. Acionar Mover para... no menu ou arrastar para um agrupamento válido na sidebar.
2. Mostrar origem e nome do registro, permitindo buscar um destino da mesma área pelo caminho.
3. Para tópico, oferecer área ou tópico; para aula, somente tópico. Não oferecer o próprio registro, descendentes, destinos inativos ou outra área.
4. Selecionar o destino e atualizar a prévia do caminho. No gesto pela sidebar, preencher a proposta, sem aplicá-la silenciosamente.
5. Confirmar; o registro entra no fim da sequência do destino. Cancelar mantém o pai e a ordem confirmados.
6. Atualizar caminhos e escopos afetados como uma alteração observável inteira. Os descendentes acompanham um tópico movido.

Mover um subtópico para a área o apresenta como disciplina sem criar outra identidade. A edição de nome não substitui o fluxo de movimento. Registros arquivados exigem restauração antes de movimento. Preservar marcações, datas, links e vínculos explícitos; recalcular a abrangência de consolidados sem mudar sua conclusão. Essas duas últimas integrações não estão comprovadas pela demonstração.''',
    info=[('Origem','Derivada','Pai e caminho atuais.'),('Destino','Obrigatório','Ativo, da mesma área e compatível com o tipo, sem ciclo.'),('Posição no destino','Definida nesta proposta','Inserir ao fim; reordenar depois. A posição opcional da primeira redação não é um controle implementado.'),('Identidade e ramo','Preservados','Não duplicar registros para simular o movimento.')],
    reqs=[('REQ-001-04','AO mover tópico ou aula para destino válido da mesma área, O SISTEMA DEVE preservar dados e vínculos, atualizar caminhos e recalcular escopos afetados sem alterar conclusões manuais.','US-001-03; US-001-MOV-01'),('REQ-001-05','AO receber destino cíclico, arquivado, incompatível ou de outra área, O SISTEMA DEVE recusar a alteração inteira com motivo compreensível.','US-001-03; US-001-MOV-01'),('REQ-001-MOV-01','AO propor movimento por menu ou sidebar, O SISTEMA DEVE mostrar origem/destino e aguardar confirmação antes de alterar o pai.','US-001-MOV-02')],
    acceptance=[('CA-001-05','REQ-001-04','Dado um subtópico com aulas e projetos, quando movê-lo para outro pai da mesma área, então o ramo acompanha o registro, preservando identidades e marcações e atualizando os ancestrais.'),('CA-001-06','REQ-001-04','Dada uma aula com vínculo explícito a projeto e abrangida por consolidado, quando movê-la para outro ramo da mesma área, então manter o vínculo explícito e atualizar a abrangência do consolidado sem mudar sua conclusão. Este aceite depende da integração com 004.'),('CA-001-07','REQ-001-05','Dado A → B → C, quando tentar mover A para C, A para si, C para outra área ou uma aula diretamente para a área, então recusar sem alterar pai ou ordem.'),('CA-001-MOV-01','REQ-001-MOV-01','Dada uma aula em HTML/CSS, quando soltá-la sobre JavaScript na sidebar, então abrir a proposta preenchida; somente confirmar aplica o destino, e cancelar preserva a origem.')],
    outside='Movimento entre áreas, cópia, múltiplos pais e seleção de posição no mesmo movimento nesta versão.',
    decisions='A versão atual usa inserção ao fim e reordenação posterior. É um ajuste rastreado da primeira redação, que citava posição opcional, agora retirado do escopo desta categoria para corresponder ao protótipo.')

add('ARQ','08-arquivamento-restauracao-e-historico.md','Arquivamento, restauração e histórico',
    objective='Retirar conteúdo do percurso ativo e recuperá-lo depois, sem apagar registros ou perder decisões de arquivo realizadas em descendentes.',
    scope='Arquivo de áreas, tópicos e aulas; confirmação; inatividade herdada; consulta do arquivo; restauração; eventos no alvo; efeitos sobre escopo ativo.',
    prototype='Arquivo, bloqueio ancestral, restauração e eventos de arquivo/restauração funcionam na prévia. Indicadores completos e vínculos de projetos continuam dependentes das integrações responsáveis.',
    sources='CTX-P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e [regras de progresso](../../00-contexto/regras-de-progresso.md).',
    relations='[Busca e exibição](05-busca-filtros-e-exibicao.md) define filtros do arquivo; [detalhes](10-detalhes-e-previas.md) mostra os eventos; [preservação](12-preservacao-falhas-e-integracoes.md) define desfazer e falhas.',
    stories=[('US-001-ARQ-01','Como usuário, quero arquivar um ramo para ajustar o escopo sem excluir registros.'),('US-001-ARQ-02','Como usuário, quero restaurar conteúdos preservando marcações e arquivos próprios de descendentes.')],
    flows='''1. Solicitar Arquivar em um registro ativo e conferir o conteúdo/ramo afetado.
2. Confirmar para retirar o alvo e seus descendentes das visões e contagens ativas; cancelar mantém o estado anterior.
3. Guardar o evento no item alvo com data. Descendentes inativos por herança não recebem eventos manuais simulados.
4. No arquivo, consultar caminho e distinguir arquivamento próprio de inatividade pelo agrupamento. Filtrar somente alvos diretos ou incluir o ramo completo.
5. Solicitar restauração; se houver ancestral arquivado, identificá-lo e oferecer sua restauração primeiro, sem reativar ancestrais silenciosamente.
6. Restaurar o alvo e recalcular o escopo. Filhos arquivados individualmente continuam arquivados.

Um registro está efetivamente ativo quando não possui arquivo próprio nem ancestral arquivado. Preservar identidades, campos, links e marcações. O registro permanece associado ao seu agrupamento; a estrutura conserva a ordem disponível, sem permitir escolher um novo destino pelo arquivo. Para o produto, quando não for possível recuperar a posição, D-001-04 propõe retorno ao fim. Projetos com origem no ramo saem do escopo ativo; vínculos externos devem ser preservados pela integração.''',
    info=[('Arquivamento próprio','Ação explícita','Independente do estado dos ancestrais.'),('Inatividade herdada','Derivada','Indicar qual agrupamento impede a ativação.'),('Evento','Gerado no alvo','Ação, data e registro de origem; preservar os eventos anteriores nas operações confirmadas.'),('Restauração','Reversível','Manter pai, identidade e marcações; respeitar outros arquivos próprios.')],
    reqs=[('REQ-001-06','AO arquivar agrupamento, O SISTEMA DEVE retirar o ramo das visões e indicadores ativos e preservar dados, vínculos, arquivos próprios anteriores e evento da ação.','US-001-04; US-001-ARQ-01'),('REQ-001-07','AO restaurar agrupamento, O SISTEMA DEVE respeitar os arquivamentos próprios e de ancestrais, preservando marcações e recalculando o escopo ativo.','US-001-04; US-001-ARQ-02'),('REQ-001-ARQ-01','AO consultar o arquivo ou histórico, O SISTEMA DEVE distinguir alvos diretos de inatividade herdada e registrar ações de arquivo/restauração no alvo, sem inventar auditoria de toda edição.','US-001-ARQ-01/02')],
    acceptance=[('CA-001-08','REQ-001-06','Dado um ramo com aulas e projetos, quando arquivá-lo, então suas unidades saem do escopo ativo e os registros e o evento permanecem consultáveis.'),('CA-001-09','REQ-001-07','Dado B arquivado individualmente e seu pai A arquivado depois, quando restaurar A, então B continua arquivado e os irmãos anteriormente ativos retornam com suas marcações.'),('CA-001-10','REQ-001-07','Dado A arquivado, quando pedir a restauração de um descendente, então identificar A e não apresentar o descendente como ativo enquanto houver esse bloqueio.'),('CA-001-ARQ-01','REQ-001-ARQ-01','Dado um ramo arquivado, quando incluir o ramo completo no arquivo, então os filhos indicam inatividade pelo agrupamento; o histórico distingue ações próprias de efeitos herdados.')],
    outside='Exclusão definitiva, lixeira com expiração, edição estrutural de arquivados e auditoria de toda alteração.',
    decisions='D-001-03 exige restaurar antes de editar/mover. D-001-04 preserva arquivos próprios dos filhos. Desfazer é a recuperação temporária do estado anterior da demonstração; sua integração com histórico durável é revisada na categoria 12.')

add('FOR','09-formularios-e-validacoes.md','Formulários, criação, edição e validações',
    objective='Criar e editar registros com preenchimento gradual, indicação de contexto e controle explícito sobre salvar, corrigir ou descartar alterações.',
    scope='Comportamento comum dos formulários de área/tópico/aula; dados mínimos; validação antes de aplicar; campos opcionais; cancelamento; proteção de alterações não salvas.',
    prototype='Os formulários, a validação de nome/URL e a confirmação de descarte funcionam. Falhas de serviço e salvamento em servidor permanecem requisitos da aplicação real.',
    sources='CTX-P06/P08/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md) e pedidos por modais de criação/edição com prévia.',
    relations='Os campos específicos ficam em [áreas](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md) e [aulas](03-aulas-e-materiais.md). A prévia do rascunho pertence a [detalhes e prévias](10-detalhes-e-previas.md); falhas de continuidade a [preservação](12-preservacao-falhas-e-integracoes.md).',
    stories=[('US-001-FOR-01','Como usuário, quero preencher somente o essencial e complementar informações depois.'),('US-001-FOR-02','Como usuário, quero corrigir entradas inválidas e escolher entre salvar, continuar editando ou descartar sem perder informação silenciosamente.')],
    flows='''1. Abrir o formulário contextual por Nova área, Nova disciplina, Novo subtópico, Nova aula ou Editar.
2. Distinguir informações essenciais e contexto opcional, com o nome do tipo e a localização identificáveis.
3. Criar área com nome; criar tópico com nome e pai; criar aula com título e tópico. Não exigir descrição, nível, materiais, aulas ou projetos para cadastrar um agrupamento.
4. Na criação, mudar o agrupamento permitido atualiza a apresentação de disciplina/subtópico e a prévia; na edição, a localização atual é informativa e Mover altera o pai.
5. Ao salvar, validar antes de aplicar a alteração inteira. Nome formado apenas por espaços é inválido. Nomes repetidos não são bloqueados na proposta.
6. Com erro, manter o formulário preenchido, explicar a correção e conservar o estado confirmado; com sucesso, atualizar o contexto e informar o resultado.
7. Ao fechar/usar Escape com alterações pendentes, oferecer Continuar editando ou Descartar. Sem alterações, fechar normalmente.

Não salvar automaticamente enquanto o usuário digita. Durante uma gravação real, evitar envio duplicado e não apresentar sucesso antes da confirmação. A navegação por teclado e o foco devem permitir operar os campos, cancelar e reconhecer o contexto resultante. Os detalhes das URLs são regidos pela categoria de aulas, sem validação por visita automática.''',
    info=[('Nome/título','Obrigatório','Não vazio após remover espaços nas extremidades; identidade independente.'),('Pai/tópico na criação','Obrigatório quando aplicável','Ativo, compatível e da mesma área; campos por categoria.'),('Rascunho','Transitório','Não alterar o registro confirmado antes de salvar.'),('Erro','Quando houver','Mensagem compreensível e entradas preservadas para correção.')],
    reqs=[('REQ-001-02','AO cadastrar área ou tópico com dados mínimos válidos, O SISTEMA DEVE salvar sem exigir conteúdo ou metadados opcionais, admitindo aulas e filhos no mesmo tópico.','US-001-02; US-001-FOR-01'),('REQ-001-FOR-01','AO confirmar uma entrada inválida, O SISTEMA DEVE recusar a edição inteira, conservar o estado confirmado e manter o rascunho para correção.','US-001-FOR-02'),('REQ-001-FOR-02','AO solicitar fechamento de formulário alterado, O SISTEMA DEVE permitir continuar editando ou descartar explicitamente, sem salvar silenciosamente.','US-001-FOR-02')],
    acceptance=[('CA-001-02','REQ-001-02','Dado um pai ativo, quando cadastrar Fundamentos sem nível/resumo, então salvar e permitir aulas/filhos; nome composto só de espaços é recusado.'),('CA-001-FOR-01','REQ-001-FOR-01','Dado um registro confirmado, quando alterar nome e fornecer um material inválido, então manter o registro anterior inteiro e o formulário preenchido para correção.'),('CA-001-FOR-02','REQ-001-FOR-02','Dado um formulário alterado, quando fechar e escolher Continuar editando, então conservar o rascunho; quando escolher Descartar, então fechar mantendo os dados confirmados anteriores.')],
    outside='Salvamento automático do rascunho, colaboração simultânea, campos obrigatórios além do contexto e escolha de componentes/framework.',
    decisions='D-001-02 mantém cadastro mínimo e nomes repetidos; D-001-06 mantém nível opcional. Este arquivo é a fonte das validações e decisões de confirmação comuns, evitando duplicá-las em cada cadastro.')

add('PRE','10-detalhes-e-previas.md','Detalhes e pré-visualizações',
    objective='Consultar contexto e composição de um conteúdo antes de navegar ou salvar, preservando a localização e sem impor abertura acidental de modais.',
    scope='Seções de Detalhes; painel completo por ação explícita; prévia rápida por mouse; prévia não salva nos formulários; acesso por toque e teclado.',
    prototype='Os três tipos de prévia estão presentes. Hover abrange tópicos principais, subtópicos e aulas, em cards e linhas; áreas têm painel completo por botão. Não há hover em áreas ou arquivos apenas por inferência.',
    sources='Pedidos expressos do usuário por Detalhes, pré-visualização e hover em disciplinas/subtópicos/aulas; [contexto compartilhado](../../00-contexto/contextualizacao.md).',
    relations='[Navegação](04-paginas-e-navegacao.md) define páginas e caminhos; [formulários](09-formularios-e-validacoes.md) define quando salvar; [arquivo](08-arquivamento-restauracao-e-historico.md) define histórico e visibilidade ativa.',
    stories=[('US-001-PRE-01','Como usuário, quero consultar detalhes e prévias para entender o conteúdo sem abandonar a listagem.'),('US-001-PRE-02','Como usuário, quero conferir a apresentação do rascunho antes de salvar e evitar prévias que interfiram em edição ou arraste.')],
    flows='''1. Em Detalhes/Sobre a área, consultar contexto, aprendizado esperado quando aplicável, composição, caminho, origem, posição, situação ativa e eventos de arquivo/restauração.
2. Informações ausentes têm estado orientativo; não inventar descrições, aprendizados ou eventos.
3. Pelo botão de prévia, abrir painel lateral; consultar dados e itens diretos, editar o registro ou abrir sua página. A prévia de aula permite consultar sua fonte e materiais válidos.
4. Com mouse sobre um bloco de disciplina/subtópico/aula, aguardar 420 ms antes de abrir uma prévia rápida não modal, sem navegar ou mover o foco.
5. Manter a prévia enquanto o ponteiro estiver no bloco ou no painel. Ao sair de ambos, aguardar 230 ms para fechar; Escape fecha imediatamente. Ver prévia completa abre o painel lateral.
6. Suspender o hover durante menu/modal/arraste e não ativá-lo por toque; conservar ação explícita para toque e teclado. Navegação, mudanças de exibição, rolagem e redimensionamento removem prévias fora de contexto.
7. No formulário, refletir os campos e a localização na prévia do rascunho, identificada como Não salvo. A prévia não altera o registro.

As prévias resumem o conteúdo: a demonstração apresenta no painel completo até cinco aulas diretas e oito filhos, e na prévia rápida até três itens. Indicar que a página contém o restante, sem sugerir que o resumo é o conjunto integral.''',
    info=[('Detalhes','Derivados e cadastrados','Usar os campos do item e contagens reais do ramo.'),('Prévia rápida','Somente consulta','Hover de mouse; atrasos atuais 420/230 ms.'),('Prévia completa','Ação explícita','Painel com consulta, navegação e acesso à edição.'),('Prévia do rascunho','Transitória','Dados não salvos claramente identificados.')],
    reqs=[('REQ-001-PRE-01','AO consultar Detalhes ou uma prévia, O SISTEMA DEVE mostrar contexto e composição coerentes com o registro, diferenciar campos ausentes e oferecer acesso ao caminho ou página.','US-001-PRE-01'),('REQ-001-PRE-02','AO manter o mouse sobre um bloco elegível, O SISTEMA DEVE abrir a prévia após o atraso, permitir entrada no painel e fechar por saída ou Escape sem capturar o foco.','US-001-PRE-01/02'),('REQ-001-PRE-03','DURANTE edição, menus, arraste ou toque, O SISTEMA DEVE evitar abertura automática por hover e manter uma alternativa explícita de prévia.','US-001-PRE-02'),('REQ-001-PRE-04','AO preencher um formulário, O SISTEMA DEVE atualizar a prévia do rascunho e informar que o resultado ainda não foi salvo.','US-001-PRE-02')],
    acceptance=[('CA-001-PRE-01','REQ-001-PRE-01','Dado um tópico sem aprendizado esperado, quando abrir Detalhes, então mostrar ausência orientativa e dados reais de caminho/composição, sem inventar conteúdo.'),('CA-001-PRE-02','REQ-001-PRE-02','Dado um card ou linha elegível, quando manter o mouse pelo atraso, então abrir a prévia; entrar no painel mantém a consulta, sair fecha após tolerância e Escape fecha imediatamente.'),('CA-001-PRE-03','REQ-001-PRE-03','Dado arraste ou formulário aberto, quando atravessar um bloco com o mouse, então não abrir hover; em toque, o botão continua abrindo a prévia completa.'),('CA-001-PRE-04','REQ-001-PRE-04','Dado um formulário de aula, quando preencher título, descrição e fonte, então refletir os valores na prévia Não salvo sem alterar o registro confirmado.')],
    outside='Prévia/reprodução do material externo, geração de resumo por IA, busca externa e gravação automática ao visualizar.',
    decisions='420/230 ms e os limites de resumo reproduzem a demonstração e devem ser avaliados na revisão de experiência. Não os confundir com tempos de resposta de API ou limites de cadastro.')

add('INI','11-trilha-inicial.md','Disponibilização da trilha inicial',
    objective='Começar com os conteúdos reais fornecidos pelo usuário, preservando sua origem e permitindo personalização sem repetir a preparação manual.',
    scope='Disponibilização e edição do catálogo inicial; composição e estado inicial; reconhecimento dos mesmos itens; repetição e recuperação da preparação sem duplicar ou sobrescrever dados.',
    prototype='Os títulos completos de 234 aulas, 15 disciplinas, seis grupos de IA e quatro referências de projetos estão no conjunto inicial da prévia. Não existe instalador em servidor ou mecanismo de preparação recuperável validado; esses itens são requisitos da aplicação real.',
    sources='[Catálogo inicial](../../00-contexto/catalogo-inicial.md), fonte principal da composição, títulos, níveis e associações; CTX-P11/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md).',
    relations='Usa [estrutura](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md) e [preservação](12-preservacao-falhas-e-integracoes.md). Projetos completos pertencem à SPEC 004 no [mapa](../README.md).',
    stories=[('US-001-INI-01','Como usuário, quero abrir um percurso preparado com o material que forneci para evitar refazer o cadastro.'),('US-001-INI-02','Como usuário, quero personalizar a trilha sem que nova preparação sobrescreva minhas escolhas.')],
    flows='''1. Disponibilizar Desenvolvimento Web com as disciplinas diretamente na área, conforme o catálogo vigente; não criar Frontend/Backend como agrupamentos intermediários obrigatórios.
2. Representar os 14 blocos do roadmap com 169 aulas e o bloco de IA com seis subtópicos e 65 aulas; total de 234 aulas e 15 disciplinas.
3. Preparar as referências de Landing page profissional, Dashboard com autenticação, Biblioteca de componentes e Plataforma modular de grande porte conforme a fonte principal. A demonstração não comprova a gestão nem todos os vínculos desses projetos.
4. Iniciar itens pendentes, sem transferir conclusões de capturas antigas, datas planejadas ou links desconhecidos.
5. Permitir editar, reorganizar e arquivar os registros preparados pelas mesmas ações de um cadastro pessoal.
6. Na aplicação real, repetir ou retomar uma preparação deve reconhecer os mesmos itens e preservar edições, ordem, marcações, arquivo e identidade.
7. Em interrupção, informar preparação incompleta e permitir nova tentativa segura, sem apresentar conjunto parcial como concluído.

Não copiar a ementa integral para esta spec: o catálogo e suas fontes continuam sendo a referência única. Estar sem conteúdo ativo após arquivamento não é autorização para semear outro catálogo. O modelo local da prévia não oferece evidência suficiente dos itens 6 e 7.''',
    info=[('Área e agrupamentos','Definidos no catálogo','Uma área; 15 disciplinas; seis filhos em IA.'),('Aulas','234 títulos','169 do roadmap e 65 de IA, com origem rastreável.'),('Projetos','Quatro referências','Informações e associações completas seguem o catálogo e a SPEC 004.'),('Origem estável','Quando preparado','Não depender apenas do nome/caminho, que podem ser editados.')],
    reqs=[('REQ-001-08','AO preparar ou repetir a trilha inicial, O SISTEMA DEVE seguir o catálogo vigente sem duplicar registros, sobrescrever personalizações ou reativar itens arquivados.','US-001-05; US-001-INI-01/02'),('REQ-001-INI-01','AO disponibilizar o catálogo, O SISTEMA DEVE preservar títulos/origens e iniciar os itens pendentes, sem inventar links, datas ou progresso pessoal.','US-001-INI-01'),('REQ-001-INI-02','AO interromper a preparação, O SISTEMA DEVE identificar a incompletude e permitir retomada segura sem apresentar sucesso integral indevido.','US-001-INI-02')],
    acceptance=[('CA-001-01','REQ-001-08, REQ-001-INI-01','Dada a preparação concluída, quando abrir Desenvolvimento Web, então mostrar 15 disciplinas diretamente na área, seis filhos em IA e composição de 234 aulas e quatro projetos conforme o catálogo.'),('CA-001-11','REQ-001-08','Dado o catálogo com tópico renomeado, aula concluída e ramo arquivado, quando repetir a preparação, então manter essas alterações sem duplicação. Depende do mecanismo de preparação da aplicação real.'),('CA-001-12','REQ-001-08, REQ-001-INI-02','Dada interrupção da preparação, quando retomar, então concluir sem duplicar os itens existentes nem apresentar o estado parcial como sucesso integral. Depende da implementação de recuperação.')],
    outside='Importação do Notion, geração de ementa por IA, invenção de trilha Backend, aquisição/validação de cursos e migração automática de progresso.',
    decisions='D-001-01 mantém a escolha expressa por disciplinas diretamente na área. A futura preparação não deve herdar da prévia local um comportamento de substituir silenciosamente dados indisponíveis por um catálogo novo.')

add('PREV','12-preservacao-falhas-e-integracoes.md','Preservação, falhas e integrações',
    objective='Garantir que alterações confirmadas sejam coerentes e recuperáveis, distinguindo a demonstração local das obrigações de continuidade da aplicação real.',
    scope='Identidade e dados preservados; estados vazios/carregamento/salvamento/falha; repetição segura; desfazer temporário; efeitos sobre progresso, projetos, aulas e continuidade.',
    prototype='Há dados e preferências em armazenamento local quando disponível, aviso de falha de gravação e desfazer da última alteração durante aviso de cerca de sete segundos. Não há autenticação, banco, backup ou recuperação entre dispositivos. Dados locais ausentes/incompatíveis podem retornar ao conjunto inicial; isso não atende à recuperação segura exigida para uso real.',
    sources='CTX-P07/P09/P10/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md), [regras de progresso](../../00-contexto/regras-de-progresso.md) e [mapa funcional](../README.md).',
    relations='Categoria transversal às demais. O cadastro é validado em [formulários](09-formularios-e-validacoes.md); os eventos e a inatividade pertencem a [arquivo](08-arquivamento-restauracao-e-historico.md); preparação recuperável a [trilha inicial](11-trilha-inicial.md).',
    stories=[('US-001-PREV-01','Como usuário, quero reconhecer o que foi salvo e corrigir falhas sem perder dados silenciosamente.'),('US-001-PREV-02','Como usuário, quero reorganizar sem perder vínculos e recuperar uma alteração recente quando me enganar.')],
    flows='''1. Distinguir carregamento de ausência confirmada e falha de leitura; oferecer nova tentativa sem interpretar erro como lista vazia.
2. Na gravação, indicar a operação em andamento, evitar confirmação duplicada e atualizar a visão somente com o estado confirmado ou claramente identificado como não confirmado.
3. Se falhar, informar o problema, manter a entrada para nova tentativa e não apresentar um movimento parcial como sucesso.
4. Na prévia, se o armazenamento local falhar, informar que a mudança está apenas na sessão; não prometer continuidade após fechá-la.
5. Oferecer desfazer a última alteração disponível durante o aviso temporário; restaurar o estado anterior, sem apresentar uma pilha ilimitada de desfazer.
6. Reorganização deve preservar identidade, campos, marcações e vínculos. Mudanças de escopo exigem recálculo pelas fontes centrais.

Integrações: 002 é responsável por checklist, revisão e continuar estudos; 003 implementará os indicadores e estados completos sem dupla contagem; 004 preservará vínculos explícitos e atualizará consolidados; 005 cuidará das datas planejadas; 006 definirá acesso privado, continuidade, backup e recuperação. A demonstração apresenta contagens de aulas e referências de projetos, sem provar essas funcionalidades completas. Não definir stack, contratos ou armazenamento de produção nesta categoria.''',
    info=[('Identidade','Estável','Não derivar de posição, nome ou caminho.'),('Estado confirmado','Obrigatório para uso real','Distinguir de rascunho e de alteração mantida apenas na sessão.'),('Desfazer','Última alteração disponível','Janela demonstrativa de cerca de sete segundos; não é backup nem histórico completo.'),('Eventos e vínculos','Preservados conforme fonte','O comportamento de desfazer diante de histórico durável precisa de revisão; a prévia recupera o estado anterior inteiro.')],
    reqs=[('REQ-001-09','AO carregar ou salvar, O SISTEMA DEVE distinguir carregamento, vazio, sucesso e falha, permitir nova tentativa e não perder silenciosamente entradas.','US-001-01/02; US-001-PREV-01'),('REQ-001-PREV-01','AO renomear, reordenar, mover, arquivar ou restaurar, O SISTEMA DEVE conservar identidades e dados aplicáveis e solicitar o recálculo dos escopos afetados às funcionalidades responsáveis.','US-001-PREV-02'),('REQ-001-PREV-02','AO disponibilizar desfazer, O SISTEMA DEVE informar sua disponibilidade temporária e restaurar o estado anterior da última alteração elegível, sem confundi-lo com restauração do arquivo ou backup.','US-001-PREV-02')],
    acceptance=[('CA-001-13','REQ-001-09','Dada falha ao mover ou salvar nome, quando a operação não for confirmada, então informar falha, preservar a entrada e impedir sucesso parcial; a nova tentativa usa o estado confirmado.'),('CA-001-PREV-01','REQ-001-09','Dada falha de leitura, quando abrir a área, então mostrar erro e tentar novamente, sem semear outro catálogo nem afirmar que não existem dados.'),('CA-001-PREV-02','REQ-001-PREV-01','Dados registros com marcações, links e vínculos, quando reorganizar sua localização, então manter os mesmos registros e validar o recálculo nas integrações de 002/003/004.'),('CA-001-PREV-03','REQ-001-PREV-02','Dada uma alteração recém-aplicada com Desfazer disponível, quando acioná-lo, então recuperar o estado anterior da última alteração; após a janela, não oferecer recuperação ilimitada.')],
    outside='Implementar nesta spec autenticação, backup, banco, sincronização, motor completo de progresso, projetos consolidados ou planejamento diário.',
    decisions='Revisar a janela de desfazer e sua relação com histórico durável antes do planejamento. Não promover as limitações de armazenamento local a decisões de produto. Os testes executados anteriormente no protótipo não são evidência de integração de servidor ou dos aceites de recuperação do catálogo.')

def render(doc):
    lines = [f"# SPEC 001 / {doc['code']} — {doc['title']}", '', '## Identificação', '',
      '- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.',
      f"- Categoria: 001-{doc['code']}; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.",
      f"- Fontes: {doc['sources']}", f"- Dependências e relações: {doc['relations']}",
      f"- Correspondência e limite da demonstração: {doc['prototype']}", '',
      '## Objetivo e resultado esperado', '', doc['objective'], '', '## Escopo e limites', '', doc['scope'], '',
      '## Histórias do usuário', '']
    lines += [f'- {key}: {value}' for key, value in doc['stories']]
    lines += ['', '## Fluxos e comportamentos', '', doc['flows'], '', '## Informações e validações', '',
      '| Informação | Preenchimento | Regra funcional |', '| --- | --- | --- |']
    lines += ['| ' + ' | '.join(row) + ' |' for row in doc['info']]
    lines += ['', '## Requisitos verificáveis', '']
    lines += [f'- {key} → {us}: {text}' for key,text,us in doc['reqs']]
    lines += ['', '## Critérios de aceite', '']
    lines += [f'- {key} → {req}: {text}' for key,req,text in doc['acceptance']]
    lines += ['', '## Fora de escopo', '', doc['outside'], '', '## Decisões novas e pontos de revisão', '', doc['decisions'], '',
      '## Condição para iniciar o planejamento', '',
      'Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.', '',
      '[Voltar à SPEC 001](spec.md)', '']
    return '\n'.join(lines)

if __name__ == '__main__':
    for doc in docs:
        (FEATURE / doc['name']).write_text(render(doc),encoding='utf-8',newline='\n')
    (BASE / 'categorias.json').write_text(json.dumps(docs,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Prepared {len(docs)} category documents.')
