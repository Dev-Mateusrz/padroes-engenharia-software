# Pesquisa de tecnologias — dezembro de 2026

Consulta: **15/12/2026**, America/Sao_Paulo. Pesquisa executada por três subagentes e consolidada pelo agente principal; nenhum alterou o protótipo ou inicializou a aplicação. Versões são uma fotografia verificável, sujeita à revisão antes da instalação.

## Método e evidência de adoção

Os agentes de frontend, backend/dados e segurança/operação leram todas as seis specs e pesquisaram fontes oficiais de documentação, releases e suporte. O agente principal conciliou compatibilidade e arquitetura. Não usar artigos com títulos “melhores de 2026” como prova de manutenção ou lançamento; um resultado de busca antigo foi confrontado com a página oficial aberta. Quando a evidência é apenas manifesto de branch, isso está explicitamente indicado.

A [Stack Overflow Developer Survey 2026 — Technology](https://survey.stackoverflow.co/2026/technology) já está publicada: JavaScript aparece com 62%, TypeScript com 43,8% e PostgreSQL com 57,9%, líder entre os bancos na amostra. A [categoria de tecnologias web](https://survey.stackoverflow.co/2026/technology/data/webframe) permite comparar React, Node, Next, Vue, Nest e alternativas. São respostas de participantes, não participação universal de mercado ou certificação de qualidade. A seleção usa adoção, manutenção e adequação aos requisitos em conjunto.

Não há evidência nesta pesquisa de que Drizzle, Better Auth, Base UI ou Nest sejam individualmente os mais usados de suas categorias. Foram selecionados por adequação, manutenção e integração; as alternativas populares são registradas abaixo. A preferência por adoção não justifica dependências incompatíveis nem pré-lançamentos.

## Fontes de execução e compatibilidade

| Componente | Evidência oficial consultada e resultado |
| --- | --- |
| Node 26 LTS | [Estado das linhas](https://nodejs.org/en/about/previous-releases) e [releases](https://nodejs.org/en/blog/release): linha LTS lançada em 2026 e atualizada em dezembro. Node 20/25 estão EOL e 27 está alpha. |
| TypeScript | [Releases](https://github.com/microsoft/TypeScript/releases) e [anúncio 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/): 7.0.2 estável pesquisado, 7.1 RC excluído. TS 6.0.3, publicado em 16/04/2026, é a base de compatibilidade. |
| Limite do compilador | [Manifesto Nest Swagger 12.1.3](https://raw.githubusercontent.com/nestjs/swagger/12.1.3/package.json) aceita ^5.5 ou ^6; [schematics](https://raw.githubusercontent.com/nestjs/schematics/master/package.json) consultado exige ^6; [matriz typescript-eslint](https://typescript-eslint.io/users/dependency-versions/) declara TypeScript <6.1.0. Não forçar TS 7. |
| pnpm | [12.29.0](https://github.com/pnpm/pnpm/releases/tag/v12.29.0), release de 10/12/2026; [instalação e matriz](https://pnpm.io/installation) identificam a linha 12 atual, suporte Windows e Node 26. |
| ESLint / typed lint | [ESLint releases](https://github.com/eslint/eslint/releases): 10.17.0, 11/12/2026; [typescript-eslint releases](https://github.com/typescript-eslint/typescript-eslint/releases): 8.76.0, 14/12/2026. |
| Prettier | [Releases oficiais](https://github.com/prettier/prettier/releases): 3.10.3, 14/12/2026. |

## Fontes de frontend

| Componente | Evidência oficial consultada e resultado |
| --- | --- |
| React | [Releases](https://github.com/react/react/releases): 19.3.1, 14/10/2026. [Aplicação desde a base](https://react.dev/learn/build-a-react-app-from-scratch) documenta Vite e a necessidade de acrescentar roteamento/dados. |
| Vite | [Releases](https://github.com/vitejs/vite/releases): 8.4.4, 15/12/2026; [política de suporte](https://vite.dev/releases) orienta a linha mantida. |
| React Router | [Changelog](https://reactrouter.com/changelog): 8.5.4, 09/12/2026; [modos](https://reactrouter.com/start/modes) fundamenta Data Mode. Não selecionar flags RSC experimentais. |
| TanStack Query | [Releases](https://github.com/TanStack/query/releases): 5.108.7, 08/12/2026; [docs v5](https://tanstack.com/query/latest/docs/framework/react/overview) e [mutações](https://tanstack.com/query/latest/docs/framework/react/guides/mutations) sustentam cache/reconciliação. |
| Cliente OpenAPI | [Orval 8.53.0](https://github.com/orval-labs/orval/releases/tag/v8.53.0), 11/12/2026; [manifesto da tag](https://raw.githubusercontent.com/orval-labs/orval/v8.53.0/packages/orval/package.json) declara Node >=22.18 e usa TS 6 no desenvolvimento. Gerar tipos/cliente fetch, sem exigir Axios ou outro cache. Compilação ainda será homologada. |
| React Hook Form | [Releases](https://github.com/react-hook-form/react-hook-form/releases): 7.93.0, 05/12/2026; 8 beta excluída. |
| Resolvers / Zod | [Resolvers releases](https://github.com/react-hook-form/resolvers/releases): 7.0.20, 15/12/2026; [Zod releases](https://github.com/colinhacks/zod/releases): 4.6.7, 12/10/2026. |
| Tailwind | [Releases](https://github.com/tailwindlabs/tailwindcss/releases): 4.3.5, 06/11/2026. |
| Base UI | [Releases](https://base-ui.com/react/overview/releases): 1.9.0, 09/10/2026; [Combobox](https://base-ui.com/react/components/combobox) e [acessibilidade](https://base-ui.com/react/overview/accessibility) cobrem seletores/foco sem dispensar validação da composição. |
| shadcn / alternativas UI | [Changelog shadcn](https://ui.shadcn.com/docs/changelog) registra Base UI como default desde julho de 2026. [Radix releases](https://www.radix-ui.com/primitives/docs/overview/releases) e [React Aria 1.23.0](https://react-aria.adobe.com/releases/v1-23-0), de 02/12/2026, mostram alternativas mantidas. |
| dnd-kit | [Releases](https://github.com/clauderic/dnd-kit/releases): @dnd-kit/react 0.5.4, 12/12/2026; [API React atual](https://dndkit.com/react/quickstart/) distingue os pacotes legacy. Alt+setas do Kaizen exige implementação e teste próprios. |

## Fontes de backend e dados

| Componente | Evidência oficial consultada e resultado |
| --- | --- |
| NestJS | [12.7.0](https://github.com/nestjs/nest/releases/tag/v12.7.0), 15/12/2026; [adaptador Fastify](https://docs.nestjs.com/techniques/performance) e [OpenAPI](https://docs.nestjs.com/openapi/introduction). |
| Fastify | [Releases](https://github.com/fastify/fastify/releases): 5.12.9, 11/12/2026, com correções de segurança; 6 alpha excluído. |
| Nest Swagger | [Releases](https://github.com/nestjs/swagger/releases): 12.1.3, 26/11/2026; conferir sua faixa de compilador na tabela anterior. |
| PostgreSQL | [Versioning Policy](https://www.postgresql.org/support/versioning/): 19.0 lançado em 19/11/2026, suporte até 19/11/2031; 14 está fora de suporte. Usar patch atual da linha. |
| Hierarquia e cópia SQL | [CTEs recursivas](https://www.postgresql.org/docs/current/queries-with.html) e [backup lógico](https://www.postgresql.org/docs/current/backup-dump.html). A documentação current pode mudar; executar com ferramentas compatíveis com o major restaurado. |
| Drizzle ORM | [Releases](https://github.com/drizzle-team/drizzle-orm/releases): 0.45.4 marcado estável/Latest, 08/10/2026; 1.0.0-rc.6 é candidato, excluído. O número 0.x não implica obsolescência. |
| Drizzle Kit | [0.31.11](https://github.com/drizzle-team/drizzle-orm/releases/tag/drizzle-kit@0.31.11), 21/09/2026; não copiar automaticamente exemplos de quickstart que instalam @rc. |
| node-postgres | [Documentação](https://node-postgres.com/) declara suporte ao PostgreSQL atual; [changelog](https://raw.githubusercontent.com/brianc/node-postgres/master/CHANGELOG.md) registra Node 26 desde 8.21.0. [Manifesto consultado](https://raw.githubusercontent.com/brianc/node-postgres/master/packages/pg/package.json) mostra 8.23.1, mas branch principal não prova publicação. Patch 8.x fica a confirmar no registry; páginas npm/registry não foram acessíveis pela ferramenta web nesta consolidação. |
| Prisma | [Matriz v7](https://www.prisma.io/docs/orm/v7/reference/system-requirements) consultada lista Node ^20.19/^22.12/^24, sem 26; [estado das releases](https://www.prisma.io/docs/orm/release-status) identifica 8 como RC. Não selecionar um RC para contornar a faixa de runtime. |
| Alternativas Python | [Django downloads](https://www.djangoproject.com/download/) e [FastAPI releases](https://fastapi.tiangolo.com/release-notes/) confirmam alternativas atuais; não foram descartadas por obsolescência. |
| SQLite | [Quando usar](https://www.sqlite.org/whentouse.html) mostra que pode servir aplicações pequenas; preferência por PostgreSQL é decisão de arquitetura/operabilidade. |
| sharp | [0.35.6](https://github.com/lovell/sharp/releases/tag/v0.35.6), 28/11/2026. Validar binários e dependências nativas no container Node 26 durante bootstrap. |

## Fontes de segurança, qualidade e operação

| Componente | Evidência oficial consultada e resultado |
| --- | --- |
| Better Auth | [1.7.30](https://github.com/better-auth/better-auth/releases/tag/v1.7.30), 07/12/2026; 1.8 beta excluída. [Adapter PostgreSQL](https://better-auth.com/docs/adapters/postgresql) aceita pg.Pool. |
| Auth com Nest/Fastify | [Integração Nest](https://better-auth.com/docs/integrations/nestjs) é comunitária e anuncia Fastify beta. Usar [handler Fastify oficial](https://better-auth.com/docs/integrations/fastify), sem essa ponte beta; integração do conjunto ainda precisa ser testada. |
| Sessões e controles | [Cookies](https://better-auth.com/docs/concepts/cookies), [segurança](https://better-auth.com/docs/reference/security) e [rate limit](https://better-auth.com/docs/concepts/rate-limit). Os controles do auth não protegem automaticamente controllers do domínio. |
| Email | [Nodemailer 10.6.7](https://github.com/nodemailer/nodemailer/releases/tag/v10.6.7), 13/12/2026; [SMTP](https://nodemailer.com/smtp) permite transporte portável. |
| Auth0 como alternativa | [Bloqueio de signup na conexão](https://support.auth0.com/center/s/article/Disable-Signups-at-Connection-Level) atende conta pré-provisionada com autenticação gerenciada. |
| Vitest | [5.1.2](https://github.com/vitest-dev/vitest/releases/tag/v5.1.2), 25/11/2026; [suporte](https://vitest.dev/releases). 5.2 beta excluída. |
| Testing Library / MSW | [RTL releases](https://github.com/testing-library/react-testing-library/releases): 16.3.3, 27/08/2026; [MSW releases](https://github.com/mswjs/msw/releases): 3.0.11, 15/12/2026. |
| Playwright | [1.66.0](https://github.com/microsoft/playwright/releases/tag/v1.66.0), release estável de dezembro. |
| axe | [axe-core 4.14.1](https://github.com/dequelabs/axe-core/releases/tag/v4.14.1), 16/11/2026; [pacotes de integração](https://github.com/dequelabs/axe-core-npm/releases) consultados em 4.14.1. Confirmar pacote exato no bootstrap. |
| Logging / telemetria | [Pino 10.4.0](https://github.com/pinojs/pino/releases/tag/v10.4.0), 02/10/2026; [OpenTelemetry JS](https://opentelemetry.io/docs/languages/js/) identifica traces/métricas estáveis, logs em desenvolvimento e instrumentação browser experimental. |
| Actions | [checkout 7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) e [setup-node 7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0). Fixar SHA completo na configuração real. |
| Docker / Compose | [Engine 29.10.2](https://github.com/moby/moby/releases/tag/docker-v29.10.2) e [Compose 5.8.1](https://github.com/docker/compose/releases/tag/v5.8.1), releases estáveis verificadas. A linha atual do plugin não é mais 2.x. |
| Renovate | [45.38.0](https://github.com/renovatebot/renovate/releases/tag/45.38.0), release estável consultada; preferir serviço gerenciado com configuração no repositório. |
| Render | [Containers](https://render.com/docs/docker), [health checks](https://render.com/docs/health-checks) e [PostgreSQL](https://render.com/docs/postgresql-creating-connecting) confirmam o modelo e disponibilidade de 19; default informado é 18. |
| Recuperação Render | [Backups/PITR](https://render.com/docs/postgresql-backups): dependem de plano pago; janela efetiva deve ser registrada na disponibilização. [Upgrade](https://render.com/docs/postgresql-upgrading) distingue disponibilidade de PG 19 e suporte a atualização no lugar. |
| Rewrite externo | [Rewrites Render](https://render.com/docs/redirects-rewrites) documentam destino externo, sem comprovar nesta pesquisa todos os comportamentos de cookie/POST. A solução escolhida serve FE e API no mesmo container. |

## Comparação e decisões

| Área | Escolha | Alternativas e motivo da decisão |
| --- | --- | --- |
| Interface | React SPA + Vite | Next.js é popular e atual, mas SSR/RSC e outro servidor de interface não são exigidos pelo aplicativo privado. Vue/Nuxt e SvelteKit são válidos; não há necessidade funcional que supere a opção React neste escopo. |
| UI | Tailwind + Base UI | Radix segue mantido; React Aria é alternativa completa. Base UI cobre Combobox e demais primitives sem misturar famílias ou exigir cmdk. |
| Estado | Query + React/RHF | Redux e Zustand não são necessários para o cache remoto e rascunhos existentes. fetch nativo evita Axios sem demanda adicional. |
| Cliente de contrato | Orval atual | openapi-typescript/openapi-fetch foram pesquisados, mas o mantenedor [anunciou em 19/09/2026 que não receberão atualizações, incluindo segurança](https://github.com/openapi-ts/openapi-typescript/issues/2874). Não selecionar essas bibliotecas apenas por adoção passada. |
| API | Nest + Fastify | Fastify puro é mais enxuto, mas Nest organiza os domínios. Django/FastAPI acrescentariam linguagem e toolchain sem benefício exigido. Não há prova de que Nest seja mais usado que Express. |
| Banco | PostgreSQL | SQLite é mantido e viável em escala pessoal; PG favorece relações, concorrência e operação gerenciada. MongoDB não simplifica a árvore, vínculos e agregações deste domínio. |
| Persistência | Drizzle estável + pg | SQL explícito facilita hierarquia/locks. Prisma 7 tem lacuna publicada de suporte a Node 26; Prisma 8 RC e Drizzle 1 RC ficam fora. |
| Autenticação | Better Auth estável | Auth0 é alternativa gerenciada válida com dependência externa. Sessões/senhas próprias aumentariam trabalho sem necessidade. Não afirmar liderança de mercado de Better Auth. |
| Capas | sharp + bytea | Bucket privado seria válido com manifesto/backup conjunto, mas adicionaria operação para dados pequenos; SQL inclui as capas numa cópia consistente. |
| Hospedagem | Container + PG 19 no Render | VPS/Docker é portável, mas transfere patch/backup do banco ao mantenedor. Outros hosts gerenciados exigem verificar PG 19, rede e recuperação. Nenhum plano foi contratado. |
| Observabilidade | Pino + health/backup | OTel estável pode ser acrescentado; stack de logs/traces e instrumentação experimental de browser não são necessárias ao primeiro incremento. |
| Importação/planejamento | Parser restrito + datas nativas | Renderizador Markdown, rich text, biblioteca de gráficos e calendário completo acrescentam comportamento ausente nas specs. |

## Limites e pontos de homologação

Pesquisa de releases/peers não equivale à instalação. Confirmar registry, versões dos adaptadores Nest/Fastify, plugin React/Vite, componentes Base UI, dnd-kit, sharp no Linux, handler Better Auth e geração OpenAPI em ORD-003. A versão de pg observada em manifesto não é declarada como release publicada; o patch e os auxiliares serão fixados apenas após verificação real, sempre na linha estável mantida.

Páginas /latest, current e branches podem mudar. Registrar no primeiro lockfile a data, versões resolvidas, hashes e avisos pertinentes. Revalidar fontes se o bootstrap ocorrer em outra data. Não prometer que nenhuma biblioteca tem vulnerabilidades; manter processo de atualizações e resposta a avisos.

[Voltar ao índice técnico](README.md)
