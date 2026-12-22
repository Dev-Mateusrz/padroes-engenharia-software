# Trabalho da definição técnica

Atualizado em **22/12/2026**. Este arquivo registra a pesquisa e a instalação local da stack. A ordem de implementação mantém o estado das funcionalidades. [Acompanhamento central](../ordem-de-implementacao.md).

IDs TSK-STK identificam tarefas técnicas compartilhadas e não renumeram as frentes ORD. Nos intervalos abaixo, todos os IDs intermediários estão incluídos. Os tasks.md por feature deverão detalhar suas entregas antes de execução.

| ID | ORD de origem | Entrega, requisitos/aceites e destino | Dependência | Estado e evidência |
| --- | --- | --- | --- | --- |
| TSK-STK-001 | ORD-001 | Ler e revisar seis specs, contexto, RP-01 a RP-10, importação e dependências; todos os REQ/CA de 001–006; Specs. | Contexto/specs atuais | **Concluída em 15/12/2026**: [matriz](rastreabilidade.md), sem alteração de requisitos nem declaração de aprovação visual. |
| TSK-STK-002 | ORD-002 | Pesquisar tecnologias/release/suporte atuais e alternativas; todos os REQ/CA; Specs. | TSK-STK-001 | **Concluída em 15/12/2026**: três pesquisas, [fontes](pesquisa-2026.md) e [seleção](stack.md). |
| TSK-STK-003 | ORD-002 | Definir arquitetura compartilhada, persistência, autenticação, operação e recuperação; todos os REQ/CA; Specs. | TSK-STK-002 | **Concluída em 15/12/2026**: [design](design.md). Homologação do conjunto ainda pendente, sem código implantado. |
| TSK-STK-004 | ORD-002 | Preparar designs/contratos e primeiros tasks.md de 006 e demais features do incremento; REQ-006-03 a REQ-006-11, CA-006-03 a CA-006-06; relacionar as demais specs conforme matriz; Specs. | TSK-STK-003 | **A fazer**: próximo item documental de ORD-002; esclarecer DTOs, telas previstas e vínculo ORD/REQ/CA antes de ORD-003. |
| TSK-STK-005 | ORD-002 | Detalhar parser, DTO/transação e plano de integração da importação; REQ-001-19 a REQ-001-21, REQ-002-16, REQ-003-02, REQ-003-07, REQ-006-05 e REQ-006-06; CA-001-11 a CA-001-13, CA-002-09, CA-003-08 e CA-006-04; Specs. | TSK-STK-003 | **A fazer**: relacionar implementação a ORD-007/008/009/011, com integração antes de M1. Não substituir ORD-013 do catálogo. |
| TSK-STK-006 | ORD-003 | Fixar versões publicadas e inicializar frontend e backend com lockfiles. | Instalação local antecipada por solicitação do usuário em 17/12/2026. | **Instalação e base local verificadas**. A validação do cliente gerado com o contrato do Kaizen depende dos contratos de ORD-002. |
| TSK-STK-007 | ORD-003/004 | Provar handler Better Auth com Nest/Fastify, corpo/cookies/guard/logout/reset e signup bloqueado; REQ-006-03, REQ-006-04, CA-006-03; FE + BE. | TSK-STK-006 | **A fazer**: testar mesma origem, senha/reset, token expirado/reutilizado e acesso anônimo; não usar bridge comunitária Fastify beta. |
| TSK-STK-008 | ORD-003/005 | Provar migrações Drizzle/PG19, locks/versionamento e confirmação/retry; REQ-001-09, REQ-001-18, REQ-001-21, REQ-002-05, REQ-002-15, REQ-003-13, REQ-004-11, REQ-005-12, REQ-006-05, REQ-006-06; CA-001-04, CA-001-09, CA-001-12, CA-002-03, CA-002-08, CA-003-07, CA-004-06, CA-005-06, CA-006-04; FE + BE. | TSK-STK-006/007 | **A fazer**: duas conclusões de aulas distintas, conclusão contra arquivo/exclusão, timeout antes/depois do commit e ausência de ramo/evento duplicado; conferir transição derivada da área. |
| TSK-STK-009 | ORD-006/015 | Provar sharp no container e capa no backup; REQ-001-04, REQ-006-07, REQ-006-09; CA-001-02, CA-006-05; FE + BE. | TSK-STK-006 e dependências normais dessas ORD | **A fazer**: arquivo inválido, SVG, limites, cancelamento, transação e recuperação dos bytes/checksum. |
| TSK-STK-010 | ORD-015/016 | Registrar plano/região/segredos, testar exportação/restore isolado e medir RPO/RTO; REQ-006-03 a REQ-006-10; CA-006-03 a CA-006-06; BE + Specs. | ORD-014 e base de acesso/persistência implementada | **A fazer**: validar cópia completa/corrompida, mesma conta e sessões invalidadas; documentar retenção e resultado antes de M1. |
| TSK-STK-011 | ORD-016/024 | Consolidar verificações funcionais, teclado/foco e continuidade; todos os REQ/CA aplicáveis ao marco; FE + BE + Specs. | Dependências M1/M2 no plano | **A fazer**: usar matriz como checklist; evidência do protótipo não conclui aceites definitivos. |
| TSK-STK-012 | ORD-003 | Configurar arquitetura, guias, boas práticas e agentes nos checkouts definitivos. | TSK-STK-006 e [decisão da API](backend-dotnet-jwt.md) | **Concluída localmente em 17/12/2026**. Consulte as [evidências da arquitetura inicial](#verificação-da-arquitetura-inicial). |
| TSK-STK-013 | ORD-003 | Implementar a estrutura de navegação compartilhada com sidebar, breadcrumb e cabeçalho, a partir do protótipo. | TSK-STK-012 | **Concluída localmente em 18/12/2026**. Lint e build passaram. Playwright verificou navegação, estados do menu, teclado e foco em desktop e celular. A análise axe passou nas duas larguras verificadas. Em 22/12, o layout foi atualizado com referência ao SMS-GIPE e ganhou preferência persistente de tema, verificadas no Chrome. |
| TSK-STK-014 | ORD-004 | Montar a prévia do perfil com identidade, foto, e-mail e tipo Administrador. | TSK-STK-013 | **Prévia local verificada em 18/12/2026**. Playwright verificou validação, descarte, fotos, navegação e ausência de envio à API. **Prévia retirada em 18/12/2026** por decisão do usuário. A rota antiga redireciona para Minhas áreas. Autenticação e persistência continuam vinculadas à SPEC-006. |
| TSK-STK-015 | ORD-004 | Adaptar a tela de entrada ao Kaizen e conectar a validação de um token já emitido a `GET /api/v1/me`. REQ-006-03 e cobertura parcial de CA-006-03. Frontend. | TSK-STK-013 e API Bearer JWT | **Entrada e saída verificadas com API simulada em 22/12/2026**. Chrome confirmou proteção da rota, retorno após entrada e envio de Bearer ao percurso. Emissor real e recuperação da conta pendentes. |
| TSK-STK-016 | ORD-004 | Substituir Bearer por entrada com e-mail ou CPF e senha na conta pessoal. REQ-006-03 e cobertura parcial de CA-006-03. Frontend e API. | TSK-STK-015 | **Implementada em 22/12/2026.** Smoke HTTP com conta sintética verificou acesso anônimo, credencial inválida, entrada pelos dois identificadores, proteção contra CSRF, revogação e limite de tentativas. Chrome verificou a experiência com API simulada. Recuperação de conta continua pendente. |

## Gate mínimo de compatibilidade da inicialização

1. Confirmar releases estáveis publicadas e peers no registry, incluindo suporte Node 26/TS 6, antes de escrever o lockfile. Não consumir RC apontado por latest ou por documentação corrente.
2. Executar instalação reproduzível e comandos reais de lint, typecheck, testes e build; registrar nos AGENTS.md de FE/BE e no acompanhamento os comandos/resultados efetivos.
3. Verificar React/Vite/Router/Base UI/RHF/dnd-kit e o pipeline Tailwind; componentes com rascunho, teclado e retorno de foco precisam ser exercitados.
4. Verificar Nest/Fastify/Zod/OpenAPI/Better Auth/Drizzle/pg em Node 26, PostgreSQL 19 e imagem Linux; não afirmar compatibilidade integral por simples leitura de peers.
5. Validar contrato FE/BE, SPA com deep link e /api sem fallback HTML, login/Set-Cookie, upload, falha e logout. Servir o artefato FE identificado pela release.

O registro da instalação abaixo indica quais verificações já foram executadas. A validação de fluxos e contratos permanece vinculada às respectivas funcionalidades.

## Verificação da instalação local

Em 17/12/2026, Node.js 26.15.1 LTS foi instalado na pasta local do Kaizen com conferência do SHA-256 oficial. pnpm 12.29.0 gerou um lockfile por repositório. A reinstalação com lockfile congelado e verificação estrita de dependências pares passou nos dois. O Docker local reutilizado é Engine 29.8.0 com Compose 5.5.1.

Prettier, ESLint e build com TypeScript passaram em frontend e backend. O teste HTTP verificou a página inicial, a resposta do NestJS com Fastify diretamente e pelo proxy Vite e o 404 JSON sob `/api`. O PostgreSQL 19.0 ficou saudável em Docker. Uma consulta executada via Drizzle e pg confirmou a versão do servidor, e o sharp gerou uma imagem WebP. A CLI Orval 8.54.0 iniciou. A integração de login e geração do cliente a partir do contrato do Kaizen pertencem às tarefas seguintes.

Os scripts opcionais de esbuild e o script de telemetria do Scarf foram bloqueados na configuração do pnpm. O Drizzle Kit estável 0.31.11 ainda inclui duas dependências transitivas marcadas como descontinuadas pelo npm, `@esbuild-kit/esm-loader` e `@esbuild-kit/core-utils`. Seus avisos foram mantidos visíveis.

## Verificação da arquitetura inicial

Em 17/12/2026, a base React foi organizada por composição e funcionalidades, com lint de dependências. A API ASP.NET Core passou a compor o módulo de Acesso como biblioteca .NET em um único host. Cada checkout ganhou documentação sob `docs/`, regras em `.agents/`, template de PR, workflows de qualidade e documentação e os 35 perfis TOML em `.codex/agents/`.

No frontend passaram lint, tipagem, formatação e build. Os cenários descartáveis confirmaram uma entrada pública permitida e nove violações bloqueadas pelo lint arquitetural. O proxy Vite preservou HTTP 200 para saúde e 404 para uma rota inexistente da API. No backend passaram restore bloqueado, build e o smoke com e sem o PostgreSQL local. O smoke verificou saúde, prontidão, desafio Bearer, rejeição de token inválido e geração do OpenAPI. O lint Markdown e a conferência dos links locais passaram nos dois checkouts.

A execução remota dos workflows, a geração do cliente tipado para contratos de produto e a validação do emissor OIDC real seguem pendentes.

## Verificação documental desta entrega

Conferência executada em 15/12/2026: nove documentos examinados, 84 REQ e 48 CA definidos nas specs cobertos pela matriz, zero IDs ausentes/desconhecidos, zero links locais quebrados e zero espaços em branco ao fim de linha. git diff --check passou. Três subagentes revisaram a síntese; foram corrigidos locks de concorrência e relações REQ/CA. Índices e andamento central foram atualizados; o protótipo e os repositórios de aplicação não foram alterados. Nenhum teste de aplicação foi executado para esta entrega somente documental.

[Voltar ao índice técnico](README.md)
