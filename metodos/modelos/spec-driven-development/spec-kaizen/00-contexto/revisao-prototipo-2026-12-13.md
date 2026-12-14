# Revisão funcional a partir do protótipo — 13/12/2026

## Escopo e autoridade das fontes

Solicitação do usuário: atualizar todas as specs de funcionalidades com base em `work/prototipo-kaizen`. Foram considerados os arquivos da cópia de trabalho, incluindo suas alterações locais anteriores a esta revisão. A revisão altera documentação, preservando os arquivos do protótipo e as respostas originais da contextualização.

No checkout examinado, a pasta oficial `02-features` não existia. O conjunto das seis funcionalidades discutidas foi reconstruído nessa localização. Os documentos são specs funcionais atualizadas para revisão; não representam aprovação de uma implementação definitiva.

A antiga pasta `../legacy/spec-kaizen` também não estava presente. Os apontamentos de entrada foram corrigidos para tratá-la como referência no histórico Git, sem recriar o acervo ou introduzir suas regras nesta revisão.

Legenda usada nas specs:

- **[P] Referência do protótipo:** comportamento alcançável na interface atual ou demonstrado explicitamente por seus testes e modelos, com a limitação indicada quando não há controle de interface.
- **[C] Contexto mantido:** comportamento da aplicação pretendida ainda sem fluxo completo no protótipo.
- **[P/C] Referência parcial:** existe parte demonstrada, mas falta integração de interface ou garantia definitiva; a limitação acompanha o requisito.

A presença de uma função ou campo no modelo não prova que exista um fluxo de interface. A separação documental entre funcionalidades permanece, embora o código experimental agrupe responsabilidades sob `spec-001-organizacao-percurso`.

## Evidências principais

Todos os caminhos abaixo são relativos a [work/prototipo-kaizen](../work/prototipo-kaizen/README.md).

| Fonte | Evidência |
| --- | --- |
| [Composição e renderização](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/controllers/percurso-controller.js) | Rotas, redirecionamento de aula para tema e salvamento com aviso de falha. |
| [Áreas](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/areas/components/area-views.js) e [páginas](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/areas/screens/area-pages.js) | Cards/tabela, prioridade, capa, prévia e seção TEMAS. |
| [Temas](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/temas/screens/topic-pages.js) e [editor](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/temas/components/theme-editor.js) | Aulas/subtópicos, busca e localização pesquisável. |
| [Lista de aulas](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/aulas/screens/study-views.js), [editor](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/aulas/components/lesson-editor.js) e arquivo local `aulas/lesson-order-events.js` | Checklist, título, edição e arraste/teclado. O arquivo de eventos de ordem ainda não estava versionado no momento da revisão. |
| [Ciclo de vida](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/arquivo/model/lifecycle.js) e [diálogos](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/formularios/dialog-controller.js) | Arquivar, lixeira, restaurar, confirmação de exclusão definitiva e rascunhos. |
| [Domínio](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/model/percurso.js) | Hierarquia, aulas do ramo e cálculo de progresso de estudo. |
| [Retomada](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/previas/model/resume.js) | Última aula registrada, disciplina de origem e próximo conteúdo pendente. |
| [Persistência](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/persistencia/percurso-repository.js) e [adaptador](../work/prototipo-kaizen/src/lib/json-storage.js) | Estado local, validação e fallback demonstrativo. |
| [Massa inicial](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/catalogo/seed.js) | Uma área, 21 agrupamentos, 234 aulas e quatro projetos demonstrativos. |

## Mudanças incorporadas à referência funcional

