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
const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const queryArg = args.find(a => !a.startsWith('--'));
const keyFlag = args.find(a => a.startsWith('--key='));
const apiKey = (keyFlag ? keyFlag.split('=')[1] : null) || process.env.GEMINI_API_KEY;
const shouldSave = args.includes('--save');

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

if (!apiKey) {
  console.error('❌ Błąd: Brak klucza API. Podaj klucz przez --key="AIzaSy..." lub zmienną środowiskową GEMINI_API_KEY.');
  console.error('Darmowy klucz uzyskasz w 60 sekund na: https://aistudio.google.com/');
  process.exit(1);
}

async function generateRegionData(regionName) {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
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
          '-k', '-s', '-L', '-m', '35',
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

generateRegionData(queryArg)
  .then(data => {
    console.log('\n✅ Sukces! Wygenerowano dane dla nowego regionu:\n');
    console.log(`Region: ${data.name} (Klucz: ${data.key})`);
    console.log(`Liczba kempingów: ${data.sites?.length || 0}`);

    if (!shouldSave) {
      console.log(JSON.stringify(data, null, 2));
      console.log('\n💡 Aby zapisać ten region jako oficjalną podstronę, uruchom komendę z flagą --save:');
      console.log(`   node scripts/ai_add_region.js "${queryArg}" --save --key="..."`);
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

    // 1. Dopisanie do js/data.js
    if (fs.existsSync(dataJsPath)) {
      let content = fs.readFileSync(dataJsPath, 'utf8');
      if (!content.includes(`"${data.key}":`) && !content.includes(`${data.key}:`)) {
        const regPayload = `  ${data.key}: ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')},\n};`;
        content = content.replace(/\n\s*\}\s*;\s*$/, `,\n${regPayload}`);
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
    <a href="${data.key}.html" class="region-link active">✨ ${data.shortName}</a>
    <a href="../katalog_regionow.html" class="region-link" style="margin-left:auto;background:#7c3aed;border-color:#9333ea">📚 Baza Regionów</a>
    <a href="../rezerwacje.html" class="region-link" style="background:#1b6340;border-color:#2e9160">📋 Moje Rezerwacje</a>
  </div>

  <div id="trip-plan-container"></div>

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
        <aside><div id="cards"></div></aside>
        <div id="map"></div>
      </div>
    </div>
  </main>
  <script src="../js/data.js"></script>
  <script src="../js/app.js"></script>
</body>
</html>`;

    fs.writeFileSync(targetHtmlPath, htmlTemplate, 'utf8');
    console.log(`📄 Utworzono nową podstronę HTML: regions/${data.key}.html`);
    console.log(`🎉 Zakończono! Nowy region jest gotowy do commita.`);
  })
  .catch(err => {
    console.error('❌ Błąd generowania:', err.message);
  });