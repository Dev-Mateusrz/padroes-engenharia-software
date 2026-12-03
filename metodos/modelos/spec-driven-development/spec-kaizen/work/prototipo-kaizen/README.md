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

As verificações desta atualização estão em [Validação dos cards e capas](docs/validacao-cards.md). A [validação inicial](docs/validacao.md) registra a criação da base.

## Organização

```text
src/
  main.js                 Entrada da aplicação e ordem dos estilos
  app/                    Inicialização, navegação, eventos e persistência
  data/seed.js            Dados de exemplo da V1.2
  domain/model.js         Hierarquia, validação e operações sobre os dados
  features/
    areas/                Páginas, cards, tabela, editor e importação de capa
    topics/pages.js       Disciplinas, subtópicos e listas de aulas
    study/views.js        Página da aula, materiais e acompanhamento
    content/views.js      Cartões, formulários e prévias de disciplinas/aulas
    content/dialogs.js    Abertura, rascunho e descarte dos diálogos
  shared/ui/              Ícones, botões, menus e prévia por mouse/foco
  styles/                 Estilos da referência, na ordem original
tests/                    Regressões de dados, persistência e navegação
docs/                     Decisões de estrutura e rastreabilidade da origem
```

O código usa JavaScript com módulos ES e Vite. Não exige React, Tailwind, configuração de implantação do Figma ou serviços externos. Essa escolha acompanha a implementação da referência e permite experimentar sem definir a stack da aplicação definitiva.

## Fluxos disponíveis

- Alternar entre blocos e tabela de áreas; a escolha fica salva neste navegador. A tabela tem colunas de área, descrição, progresso e ações, sem capas.
- Criar e editar áreas em modal centralizado, com título, descrição, capa opcional e prévia do card em tempo real. Os cards mostram a contagem de aulas concluídas, sem selos de status ou botão de chamada para ação.
- Excluir uma área pelo menu ou pelo editor, confirmar os totais afetados e desfazer por 20 segundos. Cancelar a confirmação de exclusão iniciada pelo editor recupera o rascunho.
- Navegar por áreas, disciplinas, subtópicos e aulas; consultar detalhes e buscar/filtrar conteúdos onde a referência oferece esses controles.
- Criar e editar disciplinas, subtópicos e aulas; mover conteúdos dentro da própria área.
- Consultar materiais externos, registrar ou desmarcar conclusão e consultar o histórico das aulas.
- Usar a navegação lateral recolhida ou móvel e os diálogos com confirmação de descarte.

As disciplinas e aulas de **Desenvolvimento Web** estão acessíveis para navegação, edição e estudo, sem bloqueio ou etapa de desbloqueio. Projetos aparecem nos totais e detalhes quando previstos nos dados; não há um fluxo completo de cadastro de projetos. Métodos de arquivamento e ordenação herdados no domínio não representam funcionalidades expostas na interface.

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
