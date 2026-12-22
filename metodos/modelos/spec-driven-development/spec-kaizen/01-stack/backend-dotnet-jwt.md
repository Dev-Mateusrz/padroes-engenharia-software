# API ASP.NET Core e autenticação Bearer JWT

**Histórico.** Em 22/12/2026, o usuário substituiu o acesso por Bearer por entrada com e-mail ou CPF e senha. A API mantém a propriedade dos registros pelo par emissor e identificador e protege as rotas com sessão revogável em cookie de mesma origem. Consulte [TSK-STK-015](tasks.md).

O usuário escolheu ASP.NET Core para a API principal do Kaizen e Bearer JWT para autenticar clientes da API. Esta decisão prevalece sobre as referências a NestJS, Fastify, Better Auth, Drizzle e ferramentas Node para o servidor nos documentos da seleção inicial. O frontend continua com React, Vite e TypeScript. O banco continua PostgreSQL 19.

| Camada | Versão adotada |
| --- | --- |
| SDK .NET 10 LTS | 10.0.405 local, com SHA-512 verificado |
| ASP.NET Core | 10.0.16 |
| JwtBearer e OpenAPI | 10.0.16 |
| Provedor EF Core para PostgreSQL | Npgsql 10.0.4 |
| PostgreSQL | 19.0 |

O SDK está em `.kaizen-tools` e o backend fixa a versão em `global.json`. O NuGet usa versões exatas e `packages.lock.json`. OpenAPI permanece o contrato entre os repositórios. EF Core e Npgsql assumem a persistência, com migrações SQL revisadas para o schema e transações conforme as invariantes do domínio.

A API valida assinatura, emissor, público e validade dos tokens. `Jwt__Authority` e `Jwt__Audience` identificam o emissor OIDC e o público esperado. O emissor e os clientes ainda precisam ser definidos. A política de cliente autenticado exige `sub`. A ligação entre a identidade externa e o proprietário dos registros será tratada no design da conta. O fluxo de login da SPA permanece uma decisão separada.

O teste local verificou o build, o lockfile NuGet, OpenAPI, conexão ao PostgreSQL e resposta 401 com desafio Bearer em `/api/v1/me` para token ausente ou inválido. A verificação de tokens emitidos depende da configuração de um emissor real. O restore com vulnerabilidades altas e críticas tratadas como erro passou após fixar Microsoft.Bcl.Cryptography 10.0.16.

[Suporte .NET](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) · [Validação Bearer JWT no ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication?view=aspnetcore-10.0) · [Índice técnico](README.md).
