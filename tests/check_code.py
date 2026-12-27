"""Checks the Taal App's files without a browser: python3 -B tests/check_code.py

The lock in js/storage.js only guards what goes through it, so this looks for code that goes round
it, and for leftovers of the Reken App. It first proves on bad examples that it notices them.
"""
import io
import re
import subprocess
import sys
from pathlib import Path

import ipad_proef_server as proef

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


# The iPad test stores and sends nothing.
SENDS = re.compile(r'\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|RTCPeerConnection)\b|<form\b|https?://')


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


def sends_problems(name, text):
    return [f'{name}: kan iets versturen: {m.group()}' for m in SENDS.finditer(text)]


def proef_problems():
    """The iPad test: stores and sends nothing, and serves exactly what its page needs."""
    problems = []
    served = {file for file, _ in proef.FILES.values()}
    for file in sorted(proef.PROEF.iterdir()):
        if file.suffix not in ('.html', '.js', '.css'):
            continue
        name, text = file.relative_to(ROOT).as_posix(), file.read_text(encoding='utf-8')
        problems += storage_problems(name, text) + sends_problems(name, text)
        if file not in served:
            problems.append(f'{name}: wordt niet door de proefserver gegeven')
    page = (proef.PROEF / 'index.html').read_text(encoding='utf-8')
    needed = {'/'} | {'/' + source for source in re.findall(r'(?:src|href)="([^"]+)"', page)}
    if needed != set(proef.FILES):
        problems.append(f'proefserver: niet gelijk aan wat de pagina nodig heeft: {sorted(needed ^ set(proef.FILES))}')
    problems += [f'proefserver: {file} bestaat niet' for file in served if not file.is_file()]
    return problems


class FakeConnection:
    """Hands one request to the server's code and keeps the answer, without any network."""

    def __init__(self, request):
        self.request, self.answer = request, b''

    def makefile(self, *_):
        return io.BytesIO(self.request)

    def sendall(self, data):
        self.answer += bytes(data)

    def settimeout(self, _):
        pass


def ask_proef(path, method='GET', host='localhost:8767'):
    """The status and the whole answer of the iPad test's server."""
    class Handler(proef.Handler):
        hosts = {'localhost:8767'}
    connection = FakeConnection(f'{method} {path} HTTP/1.1\r\nHost: {host}\r\n\r\n'.encode())
    Handler(connection, ('127.0.0.1', 1), None)
    return int(connection.answer.split()[1]), connection.answer


def proef_request_problems():
    problems = []
    for path, (file, _) in proef.FILES.items():
        status, answer = ask_proef(path)
        if status != 200 or not answer.endswith(file.read_bytes()) or b"default-src 'none'" not in answer:
            problems.append(f'proefserver: {path} komt niet goed aan ({status})')
    closed = ['/js/storage.js', '/js/app.js', '/js/cloud-config.js', '/BACKLOG.md', '/js/', '/.git/config', '/index.html',
              '/js/../BACKLOG.md', '/js/%2e%2e/BACKLOG.md', '/js/..%2fBACKLOG.md', '/JS/speech.js', '//BACKLOG.md',
              '/js/speech.js/', '/../../Reken%20App/js/cloud-config.js', 'http://localhost:8767/BACKLOG.md']
    problems += [f'proefserver: geeft {path}' for path in closed if ask_proef(path)[0] != 404]
    problems += [f'proefserver: accepteert {method}' for method in ('POST', 'PUT', 'DELETE') if ask_proef('/', method)[0] != 501]
    if ask_proef('/', host='evil.example')[0] != 403:
        problems.append('proefserver: antwoordt op een vreemd adres')
    return problems


def proef_server_problems():
    """The wifi rules of the iPad test's server, on made-up input: nothing is started."""
    ports = 'Hardware Port: Ethernet\nDevice: en5\n\nHardware Port: Wi-Fi\nDevice: en0\nEthernet Address: x\n'
    checks = {
        'kiest niet de wifi-kaart': proef.wifi_device(ports) == 'en0',
        'ziet wifi die er niet is': proef.wifi_device('Hardware Port: Ethernet\nDevice: en5\n') is None,
        'weigert een thuisadres': all(map(proef.is_home_address, ('192.168.1.20', '10.0.0.5', '172.20.3.4'))),
        'accepteert een adres dat geen thuisadres is': not any(map(proef.is_home_address, (
            '', '0.0.0.0', '127.0.0.1', '8.8.8.8', '169.254.1.1', '100.64.0.1', '172.32.0.1', 'fe80::1', 'x'))),
        'ziet goedgekeurde woorden niet': proef.words_approved('const WORDS_APPROVED = true;'),
        'laat niet-goedgekeurde woorden toe': not any(map(proef.words_approved, (
            'const WORDS_APPROVED = false;', '', '// const WORDS_APPROVED = true;',
            'const WORDS_APPROVED = true;\nconst WORDS_APPROVED = false;'))),
    }
    return [f'proefserver: {name}' for name, ok in checks.items() if not ok]


