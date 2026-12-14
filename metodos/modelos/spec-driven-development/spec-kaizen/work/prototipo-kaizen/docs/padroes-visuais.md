# Padrões visuais do protótipo

Os valores compartilhados ficam em src/styles/global.css. As regras dos componentes reutilizáveis ficam em src/styles/ui.css, importado após os estilos da funcionalidade para uniformizar a base herdada.

| Elemento                      | Padrão                                             |
| ----------------------------- | -------------------------------------------------- |
| Texto e controles             | 14 px, entrelinha 1,5                              |
| Texto auxiliar e rótulos      | 12 px                                              |
| Título da página              | 28 px                                              |
| Título de seção e modal       | 18 px                                              |
| Subtítulo e título de card    | 16 px                                              |
| Botão, campo e botão de ícone | Altura mínima de 40 px                             |
| Linha de tema ou aula         | Altura mínima de 56 px, expansão para nomes longos |
| Ícone comum                   | 18 px                                              |
| Espaçamentos                  | 4, 8, 12, 16, 24 e 32 px                           |
| Cantos de controles / painéis | 8 / 12 px                                          |
| Busca                         | Largura fluida, máximo de 480 px                   |

Use as variáveis --font-_, --space-_, --control-height, --list-row-height e --radius-* ao criar componentes. Evite novos tamanhos isolados para controles equivalentes. Botões de ação usam .btn; campos usam .control; busca usa .search-field. As variantes primary, danger e ghost alteram a aparência sem mudar as dimensões.

.collection-toolbar alinha busca e ação pela mesma altura. Em telas estreitas os elementos passam para linhas próprias. Títulos, listas e campos permitem expansão de conteúdo; as alturas das linhas são mínimas, para não cortar textos.

Os estilos anteriores ainda contêm medidas específicas para elementos decorativos e layouts especializados. As regras compartilhadas uniformizam os componentes de uso recorrente sem exigir que todos os elementos tenham a mesma função visual.
