# Trabalho da definição técnica

Atualizado em **15/12/2026**. Fonte do estado individual das tarefas desta entrega de stack; andamento consolidado em [ordem-de-implementacao.md](../ordem-de-implementacao.md). Responsável documental: agente principal, com pesquisas de três subagentes. Tarefas futuras de implementação ainda não estão atribuídas.

IDs TSK-STK identificam tarefas técnicas compartilhadas e não renumeram as frentes ORD. Nos intervalos abaixo, todos os IDs intermediários estão incluídos. Os tasks.md por feature deverão detalhar suas entregas antes de execução.

| ID | ORD de origem | Entrega, requisitos/aceites e destino | Dependência | Estado e evidência |
| --- | --- | --- | --- | --- |
| TSK-STK-001 | ORD-001 | Ler e revisar seis specs, contexto, RP-01 a RP-10, importação e dependências; todos os REQ/CA de 001–006; Specs. | Contexto/specs atuais | **Concluída em 15/12/2026**: [matriz](rastreabilidade.md), sem alteração de requisitos nem declaração de aprovação visual. |
| TSK-STK-002 | ORD-002 | Pesquisar tecnologias/release/suporte atuais e alternativas; todos os REQ/CA; Specs. | TSK-STK-001 | **Concluída em 15/12/2026**: três pesquisas, [fontes](pesquisa-2026.md) e [seleção](stack.md). |
| TSK-STK-003 | ORD-002 | Definir arquitetura compartilhada, persistência, autenticação, operação e recuperação; todos os REQ/CA; Specs. | TSK-STK-002 | **Concluída em 15/12/2026**: [design](design.md). Homologação do conjunto ainda pendente, sem código implantado. |
| TSK-STK-004 | ORD-002 | Preparar designs/contratos e primeiros tasks.md de 006 e demais features do incremento; REQ-006-03 a REQ-006-11, CA-006-03 a CA-006-06; relacionar as demais specs conforme matriz; Specs. | TSK-STK-003 | **A fazer**: próximo item documental de ORD-002; esclarecer DTOs, telas previstas e vínculo ORD/REQ/CA antes de ORD-003. |
| TSK-STK-005 | ORD-002 | Detalhar parser, DTO/transação e plano de integração da importação; REQ-001-19 a REQ-001-21, REQ-002-16, REQ-003-02, REQ-003-07, REQ-006-05 e REQ-006-06; CA-001-11 a CA-001-13, CA-002-09, CA-003-08 e CA-006-04; Specs. | TSK-STK-003 | **A fazer**: relacionar implementação a ORD-007/008/009/011, com integração antes de M1. Não substituir ORD-013 do catálogo. |
| TSK-STK-006 | ORD-003 | Fixar versões publicadas/peers/lockfiles e inicializar FE/BE; suporte transversal a todos os REQ/CA; FE + BE. | ORD-002 concluída | **A fazer**: gate de instalação, compilação, lint e build sem peers forçados; confirmar pg 8.x, auxiliares Nest/Vite, pacote axe e cliente OpenAPI estável. |
| TSK-STK-007 | ORD-003/004 | Provar handler Better Auth com Nest/Fastify, corpo/cookies/guard/logout/reset e signup bloqueado; REQ-006-03, REQ-006-04, CA-006-03; FE + BE. | TSK-STK-006 | **A fazer**: testar mesma origem, senha/reset, token expirado/reutilizado e acesso anônimo; não usar bridge comunitária Fastify beta. |
| TSK-STK-008 | ORD-003/005 | Provar migrações Drizzle/PG19, locks/versionamento e confirmação/retry; REQ-001-09, REQ-001-18, REQ-001-21, REQ-002-05, REQ-002-15, REQ-003-13, REQ-004-11, REQ-005-12, REQ-006-05, REQ-006-06; CA-001-04, CA-001-09, CA-001-12, CA-002-03, CA-002-08, CA-003-07, CA-004-06, CA-005-06, CA-006-04; FE + BE. | TSK-STK-006/007 | **A fazer**: duas conclusões de aulas distintas, conclusão contra arquivo/exclusão, timeout antes/depois do commit e ausência de ramo/evento duplicado; conferir transição derivada da área. |
| TSK-STK-009 | ORD-006/015 | Provar sharp no container e capa no backup; REQ-001-04, REQ-006-07, REQ-006-09; CA-001-02, CA-006-05; FE + BE. | TSK-STK-006 e dependências normais dessas ORD | **A fazer**: arquivo inválido, SVG, limites, cancelamento, transação e recuperação dos bytes/checksum. |
| TSK-STK-010 | ORD-015/016 | Registrar plano/região/segredos, testar exportação/restore isolado e medir RPO/RTO; REQ-006-03 a REQ-006-10; CA-006-03 a CA-006-06; BE + Specs. | ORD-014 e base de acesso/persistência implementada | **A fazer**: validar cópia completa/corrompida, mesma conta e sessões invalidadas; documentar retenção e resultado antes de M1. |
| TSK-STK-011 | ORD-016/024 | Consolidar verificações funcionais, teclado/foco e continuidade; todos os REQ/CA aplicáveis ao marco; FE + BE + Specs. | Dependências M1/M2 no plano | **A fazer**: usar matriz como checklist; evidência do protótipo não conclui aceites definitivos. |

## Gate mínimo de compatibilidade da inicialização

1. Confirmar releases estáveis publicadas e peers no registry, incluindo suporte Node 26/TS 6, antes de escrever o lockfile. Não consumir RC apontado por latest ou por documentação corrente.
2. Executar instalação reproduzível e comandos reais de lint, typecheck, testes e build; registrar nos AGENTS.md de FE/BE e no acompanhamento os comandos/resultados efetivos.
3. Verificar React/Vite/Router/Base UI/RHF/dnd-kit e o pipeline Tailwind; componentes com rascunho, teclado e retorno de foco precisam ser exercitados.
4. Verificar Nest/Fastify/Zod/OpenAPI/Better Auth/Drizzle/pg em Node 26, PostgreSQL 19 e imagem Linux; não afirmar compatibilidade integral por simples leitura de peers.
5. Validar contrato FE/BE, SPA com deep link e /api sem fallback HTML, login/Set-Cookie, upload, falha e logout. Servir o artefato FE identificado pela release.

Esses gates são trabalho futuro de ORD-003/004, e não testes já executados nesta entrega documental. Se surgir incompatibilidade, registrar causa e reabrir a escolha afetada; preferir patch estável compatível e não forçar peer ou prévia.

## Verificação documental desta entrega

Conferência executada em 15/12/2026: nove documentos examinados, 84 REQ e 48 CA definidos nas specs cobertos pela matriz, zero IDs ausentes/desconhecidos, zero links locais quebrados e zero espaços em branco ao fim de linha. git diff --check passou. Três subagentes revisaram a síntese; foram corrigidos locks de concorrência e relações REQ/CA. Índices e andamento central foram atualizados; o protótipo e os repositórios de aplicação não foram alterados. Nenhum teste de aplicação foi executado para esta entrega somente documental.

[Voltar ao índice técnico](README.md)
