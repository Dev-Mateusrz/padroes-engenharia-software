# Verificação da base — 03/12/2026

## Verificações automatizadas

- `npm test`: criação, edição e persistência; isolamento da chave de armazenamento; remoção dos descendentes e recuperação do estado; JSON inválido, hierarquia cíclica, armazenamento bloqueado e quota; rotas; composição das páginas; prévia, progresso e escape de texto.
- `npm run lint`: referências indefinidas, código inalcançável e imports duplicados.
- `npm run format:check`: formatação dos arquivos de código e documentação.
- `npm run build`: geração dos arquivos estáticos com Vite.

## Verificação no navegador

Executada no Chrome, com o servidor de desenvolvimento local:

- Tela Minhas áreas, cartão e identidade visual da referência.
- Criação de área com nome, descrição, cor azul e atualização da prévia durante o preenchimento.
- Criação de disciplina e aula; abertura das respectivas páginas.
- Conclusão da aula, histórico, progresso de 100% e persistência após recarregar.
- Edição da área com preenchimento dos valores atuais.
- Confirmação de exclusão com uma aula e uma disciplina; remoção e desfazer, recuperando o cartão com status Feito.
- Prévia do cartão por foco do teclado, totais e indicação dos conteúdos bloqueados.
- Menu de ações com navegação por seta; abertura e recolhimento da barra lateral.
- Listagem e formulário de criação em 390 px; descarte de rascunho em 320 px; largura da página sem transbordamento horizontal nas duas larguras.
- Console sem erros ao concluir os fluxos após as correções da extração de módulos.

A área, disciplina e aula criadas para os testes foram removidas pela própria interface. A prévia foi deixada em Minhas áreas com os dados iniciais. A exportação de origem foi preservada.

## Limites da verificação

Não houve comparação com o Figma remoto, auditoria completa de acessibilidade, cobertura de todos os navegadores ou teste de todos os fluxos herdados de materiais, movimentação e subtópicos. Não há integração de API nesta base. O build foi compilado, mas a navegação visual foi exercitada no servidor de desenvolvimento.
