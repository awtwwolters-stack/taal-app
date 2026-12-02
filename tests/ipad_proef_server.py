"""Serves the iPad test of step 3 (tests/ipad-proef).

    ipad_proef_server.py          only this Mac: http://localhost:8767/
    ipad_proef_server.py --wifi   also devices on the same wifi, for at most 2 hours

Only start --wifi on the family's own wifi, and stop it right after testing.

Safety:
- Only the files in FILES can be asked for, by their exact address. Nothing else of the project, and
  nothing of the Reken App, is served. The server can't be sent anything and keeps no log of visitors.
- --wifi listens on the address of the wifi card only, never on "all networks" (0.0.0.0): that would
  include a VPN. It refuses as long as the parent hasn't approved the words (woorden.js).
- The page may not connect to anything else (Content-Security-Policy).
"""
import ipaddress
import re
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PORT = 8767
MAX_SECONDS = 2 * 60 * 60
PROEF = Path(__file__).resolve().parent / 'ipad-proef'
APP = PROEF.parent.parent

SCRIPT, STYLE, PAGE = 'text/javascript', 'text/css', 'text/html'
FILES = {
    '/': (PROEF / 'index.html', PAGE),
    '/proef.css': (PROEF / 'proef.css', STYLE),
    '/woorden.js': (PROEF / 'woorden.js', SCRIPT),
    '/oordeel.js': (PROEF / 'oordeel.js', SCRIPT),
    '/proef.js': (PROEF / 'proef.js', SCRIPT),
    '/controle.js': (PROEF / 'controle.js', SCRIPT),
    '/style.css': (APP / 'style.css', STYLE),
    '/js/utils.js': (APP / 'js/utils.js', SCRIPT),
    '/js/speech.js': (APP / 'js/speech.js', SCRIPT),
    '/js/answer-input.js': (APP / 'js/answer-input.js', SCRIPT),
    '/js/screen-fit.js': (APP / 'js/screen-fit.js', SCRIPT),
    '/js/letter-input.js': (APP / 'js/letter-input.js', SCRIPT),
}
CSP = "default-src 'none'; script-src 'self'; style-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'"


def wifi_device(ports):
    """The name of the wifi card ("en0") in the output of `networksetup -listallhardwareports`."""
    found = re.search(r'Hardware Port: (?:Wi-Fi|AirPort)\nDevice: (\w+)', ports)
    return found.group(1) if found else None


def is_home_address(address):
    """Only an ordinary home network address, so never one that is reachable from the internet."""
    try:
        ip = ipaddress.ip_address(address)
    except ValueError:
        return False
    home = ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16')
    return ip.version == 4 and any(ip in ipaddress.ip_network(network) for network in home)


def words_approved(text):
    return re.findall(r'(?m)^const WORDS_APPROVED = (\w+);$', text) == ['true']


def output(*command):
    return subprocess.run(command, capture_output=True, text=True, timeout=10).stdout


def wifi_address():
    if not words_approved((PROEF / 'woorden.js').read_text(encoding='utf-8')):
        sys.exit('Wifi blijft uit: de ouder heeft de woorden nog niet goedgekeurd (WORDS_APPROVED in woorden.js).')
    device = wifi_device(output('/usr/sbin/networksetup', '-listallhardwareports'))
    address = output('/usr/sbin/ipconfig', 'getifaddr', device).strip() if device else ''
    if not is_home_address(address):
        sys.exit('Wifi blijft uit: deze Mac heeft geen gewoon thuisadres op de wifi.')
    return address


class Handler(BaseHTTPRequestHandler):
    timeout = 10  # a connection that says nothing
    hosts = ()

    def do_GET(self):
        if self.headers.get('Host') not in self.hosts:
            return self.answer(403, b'Not here', 'text/plain')
        if self.path not in FILES:
            return self.answer(404, b'Not found', 'text/plain')
        file, kind = FILES[self.path]
        self.answer(200, file.read_bytes(), kind)

    def answer(self, status, body, kind):
        self.send_response(status)
        self.send_header('Content-Type', f'{kind}; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Security-Policy', CSP)
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'no-referrer')
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def main():
    if sys.argv[1:] not in ([], ['--wifi']):
        sys.exit('Gebruik: ipad_proef_server.py [--wifi]')
    addresses = ['127.0.0.1'] + ([wifi_address()] if sys.argv[1:] else [])
    Handler.hosts = {f'{host}:{PORT}' for host in addresses + ['localhost']}
    servers = [ThreadingHTTPServer((address, PORT), Handler) for address in addresses]
    for server in servers:
        threading.Thread(target=server.serve_forever, daemon=True).start()
    print(f'iPad-proef op deze Mac: http://localhost:{PORT}/', flush=True)
    if len(addresses) > 1:
        print(f'Op de iPad, in Safari: http://{addresses[1]}:{PORT}/ (stopt vanzelf na 2 uur)', flush=True)
    stopped = threading.Event()
    stopped.wait(MAX_SECONDS if len(addresses) > 1 else None)


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        pass
