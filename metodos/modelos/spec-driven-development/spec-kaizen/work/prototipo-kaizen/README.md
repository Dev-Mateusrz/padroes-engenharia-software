# Protótipo Kaizen — Minhas Áreas

Ambiente local para explorar funcionalidades e ideias a partir do layout **V1.2 — Estrutura Minhas Áreas**. A referência é a [exportação local](../figma/v1.2-minhas-areas/), incluindo seus ajustes locais de criação, edição e exclusão de áreas.

## Executar

Requisito: Node.js 24 ou superior. Com o terminal nesta pasta:

```powershell
npm ci
npm run dev
```

Abra <http://127.0.0.1:5173/>. A tela inicial é **Minhas áreas**. O servidor aceita conexões apenas da própria máquina.

```powershell
npm test
npm run lint
npm run format:check
npm run build
npm run preview
```

O último comando serve o build em <http://127.0.0.1:4173/>. A pasta `dist/` é gerada pelo build; os arquivos HTML precisam ser servidos por HTTP.

O arraste e os controles de organização manual de áreas foram removidos a pedido do usuário. A melhoria do seletor de prioridade foi mantida. O [registro de organização e prioridade](docs/validacao-organizacao-prioridade.md) preserva o histórico dessa implementação e sua remoção. O registro de [Modal e prioridade](docs/validacao-modal-prioridade.md) descreve a versão anterior do formulário. Os registros de [Arquivados e lixeira](docs/validacao-arquivo-lixeira.md), [cards e capas](docs/validacao-cards.md) e [validação inicial](docs/validacao.md) descrevem as etapas anteriores.

## Organização

```text
src/
  app/                         Composição, rotas e layout da aplicação
  components/ui/               Primitivas genéricas, sem regras do percurso
  lib/                         Adaptadores genéricos de infraestrutura
  utils/                       Escape HTML e normalização de texto
  styles/global.css            Tokens, tipografia e base global
  testing/                     Infraestrutura compartilhada dos testes
  features/
    spec-001-organizacao-percurso/
      index.js                 Única entrada pública da SPEC-001
      areas/                   Áreas, capas, prioridade e suas telas
      temas/                   Temas, subtópicos e seus componentes
      aulas/                   Cadastro, materiais e telas de aula
      navegacao/               Sidebar e caminhos do percurso
      busca/                   Busca, filtros e preferência de exibição
      movimentacao/            Regras de mudança de agrupamento
      arquivo/                 Arquivamento, lixeira e restauração
      formularios/             Rascunhos, validação, seleção e diálogos
      previas/                 Detalhes, hover e continuidade do estudo
      catalogo/                Massa inicial demonstrativa
      persistencia/            Estado salvo, validação e desfazer
      model/                   Hierarquia e fachada do agregado percurso
      controllers/             Coordenação interna e eventos
      components/              Composição de componentes da SPEC-001
      styles/                  Entrada CSS e base visual da referência
      testing/                 Fixtures e integração interna da SPEC-001
scripts/                       Lint arquitetural e seus testes
```

A organização segue o [mapa de responsabilidades](docs/estrutura.md) e a [entrada da SPEC-001](src/features/spec-001-organizacao-percurso/README.md). Os testes ficam ao lado das responsabilidades correspondentes, incluindo rotas em `app/` e geometria em `components/ui/`.

A stack continua sendo JavaScript com módulos ES e Vite. O guia de arquitetura permite essa adaptação; esta reorganização não escolhe a stack definitiva. `app/` importa somente a entrada pública da funcionalidade. Dependências internas são relativas; recursos compartilhados usam `@/`, configurado em Vite, `jsconfig.json` e no carregador dos testes. O lint verifica fronteiras, importações locais existentes, ciclos e imports de servidor alcançáveis pelo cliente.

Use `npm run check` para executar lint arquitetural, formatação, testes e build. Estes são checks locais; o protótipo não tem pipeline de CI ou política de merge configurados nesta pasta.

