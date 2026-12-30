/**
 * js/ai_service.js
 * Niezależny moduł integracji z darmowym modelem Gemini Flash (Google AI Studio).
 * Odpowiada za generowanie nowych regionów, tras i kempingów w ustrukturyzowanym formacie JSON.
 * Nie wpływa negatywnie na działanie pozostałych modułów aplikacji (app.js, data.js).
 */

const AiService = (function () {
  const GEMINI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
  const STORAGE_KEY_CUSTOM_REGIONS = 'ai_custom_regions';

  // Schemat promptu wymuszający ścisły format danych zgodny z data.js
  function buildPrompt(regionQuery) {
    return `Jesteś ekspertem logistyki wypraw samochodowych i turystyki kempingowej w Europie.
Punkt startowy całej wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).
Baza 1. etapu: Jezioro Garda (Włochy, Peschiera del Garda).
Użytkownik planuje 2. etap podróży w regionie: "${regionQuery}".

Wygeneruj dane w ŚCIŚLE POPRAWNYM formacie JSON (bez bloków markdown, czysty JSON) z następującymi polami:
{
  "key": "unikalny_identyfikator_np_bled_slovenia",
  "name": "Pełna nazwa regionu (np. Słowenia · Jezioro Bled i Alpy Julijskie)",
  "shortName": "Krótka nazwa (np. Bled (Słowenia))",
  "routeTarget": "Punkt docelowy trasy",
  "distanceOneWay": 1050,
  "distanceRoundtrip": 2100,
  "mapCenter": [46.36, 14.09],
  "mapZoom": 11,
  "tollLoopEstimate": "ok. 280 – 330 zł",
  "transferFromGarda": {
    "distanceKm": 390,
    "durationHours": "4h 15 min",
    "tollEur": 32,
    "routeDesc": "Peschiera del Garda ➔ A4 Wenecja ➔ Triest ➔ Słowenia A1 ➔ Jezioro Bled"
  },
  "returnToPoland": {
    "distanceKm": 1050,
    "durationHours": "11h 15 min",
    "tollEur": 28,
    "routeDesc": "Bled ➔ Austria A2 (Villach ➔ Graz ➔ Wiedeń) ➔ Czechy ➔ Polska A1 Gorzyczki ➔ A2 Piastów"
  },
  "sites": [
    {
      "name": "Nazwa kempingu",
      "city": "Miejscowość",
      "lat": 46.3615,
      "lon": 14.0812,
      "minEur": 110,
      "maxEur": 160,
      "unit": "Mobile Home Family (2 sypialnie)",
      "tag": "Wyróżnik kempingu",
      "verdict": "Krótki werdykt i zalety",
      "url": "https://oficjalna-strona-lub-eurocamp.com"
    }
  ]
}`;
  }

  async function generateRegion(apiKey, regionQuery, onLog) {
    if (!apiKey) {
      throw new Error('Wymagany jest bezpłatny klucz API Gemini z Google AI Studio.');
    }
    if (!regionQuery || regionQuery.trim().length < 3) {
      throw new Error('Wpisz poprawną nazwę regionu (min. 3 znaki).');
    }

    if (typeof onLog === 'function') {
      onLog('Budowanie promptu i schematu JSON dla logistyki (baza: Piastów / Garda)...');
    }

    const payload = {
      contents: [
        {
          parts: [{ text: buildPrompt(regionQuery) }]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    };

    let lastError = null;
    let data = null;

    for (const model of GEMINI_MODELS) {
      if (typeof onLog === 'function') {
        onLog(`Wysyłanie zapytania POST do Google Generative Language API (model: ${model})...`);
      }
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (typeof onLog === 'function') {
          onLog(`Otrzymano odpowiedź sieciową HTTP ${res.status} od Google AI Studio.`);
        }
        if (!res.ok) {
          if (res.status === 429) {
            throw new Error('Limit zapytań lub Spending Cap wyczerpany (kod 429). Jeśli projekt miał podpiętą kartę ze spending cap = 0, wejdź na https://aistudio.google.com/app/apikey i utwórz klucz wybierając opcję "Create API key in NEW project" (czysty projekt darmowy bez billing account).');
          }
          const errText = await res.text();
          throw new Error(`Błąd API Gemini (${res.status} model ${model}): ${errText}`);
        }
        if (typeof onLog === 'function') {
          onLog('Odpowiedź poprawna. Dekodowanie strumienia danych...');
        }
        data = await res.json();
        break;
      } catch (err) {
        lastError = err;
        if (typeof onLog === 'function') {
          onLog(`Ostrzeżenie dla modelu ${model}: ${err.message}. Sprawdzam kolejny model...`);
        }
      }
    }

    if (!data) {
      throw lastError || new Error('Nie udało się połączyć z API Gemini.');
    }

    if (typeof onLog === 'function') {
      onLog('Ekstrakcja i walidacja wygenerowanego obiektu JSON Schema...');
    }
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Otrzymano pustą odpowiedź od modelu AI.');
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
      if (typeof onLog === 'function') {
        onLog(`Struktura JSON poprawna! Zidentyfikowano ${parsed.sites?.length || 0} kempingów i kalkulację trasy.`);
      }
    } catch (e) {
      throw new Error('Nie udało się sparsować odpowiedzi JSON z modelu Gemini.');
    }

    return parsed;
  }

  function getCustomRegions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CUSTOM_REGIONS);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCustomRegion(regionData) {
    if (!regionData || !regionData.key) return;
    const existing = getCustomRegions();
    existing[regionData.key] = regionData;
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_REGIONS, JSON.stringify(existing));
    } catch (e) {
      console.warn('Nie udało się zapisać regionu AI do localStorage:', e);
    }
  }

  // Mock demonstracyjny gdy użytkownik testuje bez podawania klucza API
  function getMockRegion(regionQuery) {
    return {
      key: 'custom_mock_region',
      name: `${regionQuery} (Symulacja Demo)`,
      shortName: regionQuery.split(' ')[0] || 'Region Demo',
      distanceOneWay: 1180,
      distanceRoundtrip: 2360,
      mapCenter: [46.36, 14.09],
      mapZoom: 11,
      transferFromGarda: {
        distanceKm: 380,
        durationHours: '4h 10 min',
        tollEur: 32,
        routeDesc: 'Peschiera del Garda ➔ A4 Wenecja ➔ Triest ➔ Winieta Słowenia ➔ Cel podróży'
      },
      returnToPoland: {
        distanceKm: 1120,
        durationHours: '11h 40 min',
        tollEur: 28,
        routeDesc: 'Powrót przez Austrię (A2 Graz/Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów'
      },
      sites: [
        {
          name: `Camping Resort ${regionQuery}`,
          city: 'Centrum regionu',
          lat: 46.3615,
          lon: 14.0812,
          minEur: 115,
          maxEur: 165,
          unit: 'Mobile Home Comfort (2 sypialnie)',
          tag: 'Basen · Przyroda · Blisko jeziora',
          verdict: 'Wysoki standard wypoczynku · Malownicze krajobrazy · Szybki dojazd',
          url: 'https://www.eurocamp.pl/'
        }
      ]
    };
  }

  return {
    generateRegion,
    saveCustomRegion,
    getCustomRegions,
    getMockRegion
  };
})();