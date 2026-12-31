#!/usr/bin/env node
/**
 * scripts/ai_add_region.js
 * Asystent CLI: Generuje nowy region z kempingami za pomocą darmowego modelu Gemini Flash.
 *
 * Użycie:
 *   GEMINI_API_KEY="AIzaSy..." node scripts/ai_add_region.js "Słowenia Jezioro Bled"
 *   lub:
 *   node scripts/ai_add_region.js "Austria Karyntia jeziora" --key="AIzaSy..."
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const queryArg = args.find(a => !a.startsWith('--'));
const keyFlag = args.find(a => a.startsWith('--key='));
let apiKey = (keyFlag ? keyFlag.slice('--key='.length).replace(/^["']|["']$/g, '') : null) || process.env.GEMINI_API_KEY;
const shouldSave = args.includes('--save');

function promptApiKey(message = '🔑 Podaj klucz Gemini API (z https://aistudio.google.com/app/apikey): ') {
  return new Promise(resolve => {
    process.stdout.write(message);
    const stdin = process.stdin;

    if (!stdin.isTTY) {
      const rl = readline.createInterface({ input: stdin, output: process.stdout });
      rl.question('', answer => {
        rl.close();
        resolve((answer || '').trim().replace(/^["']|["']$/g, ''));
      });
      return;
    }

    const wasRaw = stdin.isRaw;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');

    let input = '';
    const onData = chunk => {
      const str = String(chunk);
      for (const ch of str) {
        if (ch === '\n' || ch === '\r' || ch === '\u0004') {
          cleanup();
          process.stdout.write('\n');
          resolve(input.trim().replace(/^["']|["']$/g, ''));
          return;
        } else if (ch === '\u0003') {
          cleanup();
          process.stdout.write('\n');
          process.exit(130);
        } else if (ch === '\u007f' || ch === '\b') {
          if (input.length > 0) {
            input = input.slice(0, -1);
            process.stdout.write('\b \b');
          }
        } else if (ch >= ' ') {
          input += ch;
          process.stdout.write('*');
        }
      }
    };
    function cleanup() {
      stdin.removeListener('data', onData);
      try { stdin.setRawMode(Boolean(wasRaw)); } catch (e) {}
      stdin.pause();
    }
    stdin.on('data', onData);
  });
}

function getCorporateProxy() {
  const envProxy = process.env.HTTPS_PROXY || process.env.https_proxy ||
                   process.env.HTTP_PROXY || process.env.http_proxy;
  if (envProxy) return envProxy;
  const userDnsDomain = (process.env.USERDNSDOMAIN || '').toLowerCase();
  const isCorp = userDnsDomain.includes('corp.plusnet') || fs.existsSync('d:/OneDrive - Grupa Polsat Plus');
  return isCorp ? 'http://proxysg.corp.plusnet:80' : null;
}

if (!queryArg) {
  console.log(`
🤖 Asystent Dodawania Regionów AI (Gemini Flash 0 zł)
---------------------------------------------------
Sposób użycia:
  node scripts/ai_add_region.js "Nazwa Regionu" --key="TWÓJ_DARMOWY_KLUCZ"

Przykład:
  node scripts/ai_add_region.js "Słowenia Jezioro Bled i Alpy" --key="AIzaSy..."
  `);
  process.exit(0);
}

async function generateRegionData(regionName) {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-1.5-flash'];
  const proxy = getCorporateProxy();

  const prompt = `Jesteś ekspertem logistyki wypraw samochodowych i turystyki kempingowej w Europie.
Punkt startowy wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).
Baza 1. etapu: Jezioro Garda (Włochy, Peschiera del Garda, 1315 km od Piastowa).
Użytkownik planuje 2. etap podróży w regionie: "${regionName}".

Wygeneruj w 100% poprawny kod JSON pasujący do formatu REGIONS_DATA w pliku js/data.js:
{
  "key": "identyfikator_regionu",
  "name": "Pełna nazwa (np. Słowenia · Jezioro Bled i Alpy)",
  "shortName": "Krótka nazwa (np. Bled (Słowenia))",
  "routeTarget": "Opis celu podróży",
  "distanceOneWay": 1050,
  "distanceRoundtrip": 2100,
  "mapCenter": [46.36, 14.09],
  "mapZoom": 11,
  "transferFromGarda": {
    "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ ${regionName}",
    "distanceKm": 390,
    "durationHours": "4h 15 min",
    "tollEur": 32,
    "routeDesc": "Opis autostrad i zjazdów"
  },
  "returnToPoland": {
    "name": "Powrót do Polski: ${regionName} ➔ Piastów",
    "distanceKm": 1050,
    "durationHours": "11h 15 min",
    "tollEur": 28,
    "routeDesc": "Opis drogi powrotnej"
  },
  "sites": [
    {
      "name": "Nazwa kempingu",
      "city": "Miejscowość",
      "lat": 46.3615,
      "lon": 14.0812,
      "desc": "Opis kempingu, basenów i plaż",
      "unit": "Mobile Home Comfort (2 sypialnie)",
      "tag": "Wyróżnik",
      "color": "#096c88",
      "verdict": "Werdykt opłacalności",
      "minEur": 110,
      "maxEur": 160,
      "extras": "Klimatyzacja: w cenie; sprzątanie: własne (0 zł); kaucja: 100 €",
      "url": "https://link-do-rezerwacji.com"
    }
  ]
}`;

  let lastError = null;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
  };

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    console.log(`📡 Łączenie z Google AI Studio (model: ${model}) dla: "${regionName}"...`);
    try {
      let rawResponseText = '';

      if (proxy) {
        const curlArgs = [
          '-k', '-s', '-L', '-m', '60',
          '-X', 'POST',
          '-H', 'Content-Type: application/json',
          '--data-binary', '@-',
          '--proxy-anyauth', '-U', ':',
          '-x', proxy,
          url
        ];
        const curlRes = spawnSync('curl', curlArgs, {
          input: JSON.stringify(payload),
          encoding: 'utf8',
          maxBuffer: 10 * 1024 * 1024
        });
        if (curlRes.status !== 0) {
          throw new Error(`cURL timeout lub błąd sieci (kod ${curlRes.status}): ${curlRes.stderr || 'brak odpowiedzi'}`);
        }
        if (curlRes.error) throw curlRes.error;
        rawResponseText = curlRes.stdout;
      } else {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) {
          const errBody = await res.text();
          throw new Error(`HTTP ${res.status}: ${errBody}`);
        }
        rawResponseText = await res.text();
      }

      const json = JSON.parse(rawResponseText);
      if (json.error) {
        throw new Error(`HTTP ${json.error.code || 'Błąd'}: ${json.error.message}`);
      }
      return JSON.parse(json.candidates[0].content.parts[0].text);
    } catch (err) {
      lastError = err;
      console.warn(`⚠️ Błąd dla modelu ${model}: ${err.message}. Próba kolejnego modelu...`);
    }
  }

  throw lastError || new Error('Nie udało się wygenerować regionu żadnym z dostępnych modeli.');
}

async function main() {
  if (!apiKey) {
    apiKey = await promptApiKey();
  }
  if (!apiKey) {
    console.error('❌ Błąd: Brak klucza API. Operacja anulowana.');
    process.exit(1);
  }
  const data = await generateRegionData(queryArg);
  console.log('\n✅ Sukces! Wygenerowano dane dla nowego regionu:\n');
  console.log(`Region: ${data.name} (Klucz: ${data.key})`);
  console.log(`Liczba kempingów: ${data.sites?.length || 0}`);

  if (!shouldSave) {
    console.log(JSON.stringify(data, null, 2));
    console.log('\n💡 Aby zapisać ten region jako oficjalną podstronę, uruchom komendę z flagą --save:');
    console.log(`   node scripts/ai_add_region.js "${queryArg}" --save`);
    return;
  }

    // Procedura zapisu --save
    const rootDir = path.join(__dirname, '..');
    const dataJsPath = path.join(rootDir, 'js', 'data.js');
    const regionsDir = path.join(rootDir, 'regions');
    if (!fs.existsSync(regionsDir)) {
      fs.mkdirSync(regionsDir, { recursive: true });
    }
    const targetHtmlPath = path.join(regionsDir, `${data.key}.html`);

    // Automatyczne uzupełnienie brakujących właściwości
    if (Array.isArray(data.sites)) {
      data.sites.forEach(s => {
        if (!s.seasonCurve || !Array.isArray(s.seasonCurve)) {
          s.seasonCurve = [70, 100, 125, 190, 240, 85];
        }
        if (!s.penalties || !Array.isArray(s.penalties)) {
          s.penalties = [
            { type: 'bonus', text: 'Sprawdzona lokalizacja kempingowa', pts: 12 },
            { type: 'penalty', text: 'Kaucja zwrotna ok. 100 € przy zameldowaniu', pts: -10 }
          ];
        }
      });
    }

    // 1. Dopisanie do js/data.js
    if (fs.existsSync(dataJsPath)) {
      let content = fs.readFileSync(dataJsPath, 'utf8');
      if (!content.includes(`"${data.key}":`) && !content.includes(`${data.key}:`)) {
        const safeKey = JSON.stringify(data.key);
        const cleaned = content.replace(/,?\s*\}\s*;\s*$/, '');
        content = `${cleaned},\n  ${safeKey}: ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')}\n};\n`;
        fs.writeFileSync(dataJsPath, content, 'utf8');
        console.log(`💾 Zaktualizowano js/data.js o wpis '${data.key}'.`);
      } else {
        console.log(`ℹ️ Wpis '${data.key}' już istnieje w js/data.js.`);
      }
    }

    // 2. Utworzenie podstrony HTML dla nowego regionu
    const htmlTemplate = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏕️</text></svg>">
  <title>${data.name} | Planer Kempingów 2027</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
  <link rel="stylesheet" href="../css/style.css">
</head>
<body data-region="${data.key}">
  <header>
    <h1>🏕️ ${data.name} 2027 · Baza Kempingów</h1>
    <p id="header-subtitle">Koszty dla 1 rodziny (1 domek · 4 os.) · Wyjazd w grupie 2 rodzin (8 os.)</p>
  </header>

  <div class="region-nav">
    <span class="region-label">🌍 Region:</span>
    <a href="../garda_kempingi_2027_1.html" class="region-link">🏞️ Jezioro Garda</a>
    <a href="../pisa.html" class="region-link">🏖️ Piza & Toskania</a>
    <a href="../venice.html" class="region-link">🎭 Wenecja & Riwiera</a>
    <a href="../istria.html" class="region-link">🇭🇷 Istria</a>
    <a href="${data.key}.html" class="region-link active">✨ ${data.shortName || data.name}</a>
    <a href="../katalog_regionow.html" class="region-link" style="margin-left:auto;background:#7c3aed;border-color:#9333ea">📚 Baza Regionów</a>
    <a href="../rezerwacje.html" class="region-link" style="background:#1b6340;border-color:#2e9160">📋 Moje Rezerwacje</a>
  </div>

  <div id="trip-plan-container"></div>

  <div class="control-bar control-bar-single-line">
    <div class="nights-control">
      <label for="nights-input" style="font-size:13.5px;font-weight:600;color:#123c55">📅 Długość pobytu:</label>
      <div style="display:inline-flex;align-items:center;gap:4px">
        <button type="button" id="nights-dec" class="btn btn-secondary" style="padding:4px 9px;font-size:13px;line-height:1">−</button>
        <input type="number" id="nights-input" min="1" max="30" value="7" style="width:48px;padding:5px;text-align:center;font-weight:700;border:1px solid #bacbd5;border-radius:6px;font-size:13.5px">
        <button type="button" id="nights-inc" class="btn btn-secondary" style="padding:4px 9px;font-size:13px;line-height:1">+</button>
      </div>
      <span id="nights-badge" style="font-size:13px;color:#096c88;font-weight:600">7 nocy</span>
      <span id="stay-dates-chip" style="font-size:12px;background:#eef6f9;color:#123c55;border:1px solid #cfdfe7;padding:3px 9px;border-radius:12px;font-weight:600">od sob. 19.06</span>
    </div>
    <div class="tier-control-row">
      <span style="font-size:12.5px;font-weight:700;color:#123c55">⛺ Standard domku:</span>
      <div class="quick-chips" id="tier-chips">
        <button type="button" class="chip-btn" data-tier="classic">Classic</button>
        <button type="button" class="chip-btn active" data-tier="comfort">Comfort ⭐</button>
        <button type="button" class="chip-btn" data-tier="azure">Azure Lounge</button>
        <button type="button" class="chip-btn" data-tier="premium">Premium</button>
      </div>
    </div>
    <div class="control-bar-costs">Koszty dla <b>1 rodziny (1 domek)</b> · Kurs 1 EUR = <b id="current-eur-rate">4,2850 zł</b></div>
  </div>

  <nav class="tabs-nav">
    <button type="button" class="tab-btn active" data-tab="tab-map">🗺️ Mapa i oferty</button>
    <button type="button" class="tab-btn" data-tab="tab-pricing">📊 Tabela porównawcza</button>
    <button type="button" class="tab-btn" data-tab="tab-ranking">🏆 Ranking opłacalności</button>
    <button type="button" class="tab-btn" data-tab="tab-trends">📈 Trendy cen (sezonowość)</button>
    <button type="button" class="tab-btn" data-tab="tab-route">🚗 Trasa z Piastowa</button>
  </nav>

  <main>
    <div id="tab-map" class="tab-view active">
      <div class="layout">
        <aside>
          <div class="notice"><b>Kempingi wygenerowane przez AI:</b> Oferty wygenerowane dla regionu ${data.name}.</div>
          <div class="toolbar">
            <input id="search" aria-label="Filtruj kempingi" placeholder="Szukaj po nazwie lub miejscowości…">
            <button id="reset" class="btn btn-secondary" type="button">Wszystkie</button>
          </div>
          <div id="cards"></div>
        </aside>
        <div id="map"></div>
      </div>
    </div>

    <div id="tab-pricing" class="tab-view">
      <div class="table-container">
        <div class="table-card"><div class="table-wrapper"><table><thead><tr><th>#</th><th>Kemping</th><th>Miejscowość</th><th>Typ domku</th><th>1 noc (1 domek)</th><th id="th-stay1">7 nocy</th><th id="th-stay2">Razem 2 domki</th><th>Opłaty dodatkowe</th></tr></thead><tbody id="pricing-table-body"></tbody></table></div></div>
      </div>
    </div>

    <div id="tab-ranking" class="tab-view">
      <div class="table-container"><div id="ranking-list"></div></div>
    </div>

    <div id="tab-trends" class="tab-view">
      <div class="table-container"><div class="chart-container"><h3 style="margin:0 0 6px;color:#123c55">📈 Zmiana cen domku w sezonie</h3><div id="chart-legend" class="chart-legend"></div><div style="overflow-x:auto"><div id="svg-chart-wrapper" style="min-width:620px"></div></div></div></div>
    </div>

    <div id="tab-route" class="tab-view">
      <div class="table-container">
        <div class="route-calc-box">
          <div class="route-calc-grid">
            <div><h3 style="margin:0;font-size:18px;color:#123c55">Start: Polska · Piastów</h3><span id="route-dest-sub" style="font-size:12.5px;color:#557082"></span></div>
            <div class="eta-result-card"><div id="eta-display-time" class="eta-time-val">Sobota 19.06</div><div id="eta-stay-dates"></div><div id="eta-display-verdict"></div></div>
          </div>
        </div>
        <div class="info-grid">
          <div class="toll-card" style="grid-column:1/-1"><h4 id="route-guide-title">🛣️ Rekomendowana trasa</h4><div id="route-timeline-box" class="route-timeline"></div></div>
          <div class="toll-card"><h4 id="toll-card-header">🎟️ Winiety i opłaty</h4><div id="toll-card-body"></div></div>
          <div class="toll-card"><h4>⛽ Poradnik tankowania</h4><div id="fuel-tips-body"></div></div>
        </div>
      </div>
    </div>
  </main>

  <div id="details-modal" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-header"><div><span id="modal-tag" class="badge"></span><h2 id="modal-title"></h2><div id="modal-city"></div></div><button type="button" id="modal-close">&times;</button></div>
      <div class="modal-body"><p id="modal-desc"></p><div class="modal-pricing-grid"><div class="metric-tile"><span>1 doba</span><strong id="modal-night"></strong></div><div class="metric-tile"><span id="modal-lbl-week1">Koszt 1 domku</span><strong id="modal-week1"></strong></div><div class="metric-tile"><span id="modal-lbl-week2">2 domki</span><strong id="modal-week2"></strong></div><div class="metric-tile"><span>1 osoba</span><strong id="modal-per-person"></strong></div></div><div style="background:#f7fafc;padding:12px;border-radius:10px;margin-top:10px"><p id="modal-extras"></p><p id="modal-linen"></p><p id="modal-deposit"></p></div></div>
      <div class="modal-footer"><button type="button" id="modal-btn-map" class="btn btn-secondary">Pokaż na mapie</button><a id="modal-link" href="#" target="_blank" rel="noopener noreferrer" class="btn">Oferta ↗</a></div>
    </div>
  </div>
  <script src="../js/data.js"></script>
  <script src="../js/routing.js"></script>
  <script src="../js/wizard.js"></script>
  <script src="../js/app.js"></script>
</body>
</html>`;

    fs.writeFileSync(targetHtmlPath, htmlTemplate, 'utf8');
    console.log(`📄 Utworzono nową podstronę HTML: regions/${data.key}.html`);
    console.log(`🎉 Zakończono! Nowy region jest gotowy do commita.`);
}

main().catch(err => console.error('❌ Błąd generowania:', err.message));