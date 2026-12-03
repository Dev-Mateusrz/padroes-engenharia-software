from pathlib import Path
import json, re, hashlib

base=Path(__file__).resolve().parent
out=base/'preparado'
feature=out/'02-features/001-organizacao-do-percurso'
docs=json.loads((base/'categorias.json').read_text(encoding='utf-8'))
original=(base/'originais/02-features/001-organizacao-do-percurso/spec.md').read_text(encoding='utf-8')
stories=re.findall(r'^- US-001-\d{2}:.*$',original,re.M)
assert len(stories)==5

rows='\n'.join(f"| 001-{d['code']} | [{d['title']}]({d['name']}) | {len(d['reqs'])} | {len(d['acceptance'])} |" for d in docs)
text=f'''# SPEC 001 — Organização do percurso

## Identificação

- Estado: **Spec em elaboração**, organizada por categorias em 01/12/2026; sem aprovação automática de spec, design ou tarefas.
- Objetivo do conjunto: especificar a organização do percurso demonstrada no [Figma atual](https://www.figma.com/design/h1b1jtFqYCZMHEDg1Y4qEU?node-id=29-3&autoplay-code-preview=29-3).
- Padrão: [modelo de spec funcional](../../_template-feature.md), aplicado a cada categoria com objetivo, escopo, histórias, fluxos, informações, requisitos, aceite e revisão.
- Fontes compartilhadas: [contextualização](../../00-contexto/contextualizacao.md), [decisões complementares](../../00-contexto/decisoes-complementares.md), [progresso](../../00-contexto/regras-de-progresso.md) e [catálogo inicial](../../00-contexto/catalogo-inicial.md).
- Referência visual e evolução anterior: [layout e modelagem](layout-e-modelagem.md). Este índice e as categorias são a fonte normativa da SPEC 001.

## Objetivo e resultado esperado

Permitir criar, localizar e reorganizar áreas, disciplinas, subtópicos e aulas, retirando e recuperando ramos sem refazer cadastros ou perder identidades. Começar com o catálogo real preparado e continuar editando o percurso conforme o aprendizado.

## Escopo e limites

Uma SPEC com arquivos por responsabilidade. Nenhuma categoria cria uma nova spec numerada 002–006. As definições completas ficam no arquivo responsável, com referências para regras compartilhadas.

| Categoria | Arquivo e responsabilidade | Requisitos | Aceites |
| --- | --- | ---: | ---: |
{rows}

O protótipo demonstra as interações e usa dados locais; sua existência não comprova autenticação, persistência de servidor, backup, preparação recuperável do catálogo, indicadores completos ou integração de projetos. As categorias identificam essas diferenças.

## Histórias do usuário

Histórias originais preservadas; cada categoria acrescenta suas histórias específicas:

{chr(10).join(stories)}

## Fluxos e comportamentos

Consultar áreas → abrir o percurso → criar/editar agrupamentos e aulas → localizar por navegação/busca/prévias → ajustar a sequência ou o pai → arquivar e restaurar. Formulários, erros, estados vazios e efeitos colaterais estão descritos nas categorias responsáveis, sem reproduzir seus fluxos neste índice.

## Informações e validações

| Definição | Fonte principal |
| --- | --- |
| Raiz, disciplina/subtópico e dados específicos | [Áreas](01-estrutura-e-areas.md), [tópicos](02-topicos-e-subtopicos.md), [aulas](03-aulas-e-materiais.md) |
| Nome mínimo, rascunho, validação inteira e descarte | [Formulários](09-formularios-e-validacoes.md) |
| Identidade, falhas e continuidade | [Preservação e integrações](12-preservacao-falhas-e-integracoes.md) |
| Fórmulas e composição inicial | Fontes compartilhadas de progresso e catálogo indicadas na identificação |

## Requisitos verificáveis

IDs originais mantidos e realocados; as definições completas e os novos IDs estão nos respectivos arquivos:

| IDs anteriores | Categoria responsável |
| --- | --- |
| REQ-001-01 | [Páginas e navegação](04-paginas-e-navegacao.md#requisitos-verificaveis) |
| REQ-001-02 | [Formulários](09-formularios-e-validacoes.md#requisitos-verificaveis) |
| REQ-001-03 | [Ordem](06-ordem-e-reorganizacao.md#requisitos-verificaveis) |
| REQ-001-04, REQ-001-05 | [Movimentação](07-movimentacao.md#requisitos-verificaveis) |
| REQ-001-06, REQ-001-07 | [Arquivo e restauração](08-arquivamento-restauracao-e-historico.md#requisitos-verificaveis) |
| REQ-001-08 | [Trilha inicial](11-trilha-inicial.md#requisitos-verificaveis) |
| REQ-001-09 | [Preservação e falhas](12-preservacao-falhas-e-integracoes.md#requisitos-verificaveis) |
| REQ-001-10 | [Tópicos e caminhos](02-topicos-e-subtopicos.md#requisitos-verificaveis) |

## Critérios de aceite

Os 14 IDs originais permanecem definidos nas categorias: 01/11/12 em Trilha inicial; 02 em Formulários; 03/04 em Ordem; 05/06/07 em Movimentação; 08/09/10 em Arquivo; 13 em Preservação; 14 em Áreas. Os novos aceites usam CA-001-CATEGORIA-NN e apontam para requisitos explícitos.

Aceites que dependem de servidor, inicialização recuperável ou projetos completos são condições futuras de entrega, identificadas nos arquivos; não são apresentados como testes já aprovados da aplicação real.

## Fora de escopo

Movimentação entre áreas, múltiplos pais, exclusão definitiva, turmas, colaboração, hospedagem de cursos, geração de ementas por IA e importação do Notion. As responsabilidades de estudo (002), progresso completo (003), projetos (004), resumo diário (005) e acesso/continuidade (006) permanecem no [mapa de funcionalidades](../README.md).

## Decisões novas e pontos de revisão

| ID | Origem e registro atual |
| --- | --- |
| D-001-01 | Usuário: disciplinas diretamente na área; fonte no catálogo. |
| D-001-02 | Proposta: cadastro/movimento ao fim e nomes repetidos; categorias de áreas/tópicos/formulários/movimentação. |
| D-001-03 | Proposta: restaurar antes de editar/mover; categorias de arquivo e movimentação. |
| D-001-04 | Proposta: preservar posição recuperável e arquivos próprios dos filhos; categoria de arquivo. |
| D-001-05 | Confirmação de movimento/arquivo e alternativa por teclado; arraste acrescentado por pedido expresso do usuário. |
| D-001-06 | Nível opcional e aulas diretas antes dos filhos; categorias de tópicos e ordem. |

O movimento atual insere ao fim; a posição opcional citada na primeira redação foi retirada para corresponder ao protótipo. A revisão deve resolver os limites da busca global, os tempos de hover/resumo, a janela de desfazer e sua relação com histórico durável. Não transformar limitações locais da demonstração em decisões de produção.

## Condição para iniciar o planejamento

Revisar as 12 categorias e suas dependências, registrar a aceitação ou os ajustes das propostas e resolver decisões funcionais bloqueantes. Somente depois iniciar o design técnico e, na etapa correspondente, as tarefas. Esta reorganização documental não define stack, endpoints, banco ou arquitetura.

[Voltar ao mapa de funcionalidades](../README.md)
'''
(feature/'spec.md').write_text(text,encoding='utf-8',newline='\n')

