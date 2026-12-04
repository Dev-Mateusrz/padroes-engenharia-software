# Estrutura do protótipo por funcionalidade

## Fonte arquitetural e escopo

Aplicação local das regras de `padroes-engenharia-software/metodos/modelos/spec-driven-development/spec-kaizen/work/frontend-arquitetura.md`, lidas para esta reorganização em 04/12/2026. O guia usa React/TypeScript como exemplo e permite adaptar componentes, estado e extensões à stack existente. O protótipo mantém JavaScript ES Modules e Vite.

A implementação em evolução foi vinculada pelo usuário à **SPEC-001 — Organização do Percurso**. Sua entrada pública é [index.js](../src/features/spec-001-organizacao-percurso/index.js). O [README da funcionalidade](../src/features/spec-001-organizacao-percurso/README.md) relaciona as responsabilidades aos códigos da SPEC.

As categorias do material preparado em `work/documentacao/spec-001` serviram de referência de classificação. Esses documentos são históricos e não substituem decisões atuais do usuário. Nenhuma spec oficial foi alterada ou declarada aprovada. Os comportamentos demonstrativos preexistentes de estudo, conclusão e projetos foram preservados; sua permanência não redefine o escopo das outras specs.

## Fronteiras

| Camada                                    | Responsabilidade                                     | Dependências permitidas                                                  |
| ----------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------ |
| `app/`                                    | Composição, rotas e layout                           | Entrada pública das funcionalidades e recursos compartilhados            |
| `features/spec-001-organizacao-percurso/` | Interface, regras, dados e coordenação do percurso   | Arquivos próprios por caminho relativo; recursos compartilhados por `@/` |
| `components/ui/`                          | Interações e primitivas sem regras de negócio        | Outros recursos compartilhados                                           |
| `lib/`                                    | Adaptadores de infraestrutura sem esquema de domínio | Outros recursos compartilhados                                           |
| `utils/`                                  | Transformações genéricas                             | Outros recursos compartilhados                                           |
| `styles/global.css`                       | Tokens, fonte e base global                          | Sem conhecimento das funcionalidades                                     |
| `testing/`                                | Carregador dos aliases dos testes                    | Apenas infraestrutura de teste; não é importável pelo cliente            |

Uma funcionalidade não importa outra, nem mesmo pelo `index.js`. A composição futura entre specs deve ocorrer em `app/`, passando dados e callbacks pelos contratos públicos. Um recurso compartilhado não importa funcionalidades ou `app/`. O lint verifica caminhos resolvidos, abrangendo aliases, caminhos relativos, reexportações e importações dinâmicas literais.

## Onde alterar

Todos os caminhos abaixo, salvo indicação contrária, são relativos a `src/features/spec-001-organizacao-percurso/`.

| Mudança                                                      | Arquivo ou módulo responsável                                                                        |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Inicialização da aplicação                                   | `src/app/create-app.js`                                                                              |
| Resolução das URLs                                           | `src/app/routes.js`                                                                                  |
| Estrutura visual comum                                       | `src/app/layouts/workspace.js`                                                                       |
| Coordenação da SPEC-001                                      | `controllers/percurso-controller.js`                                                                 |
| Distribuição de eventos para ações locais                    | `controllers/events.js`                                                                              |
| Cards, tabela e editor da área                               | `areas/components/area-views.js`                                                                     |
| Páginas de áreas e contador de temas                         | `areas/screens/area-pages.js`                                                                        |
| Importação e preparação da capa                              | `areas/import-cover.js`, `areas/cover-controller.js`                                                 |
| Prioridade e validação da capa                               | `areas/model/`                                                                                       |
| Listagem e páginas de temas                                  | `temas/screens/topic-pages.js`                                                                       |
| Formulário Novo Tema                                         | `temas/components/theme-editor.js`                                                                   |
| Formulário de aula e abas Informações/Materiais              | `aulas/components/lesson-editor.js`                                                                  |
| Tela da aula e continuidade demonstrativa                    | `aulas/screens/study-views.js`, `aulas/model/study.js`                                               |
| Campo e interação de localização                             | `formularios/components/`                                                                            |
| Criação, edição, rascunhos e descarte                        | `formularios/dialog-controller.js`, `formularios/dialog-events.js`, `formularios/content-editors.js` |
| Validação dos dados enviados                                 | `formularios/model/validation.js`                                                                    |
| Conteúdo de detalhes e prévias                               | `previas/content-details.js`, `previas/content-previews.js`                                          |
| Posicionamento específico do hover do percurso               | `previas/hover-controller.js`                                                                        |
| Geometria e interação genérica do hover                      | `src/components/ui/hover-preview.js`, `src/components/ui/preview-position.js`                        |
| Áreas arquivadas, lixeira, restauração e exclusão definitiva | `arquivo/model/lifecycle.js`, `arquivo/archive-actions.js`                                           |
| Destinos, movimento e operações internas de sequência        | `movimentacao/model/movement.js`                                                                     |
| Busca, filtros e preferência de blocos/tabela                | `busca/`                                                                                             |
| Sidebar e breadcrumbs do percurso                            | `navegacao/navigation.js`                                                                            |
| Hierarquia, acesso ao estado e delegação das operações       | `model/percurso.js`                                                                                  |
| Criação e edição dos registros do agregado                   | `model/content-commands.js`                                                                          |
| Validação do estado salvo e recuperação de falhas            | `persistencia/`                                                                                      |
| Acesso genérico ao armazenamento JSON                        | `src/lib/json-storage.js`                                                                            |
| Dados de exemplo                                             | `catalogo/seed.js`                                                                                   |

