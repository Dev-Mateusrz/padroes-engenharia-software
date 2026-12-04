# Protótipo de experimentação Kaizen

- Esta pasta contém a base local de experimentação derivada da V1.2 — Estrutura Minhas Áreas. Consulte `README.md` e `docs/estrutura.md` antes de modificar fluxos.
- Faça alterações aqui, preservando a exportação em `../figma/v1.2-minhas-areas` para comparação.
- A implementação atual pertence à SPEC-001 e fica em `src/features/spec-001-organizacao-percurso/`. Consulte seu `README.md` para escolher o módulo responsável.
- Reserve `src/app` à composição, ao layout e às rotas; importe funcionalidades apenas por `index.js`. Uma funcionalidade não importa outra nem `app/`.
- Mantenha regras, componentes, estilos e testes específicos dentro da funcionalidade. Recursos realmente genéricos ficam em `src/components/ui`, `src/lib`, `src/utils` e `src/styles`.
- Use imports relativos dentro da funcionalidade e `@/` para recursos compartilhados. Não crie reexportações globais nem use `export *`.
- Execute `npm run check` após refatorações estruturais. O lint inclui verificação de fronteiras e de ciclos; mantenha os testes dessas restrições.
- Preserve o armazenamento isolado sob `kaizen-prototype-v12` e o escape dos dados do usuário nos templates.
- Valide alterações com os comandos reais definidos em `package.json`. Para mudanças visuais, confira também a interface no navegador; não declare validação visual apenas pelo build.
- Não apresente este protótipo como implementação definitiva nem sincronize com o Figma ou publique sem instrução do usuário.
- Preserve o trabalho de outras pessoas. Não crie subagentes sem pedido explícito.