## Fluxos disponíveis

- Alternar entre blocos e tabela de áreas; a escolha fica salva neste navegador. A tabela tem colunas de área, prioridade, progresso e ações, sem capas ou descrição. O cabeçalho fica disponível apenas para leitores de tela. A apresentação usa linhas leves sem caixa externa, ícone de pasta junto ao título, prioridade e progresso compacto com barra, porcentagem e contagem de aulas concluídas.
- Consultar a prévia de uma área por mouse ou foco: totais e seção Continuar de onde parou, com a disciplina e suas aulas pendentes em uma lista clicável. A prévia flutuante é compacta, com totais discretos e rolagem restrita à lista; ela abre a 12 px do ponto onde o mouse parou e mantém a posição enquanto estiver aberta. Nas bordas da tela, inverte o lado para caber; por teclado, usa o título da área como referência. O acesso fica salvo por aula neste navegador. A disciplina vem da última aula acessada; se não houver pendências nela, a prévia usa a próxima disciplina com aulas pendentes. Áreas vazias ou concluídas têm mensagens próprias.
- Criar e editar áreas em modal centralizado, com título, descrição, prioridade, capa opcional e prévia do card em tempo real, com marcação do espaço da capa enquanto nenhuma imagem foi escolhida. O formulário foi compactado para caber sem rolagem interna nas dimensões verificadas de 1280 × 720 e 320 × 780; telas mais baixas mantêm a rolagem de segurança. As prioridades são Baixa, Média, Alta e Muito Alta; Média é o padrão. O seletor mostra bandeiras coloridas e a seleção atual, com suporte ao teclado. Os cards mostram a prioridade e a contagem de aulas concluídas, sem selos de status ou botão de chamada para ação.
- Navegar entre **Áreas**, **Arquivados** e **Lixeira** na fileira abaixo do cabeçalho, com contagens e página atual.
- Arquivar uma área pelo menu dos três pontos e restaurá-la em Arquivados, preservando conteúdos, capa e progresso.
- Excluir uma área pelo menu ou pelo editor para movê-la à Lixeira, com confirmação dos totais afetados e desfazer por 20 segundos. Cancelar a confirmação iniciada pelo editor recupera o rascunho.
- Restaurar áreas da Lixeira para a seção anterior, sem prazo automático. A exclusão definitiva exige outra confirmação e só fica disponível na Lixeira.
- Consultar as disciplinas diretamente na seção TEMAS da área, como linhas com nome, total de aulas e acesso à disciplina. As abas Disciplinas/Sobre a área, os cards de disciplinas, a descrição no cabeçalho, os resumos de totais, o contexto e os painéis de localização e registro foram removidos dessa página. O botão Criar abre um menu com Criar Tema e Criar Aula. Criar Tema abre o formulário compacto Novo Tema, com seleção de localização pesquisável na própria área e prévia em tempo real do nome, nível, contexto e posição do tema; Criar Aula permite escolher um tema da área para cadastrar a aula.
- O modal Novo Tema cabe sem rolagem interna nas dimensões verificadas de 1280 × 720 e 320 × 780. Em telas estreitas, a prévia fica compacta; telas mais baixas mantêm rolagem de segurança para permitir acesso a todos os campos. A busca do local mostra apenas destinos ativos da mesma área, incluindo temas aninhados.
- Criar aulas em um formulário compacto, com seleção pesquisável de temas ativos da mesma área, prévia de título/descrição/fonte e abas Informações e Materiais. A aba Materiais preserva os links ao alternar e restringe a rolagem à lista quando houver muitas referências. A aula exige um tema selecionado. O formulário cabe sem rolagem interna nas dimensões verificadas de 1280 × 720 e 320 × 780, com prévia compacta em telas estreitas e rolagem de segurança em telas mais baixas.
- Navegar por áreas, disciplinas, subtópicos e aulas; consultar detalhes e buscar/filtrar conteúdos onde a referência oferece esses controles.
- Criar e editar disciplinas, subtópicos e aulas; mover conteúdos dentro da própria área.
- Consultar materiais externos, registrar ou desmarcar conclusão e consultar o histórico das aulas.
- Usar a navegação lateral recolhida ou móvel e os diálogos com confirmação de descarte.

