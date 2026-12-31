#!/usr/bin/env bash
# Skrypt sprawdzający linki z data.js za pomocą cURL w Git Bash

DATA_FILE="$(dirname "$0")/../js/data.js"
USER_AGENT="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"

# Wykrywanie firmowego proxy jeśli nie jest ustawione w środowisku
PROXY_URL="${HTTPS_PROXY:-${https_proxy:-${HTTP_PROXY:-$http_proxy}}}"
if [ -z "$PROXY_URL" ] && [[ "$PWD" == *"OneDrive - Grupa Polsat Plus"* ]]; then
  PROXY_URL="http://proxysg.corp.plusnet:80"
fi

# Obsługa przerwania Ctrl+C
trap 'echo -e "\n\n⚠️ Przerwano skrypt (Ctrl+C)."; exit 130' INT

if [ ! -f "$DATA_FILE" ]; then
  echo "Błąd: Brak pliku $DATA_FILE"
  exit 1
fi

[ -n "$PROXY_URL" ] && echo "🌐 Używane proxy: $PROXY_URL"

echo "🔍 Rozpoczynam test cURL dla linków z js/data.js (Ctrl+C = przerwij)..."
echo "=========================================================================="

FAILURES=0

# Wycinamy zawieszony blok Sardynii z pliku data.js (sprawdzamy Gardę, Pizę, Wenecję i Istrię)
awk '/sardinia: \{/{skip=1} /^[ ]*(venice|istria): \{/{skip=0} !skip' "$DATA_FILE" | \
grep -E "url: 'https?://" | grep -v "/sardynia/" | sed -E "s/.*url: '([^']+)'.*/\1/" | while read -r URL; do
  [ -z "$URL" ] && continue

  # Pobieramy nagłówki i treść z autoryzacją kontem domenowym SSPI (-U :)
  if [ -n "$PROXY_URL" ]; then
    RESP=$(curl -k -s -L --compressed -m 15 --proxy-anyauth -U : -x "$PROXY_URL" -H "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" -H "Accept-Language: pl-PL,pl;q=0.9,en;q=0.8" -H "Referer: https://www.google.com/" -A "$USER_AGENT" -w "\n%{http_code}" "$URL")
  else
    RESP=$(curl -k -s -L --compressed -m 15 -H "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" -H "Accept-Language: pl-PL,pl;q=0.9,en;q=0.8" -H "Referer: https://www.google.com/" -A "$USER_AGENT" -w "\n%{http_code}" "$URL")
  fi

  HTTP_CODE=$(echo "$RESP" | tail -n 1)
  BODY_SAMPLE=$(echo "$RESP" | tr '[:upper:]' '[:lower:]')
  PAGE_TITLE=$(echo "$RESP" | grep -io '<title[^>]*>[^<]*' | head -n 1 | sed 's/<[^>]*>//g' | xargs)

  if [ "$HTTP_CODE" -ge 200 ] && [ "$HTTP_CODE" -lt 400 ]; then
    if echo "$BODY_SAMPLE" | grep -Eiq "strona nie istnieje|page not found|nie znaleziono|pagina non trovata|błąd 404"; then
      echo -e "❌ [SOFT 404] $URL (Tytuł: $PAGE_TITLE)"
      FAILURES=$((FAILURES + 1))
    else
      echo -e "✅ [HTTP $HTTP_CODE] $URL (Tytuł: $PAGE_TITLE)"
    fi
  else
    echo -e "❌ [HTTP $HTTP_CODE] $URL"
    FAILURES=$((FAILURES + 1))
  fi
done

echo "=========================================================================="
echo "Zakończono weryfikację."
exit $FAILURES