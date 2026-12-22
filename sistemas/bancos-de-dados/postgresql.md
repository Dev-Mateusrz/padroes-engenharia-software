# Padrão PostgreSQL para projetos pessoais

Convenção adotada para os projetos pessoais. A instância pode hospedar vários bancos. Cada sistema possui seu banco, suas credenciais e seu histórico de migrações.

## Nomes

- Use nomes em inglês, minúsculos e `snake_case` para bancos, schemas, tabelas e colunas.
- Use substantivos no plural para tabelas de entidades, como `projects` e `lessons`. Use nomes que expressem a relação para tabelas associativas, como `project_lessons`.
- Use `id` para a chave primária e `<entidade>_id` para referências. Chaves compostas são adequadas quando representam a identidade da relação.
- Use `created_at`, `updated_at` e `completed_at` quando o domínio exigir esses instantes. Use `planned_date` para datas civis.
- Nomeie restrições e índices de forma descritiva, com prefixos `pk_`, `fk_`, `uq_`, `ck_` e `ix_` quando a ferramenta permitir. Considere o limite de 63 bytes dos identificadores PostgreSQL.

## Estrutura e integridade

- Defina chave primária para cada tabela e chaves estrangeiras para relações. Use `NOT NULL`, `UNIQUE` e `CHECK` conforme as regras do domínio.
- Escolha `uuid` ou `bigint` conforme os requisitos de geração e integração. Preserve identificadores já publicados.
- Use `timestamptz` para instantes, `date` para dias civis e `numeric` para valores que exigem precisão decimal.
- Indexe consultas e referências conforme a carga. PostgreSQL não cria automaticamente índices nas colunas que referenciam uma chave estrangeira.
- Defina a política de exclusão de cada relação explicitamente. Reserve exclusão em cascata para registros cujo ciclo de vida dependa do registro pai.
- Use JSONB para dados sem estrutura relacional estável quando houver benefício claro. Modele vínculos e dados consultados individualmente em tabelas quando necessário.
- Mantenha alterações de esquema em migrações versionadas. Teste a instalação limpa e a atualização de dados existentes. Planeje cópia de segurança e recuperação antes de aplicar alterações.

## Bancos e permissões

- Use um banco por sistema quando houver fronteiras independentes de dados e operação. Exemplos `kaizen` e `outro_sistema`.
- Use credenciais próprias por aplicação. Separe o papel de migração, que altera o esquema, do papel de execução, com permissões mínimas sobre os dados.
- Revise permissões de `PUBLIC`, acesso aos bancos e `search_path`. Schemas organizam objetos dentro de um banco.
- Guarde senhas fora do Git. Defina backups e teste a restauração de cada banco.

## Referências

- [Restrições](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Schemas e permissões](https://www.postgresql.org/docs/current/ddl-schemas.html)
- [Tipos de dados](https://www.postgresql.org/docs/current/datatype.html)
- [Índices](https://www.postgresql.org/docs/current/indexes.html)
- [Privilégios](https://www.postgresql.org/docs/current/ddl-priv.html)
