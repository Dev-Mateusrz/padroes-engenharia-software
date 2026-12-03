from pathlib import Path
from collections import Counter
from urllib.parse import unquote
import hashlib,json,re

base=Path(__file__).resolve().parent
manifest=json.loads((base/'manifest.json').read_text(encoding='utf-8'))
prepared=base/'preparado'
destination=Path(manifest['destination'])
files=[prepared/p for p in manifest['outputs']]
required=['Identificação','Objetivo e resultado esperado','Escopo e limites','Histórias do usuário','Fluxos e comportamentos','Informações e validações','Requisitos verificáveis','Critérios de aceite','Fora de escopo','Decisões novas e pontos de revisão','Condição para iniciar o planejamento']
id_pattern=r'(?:US|REQ|CA)-001-(?:[A-Z]+-)?\d{2}'
definition_pattern=rf'^- ({id_pattern})(?:\s*→[^\n:]+)?:'
definitions={};texts={};errors=[]
for file in files:
    text=file.read_text(encoding='utf-8');texts[file]=text
    if file.name not in ['README.md','layout-e-modelagem.md']:
        for title in required:
            if f'## {title}\n' not in text:errors.append(f'Missing section {file.name}: {title}')
    for ident in re.findall(definition_pattern,text,re.M):
        if ident in definitions:errors.append(f'Duplicate definition {ident}')
        definitions[ident]=file
    if file.read_bytes().startswith(b'\xef\xbb\xbf'):errors.append(f'BOM: {file}')
    if any(line.rstrip()!=line for line in text.splitlines()):errors.append(f'Trailing whitespace: {file}')

for file,text in texts.items():
    for ident in set(re.findall(id_pattern,text)):
        if ident not in definitions:errors.append(f'Undefined ID {ident}: {file.name}')
    for line in text.splitlines():
        if re.match(r'^- CA-',line):
            refs=re.findall(r'REQ-001-(?:[A-Z]+-)?\d{2}',line)
            if not refs:errors.append(f'Acceptance without requirement: {file.name} {line}')

original=(base/'originais/02-features/001-organizacao-do-percurso/spec.md').read_text(encoding='utf-8')
old=set(re.findall(definition_pattern,original,re.M))
missing=old-set(definitions)
if missing:errors.append('Missing original IDs: '+str(sorted(missing)))
covered=set()
for text in texts.values():
    for line in text.splitlines():
        if line.startswith('- CA-'):covered.update(re.findall(r'REQ-001-(?:[A-Z]+-)?\d{2}',line))
requirements={x for x in definitions if x.startswith('REQ-')}
if requirements-covered:errors.append('Requirements without acceptance: '+str(sorted(requirements-covered)))

def slug(title):
    title=re.sub(r'[^\w\s-]','',title.lower(),flags=re.UNICODE)
    return re.sub(r'\s','-',title)

links=0
for file,text in texts.items():
    for raw in re.findall(r'\]\(([^)]+)\)',text):
        if re.match(r'\w+://',raw):continue
        links+=1;name,_,anchor=unquote(raw).partition('#')
        virtual=(file.parent/name).resolve() if name else file.resolve()
        if virtual.is_relative_to(prepared.resolve()):
            relative=virtual.relative_to(prepared.resolve());actual=virtual if virtual.exists() else destination/relative
        else:actual=virtual
        if not actual.exists():errors.append(f'Broken link {file.name}: {raw}');continue
        if anchor and actual.suffix=='.md':
            headings=re.findall(r'^#{1,6}\s+(.+)$',actual.read_text(encoding='utf-8'),re.M)
            if anchor not in {slug(x) for x in headings}:errors.append(f'Broken anchor {file.name}: {raw}')

for relative,expected in manifest['originals'].items():
    if hashlib.sha256((destination/relative).read_bytes()).hexdigest()!=expected:errors.append('Owning file changed since inspection: '+relative)
for relative in manifest['new_files']:
    if (destination/relative).exists():errors.append('New target already exists: '+relative)

categories=[f for f in files if re.match(r'\d{2}-',f.name)]
assert len(categories)==12
report={'files':len(files),'categories':len(categories),'stories':sum(x.startswith('US-') for x in definitions),'requirements':len(requirements),'acceptance':sum(x.startswith('CA-') for x in definitions),'original_ids_preserved':len(old),'local_links':links,'max_category_lines':max(len(texts[x].splitlines()) for x in categories),'index_lines':len(texts[next(x for x in files if x.name=='spec.md')].splitlines()),'errors':errors}
(base/'validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(report,ensure_ascii=False,indent=2))
if errors:raise SystemExit(1)
