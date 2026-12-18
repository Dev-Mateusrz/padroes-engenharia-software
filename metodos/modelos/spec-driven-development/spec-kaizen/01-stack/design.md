# Design compartilhado da stack

As tecnologias de servidor e os detalhes de autenticação deste desenho inicial devem ser lidos com a decisão posterior do usuário. As regras de domínio e persistência permanecem como referência para o detalhamento. [API ASP.NET Core e Bearer JWT](backend-dotnet-jwt.md).

Preparado em 15/12/2026. Tecnologias e versões têm fonte principal em [stack.md](stack.md). Este design orienta a implementação e não declara serviços ou fluxos homologados. As regras funcionais prevalecem nos seus documentos de origem.

## ARQ-01 — composição e limites

```mermaid
flowchart LR
    Browser["Navegador PC · React SPA"] -->|"HTTPS · mesma origem"| App["Container Node 26 · NestJS/Fastify"]
    App --> Static["Artefato estático FE"]
    App --> Auth["Better Auth · sessão e recuperação"]
    App --> Domain["Módulos de domínio · REST /api/v1"]
    Auth --> DB[("PostgreSQL 19")]
    Domain --> DB
    Auth --> SMTP["SMTP · email de recuperação"]
    DB --> Backup["Backup/PITR + exportação independente criptografada"]
```

Manter frontend-kaizen e backend-kaizen separados. O backend entrega o bundle FE de uma release identificada por commit, sem executar código-fonte React no servidor. O prefixo /api nunca cai no fallback HTML da SPA. Assets versionados podem ter cache longo; index e respostas autenticadas precisam das políticas adequadas de atualização e privacidade.

No desenvolvimento, Vite encaminha /api para o backend; produção usa uma origem HTTPS. Não exigir CORS entre origens para o fluxo normal. Uma publicação de preview deve ter origem e credenciais próprias, sem acesso automático ao banco pessoal.

| Módulo backend | Responsabilidade |
| --- | --- |
| Identidade | Better Auth, sessão, conta permitida e autorização. |
| Percurso | Áreas, temas, capas, busca, arquivo/lixeira e importação. |
| Estudo | Aulas, materiais, marcas, ordenação, visitas e retomada. |
| Projetos | Origem, escopo explícito/consolidado e conclusão própria. |
| Indicadores | Leitura derivada de unidades ativas e transições de conclusão dos agrupamentos. |
| Planejamento | Datas civis e resumo; tarefas avulsas independentes. |
| Preservação | Inicialização do catálogo, idempotência, cópias e validação de recuperação. |

Controllers tratam HTTP e delegam casos de uso; regras ficam em serviços de domínio testáveis. Repositórios implementam SQL/transações. Dependências externas ficam em adaptadores. Eventos do histórico são gravados na mesma transação das mudanças, sem barramento assíncrono ou event sourcing.

## ARQ-02 — identidade e modelo relacional

Nomes abaixo são o modelo lógico proposto; migrações e DTOs fixarão os nomes físicos. Usar UUIDs estáveis para registros do domínio, sem derivar identidade do nome/caminho/posição. Preservar o identificador de usuário gerado pelo Better Auth e referenciá-lo nas FKs; não exigir alterar o formato interno dos IDs da biblioteca.

| Registro | Dados principais e vínculos |
| --- | --- |
| Conta e sessão | Tabelas oficiais de auth; conta provisionada administrativamente; configurações da aplicação apontam ao mesmo usuário. |
| Perfil | Fuso IANA da conta, inicialmente obtido do navegador e persistido; nunca usar implicitamente o fuso do servidor. |
| Área | Proprietário, título, descrição, prioridade, coleção ativa/arquivada/lixeira, seção anterior à lixeira, capa, versão e último estado derivado para detectar transições. |
| Tema | Área e proprietário, pai tema opcional, nome, nível opcional, resumo, aprendizado esperado e posição. Tema/Disciplina/Tópico são a mesma entidade. |
| Aula | Área/tema, título, posição, conclusão e instante ativo, descrição/fonte/URL opcionais, marcas independentes, data planejada e versão. |
| Material | Aula, rótulo, URL HTTP/HTTPS e posição; ignorar linha totalmente vazia na entrada. |
| Projeto | Área/tema de origem, escopo Aulas/Consolidado, título, informações opcionais, orientações, links, conclusão ativa, arquivo individual, data planejada e versão. |
| Vínculo projeto-aula | Par único projeto/aula, ambos da mesma área; utilizado apenas pelo escopo explícito. |
| Tarefa avulsa | Proprietário, título, data planejada opcional, conclusão/instante ativo e versão; sem unidade de progresso de aprendizado. |
| Visita | Proprietário, aula/tema de referência e instante; visitar não conclui conteúdo. |
| Evento | Proprietário, área quando aplicável, registro de origem, tipo, instante e origem da ação; conclusão/reversão e ciclo de vida, sem auditoria obrigatória de toda edição. |
| Capa | Área, mídia validada, bytes bytea, dimensões e checksum; acesso autenticado. |
| Preparação do catálogo | Versão da fonte e identificador estável de cada item preparado, vínculo ao registro e marca persistente de remoção. |
| Requisição idempotente | Proprietário, operação, chave, hash da intenção, estado, referência do resultado e expiração técnica. |

