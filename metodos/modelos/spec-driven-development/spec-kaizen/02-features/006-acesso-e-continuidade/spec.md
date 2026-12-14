# 006 — Acesso e continuidade dos dados

## Identificação

- Estado: spec atualizada para revisão em 14/12/2026; persistência local demonstrada, acesso definitivo previsto.
- Fontes: [CTX-P12](../../00-contexto/decisoes-complementares.md), [revisão RP-09](../../00-contexto/revisao-prototipo-2026-12-13.md) e [README do protótipo](../../work/prototipo-kaizen/README.md).
- [P] descreve referência demonstrada; [C] descreve continuidade do produto pretendido. Esta spec é transversal a 001–005.

## Objetivo e histórias

Permitir retomar dados pessoais entre acessos e recuperar o uso em caso de falha, sem confundir a prévia salva em um navegador com uma conta privada ou backup definitivo.

- US-006-01: Como usuário, quero acessar meu espaço pessoal protegido e recuperar meu acesso.
- US-006-02: Como usuário, quero reabrir a aplicação e encontrar as alterações confirmadas.
- US-006-03: Como usuário, quero saber quando uma alteração não foi salva e recuperar meus registros com segurança.

## Referência e limites atuais

O protótipo salva estado na chave local `kaizen-prototype-v12` e preferência de blocos/tabela em `kaizen-prototype-v12-preferences`. Perfis, navegadores e origens HTTP distintos possuem dados independentes. A exportação Figma usa outra base e não é importada automaticamente.

O avatar com nome fixo é demonstrativo. Não há login, backend, sincronização, rotina de backup ou recuperação de conta. Quando a gravação local falha, o controlador mantém o estado da sessão e informa a limitação. Essas evidências não implementam os requisitos [C].

JSON/estrutura inválidos podem levar a carregar exemplos no protótipo. Essa simplificação não define política de substituição de dados reais na aplicação definitiva.

