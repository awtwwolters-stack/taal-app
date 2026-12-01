"""Checks the Taal App's files without a browser: python3 -B tests/check_code.py

The lock in js/storage.js only guards what goes through it, so this looks for code that goes round
it, and for leftovers of the Reken App. It first proves on bad examples that it notices them.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REKEN = ROOT.parent / 'Reken App'

# Direct access to browser storage. Only the three functions of the lock may do this.
STORAGE = re.compile(
    r'\b(?:localStorage|sessionStorage|indexedDB|caches|cookieStore)\s*(?:\.|\[|\))|document\.cookie'
    r'|\b(?:localStorage|sessionStorage|indexedDB|caches)\s*;|=\s*(?:window\.)?(?:localStorage|sessionStorage|indexedDB|caches)\b')
ALLOWED_STORAGE = [
    'return localStorage.getItem(name);', 'localStorage.setItem(name, value);', 'localStorage.removeItem(name);']
# Left over from the maths content, the Reken App's world, or its one-time repairs.
LEFTOVER = re.compile(
    r'\b(?:rekenen|som|sommen|sums?|tafels?|tempo\w*|thema\w*|klok\w*|breuk\w*|stippen|kleuter\w*|park\w*|dieren|opa|oma)\b'
    r'|repairProfile|repairWhereNeeded|helpSum|COLLECTION = \[\s*\{|#2f9e83|#227a65', re.I)
REKEN_NAME = re.compile(r'reken-app', re.I)
# Where the Reken App's technical name is needed, to refuse it.
REKEN_NAME_ALLOWED = {'js/utils.js', 'js/selftest.js'}


def without_comments(text):
    text = re.sub(r'/\*.*?\*/|<!--.*?-->', '', text, flags=re.S)
    return re.sub(r'(?m)(^|\s)//.*$', r'\1', text)


def storage_problems(name, text):
    problems = []
    for line in without_comments(text).splitlines():
        if STORAGE.search(line) and not (name == 'js/storage.js' and line.strip() in ALLOWED_STORAGE):
            problems.append(f'{name}: opslag buiten het slot om: {line.strip()}')
    return problems


def leftover_problems(name, text):
    problems = [f'{name}: rest van de Reken App: "{m.group()}"' for m in LEFTOVER.finditer(without_comments(text))
                if not (m.group() == 'sum' and name == 'js/mastery.js')]  # adding up weights
    if name not in REKEN_NAME_ALLOWED and REKEN_NAME.search(without_comments(text)):
        problems.append(f'{name}: bevat "reken-app"')
    return problems


def check():
    files = [ROOT / n for n in ('index.html', 'parent.html', 'style.css', 'firestore.rules')]
    files += sorted((ROOT / 'js').rglob('*.js')) + sorted((ROOT / 'curriculum').rglob('*.js'))
    problems = []
    for file in files:
        name = file.relative_to(ROOT).as_posix()
        text = file.read_text(encoding='utf-8')
        problems += storage_problems(name, text) + leftover_problems(name, text)

    config = without_comments((ROOT / 'js/cloud-config.js').read_text(encoding='utf-8')).strip()
    if config != 'window.FIREBASE_CONFIG = null;':
        problems.append('js/cloud-config.js: synchronisatie staat niet uit (mag pas in stap 8)')

    version = re.search(r"APP_VERSION = '([^']+)'", (ROOT / 'js/utils.js').read_text(encoding='utf-8')).group(1)
    for page in ('index.html', 'parent.html'):
        text = (ROOT / page).read_text(encoding='utf-8')
        found = re.findall(r'(?:\?v=|data-version=")([^"]+)"', text)
        if set(found) != {version}:
            problems.append(f'{page}: versies {sorted(set(found))} in plaats van {version}')
        for source in re.findall(r'(?:src|href)="([^"#]+)"', text):
            if not (ROOT / source.split('?')[0]).is_file():
                problems.append(f'{page}: {source} bestaat niet')
        if len(re.findall(r'<script [^>]*src="[^"]+"', text)) != text.count('.js?v='):
            problems.append(f'{page}: een script heeft geen versie')

    for name in ('taal-app-backup-2026-12-01.json', 'taal-app-backup-voor-synchroniseren.json', '.claude/launch.json'):
        if subprocess.run(['git', 'check-ignore', '-q', name], cwd=ROOT).returncode != 0:
            problems.append(f'.gitignore: {name} zou op GitHub komen')

    for icon in ('icons/apple-touch-icon.png', 'icons/favicon.png'):
        if (REKEN / icon).is_file() and (REKEN / icon).read_bytes() == (ROOT / icon).read_bytes():
            problems.append(f'{icon}: is hetzelfde icoon als dat van de Reken App')
    return len(files), problems


def check_the_checker():
    """What must be noticed, and what must not."""
    bad = ["localStorage.setItem('taal-app-x', 1)", "window.localStorage['x'] = 1", 'const s = localStorage;',
           'sessionStorage.clear()', "indexedDB.open('x')", "document.cookie = 'a=1'", 'f(localStorage)']
    missed = [line for line in bad if not storage_problems('js/app.js', line)]
    missed += [line for line in ('localStorage.clear();', "localStorage.setItem('reken-app-state-v2', value);")
               if not storage_problems('js/storage.js', line)]
    missed += [line for line in ("'3 sommen'", 'repairProfile(x)', "const KEY = 'reken-app-x'") if not leftover_problems('js/app.js', line)]
    false_alarms = [line for line in ('// localStorage.clear() is never used', 'storageRead(KEY)') if storage_problems('js/app.js', line)]
    return [f'de controle mist: {line}' for line in missed] + [f'vals alarm: {line}' for line in false_alarms]


if __name__ == '__main__':
    count, found = check()
    found = check_the_checker() + found
    print('\n'.join(f'✗ {p}' for p in found) or f'✓ {count} bestanden gecontroleerd, geen problemen')
    sys.exit(1 if found else 0)