## Estado e integração

Há um único agregado de percurso em memória. `Model` preserva sua API interna e delega operações a módulos explícitos de validação, arquivo, movimentação, busca, estudo e retomada. Os módulos de regras não importam o controlador nem as telas.

O controlador da funcionalidade é responsável por estado temporário de navegação, rascunho, feedback e desfazer. As ações são agrupadas por responsabilidade; o distribuidor de eventos apenas encaminha interações. O layout da aplicação recebe conteúdo, sidebar e breadcrumbs por composição, sem importar o modelo do percurso.

`persistencia/percurso-repository.js` conhece o esquema do percurso e usa o adaptador genérico `lib/json-storage.js`. As chaves **kaizen-prototype-v12** e **kaizen-prototype-v12-preferences** e a versão 2 do estado foram mantidas, dispensando migração dos dados já salvos. Não há API HTTP; não foram criadas pastas de DTOs, hooks ou stores sem uso real.

## Estilos e compatibilidade

Os estilos específicos ficam na funcionalidade, próximos de áreas, formulários e aulas. `styles/index.css` importa a base visual da referência e os ajustes na mesma ordem de cascata. `styles/reference/` contém regras herdadas compartilhadas internamente pelo protótipo; novas alterações de áreas, temas e aulas devem entrar nos módulos responsáveis, sem ampliar a base de referência por conveniência.

A fundação global de tokens, fonte, resets e utilitários simples foi separada em `src/styles/global.css`. A extração preservou a ordem das regras; o CSS minificado produzido pelo build permaneceu idêntico ao anterior à reorganização.

O arraste de áreas continua removido. As operações internas preexistentes de sequência não foram transformadas em controles de interface. O título TEMAS, seu contador, os modais compactos, as prévias e as ações de arquivo mantêm seu comportamento.

## Verificação arquitetural e testes

- `scripts/architecture-rules.js`: regra ESLint de fronteiras, grafo de imports e detecção de ciclos.
- `scripts/architecture-rules.test.js`: casos virtuais que comprovam a rejeição de imports entre features, acesso privado por `app/`, importação inversa de recursos compartilhados, alias interno, reexportações indevidas e módulos de servidor no cliente.
- `scripts/lint.js`: executa o ESLint e reprova ciclos.
- `src/testing/register-alias.js`: resolve `@/` no Node; a mesma origem é configurada em Vite e `jsconfig.json`.
- Testes de telas, formulários, arquivo, persistência e retomada ficam junto de seus módulos. Fixtures de negócio ficam em `features/spec-001-organizacao-percurso/testing/`.

Execute `npm run check` e confira os fluxos no navegador após mudanças estruturais. A pasta atual é um ambiente local sem pipeline de CI ou política de merge próprios; os comandos estão prontos para serem usados quando essa integração for definida.

O [registro da reorganização](validacao-arquitetura-spec-001.md) distingue as verificações automatizadas das verificações no navegador.
