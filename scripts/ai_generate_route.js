#!/usr/bin/env node
/**
 * scripts/ai_generate_route.js
 * Narzędzie do generowania tras, winiet, opłat i porad paliwowych:
 * - Relacje transferowe: Region 1 ➔ Region 2 (np. balaton ➔ istria)
 * - Trasy powrotne: Region ➔ Polska (np. balaton ➔ poland)
 * - Trasy stacjonarne: Piastów ⇄ Region
 *
 * Użycie:
 *   node scripts/ai_generate_route.js "balaton" "istria"
 *   node scripts/ai_generate_route.js "balaton" "istria" --save --key="AIzaSy..."
 *   node scripts/ai_generate_route.js "balaton" --single --save --key="AIzaSy..."
 *   node scripts/ai_generate_route.js --full-matrix
 *   node scripts/ai_generate_route.js --full-matrix --save
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const cleanArgs = args.filter(a => !a.startsWith('--'));
const fromKey = (cleanArgs[0] || '').toLowerCase().trim();
const toKey = (cleanArgs[1] || '').toLowerCase().trim();

const isSingle = args.includes('--single') || !toKey;
const shouldSave = args.includes('--save');
const keyFlag = args.find(a => a.startsWith('--key='));
const apiKey = (keyFlag ? keyFlag.split('=')[1] : null) || process.env.GEMINI_API_KEY;

function getCorporateProxy() {
  const envProxy = process.env.HTTPS_PROXY || process.env.https_proxy ||
                   process.env.HTTP_PROXY || process.env.http_proxy;
  if (envProxy) return envProxy;
  const userDnsDomain = (process.env.USERDNSDOMAIN || '').toLowerCase();
  const isCorp = userDnsDomain.includes('corp.plusnet') || fs.existsSync('d:/OneDrive - Grupa Polsat Plus');
  return isCorp ? 'http://proxysg.corp.plusnet:80' : null;
}

function getRegionCountry(key) {
  if (!key) return 'IT';
  if (key.includes('istria')) return 'HR';
  if (key.includes('bled') || key.includes('slowenia')) return 'SI';
  if (key.includes('balaton')) return 'HU';
  if (key.includes('maggiore') || key.includes('szwajcaria')) return 'CH';
  if (key.includes('lazurowe') || key.includes('francja')) return 'FR';
  if (key.includes('karyntia') || key.includes('austria')) return 'AT';
  return 'IT';
}

function haversineDistanceKm(coords1, coords2) {
  if (!coords1 || !coords2) return 450;
  const [lat1, lon1] = coords1;
  const [lat2, lon2] = coords2;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 1.32);
}

function generateCorridorTransfer(reg1, reg2, s1Key, s2Key) {
  const c1 = getRegionCountry(s1Key);
  const c2 = getRegionCountry(s2Key);
  const r1Name = reg1.shortName || reg1.name || s1Key;
  const r2Name = reg2.shortName || reg2.name || s2Key;
  const dist = haversineDistanceKm(reg1.mapCenter, reg2.mapCenter);
  const hours = Math.floor(dist / 82);
  const mins = Math.round(((dist % 82) / 82) * 60);

  let tollEur = Math.max(15, Math.round(dist * 0.078));
  let corridorText = '';
  let notes = [];

  if (c1 === 'IT' && c2 === 'IT') {
    corridorText = `${r1Name} ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 zależnie od kierunku) ➔ ${r2Name}. Płatność biletowa na bramkach autostradowych.`;
  } else if ((c1 === 'IT' && c2 === 'FR') || (c1 === 'FR' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ przejście graniczne Ventimiglia ➔ autostrada A10 (Włochy) / A8 la Provençale (Francja) ➔ ${r2Name}. Odcinek z wieloma tunelami i wiaduktami wzdłuż Riwiery.`;
    tollEur += 22;
    notes.push('Bramki autostradowe we Francji i Włoszech');
  } else if ((c1 === 'IT' && c2 === 'CH') || (c1 === 'CH' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ granica Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 ➔ ${r2Name}.`;
    notes.push('Szwajcaria: obowiązkowa winieta autostradowa (40 CHF / ~180 zł)');
  } else if ((c1 === 'IT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ przejście Triest / Fernetti ➔ słoweńska autostrada A1/H4 ➔ ${r2Name}.`;
    notes.push('Słowenia: wymagana e-winieta');
  } else if ((c1 === 'IT' && c2 === 'HR') || (c1 === 'HR' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ tranzyt przez Wenecję Euganejską / Triest ➔ krótki tranzyt przez Słowenię ➔ granica Kaštel/Dragonja ➔ chorwacki Ipsilon Istriano (A9) ➔ ${r2Name}.`;
    notes.push('Chorwacja: bramki Bina-Istra + winieta Słowenia');
  } else if ((c1 === 'HU' && c2 === 'HR') || (c1 === 'HR' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez Zagrzeb ➔ A6 Rijeka ➔ Tunel Učka ➔ ${r2Name}. Płynny tranzyt bez wjazdu do Słowenii!`;
    notes.push('Węgierska e-matrica + chorwackie autostrady A4/A6/A9');
  } else {
    corridorText = `Tranzyt międzynarodowy: ${r1Name} ➔ korytarz autostradowy przez kraje tranzytowe Europy Środkowej ➔ ${r2Name}.`;
  }

  return {
    name: `Transfer Etap 1 ➔ Etap 2: ${r1Name} ➔ ${r2Name}`,
    distanceKm: dist,
    durationHours: `${hours}h ${mins > 0 ? mins + ' min' : ''}`,
    tollEur: tollEur,
    routeDesc: `${corridorText}${notes.length ? ' Wskazówki: ' + notes.join(' · ') : ''}`
  };
}

function formatTransfers(transfersObj) {
  const lines = ['transfers: {'];
  const keys = Object.keys(transfersObj);
  keys.forEach((k, idx) => {
    const item = transfersObj[k];
    const isLast = idx === keys.length - 1;
    const safeKey = /^[a-zA-Z0-9_]+$/.test(k) ? k : JSON.stringify(k);
    lines.push(`    ${safeKey}: {`);
    lines.push(`      name: ${JSON.stringify(item.name)},`);
    lines.push(`      distanceKm: ${item.distanceKm},`);
    lines.push(`      durationHours: ${JSON.stringify(item.durationHours)},`);
    lines.push(`      tollEur: ${item.tollEur},`);
    lines.push(`      routeDesc: ${JSON.stringify(item.routeDesc)}`);
    lines.push(`    }${isLast ? '' : ','}`);
  });
  lines.push('  },');
  return lines.join('\n');
}

if (args.includes('--full-matrix')) {
  const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');
  if (!fs.existsSync(dataJsPath)) {
    console.error('❌ Nie znaleziono pliku js/data.js!');
    process.exit(1);
  }

  const vm = require('vm');
  const content = fs.readFileSync(dataJsPath, 'utf8');
  const sandbox = {};
  vm.runInNewContext(content, sandbox);
  const regionsData = sandbox.REGIONS_DATA || {};
  const transfers = regionsData.transfers || {};

  const REGIONS = [
    'garda', 'pisa', 'venice', 'istria', 'slowenia_bled',
    'balaton', 'szwajcaria-maggiore', 'lazurowe_wybrzeze',
    'austria_karyntia_jeziora', 'bari_apulia'
  ];

  console.log(`\n🚀 GENEROWANIE PEŁNEJ MACIERZY TRAS (100 KOMBINACJI)...`);
  console.log(`--------------------------------------------------------------------------`);

  let existingCount = 0;
  let generatedCount = 0;
  const updatedTransfers = { ...transfers };

  REGIONS.forEach(e1 => {
    REGIONS.forEach(e2 => {
      if (e1 === e2) return;
      const key = `${e1}_to_${e2}`;
      const altKey = `${e1.replace(/-/g, '_')}_to_${e2.replace(/-/g, '_')}`;
      if (transfers[key] || transfers[altKey]) {
        existingCount++;
      } else {
        const reg1 = regionsData[e1] || {};
        const reg2 = regionsData[e2] || {};
        updatedTransfers[key] = generateCorridorTransfer(reg1, reg2, e1, e2);
        generatedCount++;
      }
    });
  });

  console.log(`• Istniejące transfery w js/data.js: ${existingCount}`);
  console.log(`• Nowo wygenerowane transfery: ${generatedCount}`);
  console.log(`• Łączna liczba wpisów: ${Object.keys(updatedTransfers).length}`);

  if (!shouldSave) {
    console.log(`\n💡 Podgląd zakończony pomyślnie.`);
    console.log(`   Aby zapisać wszystkie ${generatedCount} brakujących transferów do js/data.js, uruchom:`);
    console.log(`   node scripts/ai_generate_route.js --full-matrix --save\n`);
    process.exit(0);
  }

  const formattedTransfers = formatTransfers(updatedTransfers);
  const regex = /transfers:\s*\{[\s\S]*?\n\s*\},\s*(?=\n\s*garda:\s*\{)/;
  if (!regex.test(content)) {
    console.error('❌ Nie udało się dopasować sekcji transfers w js/data.js.');
    process.exit(1);
  }

  const newContent = content.replace(regex, formattedTransfers);
  fs.writeFileSync(dataJsPath, newContent, 'utf8');
  console.log(`\n💾 SUKCES! Zapisano pełną macierz (${Object.keys(updatedTransfers).length} relacji) do js/data.js!`);
  process.exit(0);
}

if (args.includes('--matrix') || args.includes('--list')) {
  const REGIONS = [
    'garda', 'pisa', 'venice', 'istria', 'slowenia_bled',
    'balaton', 'szwajcaria-maggiore', 'lazurowe_wybrzeze',
    'austria_karyntia_jeziora', 'bari_apulia'
  ];
  console.log(`\n📊 PEŁNA MACIERZ TRAS (10 Regionów = 100 Kombinacji):`);
  console.log(`--------------------------------------------------------------------------`);
  console.log(`1. TRASY STACJONARNE (1-ETAPOWE: Polska ⇄ Region) - 10 kombinacji:`);
  REGIONS.forEach((r, i) => console.log(`   ${i + 1}. Piastów ⇄ ${r}`));
  console.log(`\n2. TRASY OBJAZDOWE (2-ETAPOWE: Piastów ➔ E1 ➔ E2 ➔ Piastów) - 90 kombinacji:`);
  let count = 0;
  REGIONS.forEach(e1 => {
    REGIONS.forEach(e2 => {
      if (e1 !== e2) {
        count++;
        console.log(`   [${count.toString().padStart(2, ' ')}/90] Piastów ➔ ${e1} ➔ ${e2} ➔ Piastów`);
      }
    });
  });
  console.log(`--------------------------------------------------------------------------`);
  console.log(`Łącznie: 10 + 90 = 100 unikalnych scenariuszy podróży.`);
  process.exit(0);
}

if (!fromKey) {
  console.log(`
🧭 Generator Tras, Winiet i Porad Paliwowych (Gemini Flash / Manual Prompt)
--------------------------------------------------------------------------
Przykłady użycia:
  1. Transfer między regionami (np. Balaton ➔ Istria):
     node scripts/ai_generate_route.js balaton istria

  2. Zapisanie transferu bezpośrednio do js/data.js za pomocą API:
     node scripts/ai_generate_route.js balaton istria --save --key="AIzaSy..."

  3. Wygenerowanie pełnego przewodnika dojazdu dla 1 regionu (Piastów ⇄ Balaton):
     node scripts/ai_generate_route.js balaton --single --save --key="AIzaSy..."

  4. Wyświetlenie listy wszystkich 100 kombinacji w macierzy:
     node scripts/ai_generate_route.js --matrix

  5. Generowanie i zapis pełnej macierzy do js/data.js:
     node scripts/ai_generate_route.js --full-matrix --save
  `);
  process.exit(0);
}

const promptTransfer = `Jesteś ekspertem logistyki samochodowej w Europie Środkowej.
Punkt startowy wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).

Przygotuj dokładny transfer samochodowy z: "${fromKey}" do: "${toKey}".
Zwróć w 100% poprawny JSON bez markdown:
{
  "name": "Transfer Etap 1 ➔ Etap 2: ${fromKey} ➔ ${toKey}",
  "distanceKm": 480,
  "durationHours": "5h 15 min",
  "tollEur": 32,
  "routeDesc": "Dokładny opis trasy z numerami autostrad, obwodnic i przejść granicznych.",
  "vignettesDesc": "Lista wymaganych winiet autostradowych i bramek.",
  "fuelTips": "Strategia tankowania: gdzie tankować taniej, których autostrad unikać."
}`;

const promptSingle = `Jesteś ekspertem logistyki samochodowej w Europie Środkowej.
Punkt startowy i końcowy wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).
Cel podróży: "${fromKey}".

Przygotuj kompletny przewodnik trasy (dojazd i powrót) w formacie JSON bez markdown:
{
  "distanceOneWay": 920,
  "distanceRoundtrip": 1840,
  "tollHeader": "🎟️ Winiety i opłaty (dla 1 auta w obie strony)",
  "tollHtml": "<ul style=\\"margin:6px 0 0;padding-left:18px\\"><li><b>Kraj:</b> opis opłat...</li></ul>",
  "timelineHtml": "<div class=\\"route-step\\"><h4>1. Polska...</h4><p>...</p></div>",
  "fuelTipsHtml": "<ul style=\\"margin:6px 0 0;padding-left:18px;line-height:1.55\\"><li><b>Krok 1:</b> ...</li></ul>",
  "returnToPoland": {
    "name": "Powrót do Polski: ${fromKey} ➔ Piastów",
    "distanceKm": 920,
    "durationHours": "9h 30 min",
    "tollEur": 25,
    "routeDesc": "Opis trasy powrotnej do węzła w Piastowie"
  }
}`;

async function queryGemini(prompt) {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-1.5-flash'];
  const proxy = getCorporateProxy();
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
  };

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      let rawResponseText = '';
      if (proxy) {
        const curlRes = spawnSync('curl', [
          '-k', '-s', '-L', '-m', '60',
          '-X', 'POST',
          '-H', 'Content-Type: application/json',
          '--data-binary', '@-',
          '--proxy-anyauth', '-U', ':',
          '-x', proxy,
          url
        ], { input: JSON.stringify(payload), encoding: 'utf8' });
        if (curlRes.status !== 0) throw new Error(curlRes.stderr || 'błąd cURL');
        rawResponseText = curlRes.stdout;
      } else {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
        rawResponseText = await res.text();
      }

      const json = JSON.parse(rawResponseText);
      if (json.error) throw new Error(json.error.message);
      return JSON.parse(json.candidates[0].content.parts[0].text);
    } catch (e) {
      console.warn(`⚠️ Błąd dla modelu ${model}: ${e.message}`);
    }
  }
  throw new Error('Nie udało się pobrać trasy przez API.');
}

async function main() {
  const prompt = isSingle ? promptSingle : promptTransfer;

  if (!apiKey) {
    console.log('\n📋 Nie podano klucza API (--key="..."). Oto gotowy prompt do wklejenia w ChatGPT / Gemini Web:\n');
    console.log('='.repeat(80));
    console.log(prompt);
    console.log('='.repeat(80));
    console.log('\n💡 Po uzyskaniu odpowiedzi JSON możesz wkleić ją do js/data.js w sekcji "transfers" lub w danym regionie.');
    return;
  }

  console.log(`📡 Analizowanie trasy: ${fromKey} ${isSingle ? '⇄ Piastów (stacjonarna)' : '➔ ' + toKey}...`);
  const result = await queryGemini(prompt);

  console.log('\n✅ Wygenerowano dane trasy:');
  console.log(JSON.stringify(result, null, 2));

  if (!shouldSave) {
    console.log('\n💡 Dodaj flagę --save, aby automatycznie zapisać ten transfer do pliku js/data.js.');
    return;
  }

  const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');
  if (!fs.existsSync(dataJsPath)) {
    console.error('❌ Nie znaleziono pliku js/data.js!');
    return;
  }

  let content = fs.readFileSync(dataJsPath, 'utf8');

  if (!isSingle) {
    const transferKey = `${fromKey}_to_${toKey}`;
    // Dopisanie do transfers: { ... }
    const match = content.match(/transfers:\s*\{/);
    if (match) {
      const insertPos = match.index + match[0].length;
      const snippet = `\n    ${JSON.stringify(transferKey)}: ${JSON.stringify(result, null, 4).replace(/\n/g, '\n    ')},`;
      content = content.slice(0, insertPos) + snippet + content.slice(insertPos);
      fs.writeFileSync(dataJsPath, content, 'utf8');
      console.log(`💾 Zapisano pomyślnie transfer '${transferKey}' do js/data.js w obiekcie transfers!`);
    } else {
      console.warn('⚠️ Nie znaleziono sekcji "transfers" w js/data.js.');
    }
  } else {
    console.log(`ℹ️ Dla trasy 1-etapowej (${fromKey}) skopiuj powyższe pola timelineHtml / tollHtml do definicji regionu w js/data.js.`);
  }
}

main().catch(err => console.error('❌ Błąd:', err.message));