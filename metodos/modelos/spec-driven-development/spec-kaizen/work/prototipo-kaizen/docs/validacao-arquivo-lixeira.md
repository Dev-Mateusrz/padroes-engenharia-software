# Arquivados e lixeira — 04/12/2026

## Comportamento

A fileira abaixo do cabeçalho de Minhas áreas reúne Áreas, Arquivados e Lixeira, com indicação da página atual e contagens. As páginas preservam a alternância entre blocos e tabela. As URLs são `#/areas`, `#/areas/archived` e `#/areas/trash`.

- **Arquivar:** disponível nos três pontos da área ativa. Guarda a área com os conteúdos, a capa e o progresso, retirando-a do percurso ativo. Há desfazer e restauração em Arquivados.
- **Excluir área:** envia a área para a Lixeira, inclusive quando ela estava arquivada. O diálogo informa os totais afetados. Há desfazer por 20 segundos e restauração posterior sem prazo automático.
- **Restaurar área:** disponível nos menus de Arquivados e Lixeira. A restauração da Lixeira respeita o estado anterior: uma área que estava arquivada volta para Arquivados. A restauração em Arquivados a devolve para Áreas.
- **Excluir definitivamente:** disponível apenas na Lixeira, com confirmação explícita. Remove a área, seus descendentes, projetos e eventos associados. Não oferece desfazer.

Os estados continuam no armazenamento local existente. As áreas arquivadas ou na lixeira não permitem estudar ou editar seus conteúdos. As contagens de progresso são preservadas nas duas listas. Arquivamentos próprios de subtópicos permanecem após restaurar a área.

## Verificações

- Testes de domínio: transições, progresso, preservação da capa e dos descendentes, persistência, restauração ao estado anterior, bloqueio de alterações em conteúdo inativo, remoção definitiva restrita à lixeira e isolamento das demais áreas.
- Testes de composição: navegação com página atual, coleções separadas, progresso em blocos e tabela e ausência de links de estudo nas áreas inativas.
- Navegador integrado em `localhost`, com armazenamento separado da origem principal `127.0.0.1`: arquivamento, recarga, tabela de arquivados, exclusão de área arquivada, recarga da lixeira, restauração em duas etapas, desfazer de arquivamento, exclusão pelo editor e desfazer, acesso direto por URL a área arquivada e retorno para Arquivados.
- Conferência da confirmação de exclusão definitiva, cancelada sem apagar a área na interface. A remoção definitiva foi exercitada nos testes de domínio.
- Conferência visual em desktop e 320 px. Em 320 px a largura da página permaneceu em 320 px, com as três páginas acessíveis.
- Console sem erros ao final dos fluxos. A área de exemplo usada na sessão de teste voltou para Áreas.

Comandos finais: `npm test`, `npm run lint`, `npm run format:check` e `npm run build`. Não houve teste em todos os navegadores nem auditoria completa de acessibilidade. A exportação Figma de referência foi preservada.
