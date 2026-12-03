# Protótipos Kaizen no Figma

Esta pasta pertence ao workspace do projeto e permite acesso direto aos códigos locais. A exportação é manual: alterações no Figma não são sincronizadas automaticamente com o computador, e alterações locais não são enviadas automaticamente ao Figma.

## Layouts existentes

| Layout | Papel | Código local | Situação |
| --- | --- | --- | --- |
| [V1.0 — Base Referêncial](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=52-3) | Referência visual | Exportação atual pendente | A cópia histórica não foi validada contra o Figma atual. |
| [V1.1 — Estrutura Principal](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=72-3) | Estrutura principal | Exportação atual pendente | Ainda no Figma. |
| [V1.2 — Estrutura Minhas Áreas](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=107-59) | Funcionalidade em desenvolvimento | [v1.2-minhas-areas/](v1.2-minhas-areas/) | Cartão compacto com status e prévia por mouse ou foco do teclado. Quatro arquivos aplicados à camada V1.2 pelo editor do Figma em 02/12/2026; prévia conferida. |

Os três layouts no Figma não foram modificados durante esta organização. As exportações atuais de V1.0 e V1.1 ficaram pendentes porque a captura da janela passou a retornar uma tela preta e não foi possível ativá-la; o conector também atingiu seu limite de chamadas.

## Estrutura

- [v1.2-minhas-areas/](v1.2-minhas-areas/): 27 arquivos a partir da exportação, com código, estilos, dependências fixadas e configuração do Figma. O cartão e sua prévia receberam ajustes em views.js, app.js, hover-preview.js e responsive.css. As pastas geradas node_modules e dist foram excluídas da extração.
- [historico/](historico/README.md): duas fontes locais anteriores e um arquivo com validações e visualizações antigas.
- [layouts.json](layouts.json): identificação dos layouts, situação de cada exportação e hashes SHA-256 da exportação original da V1.2 e indicação dos arquivos modificados localmente.
- [organizacao.json](organizacao.json): registro das movimentações, verificações e arquivos temporários removidos.

## Executar a cópia local

Entre em v1.2-minhas-areas, instale as dependências com pnpm install --frozen-lockfile e execute pnpm dev. A instalação de dependências e o build não foram executados nesta rodada. O cartão foi validado em uma prévia local isolada.

Antes de futuras alterações, confira qual layout foi solicitado. Para atualizar uma cópia local, exporte novamente o código da camada correspondente; os nomes internos antigos de título e pacote podem continuar mencionando V1.1 dentro da V1.2.

A prévia da área exibe nome, descrição, status, totais de aulas, disciplinas e projetos, até quatro conteúdos diretos e um link para a página da área. O status é Feito quando existe ao menos uma aula e todas estão concluídas; nos demais casos é A Fazer. Conteúdos bloqueados continuam sem link individual. A opção de prévia lateral foi removida do menu das áreas.

O modal de criação e edição de área usa campos de nome e descrição, seleção visual de cor e prévia do cartão em tempo real. Criação, preenchimento da edição, descarte de alterações e responsividade de 320 a 1920 px foram verificados localmente; a aparência atualizada foi conferida no Figma.

A exclusão de área foi implementada e validada localmente em app.js, domain.js e responsive.css. O menu oferece Excluir área, com confirmação dos conteúdos afetados e Desfazer por 20 segundos. A remoção inclui descendentes, projetos e histórico da área, preservando outras áreas. A aplicação desta funcionalidade ao Figma ficou pendente: a janela nativa ficou indisponível e o upload no editor web perdeu a conexão antes de ser confirmado. Confira possíveis cópias temporárias antes de repetir a transferência; os detalhes estão em pendingSync no layouts.json.
