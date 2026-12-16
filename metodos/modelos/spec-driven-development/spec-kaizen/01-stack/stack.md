# Stack técnica

Data de referência: **15/12/2026**. Fonte principal das escolhas de tecnologia; evidências e alternativas em [pesquisa-2026.md](pesquisa-2026.md). As versões abaixo são o retrato estável verificado, não uma ordem para manter patches congelados após esta data.

## Critérios de seleção

STK-01: selecionar projetos mantidos, com release estável verificável e adoção relevante em seu ecossistema. Usar pesquisa de adoção para comparar famílias de tecnologias; usar documentação, releases e suporte para selecionar versões. Popularidade de uma família não certifica cada biblioteca complementar.

STK-02: usar a versão estável mais recente **compatível com o conjunto**, com patch atualizado e sem forçar peer dependencies. Excluir versões EOL e prévias. Registrar o motivo quando a versão de maior número ainda não puder ser adotada.

STK-03: manter a arquitetura proporcional a uma conta pessoal e ao escopo funcional. Separar as responsabilidades de interface, domínio e persistência e preservar os repositórios existentes.

## Linguagem, execução e ferramentas

| Tecnologia | Base definida | Uso e condição |
| --- | --- | --- |
| Node.js | **26 LTS**, patch 26.x atualizado | Runtime de desenvolvimento, CI e backend de produção. Não usar 27 alpha ou versões EOL. |
| TypeScript | **6.0.3** em FE e BE | Modo estrito; módulos ESM. TS 7.0.2 foi pesquisado, mas está fora das faixas de Nest Swagger/schematics e typescript-eslint verificadas. Atualizar em conjunto quando essas ferramentas declararem suporte. |
| Gerenciador | **pnpm 12.29.0** | Linha atual com Node 26 e Windows suportados. Uma versão exata em packageManager e um lockfile por repositório; sem latest flutuante no CI. |
| ESLint | **10.17.0** | Configuração flat; typescript-eslint em linha estável compatível com TS 6 e ESLint 10. |
| typescript-eslint | **8.76.0** | A faixa oficial de TypeScript pesquisada é >=4.8.4 e <6.1.0; não declarar compatibilidade com TS 7. |
| Prettier | **3.10.3** | Formatação consistente nos dois repositórios. |

A existência de uma versão estável de TypeScript 7 não permite ignorar os consumidores da compiler API. TypeScript 6.0.3 é a base compatível selecionada, e não uma herança do protótipo. A atualização para 7 exige revisão documentada das faixas oficiais e CI completo, sem --force ou supressão de avisos de versão incompatível.

## Frontend

| Tecnologia | Base estável verificada | Responsabilidade |
| --- | --- | --- |
| React / React DOM | **19.3.1** | SPA orientada a componentes e features. Sem SSR ou React Server Components nesta versão. |
| Vite | **8.4.4** | Servidor de desenvolvimento e bundle estático de produção; linha 8.4 mantida. |
| React Router | **8.5.4**, Data Mode | Rotas, parâmetros, redirecionamento de endereços antigos e proteção de saída com rascunho. Query concentra o cache remoto. |
| TanStack Query | **5.108.7** | Consultas, mutações, invalidação dos escopos afetados e tratamento de erro. |
| Orval | **8.53.0** | Gerar tipos e cliente fetch a partir do OpenAPI versionado; integração com Query sem segundo cache. Somente ferramenta de build. |
| React Hook Form | **7.93.0** | Formulários, prévias e campos opcionais preservados. Excluir a linha 8 beta. |
| @hookform/resolvers | **7.0.20** | Integração dos formulários com Zod. |
| Zod | **4.6.7** | Validação de entrada e dos contratos em fronteiras; backend revalida sempre. |
| Tailwind CSS | **4.3.5** | Estilos e tokens do Kaizen; incluir rolagem e cores forçadas conforme mapa funcional. |
| Base UI | **1.9.0** | Dialog, AlertDialog, Menu, Tabs, Select e Combobox com suporte a teclado/foco. Validar cada composição. |
| @dnd-kit/react | **0.5.4**, linha estável 0.5 | Arraste da lista de aulas. Implementar também Alt + setas, foco e anúncio de posição; não confundir com APIs dos pacotes antigos core/sortable. |

