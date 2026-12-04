# SPEC-001 — Organização do Percurso

Esta funcionalidade reúne o código do protótipo em evolução sob a SPEC-001, conforme indicação do usuário. Não é uma aprovação de implementação definitiva.

## Contrato público

`index.js` expõe somente `createPercursoFeature({ resolveRoute, renderWorkspace })` e carrega o CSS da funcionalidade. O bootstrap registra os eventos do percurso e apresenta a tela inicial. Deve ser chamado uma única vez por carregamento da página.

`resolveRoute(hash)` é fornecido pela aplicação e devolve a rota validada. `renderWorkspace({ ui, sidebar, breadcrumbs, content, storageFailed, toggle })` também vem da aplicação e devolve a estrutura HTML do layout. As primitivas e os elementos de montagem continuam em `index.html`. Não há importação de `app/` por esta funcionalidade.

Os consumidores externos não importam arquivos privados. Novas specs terão suas próprias entradas públicas e serão compostas em `app/`, sem dependências entre features. Os diretórios abaixo são capacidades internas desta única funcionalidade; podem colaborar por imports relativos, sem passar pelo barrel público.

## Mapa das responsabilidades da SPEC

| Categoria de referência         | Módulos internos                                    | Escopo atual                                                                          |
| ------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 001-ARE — Áreas                 | `areas/`, `model/`                                  | Áreas, cards/tabela, prioridade, capa e temas vinculados                              |
| 001-TOP — Temas e subtópicos    | `temas/`                                            | Listagens, cards e Novo Tema                                                          |
| 001-AUL — Aulas e materiais     | `aulas/`                                            | Cadastro da aula, fontes e materiais complementares                                   |
| 001-NAV — Navegação             | `navegacao/`; rotas e layout em `app/`              | Sidebar, caminhos e composição das páginas                                            |
| 001-BEX — Busca e exibição      | `busca/`                                            | Filtros, busca e preferência de blocos/tabela                                         |
| 001-ORD — Sequência             | `movimentacao/model/movement.js`                    | Operações internas preexistentes; arraste da interface removido por pedido do usuário |
| 001-MOV — Movimentação          | `movimentacao/`                                     | Alteração de agrupamento dentro da área                                               |
| 001-ARQ — Arquivo e restauração | `arquivo/`                                          | Arquivados, lixeira, restauração e histórico local                                    |
| 001-FOR — Formulários           | `formularios/`; editores junto de áreas/temas/aulas | Validação, rascunho, localização, envio e descarte                                    |
| 001-PRE — Detalhes e prévias    | `previas/`                                          | Conteúdo das prévias, hover e retomada do estudo                                      |
| 001-INI — Catálogo inicial      | `catalogo/`                                         | Massa demonstrativa local                                                             |
| 001-PREV — Preservação e falhas | `persistencia/`                                     | Validação e recuperação do estado, persistência e desfazer                            |

A classificação reutiliza os nomes do material preparado em `work/documentacao/spec-001`. Esses arquivos são históricos; as decisões atuais do usuário prevalecem. Os códigos não foram usados para restaurar comportamentos removidos nem declarar aceites de produção.

A tela de estudo e as marcações de conclusão que já existiam no protótipo foram preservadas em `aulas/`. Este agrupamento de compatibilidade não amplia a SPEC-001 nem determina a implementação das demais specs. Totais de projetos continuam demonstrativos.

## Manutenção

Mantenha componente, regras, ações, estilos e testes na capacidade que muda pelo mesmo motivo. A fachada `model/percurso.js` concentra a identidade e a hierarquia do agregado; regras de validação, busca, arquivo e movimentação estão em módulos separados. `controllers/` coordena essas partes sem ser o lugar de novas regras de negócio.

As primitivas em `src/components/ui/`, o adaptador de armazenamento JSON e as funções em `src/utils/` não conhecem a SPEC. Estilos herdados de uso interno ficam em `styles/reference/`, preservando a cascata; os ajustes novos ficam junto dos módulos responsáveis.

Execute `npm run check` na raiz do protótipo. Consulte o [mapa completo](../../../docs/estrutura.md) e o [registro de validação](../../../docs/validacao-arquitetura-spec-001.md).
