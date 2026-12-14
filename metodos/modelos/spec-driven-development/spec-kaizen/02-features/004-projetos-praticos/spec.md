# 004 — Projetos práticos

## Identificação

- Estado: spec atualizada para revisão em 13/12/2026; **fluxo de gestão ainda não prototipado**.
- Fontes: [decisões CTX-P09/P10](../../00-contexto/decisoes-complementares.md), [catálogo](../../00-contexto/catalogo-inicial.md) e [revisão do protótipo](../../00-contexto/revisao-prototipo-2026-12-13.md).
- [P] é evidência demonstrativa; [C] é requisito mantido do contexto, ainda sem interface completa.
- Relações: área/tema de origem de 001, aulas de 002, indicadores de 003 e planejamento de 005.

## Objetivo e histórias

Organizar projetos que consolidam o aprendizado e registrar sua conclusão sob controle do usuário, sem avaliação obrigatória de entrega.

- US-004-01: Como usuário, quero criar e editar projetos conforme meus objetivos.
- US-004-02: Como usuário, quero relacionar a prática às aulas e aos tópicos de origem.
- US-004-03: Como usuário, quero concluir/reabrir um projeto e guardar links da entrega.

## Cobertura atual e escopo previsto

O catálogo local contém quatro projetos com nome, origem e marcação inicial não concluída. O modelo os consulta para totais/prévias e os remove ao excluir definitivamente sua área. Não há rota, formulário, seleção de aulas, checklist de projeto ou persistência de uma edição de projeto por fluxo de interface.

Esta spec descreve o fluxo pretendido da funcionalidade [C]; não transforma a presença de quatro objetos na massa em cadastro aprovado ou implementado. A organização visual futura deve seguir o percurso de origem e os padrões de interação observados, sem inventar uma tela já validada.

## Informações e validações

| Informação | Preenchimento | Regra |
| --- | --- | --- |
| Título e tema de origem | Obrigatórios | Nome não vazio e tema ativo, com área identificável. |
| Escopo | Aulas ou Consolidado | Aulas permite seleção na mesma área; Consolidado usa aulas ativas de seu tema e descendentes. |
| Objetivo, descrição e sugestões | Opcionais | Preenchimento gradual, preservado em edições. |
| Critérios | Lista opcional | Orientações, sem necessidade de marcar todos para concluir. |
| Links de repositório/resultado | Opcionais | URL informada deve usar HTTP/HTTPS; vazio não impede conclusão. |
| Conclusão | Binária e reversível | Pendente/Concluído, independente das aulas. |
| Data planejada | Opcional | Regra de planejamento em 005. |

## Fluxos previstos

1. Acessar projetos pelo contexto da área/tema ou por sua seção própria, identificando o caminho completo.
2. Criar com título, origem e escopo; completar informações e vínculos conforme a preferência do usuário.
3. Consultar aulas abrangidas: seleção explícita na mesma área ou abrangência automática do consolidado.
4. Marcar conclusão ou reabertura livremente, registrando o evento e recalculando os indicadores de projetos/geral, sem alterar aulas.
5. Incluir/corrigir links e orientações sem transformar critérios em bloqueios de conclusão.

## Requisitos verificáveis

- REQ-004-01 [C] → US-004-01: QUANDO criar/editar projeto, O SISTEMA DEVE validar título e tema de origem ativo, apresentar o caminho da área e manter rascunho em caso de erro ou cancelamento protegido.
- REQ-004-02 [C] → US-004-02: QUANDO definir escopo Aulas, O SISTEMA DEVE permitir selecionar aulas da mesma área, inicialmente sugerindo as do tema de origem, sem duplicar vínculo de uma aula no projeto.
- REQ-004-03 [C] → US-004-02: QUANDO definir escopo Consolidado, O SISTEMA DEVE identificar as aulas ativas do tema e seus descendentes e atualizar essa abrangência quando o ramo mudar, sem alterar a conclusão do projeto.
- REQ-004-04 [C] → US-004-01: QUANDO consultar um projeto, O SISTEMA DEVE mostrar origem, escopo, informações preenchidas, orientações e situação; dados opcionais ausentes devem ser apresentados como não informados, sem inventar entrega.
- REQ-004-05 [C] → US-004-03: QUANDO marcar/desmarcar a conclusão, O SISTEMA DEVE manter a ação livre de exigência de critérios, links ou aulas concluídas e registrar sua data/evento, sem modificar o estudo.
- REQ-004-06 [C] → US-004-03: QUANDO alterar um link, O SISTEMA DEVE validar seu formato/protocolo sem exigir comprovação automática do repositório ou da publicação e preservar o restante do formulário se inválido.
- REQ-004-07 [C] → US-004-02: QUANDO a mesma aula aparecer em projetos diferentes, O SISTEMA DEVE manter projetos independentes e contar cada projeto uma vez no indicador próprio; nenhuma conclusão deve concluir ou reabrir outro registro.
- REQ-004-08 [P/C] → US-004-02: QUANDO a área de origem for arquivada ou enviada à Lixeira, O SISTEMA DEVE retirar seus projetos do percurso ativo e preservar seus dados para restauração. Exclusão definitiva segue a remoção do ramo especificada em 001.
- REQ-004-09 [C] → US-004-01: QUANDO arquivar/restaurar um projeto individualmente, O SISTEMA DEVE preservar identidade, vínculos e histórico e recalcular o conjunto ativo. Esse controle não está demonstrado no protótipo.
- REQ-004-10 [C] → US-004-03: QUANDO concluir, reabrir, cadastrar ou retirar projeto do conjunto ativo, O SISTEMA DEVE atualizar os indicadores de 003 sem alterar a conclusão automática de temas por suas aulas.
- REQ-004-11 [C] → US-004-01: QUANDO uma gravação falhar, O SISTEMA DEVE informar a falta de confirmação e permitir recuperar o preenchimento e tentar novamente, conforme 006.

## Critérios de aceite previstos

- CA-004-01 → REQ-004-01/02/04: Criar projeto no tema Fundamentos com duas aulas da área permite consultar suas origens; aula de outra área é recusada sem perder o formulário.
- CA-004-02 → REQ-004-03/07: Consolidado inclui aula nova do ramo sem se desmarcar; aula compartilhada por dois projetos não acopla suas conclusões.
- CA-004-03 → REQ-004-05/06: Concluir sem link e com orientações ainda não cumpridas é permitido. Corrigir URL inválida exige apenas a correção do campo, sem desmarcar aulas.
- CA-004-04 → REQ-004-05/10: Concluir projeto aumenta seu indicador; reabrir retira sua conclusão atual e mantém o evento anterior. Aula concluída e estado do tema baseado nas aulas permanecem intactos.
- CA-004-05 → REQ-004-08/09: Arquivar área ou projeto o retira dos totais ativos; restaurar recupera as marcações. Excluir definitivamente a área remove seus projetos sem afetar projetos de outras áreas.
- CA-004-06 → REQ-004-01/11: Cancelar rascunho alterado protege o preenchimento; falha ao salvar não apresenta como persistido um projeto que não foi confirmado.

## Fora de escopo e condição para planejamento

Construir ou executar os projetos, validar código/competência automaticamente, publicar entregas, fazer upload de evidências ou exigir aprovação de terceiros. Não herdar os critérios obrigatórios do legado.

Revisar esta capacidade antes de criar seu design: o protótipo só fornece referências de dados e padrões gerais de navegação/formulário. Não existem aceites de interface de projetos já demonstrados.

[Voltar ao mapa](../README.md)
