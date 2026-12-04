# Nexo — protótipo do portal de engenharia

Protótipo navegável para avaliar um portal interno de padrões, blueprints, percursos de desenvolvimento, projetos e perfis de agentes de IA. O conteúdo é demonstrativo e deve ser revisado antes de virar padrão oficial de uma equipe.

## Executar

Na pasta deste protótipo, execute:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Acesse `http://127.0.0.1:4173`. Os arquivos estáticos não exigem instalação de dependências ou build.

## Experiências disponíveis

- Busca global e filtros por categoria na biblioteca.
- Consulta a 12 modelos, favoritos, cópia e download em Markdown.
- Exploração de três blueprints e criação de planos de projeto.
- Geração de specs a partir do problema e dos critérios de aceitação informados.
- Checklist pessoal em seis etapas do percurso de entrega.
- Cinco perfis de agentes com instruções para copiar e adaptar.
- Persistência local e opção de limpar os dados em “Sobre este protótipo”.

## Limites

Os projetos e specs ficam em `localStorage` neste navegador. Não há sincronização entre usuários ou dispositivos. Não existem integrações com Git, Figma, Jira, pipelines ou provedores de IA. Os blueprints geram planos em Markdown, sem gerar código ou provisionar infraestrutura. Marcar um checklist não executa testes nem certifica conformidade.

As referências externas aparecem nos modelos da biblioteca. Não há dependências externas de fontes, scripts ou bibliotecas.

## Organização

- `dist/index.html`: estrutura acessível da aplicação.
- `dist/styles.css`: interface e comportamento responsivo.
- `dist/app.js`: exemplos, navegação e interações locais.
- `.openai/hosting.json`: identidade e configuração de hospedagem do protótipo.
