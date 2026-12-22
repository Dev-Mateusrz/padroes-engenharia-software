# 006 — Tarefas e evidências

| Tarefa | Frente e cobertura | Estado |
| --- | --- | --- |
| TSK-006-01 | ORD-004 · REQ-03/04 · CA-03. Sessão, proteção e recuperação com código de uso único. | Em validação. Smoke HTTP com PostgreSQL descartável verificou recuperação, consumo único e invalidação da sessão. Playwright verificou o formulário. |
| TSK-006-02 | ORD-005 · REQ-05/06 · CA-04. Confirmar gravações e preservar formulários após falha. | Em validação. Cliente informa resultado incerto em falha de rede e erro de servidor. Playwright verificou preservação e nova tentativa no formulário de área. Verificar os demais fluxos. |
| TSK-006-03 | REQ-07/09 · CA-05. Validar cópias antes de restaurar. | Em validação. Rotas e interface existentes. Consultar evidências de preservação no acompanhamento central. |
| TSK-006-04 | REQ-08/10/11 · CA-06 e CA-01. Preservar catálogo, exclusões e preferência. | Em validação. Implementação existente. Revalidar nos fluxos integrados. |

Verificações locais de 22/12/2026 incluem build da API, smoke HTTP com PostgreSQL 19 descartável, tipagem, lint, build, 20 testes Vitest e três testes Playwright de acesso e gravação no Chrome. A validação de todos os critérios em ambiente de disponibilização permanece pendente.

Em 22/12/2026, o cadastro público foi removido. A criação administrativa privada recusa contas existentes. O smoke verificou recuperação da mesma identidade, consumo único, invalidação da sessão anterior e novo login. O Chrome verificou gravações com falha e nova tentativa em projetos e tarefas. A cópia JSON passou a incluir tarefas e eventos.

Os scripts de backup e restauração PostgreSQL foram testados com dados sintéticos em contêiner isolado, com criptografia e recuperação verificadas. O tempo desse teste não representa o ambiente publicado. Destino externo, agendamento, retenção operacional, alertas e tempo de recuperação do ambiente publicado continuam pendentes de configuração e verificação nesse ambiente.
