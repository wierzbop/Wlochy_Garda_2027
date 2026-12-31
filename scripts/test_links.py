#!/usr/bin/env python3
"""
Skrypt do automatycznej walidacji linków kempingów z js/data.js.
Sprawdza kody odpowiedzi HTTP oraz szuka fraz błędów (np. 404, 'Strona nie istnieje').
Działa na czystym Pythonie 3 bez instalowania zewnętrznych bibliotek.
"""

import os
import re
import sys
import urllib.request
import urllib.error
import subprocess
import shutil
import ssl

DATA_FILE = os.path.join(os.path.dirname(__file__), '..', 'js', 'data.js')
USER_AGENT = (
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
    'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
)
ERROR_PHRASES = (
    'strona nie istnieje',
    'nie znaleziono strony',
    'przepraszamy, nie znaleziono',
    'brak oferty',
    'błąd 404',
    'page not found',
    '404 not found',
    'pagina non trovata',
    'errore 404',
    'nothing found',
    'oops! that page can’t be found'
)
CORP_PROXY = 'http://proxysg.corp.plusnet:80'
REGION_NAMES = {
    'garda': 'Garda',
    'pisa': 'Piza',
    'venice': 'Wenecja',
    'istria': 'Istria',
    'slowenia_bled': 'Bled (Słowenia)',
    'balaton': 'Balaton (Węgry)',
    'szwajcaria-maggiore': 'Jezioro Maggiore (Szwajcaria)',
    'lazurowe_wybrzeze': 'Lazurowe Wybrzeże',
    'austria_karyntia_jeziora': 'Karyntia (Austria)',
    'bari_apulia': 'Apulia / Bari',
    'wlochy_apulia': 'Apulia (Włochy)'
}

def get_configured_opener():
    """Konfiguruje urllib z obsługą proxy (z env lub firmowego ProxySG) oraz certyfikatów."""
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy') or \
            os.environ.get('HTTP_PROXY') or os.environ.get('http_proxy')
    
    # Jeśli brak w zmiennych środowiskowych, a jesteśmy na maszynie firmowej
    if not proxy and ('corp.plusnet' in os.environ.get('USERDNSDOMAIN', '').lower() or
                      os.path.exists('d:/OneDrive - Grupa Polsat Plus')):
        proxy = CORP_PROXY

    handlers = []
    if proxy:
        handlers.append(urllib.request.ProxyHandler({'http': proxy, 'https': proxy}))

    # Kontekst SSL odporny na inspekcję SSL bramy proxy
    ctx = ssl.create_default_context()
    try:
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
        handlers.append(urllib.request.HTTPSHandler(context=ctx))
    except Exception:
        pass

    return urllib.request.build_opener(*handlers), proxy

OPENER, ACTIVE_PROXY = get_configured_opener()

def extract_sites(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    sites = []
    current_name = None
    current_is_eurocamp = False
    current_region = None

    for line in lines:
        line_clean = line.strip()
        m_reg = re.match(r'^\s*["\']?([a-zA-Z0-9_-]+)["\']?\s*:\s*\{', line)
        if m_reg:
            current_region = m_reg.group(1)

        # Pomijamy zawieszony region Sardynii
        if current_region == 'sardinia':
            continue

        m_euro = re.search(r"isEurocamp:\s*(true|false)", line_clean)
        if m_euro:
            current_is_eurocamp = (m_euro.group(1) == 'true')

        m_name = re.search(r'["\']?name["\']?\s*:\s*["\']([^"\']+)["\']', line_clean)
        if m_name and not line_clean.startswith('//'):
            name = m_name.group(1)
            if not name.startswith('Transfer') and not name.startswith('Powrót'):
                current_name = name

        m_url = re.search(r'["\']?url["\']?\s*:\s*["\']([^"\']+)["\']', line_clean)
        if m_url and current_name:
            if '/sardynia/' not in m_url.group(1):
                sites.append({
                'name': current_name,
                'is_eurocamp': current_is_eurocamp,
                    'url': m_url.group(1),
                    'region': REGION_NAMES.get(current_region, current_region)
            })
            current_name = None
            current_is_eurocamp = False

    return sites

def check_url_curl(url, proxy_url=None):
    """Wykonuje zapytanie przez curl: z autoryzacją Windows SSPI (jeśli proxy) lub bezpośrednio (CI)."""
    curl_bin = shutil.which('curl') or 'curl'
    cmd = [curl_bin, '-k', '-s', '-L', '--compressed', '-m', '15']
    if proxy_url:
        cmd.extend(['--proxy-anyauth', '-U', ':', '-x', proxy_url])
    cmd.extend([
        '-H', 'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        '-H', 'Accept-Language: pl-PL,pl;q=0.9,en-US;q=0.8,en;q=0.7',
        '-H', 'Referer: https://www.google.com/',
        '-H', 'Sec-Ch-Ua: "Not A(Brand";v="99", "Google Chrome";v="124", "Chromium";v="124"',
        '-H', 'Sec-Ch-Ua-Mobile: ?0',
        '-H', 'Sec-Ch-Ua-Platform: "Windows"',
        '-H', 'Upgrade-Insecure-Requests: 1',
        '-A', USER_AGENT,
        '-w', '\n%{http_code}',
        url
    ])
    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=18)
        raw_output = res.stdout.decode('utf-8', errors='replace').strip()
        if not raw_output:
            return False, 0, 'Brak odpowiedzi (pusty bufor sieciowy)', ''

        lines = raw_output.split('\n')
        http_code = int(lines[-1]) if lines and lines[-1].isdigit() else 0
        body = '\n'.join(lines[:-1])
        body_lower = body.lower()

        # Ekstrakcja tytułu strony <title>
        title_match = re.search(r'<title[^>]*>(.*?)</title>', body, re.IGNORECASE | re.DOTALL)
        page_title = title_match.group(1).strip() if title_match else ''
        page_title = re.sub(r'\s+', ' ', page_title)[:60]

        # Detekcja błędu Soft-404 w treści lub w tytule
        title_lower = page_title.lower()
        for phrase in ERROR_PHRASES:
            if phrase in title_lower or phrase in body_lower:
                return False, http_code, f'Soft 404 (wykryto frazę: "{phrase}")', page_title

        if http_code >= 200 and http_code < 400:
            return True, http_code, 'OK (treść i nagłówek poprawne)', page_title
        # Obsługa ochrony WAF/Cloudflare/Titanka blokującej boty chmurowe (serwer online dla ludzi)
        if http_code == 403 and ('403' in page_title or 'forbidden' in page_title.lower() or 'waf' in body_lower or 'cloudflare' in body_lower):
            return True, http_code, 'OK (WAF Bot Shield - serwer aktywny)', page_title
        return False, http_code, f'Błąd serwera HTTP {http_code}', page_title

    except subprocess.TimeoutExpired:
        return False, 0, 'Timeout (serwer nie odpowiedział w 15s)', ''
    except KeyboardInterrupt:
        raise
    except Exception as err:
        return False, 0, f'Błąd cURL: {err}', ''