# Preserve the earlier visual work, explicitly identifying its historical role.
layout=(base/'originais/02-features/001-organizacao-do-percurso/layout-e-modelagem.md').read_text(encoding='utf-8')
layout=layout.replace('**Estado: proposta para discussão, 01/12/2026.** Complementa a [spec funcional](spec.md), que concentra os requisitos e critérios de aceite. A modelagem abaixo descreve conceitos e relações do produto; não define tabelas, framework, endpoints ou componentes de implementação.',
'''**Estado: referência visual e registro de evolução, 01/12/2026.** Os requisitos e critérios de aceite atuais estão distribuídos nas categorias da [SPEC 001](spec.md). As seções abaixo preservam a cronologia das propostas e não substituem as categorias normativas. A modelagem é conceitual; não define tabelas, framework, endpoints ou arquitetura.''')
(feature/'layout-e-modelagem.md').write_text(layout,encoding='utf-8',newline='\n')

index=(base/'originais/02-features/README.md').read_text(encoding='utf-8')
index=index.replace('A primeira spec tem detalhamento funcional e proposta de layout/modelagem para revisão;', 'A primeira spec está organizada em 12 categorias funcionais, com requisitos e aceites por arquivo e referência visual para revisão;')
index=index.replace('Áreas, disciplinas (tópicos principais) e subtópicos; navegação, ordem, níveis, movimentação, arquivamento/restauração; disponibilização da trilha inicial. [Layout e modelagem](001-organizacao-do-percurso/layout-e-modelagem.md).', 'Índice e 12 categorias: estrutura/cadastros, navegação, busca/exibição, ordem, movimentação, arquivo, formulários, detalhes/prévias, trilha inicial e preservação. [Referência visual](001-organizacao-do-percurso/layout-e-modelagem.md).')
index=index.replace('Dentro de cada pasta NNN-nome-da-funcionalidade, criar spec.md quando começar o detalhamento. O índice apontará para o arquivo assim que ele existir.', 'Dentro de cada pasta NNN-nome-da-funcionalidade, criar spec.md quando começar o detalhamento. O índice apontará para o arquivo assim que ele existir. Por solicitação do usuário, a SPEC 001 usa spec.md como índice e arquivos por categoria, cada um seguindo as seções do modelo; os requisitos têm uma única definição canônica e preservam os IDs anteriores.')
(out/'02-features/README.md').write_text(index,encoding='utf-8',newline='\n')

# Expand shorthand identifiers so every dependency is explicit and machine-checkable.
pattern=r'((?:REQ|CA|US)-001-(?:[A-Z]+-)?)(\d{2})/(\d{2})'
for path in out.rglob('*.md'):
    content=path.read_text(encoding='utf-8')
    while re.search(pattern,content): content=re.sub(pattern,lambda m:f'{m[1]}{m[2]}, {m[1]}{m[3]}',content)
    content=content.replace('#requisitos-verificaveis','#requisitos-verificáveis')
    path.write_text(content,encoding='utf-8',newline='\n')

manifest=json.loads((base/'manifest.json').read_text(encoding='utf-8'))
manifest['outputs']=[p.relative_to(out).as_posix() for p in sorted(out.rglob('*.md'))]
manifest['new_files']=[x for x in manifest['outputs'] if x not in manifest['originals']]
(base/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f"Prepared index, {len(docs)} categories, historical note and feature map: {len(manifest['outputs'])} files.")