As disciplinas e aulas de **Desenvolvimento Web** estão acessíveis para navegação, edição e estudo, sem bloqueio ou etapa de desbloqueio. Projetos aparecem nos totais e detalhes quando previstos nos dados; não há um fluxo completo de cadastro de projetos. O arquivamento de áreas está disponível na interface. O arquivamento individual e a ordenação de disciplinas/aulas ainda não têm controles próprios nesta etapa.

## Capas das áreas

Use **Importar imagem** no formulário de criação ou edição. São aceitos JPG, PNG e WebP de até 8 MB. O protótipo reduz a imagem para até 1200 px e a armazena junto dos dados locais. O enquadramento visual da capa é horizontal, em 16:9. Imagens cuja versão preparada exceda o limite de armazenamento por capa são recusadas com mensagem no formulário.

Você pode trocar ou remover a capa antes de salvar. A tabela não mostra imagens. Os arquivos permanecem no navegador, sem envio a um serviço externo; a quota de armazenamento do navegador continua se aplicando.

## Dados de experimentação

As alterações são salvas no `localStorage` deste navegador, sob a chave `kaizen-prototype-v12`. A escolha entre blocos e tabela usa `kaizen-prototype-v12-preferences`. A exportação usa outra chave; o protótipo não importa seu estado automaticamente. Navegadores, perfis e origens HTTP diferentes têm dados independentes.

Para voltar aos exemplos, use as ferramentas de desenvolvimento do navegador para remover **somente** a chave `kaizen-prototype-v12` e recarregue a página. Exemplo no console do próprio protótipo:

```js
localStorage.removeItem('kaizen-prototype-v12');
location.reload();
```

Sem acesso ao armazenamento, a interface informa que as alterações durarão apenas a sessão atual. Não há backend, autenticação, sincronização entre dispositivos ou gravação das edições nos arquivos de exemplo.

## Próximas funcionalidades

Consulte o [mapa de responsabilidades](docs/estrutura.md) antes de mudar um fluxo. Novas ideias devem entrar na funcionalidade correspondente; regras dos dados ficam no domínio e componentes reutilizáveis em `shared/ui`. A exportação original continua sendo a referência de comparação.

O protótipo fica em `work`; a implementação definitiva e as specs oficiais têm seu próprio processo de revisão. Alterações aqui não são sincronizadas automaticamente com o Figma.

## Importar um roadmap Markdown

Em Minhas áreas, use **Importar área**, selecione um arquivo .md, confira a prévia, ajuste o nome e confirme. Exemplo: [modelo-roadmap.md](docs/modelo-roadmap.md), baseado no arquivo fornecido pelo usuário (14 temas, 169 aulas).

Aceita temas numerados (1. Tema e 1.1. Subtópico), títulos Markdown (# Área, ## Tema, ### Subtópico) e checklists com ou sem hífen. Níveis Base, Profissional e Especialização são convertidos para Básico, Intermediário e Avançado. Não misture numeração e títulos Markdown na mesma hierarquia. Linhas não reconhecidas são rejeitadas com indicação da linha; descrições, links e projetos não são importados nesta etapa.

Cada confirmação cria uma nova área, sem mesclar ou sobrescrever existentes, com opção Desfazer. Por padrão, aulas começam pendentes; importar [x] é opcional e registra a conclusão na data da importação, sem inventar datas históricas. Limites: 1 MB, 200 temas e 1.000 aulas. Persistência local e falhas seguem o comportamento do protótipo.
