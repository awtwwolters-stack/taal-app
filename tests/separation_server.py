"""Serves the Taal App and the Reken App on ONE address, each in its own folder, as they will be on
GitHub Pages. One address = one browser storage, so this is where the separation can be tested.
Start it through the preview tool ("scheidingstest") and open http://localhost:8770/.

Safety:
- Both apps are only read. Changes (a fake cloud, wrong names on purpose) are made in the answer
  sent to the browser, never in a file. If a piece to replace isn't there exactly once, nothing is sent.
- The Reken App has a real cloud configuration. Here it always gets a fake one and a fake Firebase
  (tests/fake-firebase), and the browser may not connect to any other address
  (Content-Security-Policy), so the family's real data can't be reached.
- Only this computer can reach the server, and only the apps' own files are served.

The Reken App is expected next to this project; REKEN_APP_DIR can point elsewhere.
"""
import json
import mimetypes
import os
import re
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

PORT = 8770
TESTS = Path(__file__).resolve().parent
TAAL = TESTS.parent
REKEN = Path(os.environ.get('REKEN_APP_DIR', TAAL.parent / 'Reken App')).resolve()

APP_PAGES = {'index.html', 'parent.html', 'style.css'}
APP_FOLDERS = {'js', 'curriculum', 'icons'}
TEST_FILES = {'': 'separation.html', 'separation.js': 'separation.js'}
CSP = "default-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data:"

# Each storage name of the Taal App, and the Reken App's name that a copy would still have.
WRONG_NAMES = {
    'state': 'reken-app-state-v2',
    'preCloudBackup': 'reken-app-state-before-cloud',
    'cloudLinked': 'reken-app-cloud-linked',
    'cloudSynced': 'reken-app-cloud-synced',
    'cloudBase': 'reken-app-cloud-base',
    'selftest': 'reken-app-selftest',
}


class ReplaceError(Exception):
    pass


def replace_once(text, pattern, new):
    text, count = re.subn(pattern, lambda _: new, text)
    if count != 1:
        raise ReplaceError(f'{pattern!r} found {count} times instead of once')
    return text


def fake_cloud(project):
    config = json.dumps({'apiKey': 'nep', 'projectId': project})
    return {
        'js/cloud-config.js': lambda _: f'window.FIREBASE_CONFIG = {config};',
        'js/cloud.js': lambda text: replace_once(
            text, r'https://www\.gstatic\.com/firebasejs/[\d.]+', '/fake-firebase'),
    }


def wrong_names(keys, lock=True):
    """The Taal App with the Reken App's names for `keys`, and the (fake) cloud on so all are used."""
    def replace(text):
        for key in keys:
            text = replace_once(text, rf"(?m)^  {key}: 'taal-app-[a-z0-9-]+'", f"  {key}: '{WRONG_NAMES[key]}'")
        if not lock:
            text = replace_once(text, r'if \(problem\) throw new Error\(problem\);', '')
        return text
    return {**fake_cloud('nep-fout'), 'js/storage.js': replace}


# First folder of the address -> (where the files are, what is replaced in the answer).
APPS = {
    'reken-app': (REKEN, fake_cloud('nep-reken')),
    # What chapter 5 warns about: the Reken App simply copied to another folder.
    'gewone-kopie': (REKEN, fake_cloud('nep-kopie')),
    # Sync off, as on an iPad where nobody signed in yet or the cloud can't load. The real config is
    # never served here: tests/check_code.py checks that it is this app's own project.
    'taal-app': (TAAL, {'js/cloud-config.js': lambda _: 'window.FIREBASE_CONFIG = null;'}),
    'taal-app-cloud': (TAAL, fake_cloud('nep-taal')),
    'taal-app-rekenproject': (TAAL, fake_cloud('reken-app-nep')),
    **{f'taal-app-fout-{key}': (TAAL, wrong_names([key])) for key in WRONG_NAMES},
    'taal-app-zonder-slot': (TAAL, wrong_names(WRONG_NAMES, lock=False)),
}


def files_of(root):
    """The files an app may be asked for, by their exact name."""
    files = [root / name for name in APP_PAGES]
    for folder in APP_FOLDERS:
        files += (root / folder).rglob('*')
    return {file.relative_to(root).as_posix(): file for file in files if file.is_file() and not file.is_symlink()}


def find(path):
    """Returns (file, replacement or None) for an address, or None when it isn't served.

    The address is only looked up in a list of exact names, never turned into a path: macOS also opens
    "CLOUD-CONFIG.js" and "js/../x", which would get round the replacement or the list.
    """
    if path[1:] in TEST_FILES:
        return TESTS / TEST_FILES[path[1:]], None
    first, _, rest = path[1:].partition('/')
    if first == 'fake-firebase':
        fakes = {file.name: file for file in (TESTS / 'fake-firebase').glob('*.js')}
        return (fakes[rest], None) if rest in fakes else None
    if first not in APPS:
        return None
    root, replacements = APPS[first]
    rest = rest or 'index.html'
    file = files_of(root).get(rest)
    return (file, replacements.get(rest)) if file else None


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get('Host') not in (f'localhost:{PORT}', f'127.0.0.1:{PORT}'):
            return self.answer(403, b'Only for this computer')
        found = find(unquote(urlsplit(self.path).path))
        if not found:
            return self.answer(404, b'Not found')
        file, replacement = found
        body = file.read_bytes()
        if replacement:
            try:
                body = replacement(body.decode('utf-8')).encode('utf-8')
            except ReplaceError as error:
                return self.answer(500, f'{file.name}: {error}'.encode('utf-8'))
        self.answer(200, body, mimetypes.guess_type(file.name)[0] or 'application/octet-stream')

    def answer(self, status, body, kind='text/plain'):
        self.send_response(status)
        text = kind.startswith('text/') or kind.endswith('javascript')
        self.send_header('Content-Type', f'{kind}; charset=utf-8' if text else kind)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Security-Policy', CSP)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        if len(args) > 1 and str(args[1]) >= '400':  # only what went wrong
            super().log_message(fmt, *args)


if __name__ == '__main__':
    if not (REKEN / 'js' / 'storage.js').is_file():
        sys.exit('Reken App not found next to this project; set REKEN_APP_DIR.')
    mimetypes.add_type('text/javascript', '.js')
    print(f'Scheidingstest: http://localhost:{PORT}/', flush=True)
    ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
