# SPEC 001 / TOP — Disciplinas, tópicos e subtópicos

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-TOP; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: CTX-P06/P10 em [decisões complementares](../../00-contexto/decisoes-complementares.md); escolha do usuário por disciplinas diretamente na área.
- Dependências e relações: Usa [áreas](01-estrutura-e-areas.md) e [formulários](09-formularios-e-validacoes.md). Mudanças de pai pertencem a [movimentação](07-movimentacao.md); estados e percentuais seguem as [regras centrais](../../00-contexto/regras-de-progresso.md).
- Correspondência e limite da demonstração: Criação e edição funcionam no protótipo. O modelo admite profundidade variável; a árvore lateral demonstrativa possui uma proteção de expansão, que não define um limite funcional de profundidade para o produto.

## Objetivo e resultado esperado

Representar assuntos com diferentes níveis de agrupamento, permitindo aprofundar o percurso sem exigir que todas as disciplinas tenham a mesma estrutura.

## Escopo e limites

Tópicos principais e filhos; aulas diretas coexistindo com subtópicos; nome, resumo, aprendizado esperado e nível; identidade estável e caminho derivado da posição.

## Histórias do usuário

- US-001-TOP-01: Como usuário, quero criar disciplinas e subtópicos para representar a organização real dos assuntos.
- US-001-TOP-02: Como usuário, quero ajustar nomes e orientações sem perder os conteúdos já associados.

## Fluxos e comportamentos

1. Em uma área, Nova disciplina inicia o cadastro de um tópico principal.
2. Em um tópico, Novo subtópico inicia o mesmo cadastro com o pai preenchido.
3. Na criação, selecionar um agrupamento ativo da área; o nome de apresentação e a prévia acompanham a escolha.
4. Salvar apenas com os dados mínimos ou complementar resumo, aprendizado esperado e nível.
5. Consultar separadamente as aulas diretas e os subtópicos. Um conjunto vazio não impede cadastrar itens no outro.
6. Editar informações sem mudar a identidade ou os títulos dos descendentes.

Cada tópico tem exatamente um pai, que é uma área ou outro tópico. Disciplina e subtópico não são tipos independentes de cadastro. O nível não cria etapas obrigatórias nem condiciona acesso. Nomes repetidos são admitidos na proposta; o caminho e a posição diferenciam os registros. O estado do tópico não é escolhido manualmente.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Nome e pai | Obrigatórios | Dados mínimos regidos pelo formulário comum; pai único e válido. |
| Resumo | Opcional | Texto de apresentação do assunto, sem criar um caderno pessoal. |
| Aprendizado esperado | Opcional | Orientação de aprendizado; não é condição de conclusão. |
| Nível | Opcional | Básico, Intermediário, Avançado ou não definido. |
| Caminho | Derivado | Área e ancestrais atuais, sem usá-lo como identidade. |

## Requisitos verificáveis

- REQ-001-TOP-01 → US-001-TOP-01: AO cadastrar um tópico, O SISTEMA DEVE associá-lo a um único pai válido e permitir aulas diretas e filhos no mesmo agrupamento.
- REQ-001-TOP-02 → US-001-TOP-01, US-001-TOP-02: AO preencher ou omitir nível, resumo ou aprendizado esperado, O SISTEMA DEVE permitir salvar sem criar bloqueios de estudo.
- REQ-001-10 → US-001-03; US-001-TOP-02: AO renomear ou reorganizar, O SISTEMA DEVE atualizar os caminhos sem editar os títulos das aulas/projetos, nem transformar posições em identidades.

## Critérios de aceite

- CA-001-TOP-01 → REQ-001-TOP-01: Dada a disciplina JavaScript, quando criar Fundamentos como filho, então ele é apresentado como subtópico e pode receber aulas e outros filhos.
- CA-001-TOP-02 → REQ-001-TOP-02: Dado um tópico sem nível, quando salvá-lo com nome válido, então o registro é aceito e permanece acessível.
- CA-001-TOP-03 → REQ-001-10: Dado um pai com aulas e descendentes, quando renomeá-lo, então os caminhos mostram o novo nome e os títulos e identidades dos conteúdos permanecem.

## Fora de escopo

Múltiplos pais, classificação automática de assuntos, duplicação de conteúdo entre ramos e estados de início nas aulas.

## Decisões novas e pontos de revisão

D-001-02 propõe permitir nomes repetidos. D-001-06 mantém nível opcional. Não interpretar a quantidade de níveis exibida na demonstração como uma nova regra de hierarquia fixa.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
