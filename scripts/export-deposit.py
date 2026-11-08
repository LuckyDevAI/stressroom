"""Create a clean, reviewable source archive, never a database export."""
import hashlib
import json
import os
import sys
import zipfile
from pathlib import Path

ALLOWED_DIRS = {'src', 'public', 'electron', 'supabase', 'scripts', 'docs', '.github'}
ALLOWED_FILES = {
    'AGENTS.md', 'README.md', 'package.json', 'package-lock.json', 'bun.lockb',
    'capacitor.config.ts', 'components.json', 'eslint.config.js', 'index.html',
    'postcss.config.js', 'tailwind.config.ts', 'tsconfig.app.json', 'tsconfig.json',
    'tsconfig.node.json', 'vite.config.ts', 'vitest.config.ts',
}
BLOCKED_DIRS = {'.git', '.lovable', '.workspace', 'node_modules', 'dist', 'build', '__pycache__', '.gradle', 'Pods', 'DerivedData'}
BLOCKED_SUFFIXES = {'.p12', '.mobileprovision', '.jks', '.keystore', '.pem', '.key', '.pyc', '.log'}

def allowed(relative):
    p = Path(relative)
    if not p.parts or (p.parts[0] not in ALLOWED_DIRS and str(p) not in ALLOWED_FILES):
        return False
    return not any(part in BLOCKED_DIRS or part.startswith('.env') for part in p.parts) and p.suffix not in BLOCKED_SUFFIXES

def inventory(root):
    package = json.loads((root / 'package.json').read_text())
    lock = json.loads((root / 'package-lock.json').read_text())
    direct = set(package.get('dependencies', {})) | set(package.get('devDependencies', {}))
    rows = ['# Inventario componenti di terze parti', '',
            'Generato dal lockfile npm. Non è una certificazione dei diritti né una revisione legale.',
            'Le licenze dei componenti restano applicabili. Verificare anche immagini, font, contenuti e servizi esterni.', '',
            '| Pacchetto | Versione | Licenza dichiarata | Ruolo |', '|---|---|---|---|']
    for key, data in sorted(lock.get('packages', {}).items()):
        if not key:
            continue
        name = key.split('node_modules/')[-1]
        role = 'Diretta' if name in direct else 'Transitiva'
        license_name = str(data.get('license', 'Non dichiarata: verificare'))
        rows.append(f'| {name} | {data.get("version", "—")} | {license_name.replace("|", "/")} | {role} |')
    return '\n'.join(rows) + '\n'

def export(root, destination):
    entries = {}
    for directory, dirs, files in os.walk(root, followlinks=False):
        relative_dir = Path(directory).relative_to(root)
        dirs[:] = [d for d in dirs if not (Path(directory) / d).is_symlink() and
                   d not in BLOCKED_DIRS and (relative_dir.parts or d in ALLOWED_DIRS)]
        for filename in files:
            source = Path(directory) / filename
            relative = source.relative_to(root)
            if allowed(relative) and not source.is_symlink():
                entries[relative.as_posix()] = source.read_bytes()
    entries['INVENTARIO-LICENZE.md'] = inventory(root).encode()
    manifest = '\n'.join(f'{hashlib.sha256(data).hexdigest()}  {name}' for name, data in sorted(entries.items())) + '\n'
    entries['SHA256SUMS.txt'] = manifest.encode()
    destination.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(destination, 'w', zipfile.ZIP_DEFLATED) as archive:
        for name, data in sorted(entries.items()):
            archive.writestr('StressRoom-Sorgenti/' + name, data)
    print(f'Archivio creato: {len(entries)} file, {destination.stat().st_size} byte')

if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Uso: python3 scripts/export-deposit.py /tmp/StressRoom-Sorgenti.zip')
    export(Path(__file__).resolve().parent.parent, Path(sys.argv[1]))