STK-FE-01: usar estado React para rascunhos e interação local; Query para dados do servidor e URL para navegação/busca compartilhável. Não adicionar Redux/Zustand antes de surgir uma necessidade concreta.

STK-FE-02: usar APIs nativas Intl/Date para apresentação e fuso IANA, com datas civis mantidas como strings YYYY-MM-DD. Não adicionar biblioteca de calendário ou transformar data planejada em instante UTC.

STK-FE-03: parser Markdown específico para o formato de roadmap, sem renderizador de HTML ou execução de Markdown. Prévia no cliente e validação independente no servidor; corpus comum de exemplos válidos/inválidos. Não adicionar editor rich text ou página individual de aula.

STK-FE-04: componentes pertencem ao projeto; shadcn/ui pode orientar composição, sem ser uma dependência obrigatória nem substituir o design. Não assumir que seu padrão atual ainda é Radix. Listas de temas/subtópicos continuam em linhas, conforme a spec.

## Backend e dados

| Tecnologia | Base estável verificada | Responsabilidade |
| --- | --- | --- |
| NestJS | **12.7.0** | Monólito modular: identidade, percurso, estudo, projetos, indicadores, planejamento e recuperação. |
| Fastify | **5.12.9** | Adaptador HTTP do Nest; patch de segurança atual. Excluir 6 alpha. |
| @nestjs/swagger | **12.1.3** | Esquema OpenAPI versionado e documentação dos contratos; TS 6 está na faixa declarada. |
| PostgreSQL | **19.0**, depois patch 19.x atual | Banco transacional único, incluindo capas, histórico e tabelas de autenticação. Suporte oficial até 19/11/2031. |
| Drizzle ORM | **0.45.4** | Esquema relacional tipado, queries e transações; SQL explícito para CTE recursiva e locks. Excluir 1.0 RC. |
| drizzle-kit | **0.31.11** | Geração de migrações SQL versionadas e revisadas. Proibir push de esquema em produção. |
| pg / node-postgres | **8.x**, patch publicado a confirmar | Manifesto consultado em 8.23.1; suporte Node 26 desde 8.21.0 e PostgreSQL atual documentado. Confirmar release publicada no registry antes de fixar o patch. |
| Better Auth | **1.7.30** | Conta privada, sessões e recuperação por email. Excluir 1.8 beta; adapter PostgreSQL oficial. |
| Nodemailer | **10.6.7** | Transporte SMTP da recuperação; versão inclui correções de segurança recentes. Provedor SMTP configurável. |
| sharp | **0.35.6** | Decodificar, validar e preparar capa JPG/PNG/WebP; bytes finais em PostgreSQL. |
| Pino | **10.4.0** | Logs JSON estruturados com remoção de segredos e conteúdo pessoal. |

STK-BE-01: API REST JSON sob /api/v1; autenticação sob /api/auth. OpenAPI é o contrato de integração entre os repositórios, sem exigir compartilhar o runtime do domínio com o browser. Zod valida entradas; descrever seus DTOs no OpenAPI e verificar a equivalência dos schemas em CI. Não depender de um conversor incompatível ou não homologado.

STK-BE-02: integrar Better Auth pelo handler Fastify oficial e guard Nest verificado. A ponte comunitária NestJS que anuncia Fastify em beta fica fora da base. Auth deve ser registrado antes do fallback da SPA e preservar body, headers e cookies exigidos pelo handler.

STK-BE-03: Drizzle governa o esquema da aplicação. As tabelas necessárias ao Better Auth entram como migrações SQL revisadas, geradas conforme a versão fixada; não permitir dois processos concorrentes de alteração de esquema. Compartilhar infraestrutura pg não significa misturar transações ou propriedade de schemas sem controle.