FKs compostas/constraints garantem área/proprietário coerentes nas relações. Índices começam por proprietário e escopo: área/pai/posição; tema/posição; projeto/aula único; eventos por origem/data; datas planejadas e conclusão para resumo. Adicionar índices somente após conferir queries reais; não indexar todo campo sem justificativa.

Coleção da área determina a disponibilidade de todo o ramo. Não copiar a mudança para cada descendente e perder seu estado anterior. Arquivo individual de projeto continua independente. Restauração da área não desarquiva projetos individualmente arquivados. Não criar controles de arquivo/ordenação de temas ausentes nas specs.

## ARQ-03 — transações, hierarquia e concorrência

Lista de adjacência e CTE recursiva representam profundidade variável. Antes de validar disponibilidade e executar qualquer mutação que afete estrutura, progresso ou coleção, adquirir o lock da área em transação. Usar ordem uniforme: área, agrupamentos e unidades por identificador. Para mover tema, conferir pai e proprietário, impedir destino em si/descendentes e atualizar pai/posição. A serialização por área impede ciclos entre abas e perda de transição derivada quando duas aulas são concluídas simultaneamente ou uma conclusão disputa arquivamento/exclusão. Manter mudança, eventos, recontagem e snapshots no mesmo commit. Sem limite funcional de profundidade inventado; consultas devem detectar corrupção/ciclos e falhar de forma recuperável.

Ordenação de aulas usa posições inteiras por tema e atualização transacional do conjunto afetado. Mover para outro tema da mesma área coloca no fim. Arrastar e usar teclado chamam o mesmo caso de uso; não mover entre temas pelo arraste de ordenação.

Cada mutação recebe versão esperada/If-Match quando altera estado existente; resposta inclui a nova versão. Conflito preserva o rascunho e oferece atualização/reaplicação informada. Alterações de título são PATCH parcial e não apagam metadados que a interface simplificada não apresentou.

Conclusão recebe estado desejado, nunca um toggle cego. Aplicar a mudança, instante ativo, evento e transições derivadas na mesma transação. Pedir o estado já persistido não gera novo evento. Reversão limpa o instante ativo e mantém os acontecimentos anteriores enquanto o registro existir.

Criações, importações e comandos com efeito não naturalmente idempotente usam chave de intenção. Repetição com a mesma chave/hash devolve o resultado anterior; chave igual com outro payload é conflito. Nova importação explícita recebe nova chave e cria outra área. Após timeout, consultar a operação e permitir repetir a mesma intenção sem duplicação. Fixar retenção inicial dessas chaves em sete dias; após expiração, consultar o resultado por identidade antes de reenviar automaticamente. Exclusão definitiva remove payloads/referências pessoais do resultado idempotente e mantém apenas o necessário para recusar repetição insegura.

Sucesso HTTP só após commit. Erro de rede após commit pode representar resultado desconhecido, e não prova de rollback. A interface mantém a intenção, apresenta a falta de confirmação e reconcilia com o servidor. Não repetir mutações automaticamente com nova chave. A resposta de leitura/invalidação afeta somente os escopos necessários e conserva a fonte canônica no backend.

## ARQ-04 — contratos HTTP

REST sob /api/v1; Better Auth sob /api/auth, com o contrato oficial da biblioteca. OpenAPI descreve entradas, respostas, limites, segurança por cookie e exemplos de erro. Snapshot publicado pelo backend e tipos/cliente fetch do frontend gerados em build pelo Orval estável. Configurar cookies, erros e chave de idempotência no adaptador de transporte; Query mantém o único cache remoto. Homologar geração e contrato em ORD-003; comandos serão registrados quando implementados.

