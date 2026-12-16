# Revisão funcional e cobertura técnica

Revisão documental em **15/12/2026** de todas as seis specs atuais. Escopo: **84 REQ e 48 CA**, além de RP-01 a RP-10, importação de 14/12, contexto, regras centrais e catálogo. Resultado: não foi identificada decisão funcional bloqueante para escolher a stack. Isso não declara aprovação visual de fluxos [C] nem execução dos aceites no produto.

As referências ARQ apontam às seções de [design.md](design.md); STK aponta a [stack.md](stack.md). Intervalos incluem todos os IDs entre os limites. Esta matriz cobre requisitos/aceites existentes; os designs por feature detalharão telas e DTOs sem copiar as regras centrais.

## SPEC-001 — organização do percurso

Fonte: [spec.md](../02-features/001-organizacao-do-percurso/spec.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-001-01 a REQ-001-04 | CA-001-01 a CA-001-02 | ARQ-02/05/08: coleções, preferência local com fallback, RHF/Zod e capa no rascunho; verificar recarga, inválidos e cancelamento. |
| REQ-001-05 a REQ-001-09 | CA-001-03 a CA-001-04; CA-001-10 | ARQ-02/03/04: tema recursivo, listas em linhas, Combobox e busca normalizada; testar movimento concorrente sem ciclo/cross-area. |
| REQ-001-10 | CA-001-05 | ARQ-08: teclado/Escape/retorno de foco e descarte protegido; teste manual + E2E. |
| REQ-001-11 a REQ-001-15 | CA-001-06 a CA-001-07 | ARQ-02/03/04: estado herdado da área, seção anterior, confirmação e remoção transacional do ramo; Desfazer da lixeira por 20 segundos e restauração posterior sem prazo. |
| REQ-001-16 a REQ-001-18 | CA-001-08 a CA-001-09 | ARQ-03/05/06/08: retomada, ledger de catálogo e commit confirmado; falha recuperável sem massa de exemplo. |
| REQ-001-19 a REQ-001-21 | CA-001-11 a CA-001-13 | ARQ-03/05: parser restrito e transação; prévia, limites, reimportação explícita e falha parcial. |

## SPEC-002 — aulas e estudo

Fonte: [spec.md](../02-features/002-aulas-e-estudo/spec.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-002-01 a REQ-002-03 | CA-002-01 a CA-002-02 | ARQ-02/03/08: tema obrigatório, prévia e PATCH parcial que conserva metadados ocultos. |
| REQ-002-04 a REQ-002-05 | CA-002-03 | ARQ-03/06: estado desejado e evento atômico, repetição sem duplicar, reversão conserva histórico. |
| REQ-002-06 a REQ-002-07 | CA-002-04 | ARQ-03/08 e STK-FE: dnd-kit atual + Alt/setas, posição transacional e identidade preservada. |
| REQ-002-08 a REQ-002-11 | CA-002-05 a CA-002-06 | ARQ-04/06: busca não altera denominador, rota antiga resolve tema, visita persistida e retomada sem conclusão automática. |
| REQ-002-12 a REQ-002-15 | CA-002-07 a CA-002-08 | ARQ-02/03/07/08: URLs HTTP/HTTPS, marcas independentes, histórico e falha recuperável; sem rich text/página de aula. |
| REQ-002-16 | CA-002-09 | ARQ-05: checkbox importado só conclui por opção explícita, com instante/evento da importação e ordem preservada. |

## SPEC-003 — indicadores

Fonte: [spec.md](../02-features/003-progresso-e-indicadores/spec.md) e [fórmulas](../00-contexto/regras-de-progresso.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-003-01 a REQ-003-03 | CA-003-01 a CA-003-02; CA-003-08 | ARQ-05/06/08: contagens inteiras por ramo e importação, 2/10 = 20%, texto acessível e escopo vazio não concluído. |
| REQ-003-04 a REQ-003-07 | CA-003-01 a CA-003-03; CA-003-08 | ARQ-02/05/06: conjunto ativo separado do preservado, recontagem dos afetados e filtros sem alterar denominadores. |
| REQ-003-08 a REQ-003-11 | CA-003-04 a CA-003-06 | ARQ-06: estudo/projeto/geral separados; 8/10 + 1/2 => 75% geral; reabertura preserva conclusão histórica. |
| REQ-003-12 a REQ-003-13 | CA-003-05; CA-003-07 | ARQ-03/06/08: arredondamento só de apresentação, falha não vira confirmação e estado usa contagens exatas. |

## SPEC-004 — projetos

Fonte: [spec.md](../02-features/004-projetos-praticos/spec.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-004-01 a REQ-004-04 | CA-004-01 a CA-004-02 | ARQ-02/03: origem ativa, vínculo único e mesma área, consolidado consulta ramo atual; UI prevista ainda exige design próprio. |
| REQ-004-05 a REQ-004-07 | CA-004-03 a CA-004-04 | ARQ-03/06/07: conclusão independente, URLs sem validação de publicação externa, critérios apenas orientativos. |
| REQ-004-08 a REQ-004-11 | CA-004-05 a CA-004-06 | ARQ-02/03/08/10: arquivo de projeto e ciclo da área, rascunho/erro recuperável, backup e exclusão restrita. |

## SPEC-005 — planejamento

Fonte: [spec.md](../02-features/005-planejamento-diario/spec.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-005-01 a REQ-005-06 | CA-005-01 a CA-005-03 | ARQ-02/06: DATE no item original e TIMESTAMPTZ de conclusão, fuso IANA, sem cópias; testar virada de dia, replanejar e reverter. |
| REQ-005-07 a REQ-005-10 | CA-005-04 a CA-005-05 | ARQ-02/04/06: caminho original, tarefa avulsa fora dos indicadores e ramo inativo fora do resumo. |
| REQ-005-11 a REQ-005-12 | CA-005-03; CA-005-06 | ARQ-06/08: revalidação ao mudar dia/foco e estados vazio/erro distintos; data não confirmada permanece recuperável. |

## SPEC-006 — acesso e continuidade

Fonte: [spec.md](../02-features/006-acesso-e-continuidade/spec.md).

| Requisitos cobertos | Aceites cobertos | Decisão e verificação planejada |
| --- | --- | --- |
| REQ-006-01 a REQ-006-02 | CA-006-01 a CA-006-02 | ARQ-08: referências [P] continuam locais ao protótipo; produto usa banco. Preferência tem fallback e rascunho em memória não promete sobreviver ao fechamento. |
| REQ-006-03 a REQ-006-04 | CA-006-03 | ARQ-07: conta privada, signup bloqueado, sessão e recuperação da mesma identidade; testar acesso anônimo e tokens. |
| REQ-006-05 a REQ-006-06 | CA-006-04 | ARQ-03/08: confirmação pós-commit, retry idempotente e recuperação da intenção. |
| REQ-006-07 a REQ-006-09 | CA-006-05 a CA-006-06 | ARQ-05/10: cópia completa e restore isolado, ledger do catálogo, recusa de dados inválidos sem exemplos. |
| REQ-006-10 a REQ-006-11 | CA-006-01; CA-006-06 | ARQ-03/05/08/10: exclusão persistida do ramo, sem ressurreição pelo seed; falha de preferência não bloqueia conteúdo. |

## Revisão de escopo e continuidade

RP-01 a RP-10 foram preservadas: interface de áreas com prioridade/capa; TEMAS em linhas; lixeira e exclusão confirmada; ausência de arraste de áreas; aula simplificada; ordem por arraste/Alt+setas; endereço antigo para tema; estudo separado do geral; dados definitivos no servidor; catálogo direto na área. A importação e o padrão transversal de rolagem de 14/12 também entram no design.

Não foi necessário reabrir as 12 decisões de contexto. A revisão documental satisfaz ORD-001 para iniciar o planejamento técnico; não muda o estado funcional das specs para “aprovada pelo usuário”. Designs de interface de complementos de aula, projetos, indicadores completos e resumo diário continuam necessários antes de implementar seus incrementos. Não são bloqueios à seleção de tecnologias.

Importação foi acrescentada às specs após o plano original. Seu detalhamento técnico deve relacionar ORD-007/008/009/011 e verificar atomicidade antes de M1, sem confundir preparação do catálogo (ORD-013) com importação explícita. O task de planejamento correspondente está em [tasks.md](tasks.md).

[Voltar ao índice técnico](README.md)