CONFIG_VALUE = re.compile(r"(\w+)\s*:\s*'([^']*)'")


def config_problems(text, reken_text=''):
    """js/cloud-config.js: sync off (null), or the config of this app's OWN Firebase project (step 8).

    `reken_text` is the Reken App's js/cloud-config.js, when it is there: no value may be the same.
    """
    code = without_comments(text).strip()
    if code == 'window.FIREBASE_CONFIG = null;':
        return []
    found = re.fullmatch(r'window\.FIREBASE_CONFIG = \{([^{}]*)\};', code)
    if not found:
        return ['js/cloud-config.js: is niet null en ook geen gewone instelling']
    config = dict(CONFIG_VALUE.findall(found.group(1)))
    project = config.get('projectId', '')
    problems = []
    if not project.startswith('taal-app') or 'reken' in ' '.join(config.values()).lower():
        problems.append(f'js/cloud-config.js: project "{project}" is niet het eigen project van de Taal App')
    if config.get('authDomain') != f'{project}.firebaseapp.com':
        problems.append('js/cloud-config.js: authDomain hoort niet bij het project')
    reken_values = {value for _, value in CONFIG_VALUE.findall(without_comments(reken_text))}
    shared = set(config.values()) & reken_values
    if shared:
        problems.append(f'js/cloud-config.js: deelt waarden met de Reken App ({", ".join(sorted(shared))})')
    return problems


def check():
    files = [ROOT / n for n in ('index.html', 'parent.html', 'style.css', 'firestore.rules')]
    files += sorted((ROOT / 'js').rglob('*.js')) + sorted((ROOT / 'curriculum').rglob('*.js'))
    problems = []
    for file in files:
        name = file.relative_to(ROOT).as_posix()
        text = file.read_text(encoding='utf-8')
        problems += storage_problems(name, text) + leftover_problems(name, text)

    reken_config = REKEN / 'js/cloud-config.js'
    problems += config_problems((ROOT / 'js/cloud-config.js').read_text(encoding='utf-8'),
                                reken_config.read_text(encoding='utf-8') if reken_config.is_file() else '')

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
    return len(set(files) | {file for file, _ in proef.FILES.values()}), problems + proef_problems() + proef_server_problems() + proef_request_problems()


def check_the_checker():
    """What must be noticed, and what must not."""
    bad = ["localStorage.setItem('taal-app-x', 1)", "window.localStorage['x'] = 1", 'const s = localStorage;',
           'sessionStorage.clear()', "indexedDB.open('x')", "document.cookie = 'a=1'", 'f(localStorage)']
    missed = [line for line in bad if not storage_problems('js/app.js', line)]
    missed += [line for line in ('localStorage.clear();', "localStorage.setItem('reken-app-state-v2', value);")
               if not storage_problems('js/storage.js', line)]
    missed += [line for line in ("'3 sommen'", 'repairProfile(x)', "const KEY = 'reken-app-x'") if not leftover_problems('js/app.js', line)]
    missed += [line for line in ('fetch("/x")', 'navigator.sendBeacon(x)', '<form action="x">') if not sends_problems('x', line)]
    false_alarms = [line for line in ('// localStorage.clear() is never used', 'storageRead(KEY)') if storage_problems('js/app.js', line)]
    own = "window.FIREBASE_CONFIG = {\n  apiKey: 'eigen',\n  authDomain: 'taal-app-x.firebaseapp.com',\n  projectId: 'taal-app-x'\n};"
    reken = "window.FIREBASE_CONFIG = {\n  apiKey: 'gedeeld',\n  projectId: 'reken-app-y'\n};"
    bad_configs = [own.replace('taal-app-x', 'reken-app-y'), own.replace("'taal-app-x'", "'iets-anders'"),
                   own.replace("taal-app-x.firebaseapp", "reken-app-y.firebaseapp"), own.replace("'eigen'", "'gedeeld'"),
                   'window.FIREBASE_CONFIG = makeConfig();']
    missed += [config for config in bad_configs if not config_problems(config, reken)]
    false_alarms += [config for config in (own, 'window.FIREBASE_CONFIG = null;') if config_problems(config, reken)]
    return [f'de controle mist: {line}' for line in missed] + [f'vals alarm: {line}' for line in false_alarms]


if __name__ == '__main__':
    count, found = check()
    found = check_the_checker() + found
    print('\n'.join(f'✗ {p}' for p in found) or f'✓ {count} bestanden gecontroleerd, geen problemen')
    sys.exit(1 if found else 0)
