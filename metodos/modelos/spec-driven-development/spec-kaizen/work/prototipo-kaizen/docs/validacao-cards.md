# Cards, tabela e capas — 03/12/2026

## Resultado

- Visualização em blocos com título, descrição, contagem de aulas concluídas e capa opcional; sem selos A Fazer/Feito, destaque Featured ou botão de chamada para ação.
- Menu de três pontos no topo direito do bloco, sobre a capa quando houver imagem.
- Alternância entre blocos e tabela persistida no navegador. Tabela sem imagens, com área, descrição, progresso e menu à direita.
- Editor de área centralizado, com título, descrição, imagem opcional, prévia e exclusão. Os títulos e a identificação por cor do editor anterior foram retirados.
- Disciplinas e aulas de Desenvolvimento Web acessíveis, sem mecanismo de bloqueio.

## Verificações automatizadas

Onze testes cobrem os fluxos anteriores e as regressões da atualização: composição dos cards/tabela/editor, escape de texto, contagem de progresso, ausência de capas na tabela, remoção dos selos, persistência e remoção da capa, rejeição de URLs/SVG/dados inválidos, limites de arquivo e preferência de visualização.

Comandos: `npm test`, `npm run lint`, `npm run format:check` e `npm run build`.

## Verificações na interface

- Chrome: tabela com colunas, menu à direita e preferência após recarregar; editor centralizado, campos atuais e prévia sem identificação por cor ou cabeçalho Editar área.
- Navegador integrado: importação real de JPG, imagem na prévia e no card, persistência após recarregar, substituição por outra imagem e remoção da capa.
- Edição iniciada pela tabela; confirmação de exclusão pelo editor; cancelamento preservando o título alterado e a imagem ainda não salva.
- Exclusão da área de validação e desfazer; remoção final somente da área criada para o teste.
- Abertura de Desenvolvimento Web, disciplina Fundamentos Web — HTML e CSS e primeira aula; controle de conclusão disponível, sem tela de conteúdo bloqueado.
- Conferência em 320 px: card, botões de visualização e formulário; largura da página de 320 px sem transbordamento horizontal. A tabela permanece uma tabela com rolagem horizontal própria.
- Console do navegador integrado sem erros ao final dos fluxos.

## Limites

A automação de upload do Chrome exigia acesso a URLs de arquivos na extensão. Nenhuma permissão foi alterada. A alternativa nativa foi interrompida pela perda da sessão de automação; o fluxo completo de importação foi validado com sucesso no navegador integrado.

Não houve auditoria completa de acessibilidade nem teste em todos os navegadores. A referência exportada em `work/figma/v1.2-minhas-areas` foi preservada; não houve sincronização com o Figma remoto.
