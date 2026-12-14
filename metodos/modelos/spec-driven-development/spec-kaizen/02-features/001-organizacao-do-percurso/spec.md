# 001 — Organização do percurso

## Identificação

- Estado: spec atualizada para revisão funcional em 14/12/2026; sem aprovação de implementação definitiva.
- Fontes: [contexto](../../00-contexto/contextualizacao.md), [revisão do protótipo](../../00-contexto/revisao-prototipo-2026-12-13.md) e [catálogo](../../00-contexto/catalogo-inicial.md).
- [P] indica referência do protótipo; [C], comportamento previsto. Critérios são aceites a verificar, não testes já executados.
- Relações: aulas em 002, cálculos em 003, projetos em 004 e persistência definitiva em 006.

## Objetivo e resultado esperado

Permitir organizar e navegar no percurso pessoal sem reconstruir os vínculos a cada estudo. O usuário deve localizar uma área, consultar seus temas e subtópicos, criar e mover agrupamentos e retirar ou recuperar áreas preservando seus conteúdos até uma exclusão definitiva confirmada.

## Escopo e limites

Áreas, importação de roadmap Markdown, prioridade, capa, blocos/tabela, temas e subtópicos, localização pesquisável, prévias, navegação, movimentação e ciclo Áreas/Arquivados/Lixeira. A página de uma área apresenta diretamente a seção TEMAS, com nome e quantidade de aulas de cada tema.

Tema, disciplina e tópico representam o mesmo agrupamento. Um tema diretamente na área pode conter aulas e/ou subtópicos de profundidade variável. Aula sempre pertence a um tema, conforme 002. Não criar entidades separadas por causa dos rótulos usados na interface.

