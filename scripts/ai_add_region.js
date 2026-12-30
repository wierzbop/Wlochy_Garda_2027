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

const args = process.argv.slice(2);
const queryArg = args.find(a => !a.startsWith('--'));
const keyFlag = args.find(a => a.startsWith('--key='));
const apiKey = (keyFlag ? keyFlag.split('=')[1] : null) || process.env.GEMINI_API_KEY;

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
  const model = 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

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

  console.log(`📡 Łączenie z Google AI Studio (model: ${model}) dla: "${regionName}"...`);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    })
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }

  const json = await res.json();
  return JSON.parse(json.candidates[0].content.parts[0].text);
}

generateRegionData(queryArg)
  .then(data => {
    console.log('\n✅ Sukces! Wygenerowano dane dla nowego regionu:\n');
    console.log(JSON.stringify(data, null, 2));
    console.log('\n💡 Możesz skopiować powyższy obiekt do js/data.js.');
  })
  .catch(err => {
    console.error('❌ Błąd generowania:', err.message);
  });