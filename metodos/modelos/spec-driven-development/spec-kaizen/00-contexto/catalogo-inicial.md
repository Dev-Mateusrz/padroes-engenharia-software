# Catálogo inicial e mapeamento das fontes

Decisão CTX-P11, definida em 30/11/2026 por delegação do usuário e ajustada em 01/12/2026 por escolha expressa: “Mostrar disciplinas diretamente na área”. Este documento define a preparação dos dados, sem executar importação, gerar código ou construir os projetos de estudo.

## Área e organização inicial

Uma área inicial: **Desenvolvimento Web**. Os 14 blocos do roadmap e o módulo de IA tornam-se tópicos principais diretamente na área, apresentados como disciplinas, na ordem das fontes. Não criar agrupamentos intermediários Frontend e Backend na preparação inicial. O usuário pode criar, reordenar e reorganizar os tópicos depois.

O exemplo atualizado da resposta 5 apresenta JavaScript e HTML e CSS diretamente na área, com Fundamentos e outros agrupamentos como subtópicos. Ele orienta a hierarquia, sem constituir um segundo catálogo obrigatório. Não duplicar seus conteúdos sobrepostos aos do roadmap recebido nem dividir automaticamente os blocos originais em novas aulas.

Não inventar uma trilha Backend, descrições de cursos, URLs ou registros de conclusão. Um tópico vazio criado pelo usuário não entra na contagem de trabalho nem impede concluir o percurso ativo, conforme as [regras de progresso](regras-de-progresso.md).

## Material Frontend

Os 14 blocos do [texto original](referencias/14-trilha-inicial/roadmap-frontend-original.txt) viram tópicos diretamente em Desenvolvimento Web, na ordem fornecida. Cada item de checklist vira uma aula direta do respectivo tópico, com o título original. Há 169 aulas nessa fonte. “Frontend” identifica a origem do material, sem exigir um agrupamento com esse nome no produto.

| Ordem | Disciplina diretamente na área | Nível inicial |
| --- | --- | --- |
| 1 | Fundamentos Web — HTML e CSS | Básico |
| 2 | JavaScript e TypeScript | Básico |
| 3 | Frameworks e bibliotecas Front-end | Intermediário |
| 4 | Tecnologias e integrações | Intermediário |
| 5 | Build e automação | Intermediário |
| 6 | Arquitetura Front-end | Intermediário |
| 7 | Testes, qualidade e segurança | Intermediário |
| 8 | CI/CD e Deploy | Intermediário |
| 9 | Design Systems | Intermediário |
| 10 | Rendering Patterns | Avançado |
| 11 | Micro-frontends | Avançado |
| 12 | Performance, SEO e acessibilidade | Intermediário |
| 13 | PWA, observabilidade e produção | Avançado |
| 14 | Colaboração e evolução profissional | Intermediário |

Mapear Base → Básico, Profissional → Intermediário e Especialização → Avançado. Esses rótulos são níveis informativos editáveis, não camadas adicionais. Resumos iniciais podem indicar o conjunto de aulas e seu objetivo, sem atribuir conteúdo a cursos específicos ou criar informações externas.

## Módulo 15 de IA

Criar **Inteligência Artificial aplicada ao desenvolvimento Front-end** como tópico 15 diretamente em Desenvolvimento Web. A expressão “15ª área” da fonte é tratada como um bloco do roadmap, sem criar uma área do produto fora de Desenvolvimento Web.

Preservar os seis grupos como subtópicos e os 65 itens como aulas, sem duplicação:

| Ordem | Subtópico | Nível inicial |
| --- | --- | --- |
| 15.1 | Engenharia de Prompt | Básico |
| 15.2 | Context Engineering | Básico |
| 15.3 | Ferramentas de programação com IA | Intermediário |
| 15.4 | Agentes e Orquestração de IA | Avançado |
| 15.5 | MCP, Skills e automações | Avançado |
| 15.6 | Desenvolvimento e qualidade com IA | Intermediário |

O tópico 15 pode ficar sem nível único, por abranger níveis distintos. A ordem dos seis grupos é a da fonte; o bloco de qualidade acompanha a prática desde o início como orientação de estudo, sem impedir o percurso ordenado.

Fonte: [módulo de IA recebido](referencias/14-trilha-inicial/modulo-15-ia-recebido.md). Os objetivos informados podem compor a apresentação do tópico. Os 234 itens totais começam pendentes, sem avaliações ou marcações complementares.