A importação cria uma área nova a partir de um arquivo local; não é restauração de backup, preparação idempotente do catálogo ou mesclagem de áreas. A fonte do formato e dos exemplos é o [guia do protótipo](../../work/prototipo-kaizen/README.md#importar-um-roadmap-markdown), com [modelo](../../work/prototipo-kaizen/docs/modelo-roadmap.md), [exemplo Web](../../work/prototipo-kaizen/docs/exemplo-importacao-area.md) e [exemplo Android](../../work/prototipo-kaizen/docs/exemplo-importacao-android.md).

## Histórias do usuário

- US-001-01: Como usuário, quero criar e editar áreas para separar meus percursos.
- US-001-02: Como usuário, quero navegar e criar temas no local correto para manter minha trilha compreensível.
- US-001-03: Como usuário, quero mover agrupamentos dentro da área sem perder seus registros.
- US-001-04: Como usuário, quero arquivar, excluir e recuperar áreas sabendo quais conteúdos serão afetados.

- US-001-05: Como usuário, quero importar um roadmap Markdown e conferir sua estrutura antes de criar uma área.

## Fluxos e comportamentos

1. Abrir Minhas áreas e alternar entre blocos e tabela. A preferência de apresentação permanece neste navegador.
2. Criar ou editar uma área em modal, com prévia que só se aplica ao salvar. Cancelar um rascunho alterado exige escolher entre continuar editando e descartar.
3. Abrir a área por seu título ou bloco ativo. A seção TEMAS lista os temas diretos e suas aulas no ramo. O menu Criar oferece Criar Tema e Criar Aula; a segunda ação pertence a 002.
4. Criar um tema na área ou um subtópico em tema ativo, escolhendo localização na própria área. Após salvar, navegar ao registro criado.
5. Abrir um tema e alternar Aulas/Subtópicos; consultar filhos, buscar onde há campo de busca e usar caminhos para voltar aos ancestrais.
6. Mover tema para área ou tema ativo da mesma área, fora de seu próprio ramo. Colocá-lo ao fim dos irmãos do destino, mantendo descendentes e identidade.
7. Arquivar uma área para pausar seu uso; restaurar em Arquivados. Excluir envia à Lixeira após confirmação. Restaurar da lixeira devolve à seção anterior. Exclusão definitiva exige nova confirmação na Lixeira.

8. Em Minhas áreas, escolher Importar área, selecionar um arquivo .md e consultar a prévia hierárquica com temas, subtópicos, aulas, níveis e totais. Ajustar o nome da área e optar por importar conclusões antes de confirmar. Cancelar não cria registros; confirmar cria uma nova área, permite Desfazer e abre essa área.

## Informações e validações

| Informação | Preenchimento | Regra |
| --- | --- | --- |
| Título da área | Obrigatório | Remover espaços das extremidades; rejeitar vazio. Não presumir unicidade por nome. |
| Descrição e capa | Opcionais | Sem capa, usar apresentação neutra; não carregar imagem desconhecida automaticamente. |
| Prioridade | Padrão Média | Baixa, Média, Alta, Muito Alta; inválida é rejeitada. Não altera progresso nem ordena automaticamente. |
| Imagem importada | Opcional | JPG, PNG ou WebP, até 8 MB; arquivo legível; rejeitar SVG e formatos inválidos. |
| Nome do tema | Obrigatório | Nome não vazio e pai ativo da mesma área. |
| Nível, resumo, aprendizado esperado | Opcionais | Nível: sem nível, Básico, Intermediário ou Avançado; não bloqueia acesso. |
| Localização | Obrigatória para tema | Área ou tema ativo; sem ciclos, sem mover para si ou para descendente. |

Preparar a capa antes de salvar, com troca/remoção no rascunho, prévia horizontal 16:9 e mensagem em caso de erro. A redução para até 1200 px e o limite interno do formato preparado são referências do importador local, não uma escolha de infraestrutura definitiva.

### Regras da importação Markdown

- Arquivo .md de até 1 MB, com até 200 temas/subtópicos e 1.000 aulas; exigir pelo menos um tema e uma aula em checklist.
- Aceitar títulos Markdown (# Área opcional, ## Tema, ### Subtópico, até o nível de título aceito pelo formato) ou temas numerados (1. Tema, 1.1. Subtópico). Não misturar os dois modelos na mesma hierarquia; essa combinação não tem garantia de validação no parser atual.
- Associar checklists [ ] e [x]/[X], com ou sem marcador de lista, ao último tema declarado; preservar ordem e pais. Recusar aula antes de tema, salto de nível Markdown, pai numerado ausente, numeração repetida, título de tema vazio e nível desconhecido.
- Converter Base/Profissional/Especialização para Básico/Intermediário/Avançado; aceitar também esses nomes internos. Nível é opcional e não bloqueia acesso.
- Sugerir o nome pelo título # inicial ou pelo nome do arquivo; permitir ajuste, exigir nome não vazio e limitar o campo a 200 caracteres no modal.
- Rejeitar linhas não reconhecidas informando a linha quando disponível. Não importar descrições, links, projetos, capas ou identidades anteriores.
- Por padrão, todas as aulas ficam pendentes. A opção de conclusões segue [002](../002-aulas-e-estudo/spec.md#entrada-de-aulas-por-importação).

## Requisitos verificáveis

- REQ-001-01 [P] → US-001-01: QUANDO abrir Minhas áreas, O SISTEMA DEVE separar Áreas, Arquivados e Lixeira com suas contagens, inclusive quando uma coleção estiver vazia.
- REQ-001-02 [P] → US-001-01: QUANDO alternar blocos/tabela, O SISTEMA DEVE manter a mesma coleção e salvar a preferência de apresentação. A tabela deve apresentar área, prioridade, progresso de estudo e ações, sem capa ou descrição.
- REQ-001-03 [P] → US-001-01: QUANDO criar ou editar uma área, O SISTEMA DEVE validar título/prioridade, refletir o rascunho na prévia e aplicar os dados somente ao confirmar.
- REQ-001-04 [P] → US-001-01: QUANDO importar, trocar ou remover capa, O SISTEMA DEVE atualizar a prévia sem alterar o registro salvo antes da confirmação; em falha, informar o motivo e manter o formulário utilizável.
- REQ-001-05 [P] → US-001-02: QUANDO abrir uma área ativa, O SISTEMA DEVE mostrar diretamente seus temas em linhas, com nome, quantidade de aulas do ramo e acesso ao tema, além do menu Criar.
- REQ-001-06 [P] → US-001-02: QUANDO criar tema/subtópico, O SISTEMA DEVE permitir pesquisar localizações ativas da mesma área e apresentar nome, nível e contexto do rascunho antes de salvar.
- REQ-001-07 [P] → US-001-02: QUANDO abrir um tema, O SISTEMA DEVE oferecer Aulas e Subtópicos com contagens de itens diretos, busca correspondente e ação de criação; os subtópicos devem usar a mesma lista de TEMAS da área, com nome, quantidade de aulas do ramo e acesso por linha; filhos vazios não bloqueiam navegação.
- REQ-001-08 [P] → US-001-02: QUANDO usar busca ou filtro disponível no agrupamento/localização, O SISTEMA DEVE restringir os resultados ao escopo informado, tratar diferenças de caixa/acentos na busca e indicar ausência de resultados sem apagar conteúdo.
- REQ-001-09 [P] → US-001-03: QUANDO mover um tema, O SISTEMA DEVE oferecer apenas destinos válidos da mesma área, mostrar o novo caminho e preservar seus descendentes, marcações e vínculos.
- REQ-001-10 [P] → US-001-02: QUANDO usar menu, seletor, abas ou modal, O SISTEMA DEVE permitir teclado, foco identificável, fechamento por Escape e retorno de foco; alterações não salvas devem exigir confirmação de descarte.
- REQ-001-11 [P] → US-001-04: QUANDO arquivar uma área, O SISTEMA DEVE preservar ramo, capa e conclusões, retirá-la do percurso ativo e permitir restauração. Seus conteúdos ficam inacessíveis para estudo enquanto a área não estiver ativa.
- REQ-001-12 [P] → US-001-04: QUANDO solicitar exclusão de uma área, O SISTEMA DEVE confirmar a ação com os totais afetados de aulas, temas diretos e projetos, incluindo itens do ramo arquivados; cancelar pelo editor deve recuperar seu rascunho.
- REQ-001-13 [P] → US-001-04: QUANDO confirmar envio à Lixeira, O SISTEMA DEVE manter os registros recuperáveis, oferecer Desfazer por 20 segundos e permitir restauração posterior sem prazo automático, para a seção anterior da área.
- REQ-001-14 [P] → US-001-04: QUANDO confirmar exclusão definitiva de uma área na Lixeira, O SISTEMA DEVE apagar apenas essa área, seu ramo, projetos associados e eventos desse ramo, sem Desfazer; fora da Lixeira, a operação deve ser recusada.
- REQ-001-15 [P] → US-001-02: QUANDO acessar conteúdo de uma área arquivada/na Lixeira por endereço antigo, O SISTEMA DEVE explicar a indisponibilidade e oferecer acesso à coleção adequada; conteúdo inexistente deve apresentar retorno às áreas.
- REQ-001-16 [P] → US-001-02: QUANDO abrir a prévia rápida de uma área ativa, O SISTEMA DEVE apresentar totais e retomada com pendências da disciplina de referência; sem pendências, apresentar estado vazio/concluído. A integração de novas visitas está registrada em 002.
- REQ-001-17 [P/C] → US-001-01: QUANDO disponibilizar a base inicial, O SISTEMA DEVE usar o catálogo atualizado sem duplicar ou sobrescrever registros existentes. A massa local ilustra os dados; sua disponibilização definitiva deve ser verificada na implementação.
- REQ-001-18 [P/C] → US-001-01: QUANDO salvar falhar, O SISTEMA DEVE informar que a alteração não foi persistida e manter possibilidade de recuperação/tentativa. O modo apenas em sessão da prévia não equivale ao requisito de continuidade da SPEC-006.

- REQ-001-19 [P] → US-001-05: QUANDO selecionar um roadmap, O SISTEMA DEVE validar arquivo, limites e estrutura antes de habilitar a confirmação, apresentar prévia hierárquica e totais e permitir ajustar o nome sem criar registros antecipadamente.
- REQ-001-20 [P] → US-001-05: QUANDO confirmar importação válida, O SISTEMA DEVE criar uma nova área com temas/subtópicos, níveis e aulas na sequência informada, preservar áreas existentes e oferecer Desfazer. Reimportar o mesmo arquivo cria outra área, sem deduplicação ou mesclagem.
- REQ-001-21 [P] → US-001-05: QUANDO leitura, análise ou criação da estrutura falhar, O SISTEMA DEVE informar o problema e não deixar uma área parcialmente criada. Falha de persistência após criação segue REQ-001-18 e SPEC-006; não equivale a desfazer a operação em memória.

## Critérios de aceite

- CA-001-01 → REQ-001-01/02: Dadas áreas nas três coleções, alternar a coleção e a exibição mantém contagens e apresenta os mesmos registros; recarregar preserva a preferência de blocos/tabela.
- CA-001-02 → REQ-001-03/04: Criar área com título vazio falha; título válido inicia prioridade Média. Trocar capa muda apenas a prévia até salvar; imagem inválida mantém os dados e permite correção.
- CA-001-03 → REQ-001-05/06/07: Criar tema e subtópico na mesma área mostra o caminho correto, permite navegar pelas abas e criar aulas no tema. Outra área e temas inativos não aparecem como destinos.
- CA-001-04 → REQ-001-08/09: Buscar um destino com variação de acento/caixa o encontra; mover tema mantém seu ramo e impede ciclos ou travessia de áreas.
- CA-001-05 → REQ-001-10/12: Alterar um formulário e fechá-lo por Escape solicita descarte; cancelar a exclusão iniciada no editor devolve o rascunho e seu foco utilizável.
- CA-001-06 → REQ-001-11/13/15: Arquivar área com aulas concluídas preserva seus valores na coleção. Excluir essa área e restaurar da Lixeira devolve a Arquivados; restaurá-la novamente permite estudar.
- CA-001-07 → REQ-001-12/13/14: Confirmar envio à Lixeira permite desfazer por 20 segundos; expirar o aviso mantém a restauração pela Lixeira. Exclusão definitiva exige outra confirmação e não remove outras áreas.
- CA-001-08 → REQ-001-16: Prévia de área vazia oferece orientação para começar; área com aulas pendentes mostra a disciplina e seus itens; área com todas concluídas não inventa próxima aula.
- CA-001-09 → REQ-001-17/18 [C para o produto]: Repetir a preparação não duplica a trilha nem apaga edições; falha de gravação não é apresentada como persistência confirmada.

- CA-001-10 → REQ-001-07: Com subtópicos existentes, apresentar linhas com nome, total de aulas do ramo e navegação, no mesmo padrão dos temas da área, sem cards. Busca sem resultados e agrupamento vazio apresentam estados distintos.
- CA-001-11 → REQ-001-19/20: Importar exemplos válidos de títulos e numeração preserva pais, ordem e níveis. Cancelar a prévia não cria área; confirmar cria nova área e Desfazer a remove sem alterar registros anteriores.
- CA-001-12 → REQ-001-19/21: Arquivo fora dos limites, aula sem tema, salto de nível, numeração repetida ou linha inválida impedem confirmação; corrigir ou trocar o arquivo permite tentar novamente. Falha de criação não deixa ramo parcial.
- CA-001-13 → REQ-001-20: Importar duas vezes o mesmo arquivo cria duas áreas independentes; não aplicar a regra de inicialização sem duplicações do REQ-001-17 à importação explícita.

## Fora do recorte atual e pontos de revisão

Não restaurar arraste/ordenação manual de áreas nem os painéis e abas removidos da página da área. Reordenação e arquivamento individual de temas não têm controles atuais e não são declarados entregues. A presença de métodos internos não amplia a referência de interface.

A exclusão definitiva atualiza o limite antigo de somente arquivamento para áreas, conforme RP-03. Preservação permanente do histórico não se aplica a conteúdo explicitamente apagado nessa operação. Confirmar os aceites no produto antes de declarar implementação concluída.

## Condição para planejamento

Revisar os fluxos e as mudanças RP-01 a RP-04/RP-10. A solução técnica, persistência definitiva e integração das demais specs serão descritas em design.md quando essa etapa começar.

[Voltar ao mapa](../README.md)
