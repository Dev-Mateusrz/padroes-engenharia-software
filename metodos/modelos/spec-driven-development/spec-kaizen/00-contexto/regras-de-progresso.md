# Regras de progresso e conclusão

Decisão CTX-P07, definida em 30/11/2026 por delegação do usuário. Complementa as respostas 7, 9, 10, 11 e 13. Ver [origem e alcance das decisões](decisoes-complementares.md).

Alinhamento em 13/12/2026: as fórmulas abaixo são a regra do produto pretendido. Os cards/tabela do protótipo mostram **progresso de estudo**, usando apenas aulas. O geral de aulas + projetos e a contagem global de áreas concluídas ainda não têm interface completa. Ver [SPEC-003](../02-features/003-progresso-e-indicadores/spec.md) e [RP-08](revisao-prototipo-2026-12-13.md).

## Unidades e escopo

- Aula e projeto são unidades independentes, com peso igual dentro de seu indicador. Cada registro conta uma vez no escopo, independentemente da profundidade, de quantos conteúdos aborda ou de quantos projetos referenciam uma aula.
- Para um tópico, considerar suas aulas diretas e todas as aulas de seus descendentes. Para uma área, considerar todas as aulas e todos os projetos ativos de sua árvore.
- Agrupamentos são visões derivadas dessas unidades. Seus totais e estados aparecem na visão geral, mas não são somados novamente ao cálculo geral: criar mais subtópicos não pode aumentar o peso das mesmas aulas.
- Registros arquivados ou na Lixeira, inclusive os pertencentes a seus ramos, não entram nos agregados do percurso ativo. Suas contagens de estudo podem ser exibidas na coleção correspondente para preservar a referência anterior. A exclusão definitiva de uma área remove o ramo e seus eventos, conforme a SPEC-001.

## Indicadores

Usar A = aulas ativas, Ac = aulas concluídas, P = projetos ativos, Pc = projetos concluídos no escopo consultado.

| Indicador | Cálculo |
| --- | --- |
| Aulas | Ac / A × 100; mostrar Ac de A. |
| Projetos | Pc / P × 100; mostrar Pc de P. |
| Estudo do tópico/subtópico | Ac / A × 100, incluindo aulas de seus descendentes. |
| Geral da área | (Ac + Pc) / (A + P) × 100. |
| Áreas concluídas | Áreas concluídas / áreas ativas com ao menos uma aula ou projeto ativo × 100; mostrar concluídas de elegíveis. |

Mostrar quantidade e percentual, com até uma casa decimal. Decidir estados com contagens exatas, sem depender de arredondamento. O progresso geral pode aparecer arredondado como 100% sem permitir conclusão se ainda existir pendência; nesse caso, a quantidade pendente e o estado continuam explícitos.

Denominador zero resulta em 0% e indicação “Sem aulas”, “Sem projetos” ou “Sem conteúdo”, conforme o escopo. Nunca concluir automaticamente um escopo vazio. Áreas vazias ficam visíveis como rascunho e são informadas separadamente do contador de áreas elegíveis.

## Tópicos e subtópicos

- **Pendente:** sem aulas ou nenhuma aula concluída no escopo.
- **Fazendo:** pelo menos uma aula concluída e pelo menos uma pendente no escopo.
- **Concluído:** pelo menos uma aula ativa e todas as aulas do escopo concluídas.

Um tópico pai usa o conjunto das aulas diretas e dos descendentes, sem média simples dos percentuais dos filhos. Um filho vazio não acrescenta trabalho ao pai nem bloqueia a conclusão do pai; permanece identificado como sem aulas.

Projetos pendentes não impedem a conclusão de tópicos. Concluir projetos não conclui aulas. As marcações “Terminar o Material” e “Revisar Conteúdo” também não interferem nesses estados.

## Áreas

Uma área é concluída quando tem ao menos uma unidade ativa (aula ou projeto), todas as suas aulas ativas estão concluídas e todos os seus projetos ativos estão concluídos. Sem projetos cadastrados, basta concluir suas aulas; sem aulas, basta concluir os projetos existentes. Tópicos vazios não bloqueiam essa condição.

O estado da área é Pendente quando não há nenhuma unidade concluída, Fazendo quando há avanço mas falta condição de conclusão, e Concluído quando atende à regra acima. Uma área sem aulas e sem projetos permanece Pendente e fora do contador de áreas elegíveis.

**Escolha de produto:** a área representa o percurso completo de estudo e prática. Por isso, projetos afetam sua conclusão e o progresso geral, mantendo-se independentes das aulas e da conclusão dos tópicos.

## Atualizações e histórico

Recalcular os indicadores e estados após marcar/desmarcar, criar, mover, arquivar ou restaurar registros. Renomear e reordenar não alteram contagens nem percentuais.

Uma nova aula ou projeto pendente pode reabrir uma área concluída. Uma nova aula pendente também reabre seus tópicos ancestrais. Preservar o registro das conclusões anteriores; não manter uma conclusão atual que deixou de atender à regra.

Arquivar pode aumentar o percentual atual ao retirar trabalho ativo; restaurar pode reduzi-lo. Mostrar a mudança de escopo, mantendo o histórico. Detalhes de movimentação e arquivamento estão em [CTX-P10](decisoes-complementares.md#ctx-p10--alterações-arquivo-e-histórico).

## Exemplos de conferência

| Situação | Resultado esperado |
| --- | --- |
| Área com 10 aulas, 8 concluídas; 2 projetos, 1 concluído | Aulas 80%; projetos 50%; geral 9/12 = 75%; área Fazendo. |
| Todas as 10 aulas concluídas; 1 dos 2 projetos concluído | Tópicos com aulas concluídos; geral 11/12 = 91,7%; área Fazendo. |
| 10 aulas e 2 projetos concluídos | Geral 100%; área Concluída. |
| 10 aulas concluídas, nenhum projeto | Projetos 0%, “Sem projetos”; geral 100%; área Concluída. |
| Acrescentar uma aula pendente à área anterior | Aulas e geral 10/11 = 90,9%; área e ancestrais da aula voltam a Fazendo. |
| Pai com filhos de 2 e 8 aulas; somente as 2 primeiras concluídas | Estudo do pai 2/10 = 20%, sem média dos filhos. |
| Área vazia | 0%, Pendente, sem conclusão automática e fora do contador de áreas elegíveis. |

[Voltar ao contexto](README.md)