| ID | Decisão atual | Efeito documental |
| --- | --- | --- |
| RP-01 | Áreas com título, descrição, prioridade e capa opcional; alternância blocos/tabela. | Detalhar na SPEC-001. Prioridade padrão Média; não implica ordenação automática. |
| RP-02 | Área aberta apresenta diretamente TEMAS em linhas e menu Criar Tema/Criar Aula. | Não exigir nessa página as antigas abas, cards de disciplinas, painéis de contexto ou detalhes de registro removidos. |
| RP-03 | Áreas podem ser arquivadas ou enviadas à lixeira; exclusão definitiva apenas na lixeira. | Substitui o limite anterior de somente arquivamento para áreas. Exclusão definitiva inclui conteúdos e eventos desse ramo e não admite desfazer. |
| RP-04 | Não há controles de ordenação manual de áreas; temas têm movimentação, sem reordenação própria na interface. | Não restaurar o arraste de áreas com base no contexto antigo ou em métodos internos. |
| RP-05 | Aulas são linhas de checklist; o editor atual recebe título e localização na criação. | A SPEC-002 adota esse fluxo. Descrição, fonte e materiais existentes são preservados; sua exposição continua prevista, sem tratar o editor antigo com abas como atual. |
| RP-06 | Aulas podem ser reordenadas no mesmo tema por arraste e Alt + seta para cima/baixo. | Incorporar à SPEC-002, mantendo identidade e conclusão. Movimentação para outro tema é uma ação separada. |
| RP-07 | A rota antiga de aula redireciona ao tema; a linha não abre página individual. | Não exigir a antiga tela individual de estudo na referência atual. |
| RP-08 | O progresso dos cards/tabela é de aulas, sem projetos no denominador. | Distinguir progresso de estudo observado e progresso geral previsto; não alterar silenciosamente a fórmula do geral. |
| RP-09 | Estado e preferência de exibição são locais ao navegador. | Não apresentar isso como autenticação, backup ou sincronização da SPEC-006. |
| RP-10 | O catálogo demonstra 15 temas diretamente na área e seis subtópicos de IA. | Substitui o agrupamento obrigatório Frontend/Backend da preparação anterior; hierarquia variável continua permitida. |

“Tema”, “disciplina” e “tópico” representam o mesmo tipo de agrupamento. Usar Tema para o nível imediatamente abaixo da área e Subtópico para níveis inferiores; não criar três entidades diferentes por causa dos rótulos encontrados.

## Cobertura e limites por funcionalidade

| Spec | Referência alcançável/demonstrada | Mantido como previsto ou integração incompleta |
| --- | --- | --- |
| 001 | Áreas, capas, prioridade, temas, busca, localização, movimentação, prévias, arquivo e lixeira. | Arquivamento individual e reordenação de temas não têm controles próprios. |
| 002 | Criar/editar título, escolher tema, checklist, movimentação e reordenação de aulas. | Marcas de revisão/material, metadados e eventos existem no modelo; não há interface completa para consulta e edição desses detalhes. |
| 003 | Progresso de estudo e estados derivados das aulas. | Indicadores gerais de área/projetos e visão global de áreas concluídas. |
| 004 | Registros de projetos na massa e contagens em prévias. | Cadastro, edição, escopos, conclusão e página própria de projetos. |
| 005 | Possibilidade de consultar a retomada pelo percurso. | Datas planejadas, tarefas, listas de hoje/atrasados/concluídos hoje; sem rota ou tela diária. |
| 006 | Persistência local, preferências e aviso de modo apenas em sessão. | Conta, login, recuperação de acesso, backup e persistência definitiva. Avatar fixo não é autenticação. |

## Divergências e cuidados de interpretação

- O README do protótipo ainda descreve abas Informações/Materiais e tela de estudo. O editor, a lista, o controlador e os testes atuais já os simplificaram; a especificação usa esses arquivos atuais como referência.
- O README afirma que a ordenação individual de aulas não tem controles; o arquivo local `lesson-order-events.js` e a lista atual mostram que agora há controles para aulas. A remoção de arraste de áreas continua válida.
- O modelo/teste de retomada grava e persiste `lastAccessedAt`, mas não foi localizada chamada de registro de visita no fluxo atual do controlador. A prévia usa os dados existentes ou a primeira pendente; não declarar o rastreamento completo de novas visitas como integrado.
- `setStudyFlag` existe no modelo, mas não há controle atual correspondente. Eventos de conclusão existem; uma página completa de histórico da aula não está demonstrada.
- Funções internas de ordenação/arquivamento não justificam declarar seus controles de interface como existentes.
- Carregamento inválido pode cair na massa de exemplo no protótipo. Isso não aprova descarte silencioso de dados inválidos no produto final.
- Valores de capa, origem HTTP, chave de armazenamento e tempos de desfazer descrevem o protótipo; não escolhem stack, banco ou serviço definitivo.

## Verificações realizadas

Em 13/12/2026, `npm test` na raiz do protótipo: **47 testes passaram, zero falhas**. A inspeção de `seed.js` confirmou uma área, 21 temas/subtópicos, 234 aulas inicialmente não concluídas e quatro projetos com `done: false`.

Foram revisados fonte, testes e documentação. Não foi realizada validação visual no navegador nesta revisão. As specs e seus critérios de aceite não são resultados de testes de produção.

[Voltar ao contexto](README.md) · [Mapa das funcionalidades](../02-features/README.md)
