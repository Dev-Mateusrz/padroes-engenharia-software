# SPEC 001 / INI — Disponibilização da trilha inicial

## Identificação

- Estado: **Spec em elaboração**, para revisão funcional; consolidada em 01/12/2026.
- Categoria: 001-INI; parte da [SPEC 001](spec.md), sem criar outra funcionalidade numerada.
- Fontes: [Catálogo inicial](../../00-contexto/catalogo-inicial.md), fonte principal da composição, títulos, níveis e associações; CTX-P11/P12 em [decisões complementares](../../00-contexto/decisoes-complementares.md).
- Dependências e relações: Usa [estrutura](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md) e [preservação](12-preservacao-falhas-e-integracoes.md). Projetos completos pertencem à SPEC 004 no [mapa](../README.md).
- Correspondência e limite da demonstração: Os títulos completos de 234 aulas, 15 disciplinas, seis grupos de IA e quatro referências de projetos estão no conjunto inicial da prévia. Não existe instalador em servidor ou mecanismo de preparação recuperável validado; esses itens são requisitos da aplicação real.

## Objetivo e resultado esperado

Começar com os conteúdos reais fornecidos pelo usuário, preservando sua origem e permitindo personalização sem repetir a preparação manual.

## Escopo e limites

Disponibilização e edição do catálogo inicial; composição e estado inicial; reconhecimento dos mesmos itens; repetição e recuperação da preparação sem duplicar ou sobrescrever dados.

## Histórias do usuário

- US-001-INI-01: Como usuário, quero abrir um percurso preparado com o material que forneci para evitar refazer o cadastro.
- US-001-INI-02: Como usuário, quero personalizar a trilha sem que nova preparação sobrescreva minhas escolhas.

## Fluxos e comportamentos

1. Disponibilizar Desenvolvimento Web com as disciplinas diretamente na área, conforme o catálogo vigente; não criar Frontend/Backend como agrupamentos intermediários obrigatórios.
2. Representar os 14 blocos do roadmap com 169 aulas e o bloco de IA com seis subtópicos e 65 aulas; total de 234 aulas e 15 disciplinas.
3. Preparar as referências de Landing page profissional, Dashboard com autenticação, Biblioteca de componentes e Plataforma modular de grande porte conforme a fonte principal. A demonstração não comprova a gestão nem todos os vínculos desses projetos.
4. Iniciar itens pendentes, sem transferir conclusões de capturas antigas, datas planejadas ou links desconhecidos.
5. Permitir editar, reorganizar e arquivar os registros preparados pelas mesmas ações de um cadastro pessoal.
6. Na aplicação real, repetir ou retomar uma preparação deve reconhecer os mesmos itens e preservar edições, ordem, marcações, arquivo e identidade.
7. Em interrupção, informar preparação incompleta e permitir nova tentativa segura, sem apresentar conjunto parcial como concluído.

Não copiar a ementa integral para esta spec: o catálogo e suas fontes continuam sendo a referência única. Estar sem conteúdo ativo após arquivamento não é autorização para semear outro catálogo. O modelo local da prévia não oferece evidência suficiente dos itens 6 e 7.

## Informações e validações

| Informação | Preenchimento | Regra funcional |
| --- | --- | --- |
| Área e agrupamentos | Definidos no catálogo | Uma área; 15 disciplinas; seis filhos em IA. |
| Aulas | 234 títulos | 169 do roadmap e 65 de IA, com origem rastreável. |
| Projetos | Quatro referências | Informações e associações completas seguem o catálogo e a SPEC 004. |
| Origem estável | Quando preparado | Não depender apenas do nome/caminho, que podem ser editados. |

## Requisitos verificáveis

- REQ-001-08 → US-001-05; US-001-INI-01, US-001-INI-02: AO preparar ou repetir a trilha inicial, O SISTEMA DEVE seguir o catálogo vigente sem duplicar registros, sobrescrever personalizações ou reativar itens arquivados.
- REQ-001-INI-01 → US-001-INI-01: AO disponibilizar o catálogo, O SISTEMA DEVE preservar títulos/origens e iniciar os itens pendentes, sem inventar links, datas ou progresso pessoal.
- REQ-001-INI-02 → US-001-INI-02: AO interromper a preparação, O SISTEMA DEVE identificar a incompletude e permitir retomada segura sem apresentar sucesso integral indevido.

## Critérios de aceite

- CA-001-01 → REQ-001-08, REQ-001-INI-01: Dada a preparação concluída, quando abrir Desenvolvimento Web, então mostrar 15 disciplinas diretamente na área, seis filhos em IA e composição de 234 aulas e quatro projetos conforme o catálogo.
- CA-001-11 → REQ-001-08: Dado o catálogo com tópico renomeado, aula concluída e ramo arquivado, quando repetir a preparação, então manter essas alterações sem duplicação. Depende do mecanismo de preparação da aplicação real.
- CA-001-12 → REQ-001-08, REQ-001-INI-02: Dada interrupção da preparação, quando retomar, então concluir sem duplicar os itens existentes nem apresentar o estado parcial como sucesso integral. Depende da implementação de recuperação.

## Fora de escopo

Importação do Notion, geração de ementa por IA, invenção de trilha Backend, aquisição/validação de cursos e migração automática de progresso.

## Decisões novas e pontos de revisão

D-001-01 mantém a escolha expressa por disciplinas diretamente na área. A futura preparação não deve herdar da prévia local um comportamento de substituir silenciosamente dados indisponíveis por um catálogo novo.

## Condição para iniciar o planejamento

Revisar esta categoria e suas dependências junto ao índice da SPEC 001, resolver os pontos funcionais aplicáveis e registrar a revisão. A presença no protótipo não equivale a aprovação da spec nem a autorização para avançar automaticamente ao planejamento técnico.

[Voltar à SPEC 001](spec.md)