## Projetos preparados

Preparar os quatro projetos evolutivos com escopo **Aulas**, distribuídos conforme a tabela abaixo. Seus conteúdos abordados serão selecionados pelos títulos indicados, nas fontes originais; o usuário pode ajustar a seleção. Assim, uma landing page não é apresentada como prática de todo o roadmap. Projetos consolidados de um tópico pai podem ser criados pelo usuário, com a abrangência integral do ramo definida em CTX-P09.

| Projeto | Tópico de origem | Informações iniciais da referência |
| --- | --- | --- |
| Landing page profissional | Fundamentos Web — HTML e CSS | HTML, CSS e JavaScript; interface responsiva, componentes, formulário acessível, SEO e deploy. |
| Dashboard com autenticação | Frameworks e bibliotecas Front-end | React, TypeScript e Vite; navegação, API, filtros, formulários, estado, testes e integração contínua. |
| Biblioteca de componentes | Design Systems | Design System, Storybook e CI/CD; tokens, acessibilidade, testes visuais, documentação e publicação. |
| Plataforma modular de grande porte | Arquitetura Front-end | Next.js, rendering e Micro-frontends; renderização, módulos, observabilidade, performance e entregas automatizadas. |

Seleção inicial dos conteúdos abordados, com títulos exatos do roadmap:

- **Landing page:** HTML5, tags semânticas e estrutura do documento; Formulários, validação nativa e elementos interativos; Flexbox e CSS Grid; Responsividade, Mobile First e Media Queries; DOM, eventos e manipulação de elementos; SEO básico e metadados HTML; Deploy em Vercel, Netlify ou Cloudflare Pages.
- **Dashboard:** React: JSX, componentes, props e composição; React: useState, useEffect, useRef e custom hooks; Rotas: React Router, parâmetros e navegação; REST APIs: consumo, paginação, filtros e CRUD; Autenticação: sessões, cookies e tokens; Gerenciamento de estado: Context, Redux Toolkit ou Zustand; Testes de componentes com Testing Library; GitHub Actions ou GitLab CI.
- **Biblioteca:** Design Tokens: cores, espaçamentos, tipografia e elevação; Componentes reutilizáveis e APIs de componentes; Componentes acessíveis: modal, dropdown, tabs e formulários; Storybook: stories, controls e documentação; Testes visuais com Chromatic ou ferramenta equivalente; Empacotamento e publicação de biblioteca npm; Versionamento, breaking changes e migração de componentes.
- **Plataforma:** Estrutura por features e domínios; SSR — Server-Side Rendering; SSG — Static Site Generation; React Server Components e Client Components; Decomposição por domínio e responsabilidades; Deploy independente, versionamento e isolamento de falhas; Logs, métricas, traces e observabilidade; Pipeline: instalação, lint, typecheck, testes e build.

Essas associações são escolhas de preparação do catálogo sob a delegação atual, não comprovação de cobertura ou conclusão pelo usuário.

Fonte: [imagem dos projetos](referencias/14-trilha-inicial/04-projetos-evolutivos.png). Usar as entregas descritas como orientações, sem condições obrigatórias para marcar a conclusão. Os quatro projetos começam pendentes, sem datas planejadas ou links de entrega. O usuário pode editar, arquivar e criar projetos de aulas ou consolidados em qualquer tópico.

## Origem e progresso pessoal

Identificar as aulas como provenientes de material fornecido pelo usuário: “Roadmap Frontend fornecido” ou “Módulo de IA fornecido”. Onde houver rótulos, mas não URLs completas, deixar os links vazios. Não inventar os destinos dos cursos visíveis nas imagens nem exigir contratação de cursos.

Manter os textos e as oito imagens nas [referências da resposta 14](referencias/14-trilha-inicial/README.md). Os exemplos das demais respostas continuam como referência. As marcas de conclusão das capturas antigas não serão transpostas automaticamente; o usuário registra seu estado real no checklist preparado.

A preparação deve preservar os títulos e a ordem das fontes e ser repetível sem duplicar ou sobrescrever o que o usuário já editou. A migração automatizada de Notion, a geração de aulas por IA e a revisão externa das ementas ficam fora da primeira versão.

[Voltar ao contexto](README.md)
