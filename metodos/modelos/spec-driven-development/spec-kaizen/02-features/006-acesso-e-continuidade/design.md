# 006 — Design de acesso e continuidade

## Conta e recuperação

A API autentica por e-mail e senha e emite cookie seguro, HttpOnly e SameSite Strict. O par emissor e identificador delimita os registros pessoais. A revisão da credencial invalida sessões anteriores quando a senha muda.

A conta inicial é provisionada administrativamente. A API pública não oferece cadastro. O comando de criação privada recusa bancos com contas existentes e preserva a identidade para recuperação.

Na seção Acesso e segurança do perfil, a pessoa autenticada pode gerar um código aleatório de recuperação e guardá-lo em local seguro. A geração substitui o código anterior. A API persiste somente o resumo SHA-256 do código. A recuperação exige e-mail, código e nova senha. O consumo do código e a atualização da credencial ocorrem na mesma transação. A identidade e os registros permanecem associados à conta. Sem código previamente guardado, a recuperação depende de atendimento administrativo.

## Gravação e preservação

As operações respondem com sucesso após persistir no PostgreSQL. A interface mantém os campos dos formulários após erro e informa quando a gravação não pôde ser confirmada. Em falhas de rede ou do servidor, a pessoa deve conferir o estado antes de repetir a operação. A preferência de exibição usa blocos como padrão quando indisponível.

A exportação e a restauração explícitas validam a estrutura e os vínculos antes de gravar. A prévia apresenta conflitos e evita duplicação. A preparação do catálogo mantém um registro por conta para evitar recriação após exclusão.

O backup administrativo do PostgreSQL usa criptografia autenticada e restauração em banco isolado. O destino, os segredos, o agendamento e os alertas são configurados no ambiente de disponibilização.

[Tarefas e evidências](tasks.md) · [Spec](spec.md)
