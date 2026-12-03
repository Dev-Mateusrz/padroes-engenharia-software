from pathlib import Path
import hashlib,json,os,tempfile

base=Path(__file__).resolve().parent
manifest=json.loads((base/'manifest.json').read_text(encoding='utf-8'))
report=json.loads((base/'validation.json').read_text(encoding='utf-8'))
assert report['errors']==[], 'Documentation validation did not pass.'
expected=Path(r'C:\Users\Mateus Rodrigues\Documents\Repositórios Github\Pessoal\padroes-engenharia-software\metodos\modelos\spec-driven-development\spec-kaizen').resolve()
destination=Path(manifest['destination']).resolve()
assert destination==expected, 'Unexpected owning directory.'
staging=base/'preparado'
outputs=manifest['outputs']
assert len(outputs)==15 and len(manifest['new_files'])==12
for relative,old_hash in manifest['originals'].items():
    path=destination/relative
    assert hashlib.sha256(path.read_bytes()).hexdigest()==old_hash, 'Source changed: '+relative
for relative in manifest['new_files']:
    assert not (destination/relative).exists(), 'New file collision: '+relative
for relative in outputs:
    target=(destination/relative).resolve()
    assert target.is_relative_to(destination), 'Target escaped the owning directory.'
    assert relative=='02-features/README.md' or relative.startswith('02-features/001-organizacao-do-percurso/'), 'Unexpected output scope.'
    assert not (staging/relative).is_symlink()
    (staging/relative).read_bytes().decode('utf-8')

# Write categories before their index; no unrelated file is copied or removed.
ordered=manifest['new_files']+[x for x in outputs if x not in manifest['new_files']]
for relative in ordered:
    target=destination/relative
    target.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=target.parent,prefix='.spec001-',suffix='.tmp',delete=False) as temp:
        temp.write((staging/relative).read_bytes());temp_path=Path(temp.name)
    os.replace(temp_path,target)
for relative in outputs:
    assert (destination/relative).read_bytes()==(staging/relative).read_bytes(), 'Published content differs: '+relative
print('Published 12 category files, the SPEC 001 index, the historical reference note and the feature map.')
print('Verified all 15 destination files against the validated prepared content.')
