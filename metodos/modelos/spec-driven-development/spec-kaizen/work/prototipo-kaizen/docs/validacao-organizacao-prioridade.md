# Arraste das áreas e seletor de prioridade — 04/12/2026

> Atualização de 04/12/2026: o usuário solicitou remover a movimentação dos blocos. Foram retirados arraste, alças, atalhos e diálogo de organização, operações específicas e seus testes. O novo seletor de prioridade e as ações de arquivar/excluir/restaurar pelo menu foram preservados. Os 18 testes restantes, lint, formatação e build passaram após a remoção. As seções abaixo são o registro histórico anterior à remoção.

## Organização das áreas

- Os cards podem ser arrastados pelo corpo com mouse ou pela alça de pontos. Em telas de toque, a alça reserva o gesto de arraste; o restante do card permite a rolagem normal.
- Soltar sobre outro card indica a posição anterior ou posterior. A tabela usa o mesmo mecanismo para as linhas, e ambas as visualizações compartilham a ordem persistida.
- As abas Áreas, Arquivados e Lixeira recebem os cards, inclusive quando a página de destino estiver vazia. Após o movimento a página de destino é aberta. O destino escolhido explicitamente define o novo estado da área.
- A Lixeira mantém os dados recuperáveis. O arraste nunca exclui definitivamente uma área. Há desfazer por 20 segundos.
- Clique ou Enter na alça abre Organizar área, com página de destino e posição. Alt + setas reorganiza dentro da página; Escape cancela um arraste em andamento.
- O domínio valida a página e a posição antes de modificar os dados. Capa, prioridade, conteúdos, arquivamentos próprios de subtópicos e progresso são preservados.

## Seletor de prioridade

A lista nativa foi substituída por um combobox com opções de bandeiras coloridas, destaque da seleção e marca de confirmação. Há navegação por setas, Home, End e digitação do início do nome; Enter confirma, Escape fecha somente a lista e Tab segue a navegação. A lista permanece dentro da camada do modal, sem ser cortada pela rolagem dos campos.

## Verificações

- Testes de dados: ordenação nas três páginas, persistência, seis transições entre páginas, posicionamento antes de outra área, preservação de dados, posições inválidas, operações sem efeito e recuperação por snapshot de desfazer.
- Testes de composição: alças nos cards salvos, ausência de arraste na prévia, exclusão da própria área nas posições de destino e contrato do novo seletor.
- Navegador integrado em origem de teste `localhost`: arraste pela alça e pelo corpo do card, reordenação por Alt + seta, recarga, movimentos Áreas → Arquivados → Lixeira → Áreas, organização pelo diálogo e desfazer, reordenação por arraste na tabela e soltura fora de destino sem alteração.
- Novo seletor: conferência visual, setas/Enter, End, Escape mantendo o modal aberto, persistência de Muito Alta após recarregar e recuperação do rascunho de Baixa ao cancelar a exclusão.
- Conferência em 320 px do diálogo de organização e da lista de prioridades. A página não apresentou transbordamento horizontal. Console sem erros ao final.
- As duas áreas criadas para testes ficaram recuperáveis na Lixeira da origem `localhost`. A origem principal `127.0.0.1` não foi usada para alterar os dados do usuário.

Comandos finais: `npm test`, `npm run lint`, `npm run format:check` e `npm run build`. Não houve teste em dispositivo físico de toque nem auditoria completa de acessibilidade. A rolagem automática durante arraste e o cancelamento por Escape estão implementados, mas não foram exercitados nesta conferência do navegador. A exportação Figma de referência foi preservada.
