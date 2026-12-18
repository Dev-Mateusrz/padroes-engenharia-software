# Stack e arquitetura do Kaizen

A decisão vigente para o backend é **ASP.NET Core com Bearer JWT**. A migração da base local está registrada na [decisão da API](backend-dotnet-jwt.md). Os resultados de 15 e 17/12 abaixo registram a seleção e a instalação anteriores.

Definição técnica preparada em **15/12/2026**, a pedido do usuário, com pesquisa na web por três subagentes: frontend; backend e dados; segurança e operação. As escolhas são decisões técnicas propostas pelo assistente sob essa solicitação, sem atribuir ao usuário aprovação individual de fornecedores ou de versões.

Foram lidas integralmente as [seis specs funcionais](../02-features/README.md), o contexto consolidado, as decisões complementares, as regras de progresso, o catálogo, a revisão do protótipo e a ordem de implementação. O levantamento cobre **84 requisitos e 48 critérios de aceite**. As marcações [P] continuam sendo evidência do protótipo, sem comprovar implementação definitiva.

## Documentos e fonte principal

| Documento | Responsabilidade |
| --- | --- |
| [stack.md](stack.md) | Tecnologias escolhidas, linhas estáveis, política de atualização e compatibilidades. |
| [design.md](design.md) | Arquitetura compartilhada, dados, contratos, segurança, persistência, operação e recuperação. |
| [pesquisa-2026.md](pesquisa-2026.md) | Fontes verificadas, evidência de adoção, alternativas e limites da pesquisa. |
| [rastreabilidade.md](rastreabilidade.md) | Revisão funcional e cobertura das seis specs pelas decisões técnicas. |
| [tasks.md](tasks.md) | Trabalho documental realizado e verificações técnicas pendentes, com vínculos ORD. |

As regras de produto continuam nas specs e nas [regras de progresso](../00-contexto/regras-de-progresso.md). Este conjunto não as substitui. Designs de interface por funcionalidade, esquemas OpenAPI completos e tarefas de implementação por feature serão detalhados antes do respectivo incremento. O [acompanhamento central](../ordem-de-implementacao.md) mantém o estado consolidado.

## Resultado definido

Aplicação web privada: React e Vite no frontend; API REST em NestJS com Fastify; PostgreSQL com Drizzle e driver pg; autenticação Better Auth; publicação em um container que serve a SPA e a API no mesmo domínio. Frontend e backend preservam seus repositórios separados. Render é o destino recomendado para o serviço e PostgreSQL 19 gerenciado, sem provisionamento nesta entrega.

As versões foram pesquisadas em fontes oficiais vigentes em dezembro de 2026. Uma linha mais antiga que a versão de maior número pode ser a escolha estável e compatível: TypeScript 6 é necessário para a faixa oficialmente aceita por ferramentas selecionadas; Drizzle 0.x é a versão estável enquanto 1.0 permanece candidata. Nenhum EOL, alpha, beta ou release candidate integra a base escolhida.

## Instalação local em 17/12/2026

Node.js, pnpm e as dependências dos dois projetos foram instalados. Os repositórios têm lockfiles, comandos de validação e uma base executável. Foram verificados os builds, o proxy do Vite até o NestJS com Fastify e a conexão do Drizzle e do pg ao PostgreSQL 19 no Docker. A etapa seguinte do planejamento continua em ORD-002. [Registro das tarefas e verificações](tasks.md).

[Voltar às specs](../README.md)
