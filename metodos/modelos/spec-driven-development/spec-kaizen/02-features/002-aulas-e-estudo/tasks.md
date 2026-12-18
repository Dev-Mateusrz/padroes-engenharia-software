# SPEC-002 — Tarefas de implementação

Fonte funcional [spec.md](spec.md), solução [design.md](design.md) e sequência [ordem de implementação](../../ordem-de-implementacao.md).

| ID | ORD | Entrega e cobertura | Repositório | Estado |
| --- | --- | --- | --- | --- |
| TSK-002-01 | ORD-008 | Criar e editar aulas, buscar e resolver endereços antigos. REQ-002-01 a 03/08/09/15, CA-002-01/02/05/08 | BE + FE | Em validação |
| TSK-002-02 | ORD-009 | Concluir e reverter com data ativa e eventos idempotentes. REQ-002-04/05, CA-002-03 | BE + FE | Em validação |
| TSK-002-03 | ORD-010 | Ordenar e mover aulas na área com teclado e arraste. REQ-002-06/07, CA-002-04 | BE + FE | Em validação |
| TSK-002-04 | ORD-011 | Atualizar estudo do ramo e contagens independentes da busca. SPEC-003 REQ-003-01 a 07/12/13, CA-003-01 a 03/07/08 | BE + FE | Em validação |
| TSK-002-05 | ORD-014 | Registrar visitas explícitas e resolver retomada pela aula e pelo tema atuais. REQ-002-10/11, CA-002-06 | BE + FE | Em validação |
| TSK-002-06 | ORD-017 | Preservar e editar complementos e marcas, consultar histórico. REQ-002-12 a 15, CA-002-07/08 | BE + FE | Em validação |
| TSK-002-07 | ORD-008 | Preservar ordem e conclusões opcionais na importação. REQ-002-16, CA-002-09 | BE + FE | Em validação |

## Evidências de 18/12/2026

- API ASP.NET Core com JWT assinado de teste e PostgreSQL descartável. Migrações aplicadas e `dotnet run -c Release --project tests/journey/Kaizen.Journey.Smoke.csproj` passou. A suíte verifica propriedade, ciclo da área, importação, conclusão/reversão, ordem, movimento, metadados e retomada.
- Frontend: tipagem, lint, build e 15 testes Vitest passaram. Oito testes Playwright passaram com API simulada, incluindo visita explícita, falha de visita, retomada e histórico. A formatação dos arquivos da funcionalidade passou. A verificação global de formatação ainda aponta 35 arquivos preexistentes.
- Backend: restore com lockfile e auditoria online desabilitada, build Release sem avisos e smoke HTTP passaram. A suíte PostgreSQL utilizou banco descartável removido após a verificação.
- A autenticação com emissor real e a recuperação entre sessões continuam dependentes da SPEC-006. Os aceites permanecem em validação até a verificação integrada correspondente.
