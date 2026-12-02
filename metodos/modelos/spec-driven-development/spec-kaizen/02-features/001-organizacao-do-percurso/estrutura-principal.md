# 001 — Layout V1.1 — Estrutura Principal

## Referência e escopo

- **Protótipo:** [V1.1 — Estrutura Principal no Figma](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=72-3&autoplay-code-preview=72-3).
- **Camada:** `72:3`.
- **Tipo de documento:** contextualização do layout.
- **Data:** 02/12/2026.

Este arquivo descreve exclusivamente a composição visual do layout **V1.1 — Estrutura Principal**, no estado desktop verificado após a correção de navegação. Registra as regiões, os elementos e sua disposição na tela. Os controles são descritos pela apresentação observada. A entrada deste layout é Minhas áreas.

## Composição geral

A tela se organiza em três regiões:

| Região | Posição | Composição |
| --- | --- | --- |
| Sidebar | Lateral esquerda. | Marca, navegação Organização e identificação pessoal. |
| Header | Faixa superior à direita da sidebar. | Ícone do painel lateral, identificação Áreas e avatar. |
| Conteúdo principal | Abaixo do header. | Título Minhas áreas e espaço de conteúdo vazio. |

A sidebar e o header têm fundo branco. A região principal utiliza um fundo claro, com espaçamento entre os blocos. Divisores e bordas suaves delimitam as regiões.

## Sidebar

### Marca

No topo da sidebar aparecem o símbolo e o nome **kaizen.**, alinhados horizontalmente. O símbolo tem fundo verde e cantos arredondados.

### Organização e Minhas áreas

A navegação apresenta o título **ORGANIZAÇÃO** e, abaixo dele, o item **Minhas áreas**, composto por:

- Ícone de grade à esquerda.
- Texto do item, destacado em verde sobre fundo claro quando selecionado.
- Contador à direita, com o valor `1` no estado capturado.

O item Minhas áreas está selecionado no estado verificado e corresponde à página apresentada na região principal.

### Identificação pessoal

O rodapé da sidebar é separado por uma linha e apresenta:

- Avatar circular com as iniciais **MR**.
- Nome **Mateus Rodrigues**.
- Texto secundário **Espaço pessoal**.

## Header

O header ocupa a faixa superior da região de trabalho e é separado do conteúdo por uma borda inferior.

| Elemento | Apresentação |
| --- | --- |
| Ícone do painel lateral | No início do header, à esquerda da identificação da seção. |
| Identificação da seção | Texto **Áreas**, sem caminho para uma área específica. |
| Avatar | Círculo com as iniciais **MR**, alinhado à direita. |

## Conteúdo principal — Minhas áreas

A região principal apresenta apenas o título **Minhas áreas**, alinhado à esquerda e com destaque tipográfico. O restante da região permanece vazio, sobre o fundo claro do layout.

Não há cards de áreas ou disciplinas, indicadores, abas, busca, filtros ou ações de cadastro nessa região da V1.1.

## Navegação verificada

A V1.1 abre em **Minhas áreas**, com a rota `#/areas`. O header apresenta somente **Áreas**.

O caminho `#/area/web` foi removido da navegação disponível deste layout. Ao tentar utilizá-lo, a V1.1 retorna a Minhas áreas, sem abrir o conteúdo de Desenvolvimento Web. Esse retorno foi conferido na prévia, e a rota `#/areas` também foi confirmada no canvas da camada `72:3`.

## Organização visual

- Verde como cor de destaque da marca e do item selecionado na sidebar.
- Títulos com maior peso visual que descrições e rótulos auxiliares.
- Ícones associados à marca e à navegação.
- Espaçamento entre o header e o título da página, com a região principal livre de blocos adicionais.
- Bordas, divisores e fundos claros para separar as regiões.

[Voltar ao mapa de funcionalidades](../README.md)
