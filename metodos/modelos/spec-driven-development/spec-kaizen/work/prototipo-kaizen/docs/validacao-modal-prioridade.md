# Modal de área e prioridade — 04/12/2026

- Prioridade com as opções Baixa, Média, Alta e Muito Alta. Média é o padrão para áreas novas e registros existentes que ainda não tenham essa propriedade.
- A seleção é persistida com a área e apresentada no card, na tabela e na prévia. Alterações no rascunho só são aplicadas ao salvar.
- Campos maiores em um painel próprio, fundo suave no modal e painel verde para a prévia. A prévia tem maior altura e permanece visível ao rolar os campos em desktop.
- Removida a frase “Assim a área aparece em blocos”. A seleção de prioridade também está disponível na edição.

## Validação

- Testes: padrão de prioridade sem modificar o seed, quatro opções válidas, persistência, arquivamento/restauração, rejeição de valores inválidos e atualização da prévia sem modificar o registro salvo.
- Navegador integrado, origem de teste `localhost`: preenchimento de título e descrição, seleção das quatro prioridades com atualização imediata da prévia e criação com Muito Alta. A área criada para essa conferência foi desfeita pela interface.
- Edição da área de exemplo com Alta, recarga e conferência do valor persistido; rascunho com Baixa preservado após cancelar a confirmação de exclusão. Ao final, a área de exemplo voltou para Média.
- Conferência visual em desktop e 320 px, incluindo rolagem até a prévia e descarte do rascunho. Em 320 px a página permaneceu com 320 px de largura, sem transbordamento horizontal.
- Console sem erros ao final dos fluxos. Comandos finais: `npm test`, `npm run lint`, `npm run format:check` e `npm run build`.

Não houve teste em todos os navegadores nem auditoria completa de acessibilidade. A exportação Figma de referência foi preservada.
