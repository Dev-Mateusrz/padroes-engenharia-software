# Catálogo inicial e mapeamento das fontes

Decisão CTX-P11, definida em 30/11/2026 por delegação do usuário. Este documento define a preparação dos dados, sem executar importação, gerar código ou construir os projetos de estudo.

Atualização de 13/12/2026: mapeamento alinhado à massa atual de [seed.js](../work/prototipo-kaizen/src/features/spec-001-organizacao-percurso/catalogo/seed.js), por solicitação de atualizar as specs a partir do protótipo. Dados demonstrativos não comprovam fluxos de gestão completos. Ver [revisão RP-10](revisao-prototipo-2026-12-13.md).

## Área e organização inicial

Uma área inicial: **Desenvolvimento Web**, com 15 temas diretos e seis subtópicos de IA. Esse mapeamento substitui a preparação anterior com pais Frontend/Backend. A área não precisa de um nível intermediário obrigatório; novos temas e subtópicos podem ser criados pelo usuário.

O exemplo da resposta 5 permanece preservado como exemplo de estrutura, inclusive JavaScript e DOM sob Backend. Não tratá-lo como um segundo catálogo obrigatório nem duplicar seus conteúdos sobrepostos aos do roadmap recebido. A organização admite reproduzir esse exemplo quando o usuário desejar.

Não inventar uma trilha Backend, descrições de cursos, URLs ou registros de conclusão. A ausência desses dados não bloqueia a navegação no catálogo disponível.

## Material Frontend

Os 14 blocos do [texto original](referencias/14-trilha-inicial/roadmap-frontend-original.txt) viram temas diretamente em Desenvolvimento Web, na ordem fornecida. Cada item de checklist vira uma aula direta do respectivo tema. Há 169 aulas nessa fonte.

| Ordem | Tema em Desenvolvimento Web | Nível inicial |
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

Criar **Inteligência Artificial aplicada ao desenvolvimento Front-end** como tema 15 diretamente em Desenvolvimento Web. A expressão “15ª área” da fonte é tratada como um bloco do roadmap, sem criar outra área do produto.

Preservar os seis grupos como subtópicos e os 65 itens como aulas, sem duplicação:

| Ordem | Subtópico | Nível inicial |
| --- | --- | --- |
| 15.1 | Engenharia de Prompt | Básico |
| 15.2 | Context Engineering | Básico |
| 15.3 | Ferramentas de programação com IA | Intermediário |
| 15.4 | Agentes e Orquestração de IA | Avançado |
| 15.5 | MCP, Skills e automações | Avançado |
| 15.6 | Desenvolvimento e qualidade com IA | Intermediário |

O tema 15 fica sem nível único por abranger níveis distintos. A ordem dos seis grupos é a da fonte; o bloco de qualidade acompanha a prática desde o início como orientação de estudo, sem impedir o percurso ordenado.

Fonte: [módulo de IA recebido](referencias/14-trilha-inicial/modulo-15-ia-recebido.md). Os objetivos informados podem compor a apresentação do tópico. Os 234 itens totais começam pendentes, sem avaliações ou marcações complementares.

## Projetos preparados

O protótipo contém quatro registros demonstrativos com identificação, nome, tema de origem, conclusão e arquivamento. Não contém nesses registros os escopos, vínculos explícitos, descrições e critérios do produto completo. A preparação definitiva prevista em 004 usa o escopo **Aulas** e as associações indicadas abaixo, permitindo ajuste pelo usuário. Não tratar esses dados adicionais como já disponíveis na interface.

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

Fonte: [imagem dos projetos](referencias/14-trilha-inicial/04-projetos-evolutivos.png). Usar as entregas descritas como orientações, sem condições obrigatórias para marcar a conclusão. Os quatro registros locais começam pendentes; cadastro, edição, arquivamento individual, datas e links de entrega são capacidades previstas na SPEC-004/005, não fluxos demonstrados.

## Origem e progresso pessoal

Identificar as aulas como provenientes de material fornecido pelo usuário: “Roadmap Frontend fornecido” ou “Módulo de IA fornecido”. Onde houver rótulos, mas não URLs completas, deixar os links vazios. Não inventar os destinos dos cursos visíveis nas imagens nem exigir contratação de cursos.

Manter os textos e as oito imagens nas [referências da resposta 14](referencias/14-trilha-inicial/README.md). Os exemplos das demais respostas continuam como referência. As marcas de conclusão das capturas antigas não serão transpostas automaticamente; o usuário registra seu estado real no checklist preparado.

A preparação deve preservar os títulos e a ordem das fontes e ser repetível sem duplicar ou sobrescrever o que o usuário já editou. A migração automatizada de Notion, a geração de aulas por IA e a revisão externa das ementas ficam fora da primeira versão.

[Voltar ao contexto](README.md)