A [importação Markdown de 001](../001-organizacao-do-percurso/spec.md#regras-da-importação-markdown) lê o arquivo apenas neste navegador e cria registros novos no mesmo estado local. Não restaura IDs, histórico anterior ou cópia de segurança e não cumpre REQ-006-07. Reimportar cria outra área; a não duplicação exigida para inicialização/recuperação não se aplica a esse fluxo. Salvamento e indisponibilidade de armazenamento continuam sujeitos aos limites locais já descritos.

## Informações e regras

| Informação | Regra funcional |
| --- | --- |
| Conta pessoal | Uma conta privada inicialmente; sem cadastro público ou colaboração. |
| Sessão | Permitir entrada/saída e acesso somente ao próprio conjunto de registros. |
| Alteração confirmada | Diferenciar gravação persistida de intenção mantida apenas na sessão. |
| Recuperação de acesso | Restabelecer acesso após comprovação de posse pelo mecanismo definido no design. |
| Cópia de segurança | Conjunto recuperável com identidades, vínculos e histórico; não é a massa demonstrativa. |
| Inicialização | Inserir catálogo somente quando adequado, sem sobrescrever edições e conclusões existentes. |

## Fluxos

1. Referência [P]: carregar estado local válido ou massa inicial da prévia, editar e reabrir no mesmo navegador/origem.
2. Referência [P]: ao bloquear armazenamento ou exceder quota, informar que a alteração está somente na sessão, mantendo a aplicação utilizável.
3. Produto [C]: acessar a conta privada, trabalhar, sair e retornar aos dados confirmados.
4. Produto [C]: recuperar acesso e restaurar uma cópia reconhecível em caso de necessidade, preservando identidades e relações.
5. Produto [C]: diante de dados inválidos ou gravação falha, informar o problema e oferecer recuperação/tentativa sem substituir silenciosamente o conjunto pessoal por exemplos.

## Requisitos verificáveis

- REQ-006-01 [P] → US-006-02: QUANDO recarregar a prévia no mesmo navegador/origem com estado válido salvo, O SISTEMA DEVE restaurar seus registros e preservar a preferência de exibição, sem importar automaticamente dados da exportação de referência.
- REQ-006-02 [P] → US-006-03: QUANDO armazenamento estiver indisponível ou gravação local falhar, O SISTEMA DEVE informar que os dados durarão apenas a sessão atual e manter a interface utilizável.
- REQ-006-03 [C] → US-006-01: QUANDO acessar a aplicação definitiva, O SISTEMA DEVE exigir autenticação da conta pessoal antes de expor seus registros, com saída explícita e sem usar o avatar demonstrativo como prova de identidade.
- REQ-006-04 [C] → US-006-01: QUANDO solicitar recuperação de acesso, O SISTEMA DEVE permitir restabelecê-lo pelo mecanismo de comprovação definido no design, preservando os dados da mesma conta.
- REQ-006-05 [C] → US-006-02: QUANDO uma gravação for confirmada, O SISTEMA DEVE manter o resultado entre sessões, sem depender exclusivamente do cache de um navegador.
- REQ-006-06 [C] → US-006-03: QUANDO uma gravação não for confirmada, O SISTEMA DEVE informar a falha, preservar o preenchimento/intenções recuperáveis e permitir nova tentativa, sem apresentar o estado como persistido.
- REQ-006-07 [C] → US-006-03: QUANDO recuperar dados de uma cópia válida, O SISTEMA DEVE preservar identidades, hierarquia, vínculos, marcações e histórico, sem duplicar registros; cópia inválida não pode substituir o conjunto atual.
- REQ-006-08 [C] → US-006-02: QUANDO preparar ou repetir a inicialização, O SISTEMA DEVE preservar conteúdo editado e progresso existente, sem duplicar aulas/projetos nem inferir conclusões a partir de exemplos e imagens.
- REQ-006-09 [C] → US-006-03: QUANDO detectar estado pessoal inválido, O SISTEMA DEVE impedir sua substituição silenciosa por dados de demonstração, informar o problema e manter caminho de recuperação definido no design.
- REQ-006-10 [C] → US-006-02: QUANDO executar exclusão definitiva confirmada por 001, O SISTEMA DEVE persistir a remoção do ramo correto e distingui-la de perda por falha. A interface não deve prometer Desfazer após essa operação.
- REQ-006-11 [P/C] → US-006-03: QUANDO a preferência de visualização não puder ser lida/gravada, O SISTEMA DEVE usar blocos como padrão e não impedir o acesso ao conteúdo. A falha da preferência não deve ser confundida com perda de aulas ou projetos.

## Critérios de aceite

- CA-006-01 → REQ-006-01/11: Criar/editar e recarregar a prévia no mesmo contexto mantém os registros. Preferência inválida usa blocos; dados salvos na chave da exportação não são importados automaticamente.
- CA-006-02 → REQ-006-02: Bloqueio de armazenamento/quota não encerra a sessão; a interface avisa que as alterações não foram persistidas. Não afirmar recuperação após fechar o navegador nesse modo.
- CA-006-03 → REQ-006-03/04 [C]: Sessão não autenticada não expõe dados. Recuperar acesso devolve o mesmo espaço pessoal, sem criar conta duplicada ou trocar sua trilha.
- CA-006-04 → REQ-006-05/06 [C]: Gravação confirmada reaparece em nova sessão; gravação falha conserva possibilidade de recuperação e nova tentativa, sem indicação falsa de sucesso.
- CA-006-05 → REQ-006-07/09 [C]: Restaurar cópia válida mantém IDs, relações e histórico. Dados inválidos são recusados e informados sem sobrescrever os registros com exemplos.
- CA-006-06 → REQ-006-08/10 [C]: Repetir a inicialização não duplica o catálogo nem ressuscita área definitivamente excluída. Exclusão persistida remove somente o ramo confirmado.

## Fora de escopo e condição para planejamento

Cadastro público, múltiplos usuários, compartilhamento, aplicativo mobile, importação do Notion e sincronização automática com Figma. Não escolher provedor de autenticação, banco ou hospedagem pelo fato de a prévia usar Vite e armazenamento local.

O design deve definir autenticação, confirmação de gravações, disponibilização, rotina/validação de backup, retenção e recuperação. Não prometer recuperação ou sincronização já entregues pelo protótipo. Critérios [C] precisam de verificação própria na implementação definitiva.

[Voltar ao mapa](../README.md)
