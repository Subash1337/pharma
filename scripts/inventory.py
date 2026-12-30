"""Recheck the original source archive. Run from repository root."""
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def inventory():
    base = ROOT / 'sources'
    files = [dict(id='master', kind='master', title='IBMS Master Import',
                  path='sources/IBMS_Master_Import.md', method='Markdown tables and headings',
                  reviewed='Subject C through LAST DAY')]
    for folder, kind in [('ospe', 'ospe'), ('quick-revision', 'revision'), ('tripathi-8e', 'tripathi')]:
        for index, path in enumerate(sorted((base / folder).glob('*.pdf')), 1):
            info = subprocess.check_output(['pdfinfo', path])
            pages = int(re.search(rb'Pages:\s+(\d+)', info)[1])
            item = dict(id=f'{kind}{index}', kind=kind, title=path.stem,
                        path=path.relative_to(ROOT).as_posix(), pages=pages,
                        reviewLog=f'docs/{kind.upper()}.md')
            if kind == 'tripathi':
                item['edition'] = '8'
            files.append(item)
    seen = {}
    for item in files:
        digest = hashlib.sha256((ROOT / item['path']).read_bytes()).hexdigest()
        item['sha256'] = digest
        if digest in seen:
            item['duplicateOf'] = seen[digest]
        else:
            seen[digest] = item['id']
    return files


if __name__ == '__main__':
    print(json.dumps(inventory(), indent=2, ensure_ascii=False))
