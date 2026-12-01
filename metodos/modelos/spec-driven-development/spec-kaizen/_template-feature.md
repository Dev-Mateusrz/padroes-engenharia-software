# Modelo de especificação funcional

Usar este modelo ao iniciar spec.md em uma pasta de 02-features. Os campos entre colchetes são instruções de preenchimento, não requisitos. Removê-los ou resolvê-los na spec apresentada para revisão. Na spec criada, substituir o link de retorno ao final por `[Voltar ao mapa de funcionalidades](../README.md)`, relativo à pasta da funcionalidade.

## Identificação

- ID e nome: [NNN — funcionalidade].
- Estado: [Spec em elaboração / Spec revisada, com origem da revisão].
- Fontes: [contexto, decisões e regras compartilhadas aplicáveis].
- Dependências e relações: [funcionalidades necessárias e pontos de integração].

## Objetivo e resultado esperado

[Descrever o que o usuário conseguirá fazer e qual necessidade será atendida.]

## Escopo e limites

[Capacidades incluídas, operações permitidas e limites. Referenciar a fonte principal de regras compartilhadas.]

## Histórias do usuário

- US-NNN-01: Como [usuário], quero [ação] para [benefício].

## Fluxos e comportamentos

[Descrever o fluxo principal, suas alternativas e o resultado observável. Incluir estados vazios, carregamento/salvamento, sucesso, entradas inválidas e falhas relevantes.]

[Quando aplicável, registrar efeitos sobre ordem, vínculos, histórico, arquivamento/restauração e indicadores. Descrever comportamento sem escolher framework, banco, endpoint ou componente de interface.]

## Informações e validações

| Informação | Preenchimento | Regra de negócio |
| --- | --- | --- |
| [Campo ou vínculo] | [Obrigatório/opcional; condição] | [Valores permitidos, limites e mensagens necessárias] |

## Requisitos verificáveis

- REQ-NNN-01: QUANDO [evento], O SISTEMA DEVE [resultado observável].
- REQ-NNN-02: ENQUANTO [condição], O SISTEMA DEVE [comportamento].

[Usar identificadores estáveis. Relacionar os requisitos às histórias; não escrever requisitos genéricos sem um comportamento que possa ser conferido.]

## Critérios de aceite

- CA-NNN-01 → REQ-NNN-01: Dado [estado inicial], quando [ação], então [resultado esperado].

[Cobrir caminho principal, entradas inválidas, falhas e mudanças de estado relevantes, sem reproduzir toda a implementação. Usar exemplos concretos do Kaizen.]

## Fora de escopo

[Listar exclusões específicas desta funcionalidade, inclusive capacidades cobertas por outras specs.]

## Decisões novas e pontos de revisão

[Identificar detalhamentos acrescentados e sua justificativa. Referenciar uma decisão central atualizada quando houver mudança de regra. Remover perguntas já respondidas; manter apenas o que precisa ser resolvido antes do planejamento.]

## Condição para iniciar o planejamento

[Confirmar que escopo, fluxos, regras, estados e aceite foram revisados e que não há decisão funcional bloqueante. A solução técnica será registrada em design.md quando o planejamento começar.]

[Voltar às specs](README.md)