STK-BE-04: nenhum Redis, fila, Elasticsearch, banco vetorial, GraphQL, tRPC, Kafka ou microsserviço é necessário aos requisitos atuais. Busca começa em SQL parametrizado com normalização de caixa/acentos. Projetos de estudo sobre essas tecnologias permanecem conteúdo do catálogo.

## Testes e entrega

| Tecnologia | Base estável verificada | Uso |
| --- | --- | --- |
| Vitest | **5.1.2** | Domínio, parser e testes unitários de FE/BE; excluir 5.2 beta. |
| React Testing Library | **16.3.3** | Interações por papel/nome acessível e preservação de rascunho. |
| MSW | **3.0.11** | Simular rede, erros e timeouts na interface, sem provar persistência real. |
| Playwright | **1.66.0** | E2E nos navegadores desktop e fluxos integrados. |
| axe-core / @axe-core/playwright | **4.14.1** | Verificação automatizada de acessibilidade, complementada por teclado/foco manual. |
| PostgreSQL 19 isolado | Mesmo major de produção | Integração real de SQL, migrações, concorrência e restauração. Não substituir por SQLite. |
| Docker Engine / Compose | **29.10.2 / 5.8.1** | Releases estáveis verificadas; container de produção e ambiente local. O plugin Compose atual usa docker compose; não presumir que a versão mais recente ainda seja 2.x. |
| GitHub Actions | checkout **7.0.1**, setup-node **7.2.0** | Fixar actions por SHA completo da versão revisada; permissões mínimas. |
| Renovate | Serviço mantido; release consultada **45.38.0** | PRs de atualização, agrupados por compatibilidade. Sem automerge de majors ou alterações de banco/auth. |

Não há scripts de aplicação nesta entrega. Instalação, lint, typecheck, testes, build, migração e execução terão comandos reais definidos em ORD-003; sua existência não é presumida pelas ferramentas escolhidas.

## Infraestrutura selecionada

STK-OPS-01: Render Web Service executando imagem OCI com Node 26 LTS e artefato estático do frontend; Render PostgreSQL **19 explicitamente selecionado**, na mesma região e em rede privada. O default do provedor pode ser 18: não aceitá-lo silenciosamente. Serviços ainda não foram criados; preço, região e plano efetivo serão registrados ao disponibilizar o sistema.

STK-OPS-02: frontend é construído em seu próprio repositório e publicado como artefato imutável. A montagem da release associa commit FE, commit BE e versão de esquema e inclui o artefato na imagem do backend. A SPA e /api usam a mesma origem HTTPS. Não usar o servidor Vite em produção nem depender de um rewrite externo não validado para cookies e POST.

STK-OPS-03: backups automáticos/PITR do banco no plano compatível do provedor e exportação lógica diária criptografada fora da instância, em armazenamento S3 compatível privado. Capas ficam no banco para compor a mesma cópia consistente. Infraestrutura é portável para outro host OCI + PostgreSQL 19; a troca exige repetir testes operacionais e não muda os requisitos do produto.

## Política de atualização

STK-UPD-01: antes de inicializar, revisar novamente releases, avisos de segurança, suporte e peers de cada pacote. Gravar versões exatas e lockfiles, imagem base por digest e actions por SHA. Não colar versões desta fotografia se houver patch de segurança posterior.

STK-UPD-02: revisar atualizações semanalmente; corrigir vulnerabilidade explorável aplicável em prioridade imediata. Esses prazos são política proposta, sem automação criada nesta entrega. PRs devem registrar changelog, impacto e testes afetados. Nenhuma atualização automática de major do PostgreSQL, schema de auth ou formato de backup.

STK-UPD-03: novo major requer compatibilidade explícita, testes integrados, migração e restauração verificadas. Separar upgrade de runtime/framework da mudança funcional. Reabrir a decisão se uma linha perder manutenção ou se o fornecedor deixar de suportá-la.

[Voltar ao índice técnico](README.md)