As operações abaixo delimitam recursos e semântica; DTOs completos pertencem ao design de cada feature. Atualizações incompatíveis requerem nova versão ou migração coordenada de clientes.

| Recurso | Operações a contratar |
| --- | --- |
| Sessão | Consultar identidade, entrar/sair, recuperar acesso; nenhum cadastro público. |
| Áreas | Listar por coleção, criar/editar, capa, prévia, arquivar, lixeira, restaurar e confirmar exclusão definitiva. |
| Temas | Listar filhos/destinos, criar/editar e mover na mesma área. |
| Aulas | Listar/buscar, criar, PATCH de título/complementos, estado desejado de conclusão, ordem, movimento, visita e histórico. Endereço antigo resolve para o tema. |
| Importação | Analisar arquivo para prévia e confirmar importação atômica; análise sem efeitos persistentes; comando Desfazer identificado por área/operação. |
| Projetos | CRUD permitido pela spec, abrangência, vínculos, conclusão e arquivo/restauração individual. |
| Indicadores | Contagens canônicas por escopo; estudo, projetos, geral e áreas elegíveis identificados separadamente. |
| Planejamento | Atualizar data do registro existente, consultar resumo por dia/fuso e manter tarefas avulsas. |
| Recuperação | Procedimento administrativo autenticado, com cópia, validação em isolamento e promoção; sem endpoint público de restore. |

Erros retornam código estável, mensagem utilizável, campos inválidos e requestId; não stack trace ou conteúdo sensível. Usar 400/422 para entrada inválida, 401/403 para acesso, 404 para ausência, 409/412 para conflito, 413 para limites e 5xx para falha interna. Área arquivada/lixeira é indisponibilidade reconhecível ao proprietário, com acesso à coleção apropriada; nunca expor sua existência a visitante não autenticado.

DTOs não expõem tabelas de auth, hashes, blobs de eventos internos ou entidades ORM. Validar entradas no servidor e respostas nas fronteiras críticas. Parametrizar SQL e manter invariantes entre registros no serviço e no banco, além da validação Zod.

## ARQ-05 — importação, catálogo e capas

