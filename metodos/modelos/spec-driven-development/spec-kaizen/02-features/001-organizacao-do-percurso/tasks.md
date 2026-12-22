# SPEC-001 — Tarefas de implementação

Fonte funcional [spec.md](spec.md), solução [design.md](design.md) e sequência [ordem de implementação](../../ordem-de-implementacao.md). Os IDs abaixo acompanham o produto nos repositórios separados. A validação integrada depende de identidade e banco configurados.

| ID | ORD | Entrega e cobertura | Repositório | Depende de | Estado |
| --- | --- | --- | --- | --- | --- |
| TSK-001-01 | ORD-006 | Persistir e consultar áreas, prioridade e capa com autorização. REQ-001-01 a 04/18, CA-001-01/02/09 | BE + FE | Base local da API e identidade | Em validação — API e interface implementadas; smoke PostgreSQL e navegador com API simulada passaram. |
| TSK-001-02 | ORD-006 | Apresentar coleções, blocos/tabela, edição e descarte de rascunho acessível. REQ-001-01 a 04/10, CA-001-01/02/05 | FE | TSK-001-01 | Em validação — fluxos e Escape testados no navegador. |
| TSK-001-03 | ORD-007 | Manter hierarquia, localização e movimento sem ciclos. REQ-001-05 a 10/15, CA-001-03/04/10 | BE + FE | TSK-001-01 | Em validação — navegação, busca e movimento testados; concorrência verificada no PostgreSQL. |
| TSK-001-04 | ORD-012 | Arquivar, enviar à lixeira, restaurar e excluir apenas a área elegível. REQ-001-11 a 15, CA-001-06/07 | BE + FE | TSK-001-03 | Em validação — ciclo e exclusão do ramo verificados em integração. |
| TSK-001-05 | ORD-013 | Preparar catálogo sem duplicar, sobrescrever ou ressuscitar exclusões. REQ-001-17, CA-001-09 | BE + FE | TSK-001-04 | Em validação — 21 temas e 234 aulas; preparação concorrente e preservação verificadas no banco. |
| TSK-001-06 | ORD-014 | Apresentar prévia e retomada conforme visitas disponíveis. REQ-001-16, CA-001-08 | BE + FE | Integração com SPEC-002 | Validada localmente — visita pela interface e retomada após novo login verificadas com PostgreSQL. |
| TSK-001-07 | ORD-007/012 | Validar e importar Markdown atomicamente, com prévia, opção de conclusões e desfazer. REQ-001-19 a 21, CA-001-11 a 13 | BE + FE | TSK-001-03 | Em validação — parser, prévia, importação e desfazer verificados. |
| TSK-001-08 | ORD-006/007/012 | Verificar falhas de gravação, propriedade, acessibilidade, navegação e continuidade. REQ-001-10/15/18, CA-001-05/09 | BE + FE | TSK-001-01 a 07 e SPEC-006 | Validada localmente — falha simulada preserva rascunho; login real, foco e continuidade verificados no Chrome com banco descartável. Aceite no ambiente publicado permanece pendente. |

## Evidências de 18/12/2026

- Frontend: 13 testes do parser e sete testes Playwright com API simulada. O parser também leu os três exemplos do protótipo. Tipagem, lint arquitetural e build passaram. A interface foi conferida visualmente em desktop. O formulário móvel foi testado por teclado e pelo axe, sem violações graves ou críticas no estado verificado.
- Backend: build e smoke HTTP passaram. O teste de integração em `backend-kaizen/tests/journey/Kaizen.Journey.Smoke.csproj` usa PostgreSQL descartável e JWT assinado de teste. Verificou isolamento, ciclo de vida, exclusão em cascata, importação, concorrência e catálogo.
- A auditoria online do NuGet ficou indisponível durante o restore; o restore com lockfile usando cache passou. A autenticação com emissor real permanece pendente.

## Evidências de 22/12/2026

- `pnpm test:percurso` passou com 20 testes. Playwright executou oito testes de organização com API simulada, incluindo descarte, foco e axe no formulário móvel.
- `KAIZEN_E2E_REAL=1` habilita `e2e/percurso/integracao-real.spec.ts` com API local e PostgreSQL descartável. O Chrome verificou cadastro, entrada, descarte protegido, foco, axe, projetos, visita à aula e retomada após novo login.
- O smoke HTTP com banco descartável confirmou contagens de projetos ativos, concluídos e arquivados, independência das aulas e restauração da área. A exclusão inclui a contagem dos projetos arquivados.
- Tipagem, lint e build do frontend e build Release do backend passaram. A formatação global aponta divergências em arquivos preexistentes. O ambiente publicado não foi acessado.