def check_url(url):
    req = urllib.request.Request(
        url,
        headers={
            'User-Agent': USER_AGENT,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'pl-PL,pl;q=0.9,en-US;q=0.8,en;q=0.7',
            'Referer': 'https://www.google.com/',
        }
    )
    # Jeśli mamy aktywne firmowe proxy ProxySG, używamy od razu autoryzacji domenowej Windows SSPI
    if ACTIVE_PROXY and 'proxysg' in ACTIVE_PROXY:
        return check_url_curl(url, ACTIVE_PROXY)

    try:
        with OPENER.open(req, timeout=14) as response:
            code = response.getcode()
            content_sample = response.read(60000).decode('utf-8', errors='ignore')
            body_lower = content_sample.lower()
            title_match = re.search(r'<title[^>]*>(.*?)</title>', content_sample, re.IGNORECASE | re.DOTALL)
            page_title = title_match.group(1).strip() if title_match else ''
            page_title = re.sub(r'\s+', ' ', page_title)[:60]
            title_lower = page_title.lower()

            for phrase in ERROR_PHRASES:
                if phrase in title_lower or phrase in body_lower:
                    return False, code, f'Soft 404 ("{phrase}")', page_title
            return True, code, 'OK (treść i nagłówek poprawne)', page_title
    except urllib.error.HTTPError as e:
        if e.code == 407 and ACTIVE_PROXY:
            return check_url_curl(url, ACTIVE_PROXY)
        return check_url_curl(url)
    except urllib.error.URLError as e:
        return check_url_curl(url)
    except Exception as e:
        return check_url_curl(url)

def main():
    sites = extract_sites(DATA_FILE)
    if ACTIVE_PROXY:
        print(f"🌐 Używane proxy: {ACTIVE_PROXY}")
    
    print(f"\n🔍 Pełna weryfikacja {len(sites)} linków rezerwacji (Ctrl+C = przerwij)...\n" + "=" * 80)
    
    failures = 0
    checked = 0
    try:
        for idx, s in enumerate(sites, 1):
            tag = "[Eurocamp]" if s['is_eurocamp'] else "[Direct]  "
            print(f"{idx:2d}. {tag} {s['name']:<33} ... ", end="", flush=True)
            ok, code, msg, title = check_url(s['url'])
            checked += 1
            region_str = f" [Region: {s['region']}]" if s.get('region') else ""
            title_str = f" [Title: {title}]" if title else ""
            if ok:
                print(f"✅ {code} {msg}{region_str}{title_str}")
            else:
                print(f"❌ {code} {msg}{region_str}{title_str}\n    🔗 {s['url']}")
                failures += 1
    except KeyboardInterrupt:
        print("\n\n⚠️ Przerwano testowanie przez użytkownika (Ctrl+C).")
        print(f"Przetestowano {checked}/{len(sites)} linków przed zatrzymaniem.")
        sys.exit(130)

    print("=" * 80)
    print(f"🏁 Wynik końcowy: {len(sites) - failures}/{len(sites)} linków działa bezbłędnie.")
    sys.exit(1 if failures > 0 else 0)

if __name__ == '__main__':
    main()