Importação Markdown usa a gramática e os limites da [SPEC-001](../02-features/001-organizacao-do-percurso/spec.md#regras-da-importação-markdown), sem reinterpretá-la como CommonMark livre. Cliente produz prévia; servidor relê/revalida conteúdo e opções, sem confiar na árvore recebida. Área, temas, aulas, conclusões opcionais e eventos são inseridos na mesma transação. Falha não deixa ramo parcial. Prévia e cancelamento não inserem registros. Desfazer reverte somente o ramo criado por aquela operação, com verificação de versão para não apagar alterações posteriores silenciosamente.

Corpus versionado cobre títulos Markdown e numeração separadamente, hierarquia, linhas inválidas, níveis, ordem, 1 MB/200 temas/1.000 aulas e os exemplos Web/Android. Definir em DTOs como bytes são contados, incluindo fronteiras, sem mudar os limites funcionais. Conteúdo do arquivo permanece dado: não executar HTML, JavaScript ou buscar URLs.

Conclusões importadas são opcionais; [x]/[X] só cria estado concluído e evento no instante da importação quando a opção estiver ligada. Não inventar histórico anterior. Nova importação explícita cria outro percurso; preparação do catálogo usa outro mecanismo idempotente.

Preparar o [catálogo](../00-contexto/catalogo-inicial.md) por identificador estável de fonte e registro de preparação, preservando alterações e conclusões. Tombstones de fonte sobrevivem à exclusão do ramo para impedir ressurreição; não preservam o conteúdo/eventos pessoais apagados. As 234 aulas e os quatro projetos entram nas etapas ORD-013/019, sem inferir progresso de capturas antigas.

Capa é selecionada e pré-visualizada no rascunho. No salvamento, o servidor verifica os bytes reais, limite de 8 MB e decodificação JPG/PNG/WebP; recusa SVG e arquivo inválido. Reprocessar com sharp, remover metadados, produzir imagem horizontal para apresentação 16:9 com largura máxima proposta de 1200 px; preservar enquadramento informado no rascunho. Limitar recursos de decodificação conforme dimensões reais para evitar consumo excessivo. Gravar bytes finais e referência da área atomicamente. Cancelar/trocar não altera a capa salva. Não baixar imagens desconhecidas automaticamente. bytea é suficiente para a escala pessoal e mantém capa e registros na mesma cópia; reavaliar storage externo somente com medição e plano de recuperação conjunta.

## ARQ-06 — progresso, histórico e dia local

As [fórmulas centrais](../00-contexto/regras-de-progresso.md) são a única fonte dos cálculos. Backend retorna numeradores/denominadores inteiros e estados por contagens exatas. Por ramo, CTE identifica aulas uma vez; não multiplicar linhas ao juntar materiais/projetos e não fazer média de percentuais de filhos. Filtro/busca da lista não altera o conjunto do indicador.

Não persistir percentuais como fonte de verdade. Calcular agregações pelos escopos afetados; snapshot de estado derivado serve apenas para detectar e registrar transições históricas. Alteração de dependência ou restauração pode reabrir agrupamento sem apagar a conclusão histórica. Eventos do ramo são removidos na exclusão definitiva confirmada. Tarefas avulsas nunca entram nas agregações de aprendizado.

Datas planejadas usam DATE e strings YYYY-MM-DD na API, sem horário. Eventos usam TIMESTAMPTZ, transmitidos como ISO 8601 com offset/UTC. Concluídos hoje usa o intervalo do dia no fuso IANA persistido do usuário e a última conclusão **ainda ativa**. Nunca converter data planejada em meia-noite UTC para decidir hoje/atrasado. Mudança de fuso ou de dia reconsulta o resumo; aba reativada também revalida. Não criar tarefa para espelhar aula/projeto.

## ARQ-07 — autenticação e segurança

Uma conta provisionada por procedimento administrativo, cadastro público desabilitado no servidor e proprietário derivado da sessão. Recuperação por token temporário de uso único enviado ao email da conta via SMTP autenticado/TLS; manter o mesmo ID/registro pessoal e invalidar sessões após redefinição. Testar link expirado/reutilizado e resposta que não revele conta a terceiros.

Better Auth mantém senhas e sessões; não criar algoritmo próprio. Cookie opaco HttpOnly, Secure e SameSite=Lax, restrito ao host. Não persistir token de sessão em localStorage. Logout invalida sessão e limpa cache Query/dados/rascunhos sensíveis da interface. Toda operação de negócio valida autorização, inclusive imagem e IDs recebidos.

Origem pública e proxies confiáveis configurados explicitamente. Manter proteções CSRF/origem do auth e aplicar checagem equivalente nos controllers de negócio com mutações autenticadas. GET não muda estado. Limitar tentativas de login/reset/importação; usar persistência quando necessário, sem depender de memória em múltiplas instâncias. Configurar CSP, proteção de enquadramento, nosniff, política de referência e cache privado. Senhas, cookies, tokens, reset links, corpo de roadmap e formulários não entram em logs.

Segredos ficam na configuração privada do host/CI; frontend só recebe configuração pública. Usuário de aplicação no banco tem privilégios mínimos; migrações e backup usam credenciais próprias. Testes de E2E usam usuário e dados isolados, nunca credenciais pessoais.

## ARQ-08 — estados de interface e acessibilidade

Separar carregamento, vazio, ausência de resultado, erro, confirmação pendente e gravação confirmada. Formulários mantêm rascunho e erro de campo até correção/retry. Antes de descartar rascunho alterado por Escape, fechar ou navegar, pedir a decisão funcional prevista; retorno ao editor conserva foco. Rascunho em memória não promete recuperação após fechar navegador. Preferência blocos/tabela usa localStorage com fallback blocos; falha dessa preferência não bloqueia dados do servidor.

Atualização pessimista é o padrão para mutações; se houver otimista, indicar pendência e reverter/reconciliar em falha. Não exibir estado de sessão como persistido. Sem modo offline autoritativo, sincronização PWA ou service worker cacheando respostas privadas na primeira versão.

Base UI ajuda na semântica e interação, mas o produto ainda define labels, tabulação, contraste, foco e anúncios. Validar teclado/Escape/retorno de foco em diálogos, menus, abas, combobox, rolagem e listas. Arraste de aula tem Alt+setas e anúncio da nova posição. Barras de progresso têm texto equivalente; indicadores não dependem só de cor. Rolagem respeita forced-colors e recursos nativos onde não há personalização equivalente. Alvo técnico: WCAG 2.2 AA, com teste manual; axe não é certificação automática.

## ARQ-09 — publicação, migrações e observabilidade

Uma release associa hashes FE/BE, schema e imagem imutável. Build em CI instala por lockfile, verifica dependências sem peers forçados e executa lint, typecheck, testes e build. Montagem da imagem baixa somente artefato FE autenticado e identificado, verifica checksum e usa credencial com leitura mínima entre os repositórios. Não consumir um dist local sem origem verificável.

Imagem multistage e usuário sem root; runtime e dependências de produção somente. Compose estável atual serve ao ambiente local com PostgreSQL do mesmo major. Docker Engine local não precisa ser instalado no host gerenciado que executa a imagem. Readiness confirma aplicação e banco sem expor segredos; liveness evita depender de serviço SMTP transitório. Encerramento gracioso fecha HTTP/pool.

Executar migração SQL revisada uma vez por release, com lock e backup anterior quando houver risco de perda. Usar mudanças compatíveis em etapas para permitir rollback da aplicação. Rollback de imagem não desfaz automaticamente migração destrutiva; validar plano e cópia antes da mudança. Não executar schema push em startup nem migrar concorrentemente por réplica.

Logs Pino incluem requestId, operação, resultado, duração e código de falha, com redação. Observar disponibilidade, erros de gravação, conexões/pool, falhas de login e idade/resultado do último backup. Alertar quando backup falhar ou estiver vencido; definir destino real de alertas na disponibilização. OpenTelemetry traces/métricas pode ser adicionado com APIs estáveis quando houver necessidade; browser e SDK de logs experimentais ficam fora da base obrigatória. Não exigir cluster de observabilidade para iniciar.

## ARQ-10 — cópias e recuperação

Plano proposto: PITR gerenciado conforme janela contratada; exportação lógica diária criptografada em armazenamento S3 compatível privado fora da instância; retenção independente de 30 dias e cópia anterior a migrações destrutivas. Metas propostas: **RPO <=24 h** para a cópia independente e **RTO <=4 h**, a medir antes de M1. Não são garantias já entregues nem benefícios presumidos de plano gratuito.

Cópia inclui banco, capas bytea, identidades, FKs, eventos, visitas, marcas, datas, tarefas, ledger do catálogo e versão de schema. Usar pg_dump/pg_restore compatíveis com PostgreSQL 19. Manifesto registra versão, data, checksum, contagens e release; chaves de criptografia/configuração de recuperação ficam em guarda separada. Não incluir segredos em repositório ou logs. Janela/retenção do PITR depende do plano efetivo e não substitui a cópia independente. A cópia independente usa credenciais e armazenamento separados do banco; preferir outro provedor quando viável para reduzir falhas correlacionadas.

Restaurar primeiro em banco isolado, sem tráfego pessoal. Validar integridade/checksum, versão, FKs, árvore acíclica, contagens, estado ativo/histórico, capas e conta de origem. Em cópia inválida, interromper sem tocar no conjunto atual. Em cópia válida, preparar cópia de segurança do estado atual, suspender gravações, promover de forma controlada e verificar os fluxos antes de liberar escrita. Invalidar sessões/tokens temporários restaurados, preservando a identidade da conta.

Ensaio antes de M1, depois mensalmente e após mudança relevante de schema/armazenamento; registrar datas e resultados reais. Não confundir restore operacional completo com mesclar importação Markdown. Exclusão definitiva remove o ramo do banco ativo, incluindo eventos e capas, sem Desfazer; cópias antigas seguem retenção. Restore para ponto anterior pode recuperar esse estado antigo e exige explicar o ponto recuperado e conferir exclusões antes de reabrir o uso. Não prometer apagamento físico instantâneo em backups históricos.

## ARQ-11 — verificação e sequência

Domínio/parser: Vitest com os exemplos de aceite. Interface: Testing Library e MSW para falhas/rascunhos. Integração: PostgreSQL 19 real, migrações, transações concorrentes e retry após commit. E2E: Playwright com browser desktop, login/recuperação, importação, teclado/foco, backup e virada de dia. axe complementa verificações manuais.

ORD-003 comprova instalação e funcionamento do conjunto; as tarefas detalhadas estão em [tasks.md](tasks.md). A implementação segue I01–I09 do plano, com 006 desde o início e indicadores completos após projetos. Contratos/desenhos por funcionalidade e seus tasks.md são necessários antes de cada incremento; este design compartilhado não declara ORD-002 inteira concluída.

[Voltar ao índice técnico](README.md)
