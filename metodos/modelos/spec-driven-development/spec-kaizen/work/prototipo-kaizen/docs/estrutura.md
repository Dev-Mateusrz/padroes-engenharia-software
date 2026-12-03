# Estrutura para evolução do protótipo

## Responsabilidades

| Mudança                                               | Arquivos principais                  |
| ----------------------------------------------------- | ------------------------------------ |
| Card, tabela, editor e prévia da área                 | `src/features/areas/views.js`        |
| Importação e preparação da capa                       | `src/features/areas/import-cover.js` |
| Validação da imagem persistida                        | `src/domain/area-cover.js`           |
| Preferência de blocos ou tabela                       | `src/app/preferences.js`             |
| Listagem de áreas ou conteúdo da área                 | `src/features/areas/pages.js`        |
| Campos e prévia dos formulários                       | `src/features/content/views.js`      |
| Confirmação, descarte ou ciclo de vida de diálogos    | `src/features/content/dialogs.js`    |
| Ações de clique, envio, busca e teclado               | `src/app/events.js`                  |
| Disciplinas e subtópicos                              | `src/features/topics/pages.js`       |
| Estudo, materiais e histórico de aulas                | `src/features/study/views.js`        |
| Hierarquia, criação, edição, exclusão ou progresso    | `src/domain/model.js`                |
| Estado salvo e recuperação de falhas de armazenamento | `src/app/storage.js`                 |
| Endereços de navegação                                | `src/app/routes.js`                  |
| Barra lateral e caminho de navegação                  | `src/app/shell.js`                   |
| Menus, ícones, botões ou comportamento da prévia      | `src/shared/ui/`                     |
| Massa inicial para uma experiência                    | `src/data/seed.js`                   |
| Aparência e responsividade                            | `src/styles/`                        |

## Fluxo de execução

`main.js` carrega os estilos e inicializa `createApp()`. O controlador recupera os dados salvos ou os exemplos, cria o modelo e conecta as fábricas de páginas e diálogos. Cada fábrica recebe suas dependências de forma explícita. Nenhum módulo publica nomes em `window`.

O domínio concentra as operações sobre áreas, tópicos e aulas. Os eventos convertem a ação do usuário em operação, persistem o estado e atualizam a tela. O estado temporário da interface é compartilhado pela aplicação; filtros e aba selecionada ficam separados dos dados persistidos. Os diálogos guardam o rascunho até o envio.

Os templates continuam usando o HTML e as classes da referência. Textos digitados pelo usuário passam pelo escape de HTML nos templates, e links de materiais aceitam HTTP/HTTPS. Os estilos mantêm a ordem `base`, `refinements`, `study`, `responsive`, `areas`, pois as últimas folhas ajustam as anteriores. A folha `areas` contém os ajustes atuais dos cards, da tabela e do modal, enquanto as anteriores preservam a base da referência.

## Decisões desta base

- Preservar a referência em `work/figma/v1.2-minhas-areas` e trabalhar numa cópia independente.
- Usar módulos nativos, removendo a dependência da ordem dos scripts globais e os plugins específicos do ambiente do Figma.
- Separar a camada visual do modelo, dos dados de exemplo e da persistência local.
- Abrir em **Minhas áreas**, com título que identifica o protótipo.
- Usar uma chave de armazenamento exclusiva e tratar falhas ou dados incompatíveis sem impedir a abertura.
- Tratar rotas incompletas e codificações inválidas; endereços de registros inexistentes exibem o estado de conteúdo não encontrado.
- Liberar as disciplinas e aulas de Desenvolvimento Web, removendo o bloqueio herdado da referência.
- Separar as visualizações das áreas em um módulo próprio e usar o mesmo renderizador de card no bloco salvo e na prévia do editor.
- Persistir a capa opcional nos dados da área e a preferência de visualização em uma chave separada. Imagens são preparadas no navegador, com validação de formato/tamanho.
- Apresentar a visualização em lista como tabela sem capa, com ações à direita de cada linha.
- Não ativar o script de arrastar da exportação: ele não era carregado pelo HTML de referência. O domínio ainda contém operações herdadas que podem apoiar experimentos futuros.

## Como desenvolver uma ideia

1. Identifique a tela e descreva o comportamento esperado, inclusive estado vazio, cancelamento e falha quando aplicável.
2. Altere o módulo da funcionalidade. Crie outro módulo quando houver responsabilidade própria; evite acrescentar páginas ao controlador central.
3. Coloque regras de dados no domínio. Use os exemplos para explorar cenários sem acoplar a interface a dados fixos.
4. Confira o fluxo no navegador e execute build e formatação. Acrescente regressão para regras ou transições de estado que possam perder dados.
5. Registre decisões que devam ser avaliadas para a implementação definitiva nas specs correspondentes.

## Rastreabilidade

O arquivo `origem.json` registra a origem local e os hashes das fontes consultadas na criação desta base. Ele permite identificar a versão local utilizada; não certifica igualdade com o Figma remoto atual. Nenhuma exportação remota foi solicitada ou realizada nesta etapa.
