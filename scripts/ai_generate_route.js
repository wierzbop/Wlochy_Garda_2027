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
 *   node scripts/ai_generate_route.js --full-matrix --offline --save
 *   node scripts/ai_generate_route.js --full-matrix --save --force
 *   node scripts/ai_generate_route.js --full-matrix --free-fetch --save
 *   node scripts/ai_generate_route.js --full-matrix --save --force
 *   node scripts/ai_generate_route.js --full-matrix --ai-enrich --limit=5
 *   node scripts/ai_generate_route.js --full-matrix --ai-enrich --key="AIzaSy..."
 *   node scripts/ai_generate_route.js --full-matrix --ai-enrich --limit=5 --key="AIzaSy..."
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const readline = require('readline');
const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const cleanArgs = args.filter(a => !a.startsWith('--'));
const fromKey = (cleanArgs[0] || '').toLowerCase().trim();
const toKey = (cleanArgs[1] || '').toLowerCase().trim();

const isSingle = args.includes('--single') || !toKey;
const shouldSave = args.includes('--save');
const isForce = args.includes('--force');
const isOffline = args.includes('--offline');
const isFreeFetch = args.includes('--free-fetch') || args.includes('--osrm');
const isAiEnrich = args.includes('--ai-enrich');
const limitFlag = args.find(a => a.startsWith('--limit='));
const enrichLimit = limitFlag ? parseInt(limitFlag.slice('--limit='.length), 10) : 0;
const keyFlag = args.find(a => a.startsWith('--key='));
let apiKey = (keyFlag ? keyFlag.slice('--key='.length).replace(/^["']|["']$/g, '') : null) || process.env.GEMINI_API_KEY;

function promptApiKey(message = '🔑 Podaj klucz Gemini API (z https://aistudio.google.com/app/apikey): ') {
  return new Promise(resolve => {
    process.stdout.write(message);
    const stdin = process.stdin;

    // Fallback dla środowisk bez interaktywnego TTY (np. potoki/pipe)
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
        } else if (ch === '\u0003') { // Ctrl+C
          cleanup();
          process.stdout.write('\n');
          process.exit(130);
        } else if (ch === '\u007f' || ch === '\b') { // Backspace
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

function loadRegionsData(dataJsPath) {
  if (!fs.existsSync(dataJsPath)) {
    console.error(`❌ Nie znaleziono pliku: ${dataJsPath}`);
    process.exit(1);
  }
  const content = fs.readFileSync(dataJsPath, 'utf8');
  const codeToRun = content.replace(/\bconst\s+REGIONS_DATA\b/, 'var REGIONS_DATA') + '\n; REGIONS_DATA;';
  const sandbox = {};
  let regionsData = {};
  try {
    regionsData = vm.runInNewContext(codeToRun, sandbox) || sandbox.REGIONS_DATA || {};
  } catch (err) {
    console.error('❌ Błąd parsowania js/data.js:', err.message);
    process.exit(1);
  }
  return { content, regionsData };
}

function getRegionCountry(key) {
  if (!key) return 'IT';
  if (key.includes('istria')) return 'HR';
  if (key.includes('bled') || key.includes('slowenia')) return 'SI';
  if (key.includes('balaton')) return 'HU';
  if (key.includes('maggiore') || key.includes('szwajcaria')) return 'CH';
  if (key.includes('lazurowe') || key.includes('francja')) return 'FR';
  if (key.includes('karyntia') || key.includes('austria')) return 'AT';
  if (key.includes('grecja') || key.includes('greece') || key.includes('chalkidiki')) return 'GR';
  if (key.includes('holandia') || key.includes('netherlands') || key.includes('amsterdam')) return 'NL';
  if (key.includes('dania') || key.includes('denmark') || key.includes('jutland')) return 'DK';
  if (key.includes('hiszpania') || key.includes('spain') || key.includes('brava')) return 'ES';
  if (key.includes('niemcy') || key.includes('germany') || key.includes('bawaria')) return 'DE';
  if (key.includes('czechy') || key.includes('czech')) return 'CZ';
  if (key.includes('slowacja') || key.includes('slovakia')) return 'SK';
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

function fetchOsrmRoute(coords1, coords2) {
  if (!coords1 || !coords2) return null;
  const [lat1, lon1] = coords1;
  const [lat2, lon2] = coords2;
  const url = `https://router.project-osrm.org/route/v1/driving/${lon1},${lat1};${lon2},${lat2}?overview=false`;
  const proxy = getCorporateProxy();
  try {
    const curlArgs = ['-k', '-s', '-L', '-m', '8'];
    if (proxy) curlArgs.push('--proxy-anyauth', '-U', ':', '-x', proxy);
    curlArgs.push(url);
    const curlRes = spawnSync('curl', curlArgs, { encoding: 'utf8' });
    if (curlRes.status === 0 && curlRes.stdout) {
      const json = JSON.parse(curlRes.stdout);
      if (json.code === 'Ok' && json.routes && json.routes[0]) {
        const distKm = Math.round(json.routes[0].distance / 1000);
        const durSec = json.routes[0].duration;
        const hours = Math.floor(durSec / 3600);
        const mins = Math.round((durSec % 3600) / 60);
        return { distanceKm: distKm, durationHours: `${hours}h ${mins > 0 ? mins + ' min' : ''}` };
      }
    }
  } catch (e) {}
  return null;
}

function generateCorridorTransfer(reg1, reg2, s1Key, s2Key) {
  const c1 = getRegionCountry(s1Key);
  const c2 = getRegionCountry(s2Key);
  const r1Name = reg1.shortName || reg1.name || s1Key;
  const r2Name = reg2.shortName || reg2.name || s2Key;
  
  let osrmData = isFreeFetch ? fetchOsrmRoute(reg1.mapCenter, reg2.mapCenter) : null;
  const dist = haversineDistanceKm(reg1.mapCenter, reg2.mapCenter);
  const hours = Math.floor(dist / 82);
  const mins = Math.round(((dist % 82) / 82) * 60);

  let tollEur = Math.max(15, Math.round(dist * 0.078));
  let corridorText = '';
  let vignettes = '';
  let fuelTips = '';

  if (c1 === 'IT' && c2 === 'IT') {
    corridorText = `${r1Name} ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ ${r2Name}. Szybki tranzyt po włoskiej sieci autostrad.`;
    vignettes = "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).";
    fuelTips = "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l).";
  } else if ((c1 === 'IT' && c2 === 'FR') || (c1 === 'FR' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ ${r2Name}. Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.`;
    tollEur += 22;
    vignettes = "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).";
    fuelTips = "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę.";
  } else if ((c1 === 'IT' && c2 === 'CH') || (c1 === 'CH' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ ${r2Name}.`;
    vignettes = "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.";
    fuelTips = "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą.";
  } else if ((c1 === 'IT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ ${r2Name}.`;
    vignettes = "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.";
    fuelTips = "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech.";
  } else if ((c1 === 'IT' && c2 === 'HR') || (c1 === 'HR' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ ${r2Name}.`;
    vignettes = "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.";
    fuelTips = "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię.";
  } else if ((c1 === 'HU' && c2 === 'HR') || (c1 === 'HR' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ węgierska autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez obwodnicę Zagrzebia (A3/A1) ➔ A6 Rijeka ➔ Tunel Učka ➔ A9 ➔ ${r2Name}. Trasa w 100% autostradowa bez wjeżdżania do Słowenii!`;
    vignettes = "Węgry: e-matrica M7 (10-dniowa ok. 6 400 HUF). Chorwacja: opłaty na bramkach autostrad A4/A6 oraz Tunelu Učka/A9 (płatność kartą/gotówką w EUR).";
    fuelTips = "Zatankuj na Węgrzech w miastach wzdłuż M7 (Siófok, Nagykanizsa) lub po stronie chorwackiej na stacjach INA/Petrol w cenach regulowanych.";
  } else if ((c1 === 'HU' && c2 === 'SI') || (c1 === 'SI' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ węgierska M7/M70 / granica Tornyiszentmiklós-Pince ➔ słoweńska autostrada A5 (Maribor) i A1 (Lublana) ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica M7. Słowenia: e-winieta tygodniowa (16 €) na evinjeta.dars.si.";
    fuelTips = "Słowenia oferuje bardzo dobre ceny paliw poza autostradą – zjedź w okolicach Mariboru lub Murskiej Soboty.";
  } else if ((c1 === 'AT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'AT')) {
    corridorText = `${r1Name} ➔ austriacka A2 / A11 ➔ Tunel Karawanki (granica AT/SI) ➔ słoweńska A2 ➔ ${r2Name}.`;
    tollEur = 20;
    vignettes = "Austria: e-winieta 10-dniowa (11,50 €). Słowenia: e-winieta (16 €). Dodatkowo płatny przejazd Tunelem Karawanki (ok. 8,20 €).";
    fuelTips = "Taniej zatankujesz po stronie słoweńskiej przed wjazdem do tunelu lub w Austrii na stacji miejskiej w Villach.";
  } else if ((c1 === 'AT' && c2 === 'IT') || (c1 === 'IT' && c2 === 'AT')) {
    corridorText = `${r1Name} ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ ${r2Name}.`;
    vignettes = "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.";
    fuelTips = "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku.";
  } else if ((c1 === 'IT' && c2 === 'HU') || (c1 === 'HU' && c2 === 'IT')) {
    corridorText = `${r1Name} ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ ${r2Name}.`;
    vignettes = "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).";
    fuelTips = "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech.";
  } else if ((c1 === 'HR' && c2 === 'SI') || (c1 === 'SI' && c2 === 'HR')) {
    corridorText = `${r1Name} ➔ chorwacki Ipsilon Istriano A9 ➔ granica Kaštel/Dragonja ➔ słoweńska droga ekspresowa H5/A1 przez Postojną ku obwodnicy Lublany ➔ autostrada A2 ➔ ${r2Name}.`;
    vignettes = "Chorwacja: bramki Bina-Istra na A9 (~5 €). Słowenia: obowiązkowa e-winieta tygodniowa (16 €).";
    fuelTips = "Zarówno w Chorwacji, jak i w Słowenii ceny paliw na stacjach pozamiejskich są urzędowo regulowane – tankuj poza głównymi autostradami.";
  } else if ((c1 === 'HR' && c2 === 'AT') || (c1 === 'AT' && c2 === 'HR')) {
    corridorText = `${r1Name} ➔ Istria A9 ➔ Słowenia H5 Koper ➔ A1 Lublana ➔ Tunel Karawanki (lub autostrada przez Maribor/Graz) ➔ Austria A2 / A11 do Karyntii ➔ ${r2Name}.`;
    vignettes = "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Austria: e-winieta (11,50 €). Tunel Karawanki: ok. 8,20 €.";
    fuelTips = "Przed wjazdem do Austrii zatankuj do pełna w Słowenii lub w Chorwacji na stacji INA / Petrol.";
  } else if ((c1 === 'HR' && c2 === 'CH') || (c1 === 'CH' && c2 === 'HR')) {
    corridorText = `${r1Name} ➔ Słowenia H5 ➔ Włochy autostrada A4 przez Nizinę Padańską (Wenecja ➔ Werona ➔ Mediolan) ➔ przejście graniczne Chiasso / Stabio ➔ Szwajcaria autostrada A2 ➔ ${r2Name}.`;
    vignettes = "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Włochy: bilet autostradowy A4 (~34 €). Szwajcaria: roczna winieta 40 CHF (~180 zł).";
    fuelTips = "Zatankuj w Chorwacji do pełna. We Włoszech unikaj drogich stacji przy A4, a w Szwajcarii tankuj dopiero w razie konieczności poza korytarzem A2.";
  } else if ((c1 === 'HR' && c2 === 'FR') || (c1 === 'FR' && c2 === 'HR')) {
    corridorText = `${r1Name} ➔ Słowenia H5 ➔ Włochy A4 (Wenecja ➔ Brescia) ➔ A21/A7 Genua ➔ autostrada A10 dei Fiori ➔ granica Ventimiglia ➔ Francja autostrada A8 la Provençale ➔ ${r2Name}.`;
    vignettes = "Chorwacja: bramki A9. Słowenia: e-winieta. Włochy: bramki A4 i A10 (~56 €). Francja: bramki péage na A8.";
    fuelTips = "Trasa liczy ponad 700 km. Tankuj w Słowenii, a we Włoszech zjedź na stacje podmiejskie (np. Piacenza, Asti) w trybie samoobsługowym Self.";
  } else if ((c1 === 'SI' && c2 === 'CH') || (c1 === 'CH' && c2 === 'SI')) {
    corridorText = `${r1Name} ➔ autostrada A1/H4 ku granicy z Włochami ➔ autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ zjazd na Como/Chiasso ➔ Szwajcaria A2 ➔ ${r2Name}.`;
    vignettes = "Słowenia: e-winieta. Włochy: bramki A4 (~30 €). Szwajcaria: roczna winieta A2 (40 CHF).";
    fuelTips = "Zatankuj do pełna w Słowenii przed wjazdem do Włoch. Zaoszczędzisz ok. 1,20 zł na litrze względem stacji włoskich i szwajcarskich.";
  } else if ((c1 === 'SI' && c2 === 'FR') || (c1 === 'FR' && c2 === 'SI')) {
    corridorText = `${r1Name} ➔ Słowenia H4/A1 ➔ Włochy A4 przez Nizinę Padańską ➔ A21/A7 Genua ➔ A10 Riwiera Liguryjska ➔ Ventimiglia ➔ Francja A8 Nicea/Cannes/Fréjus ➔ ${r2Name}.`;
    vignettes = "Słowenia: e-winieta. Włochy: autostrady A4/A10. Francja: opłaty biletowe na A8.";
    fuelTips = "Zatankuj przed granicą w Słowenii (Ajdovščina/Nova Gorica). We Francji zjedź z A8 do stacji marketowych (E.Leclerc / Carrefour).";
  } else if ((c1 === 'HU' && c2 === 'AT') || (c1 === 'AT' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Balaton M7 ➔ droga ekspresowa M8/droga 8 w stronę granicy Rábafüzes/Heiligenkreuz ➔ Austria Fürstenfelder Schnellstraße S7 / A2 Süd Autobahn ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica M7. Austria: e-winieta 10-dniowa (11,50 €).";
    fuelTips = "Paliwo na Węgrzech i w austriackich miasteczkach Karyntii (stacje Hofer / Jet w Villach) jest w bardzo zbliżonych, korzystnych cenach.";
  } else if ((c1 === 'HU' && c2 === 'CH') || (c1 === 'CH' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ Chiasso ➔ Szwajcaria A2 ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica M7. Słowenia: e-winieta (16 €). Włochy: bramki A4 (~30 €). Szwajcaria: winieta 40 CHF.";
    fuelTips = "Zatankuj na Węgrzech lub w Słowenii – unikaj zakupu paliwa na włoskich MOP-ach autostradowych i w Szwajcarii.";
  } else if ((c1 === 'HU' && c2 === 'FR') || (c1 === 'FR' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy A4 ➔ Genua A10 dei Fiori ➔ granica Ventimiglia ➔ Francja A8 la Provençale ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica. Słowenia: e-winieta. Włochy: bramki A4/A10. Francja: bramki A8.";
    fuelTips = "Bardzo długa trasa tranzytowa (~1 200 km). Tankuj w Słowenii oraz we Włoszech na stacjach przymarketowych zjeżdżając z A21/A10.";
  } else if ((c1 === 'CH' && c2 === 'FR') || (c1 === 'FR' && c2 === 'CH')) {
    corridorText = `${r1Name} ➔ Szwajcaria A2 ➔ Włochy autostrada A8 / A26 w kierunku Genui ➔ autostrada A10 dei Fiori ➔ Ventimiglia ➔ Francja A8 Nicea / Fréjus ➔ ${r2Name}.`;
    vignettes = "Szwajcaria: roczna winieta A2. Włochy: bramki A26/A10 (~32 €). Francja: bramki péage na A8.";
    fuelTips = "Paliwo najkorzystniej zatankować we Włoszech zjeżdżając z autostrady na stację miejską Self w rejonie Alessandrii.";
  } else if ((c1 === 'CH' && c2 === 'AT') || (c1 === 'AT' && c2 === 'CH')) {
    corridorText = `${r1Name} ➔ Szwajcaria A2 ➔ Włochy A8/A4 (Mediolan ➔ Brescia ➔ Werona ➔ Wenecja) ➔ autostrada A23 Tarvisio ➔ Austria A2 Süd Autobahn (Villach) ➔ ${r2Name}.`;
    vignettes = "Szwajcaria: winieta 40 CHF. Włochy: bramki A4/A23 (~36 €). Austria: e-winieta 10-dniowa (11,50 €).";
    fuelTips = "Zatankuj w Austrii w Villach lub Arnoldstein zjeżdżając 1 km z autostrady A2 (stacje Jet, Hofer Diskont).";
  } else if ((c1 === 'FR' && c2 === 'AT') || (c1 === 'AT' && c2 === 'FR')) {
    corridorText = `${r1Name} ➔ Francja A8 ➔ Ventimiglia ➔ Włochy A10 dei Fiori ➔ A21 Piacenza ➔ Brescia ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 Süd Autobahn ➔ ${r2Name}.`;
    vignettes = "Francja: bramki A8. Włochy: bramki A10/A4/A23 (~62 €). Austria: e-winieta (11,50 €).";
    fuelTips = "Zatankuj w Karyntii w Austrii (Villach/Arnoldstein) tuż przed wjazdem do Włoch – omijaj drogie stacje przy autostradach we Włoszech i Francji.";
  } else if (c1 === 'DE' || c2 === 'DE' || c1 === 'NL' || c2 === 'NL' || c1 === 'DK' || c2 === 'DK') {
    corridorText = `${r1Name} ➔ korytarze autostradowe Europy Północno-Zachodniej (niemieckie Autobahny A1 / A7 / A9 bez opłat dla aut osobowych) ➔ ${r2Name}.`;
    vignettes = "Niemcy/Holandia: bezpłatne autostrady dla aut osobowych. Dania: płatny przejazd mostem Storebælt.";
    fuelTips = "W Niemczech unikaj stacji przy Autobahnach. Tankuj na stacjach 'Autohof' tuż przy zjazdach.";
  } else if (c1 === 'GR' || c2 === 'GR') {
    corridorText = `${r1Name} ➔ korytarz bałkański (Węgry/Serbia/Macedonia lub prom z Ankony/Bari do Igoumenitsy/Patras) ➔ ${r2Name}.`;
    vignettes = "Grecja: bramki autostradowe Egnatia Odos / A1. W przypadku trasy lądowej: winiety/winiety tranzytowe Serbii i Macedonii.";
    fuelTips = "Paliwo w Macedonii Północnej jest najtańsze w regionie – warto zatankować przed wjazdem do Grecji.";
  } else if (c1 === 'ES' || c2 === 'ES') {
    corridorText = `${r1Name} ➔ tranzyt przez południową Francję autostradą A8/A9 ➔ granica La Jonquera ➔ hiszpańska AP-7 ➔ ${r2Name}.`;
    vignettes = "Francja: bramki péage na A8/A9. Hiszpania: większość odcinków AP-7 w Katalonii jest obecnie bezpłatna.";
    fuelTips = "Paliwo w Hiszpanii jest zauważalnie tańsze niż we Francji – zaplanuj tankowanie tuż za granicą w La Jonquera.";
  } else {
    corridorText = `Tranzyt międzynarodowy: ${r1Name} ➔ korytarz autostradowy przez kraje tranzytowe Europy Środkowej ➔ ${r2Name}.`;
    vignettes = "Wymagane winiety autostradowe i bramki zależnie od państw tranzytowych na trasie.";
    fuelTips = "Unikaj stacji autostradowych; wybieraj stacje miejskie i przymarketowe 1-2 km od zjazdu.";
  }

  return {
    name: `Transfer Etap 1 ➔ Etap 2: ${r1Name} ➔ ${r2Name}`,
    distanceKm: (osrmData && osrmData.distanceKm) ? osrmData.distanceKm : dist,
    durationHours: (osrmData && osrmData.durationHours) ? osrmData.durationHours : `${hours}h ${mins > 0 ? mins + ' min' : ''}`,
    tollEur: tollEur,
    routeDesc: corridorText,
    vignettes: vignettes,
    fuelTips: fuelTips
  };
}

function generateReturnToPoland(reg, key) {
  const rName = reg.shortName || reg.name || key;
  const c = getRegionCountry(key);
  const dist = reg.distanceOneWay || 1350;
  const hours = Math.round(dist / 88);

  const returnsMap = {
    garda: {
      dist: 1315,
      tollEur: 45,
      dur: "14h 00 min",
      desc: "Peschiera del Garda ➔ autostrada A4 ➔ węzeł Palmanova ➔ A23 Udine/Tarvisio ➔ Austria A2 Süd Autobahn (Villach ➔ Wiedeń) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Włochy: bramki A4/A23 (~28 €) · Austria: e-winieta 10-dniowa (11,50 €) · Czechy: e-winieta (~48 zł / 270 CZK).",
      fuel: "Zatankuj do pełna przed granicą z Włochami na stacji miejskiej w Villach lub Arnoldstein w Austrii. W Czechach nie tankuj przy autostradzie D1."
    },
    pisa: {
      dist: 1480,
      tollEur: 55,
      dur: "15h 30 min",
      desc: "Piza A11 ➔ Florencja ➔ A1 przez Apeniny (tunel Variante di Valico) ➔ Bolonia ➔ A13 Padwa ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 (Villach ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Włochy: bramki A11/A1/A13/A4/A23 (~44 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Nie tankuj na włoskiej autostradzie. Zatankuj w Karyntii w Austrii (Arnoldstein/Villach) zjeżdżając 1 km z A2."
    },
    venice: {
      dist: 1240,
      tollEur: 38,
      dur: "13h 00 min",
      desc: "Cavallino/Jesolo ➔ zjazd San Donà di Piave na A4 ➔ A23 Tarvisio ➔ Austria A2 (Wiedeń S1) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Włochy: bramki A4/A23 (~18 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Najkrótszy powrót z Włoch. Zatankuj na stacji miejskiej w Villach w Austrii."
    },
    istria: {
      dist: 1240,
      tollEur: 42,
      dur: "13h 30 min",
      desc: "Istria A9 ➔ granica Kaštel/Dragonja ➔ Słowenia H5 Koper ➔ A1 Postojna/Lublana/Maribor ➔ granica Spielfeld ➔ Austria A2 (Graz ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Chorwacja: bramki A9 (~5 €) · Słowenia: e-vinjeta (16 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Zatankuj do pełna w Chorwacji po cenach urzędowo regulowanych (stacje INA, Petrol). W Austrii zjedź na stację miejską w Leibnitz tuż za granicą."
    },
    slowenia_bled: {
      dist: 1020,
      tollEur: 32,
      dur: "10h 45 min",
      desc: "Bled ➔ A2 Jesenice ➔ Tunel Karawanki (granica SI/AT) ➔ Austria A11/A2 (Villach ➔ Wiedeń) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Tunel Karawanki (8,20 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Zatankuj w Słowenii na stacji w Lesce przed wjazdem na autostradę A2."
    },
    balaton: {
      dist: 720,
      tollEur: 32,
      dur: "7h 30 min",
      desc: "Siófok/Zamárdi M7 ➔ Budapeszt obwodnica M0 ➔ Słowacja D1/R1 (Żylina) ➔ granica Zwardoń/Skalité ➔ Polska A1 ➔ A2 Piastów.",
      vig: "Węgry: e-matrica M7 · Słowacja: e-winieta 10-dniowa (12 € / ~52 zł). Najkrótszy powrót z całego planera!",
      fuel: "Zatankuj do pełna na Węgrzech przed wjazdem na M7 – 1 pełny bak wystarczy niemal do Warszawy."
    },
    "szwajcaria-maggiore": {
      dist: 1220,
      tollEur: 45,
      dur: "12h 30 min",
      desc: "Locarno/Bellinzona A2 ➔ Tunel San Gottardo (lub A13 San Bernardino) ➔ Bregenz (Austria) ➔ Niemcy A96/A9 (Monachium ➔ Norymberga) ➔ Czechy D5/D1 (Pilzno ➔ Praga ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Szwajcaria: roczna winieta A2 (40 CHF) · Austria: odcinek tranzytowy A14 · Niemcy: brak opłat dla aut osobowych · Czechy: e-winieta (~48 zł / 270 CZK).",
      fuel: "Zatankuj w Niemczech na stacjach typu 'Autohof' tuż przy zjazdach z autostrad A96/A9. Unikaj drogich stacji w Szwajcarii i na czeskiej D1."
    },
    lazurowe_wybrzeze: {
      dist: 1550,
      tollEur: 82,
      dur: "15h 15 min",
      desc: "Fréjus/Nicea A8 ➔ granica Ventimiglia ➔ Włochy A10 Genua ➔ A26/A4 Mediolan/Brescia ➔ Wenecja ➔ A23 Udine/Tarvisio ➔ Austria A2 (Wiedeń) ➔ Czechy D1 (Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Francja: bramki A8 (~12 €) · Włochy: bramki A10/A4/A23 (~58 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Zatankuj we Francji na stacji przymarketowej w Nicei lub Cannes przed wjazdem na A8. Następne tankowanie zaplanuj w Austrii w Villach/Arnoldstein zjeżdżając z A2."
    },
    austria_karyntia_jeziora: {
      dist: 890,
      tollEur: 24,
      dur: "9h 15 min",
      desc: "Villach/Klagenfurt A2 Süd Autobahn ➔ Graz ➔ Wiedeń obwodnica S1/A5 ➔ Czechy D2/D1 (Brno ➔ Ołomuniec ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów. Jeden z najprostszych i najkrótszych powrotów tranzytowych!",
      vig: "Austria: e-winieta 10-dniowa (11,50 € na asfinag.at) · Czechy: e-winieta 10-dniowa (~48 zł / 270 CZK na edalnice.cz).",
      fuel: "Zatankuj do pełna w Karyntii na stacji miejskiej w Villach lub Klagenfurcie (Jet, Hofer). W Czechach przejedź bez tankowania aż do polskiego MOP Gorzyczki na A1."
    },
    bari_apulia: {
      dist: 1840,
      tollEur: 72,
      dur: "18h 30 min",
      desc: "Bari autostrada A14 Autostrada Adriatica na północ (Foggia ➔ Pescara ➔ Ankona ➔ Rimini ➔ Bolonia) ➔ A13 Padwa ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 (Villach ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Włochy: bramki autostradowe A14/A13/A4/A23 (~62 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Tankuj w miastach wzdłuż A14 (zjazdy na stacje miejskie Conad / Eni Self). Rekomendowany nocleg tranzytowy w połowie trasy w rejonie Rimini/Cesenatico."
    },
    wlochy_apulia: {
      dist: 1880,
      tollEur: 74,
      dur: "19h 00 min",
      desc: "Brindisi/Monopoli droga ekspresowa SS379/SS16 ➔ Bari ➔ autostrada A14 Adriatica na północ ➔ Bolonia ➔ A13 Padwa ➔ A23 Tarvisio ➔ Austria A2 ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vig: "Włochy: bramki A14/A13/A4/A23 (~64 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuel: "Tankuj wyłącznie poza autostradą w trybie samoobsługowym Self. Warto zaplanować nocleg tranzytowy w rejonie środkowego Adriatyku."
    }
  };

  const cleanKey = key.replace(/-/g, '_');
  const base = returnsMap[key] || returnsMap[cleanKey] || {
    dist,
    tollEur: Math.round(dist * 0.028),
    dur: `ok. ${hours}h`,
    desc: `${rName} ➔ optymalny korytarz autostradowy przez kraje tranzytowe w kierunku granicy w Gorzyczkach ➔ autostrada A1 i A2 do Piastowa.`,
    vig: "Wymagane winiety państw tranzytowych na trasie.",
    fuel: "Unikaj stacji bezpośrednio przy autostradach."
  };

  return {
    name: `Powrót do Polski: ${rName} ➔ Piastów`,
    distanceKm: base.dist,
    durationHours: base.dur,
    tollEur: base.tollEur,
    routeDesc: base.desc,
    vignettes: base.vig,
    fuelTips: base.fuel
  };
}

function getPromptTransfer(fKey, tKey) {
  return `Jesteś ekspertem logistyki samochodowej w Europie Środkowej.
Punkt startowy wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).

Przygotuj dokładny transfer samochodowy z: "${fKey}" do: "${tKey}".
Zwróć w 100% poprawny JSON bez markdown:
{
  "name": "Transfer Etap 1 ➔ Etap 2: ${fKey} ➔ ${tKey}",
  "distanceKm": 480,
  "durationHours": "5h 15 min",
  "tollEur": 32,
  "routeDesc": "Dokładny opis trasy z numerami autostrad, obwodnic i przejść granicznych.",
  "vignettesDesc": "Lista wymaganych winiet autostradowych i bramek.",
  "fuelTips": "Strategia tankowania: gdzie tankować taniej, których autostrad unikać."
}`;
}

function getPromptSingle(fKey) {
  return `Jesteś ekspertem logistyki samochodowej w Europie Środkowej.
Punkt startowy i końcowy wyprawy: Piastów / Pruszków (Polska, węzeł A2/S2/A1).
Cel podróży: "${fKey}".

Przygotuj kompletny przewodnik trasy (dojazd i powrót) w formacie JSON bez markdown:
{
  "distanceOneWay": 920,
  "distanceRoundtrip": 1840,
  "tollHeader": "🎟️ Winiety i opłaty (dla 1 auta w obie strony)",
  "tollHtml": "<ul style=\\"margin:6px 0 0;padding-left:18px\\"><li><b>Kraj:</b> opis opłat...</li></ul>",
  "timelineHtml": "<div class=\\"route-step\\"><h4>1. Polska...</h4><p>...</p></div>",
  "fuelTipsHtml": "<ul style=\\"margin:6px 0 0;padding-left:18px;line-height:1.55\\"><li><b>Krok 1:</b> ...</li></ul>",
  "returnToPoland": {
    "name": "Powrót do Polski: ${fKey} ➔ Piastów",
    "distanceKm": 920,
    "durationHours": "9h 30 min",
    "tollEur": 25,
    "routeDesc": "Opis trasy powrotnej do węzła w Piastowie"
  }
}`;
}

async function waitCountdown(seconds, message = '⏳ Oczekiwanie') {
  for (let s = seconds; s > 0; s--) {
    process.stdout.write(`\r   ${message} (${s}s)... `);
    await new Promise(r => setTimeout(r, 1000));
  }
  process.stdout.write('\r' + ' '.repeat(80) + '\r');
}

async function queryGemini(prompt, maxRetries = 3) {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-1.5-flash'];
  const proxy = getCorporateProxy();
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
  };
  const backoffDelays = [15, 30, 45];

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    let lastError = null;

    for (let mIdx = 0; mIdx < models.length; mIdx++) {
      const model = models[mIdx];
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
        if (json.error) {
          const errMsg = json.error.message || '';
          if (errMsg.includes('API key not valid') || errMsg.includes('API_KEY_INVALID')) {
            const authErr = new Error('API_KEY_INVALID');
            authErr.isAuthError = true;
            throw authErr;
          }
          if (errMsg.includes('spending cap') || errMsg.includes('exceeded its monthly spending cap')) {
            const capErr = new Error('SPENDING_CAP_EXCEEDED');
            capErr.isCapError = true;
            throw capErr;
          }
          throw new Error(errMsg);
        }
        if (!json.candidates || !json.candidates[0] || !json.candidates[0].content) {
          throw new Error('Pusta odpowiedź z API');
        }
        const parsed = JSON.parse(json.candidates[0].content.parts[0].text);
        return { data: parsed, model };
      } catch (e) {
        lastError = e;
        if (e.isAuthError) throw e;
        const brief = e.message.replace(/\s+/g, ' ').slice(0, 75);
        if (mIdx < models.length - 1) {
          console.log(`   ℹ️ Model ${model} chwilowo zajęty (${brief}). Przełączam na ${models[mIdx + 1]}...`);
        } else {
          console.log(`   ℹ️ Model ${model} chwilowo zajęty (${brief}).`);
        }
      }
    }

    if (attempt < maxRetries) {
      const waitSec = backoffDelays[attempt - 1] || 20;
      console.log(`   ⚠️ Wszystkie modele chwilowo przeciążone.`);
      await waitCountdown(waitSec, `⏳ Ponawianie zapytania (próba ${attempt + 1}/${maxRetries}) za`);
    } else {
      throw lastError || new Error('Wszystkie modele i próby ponowienia zawiodły.');
    }
  }
}

function formatTransfers(transfersObj) {
  const lines = ['  transfers: {'];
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
    lines.push(`      routeDesc: ${JSON.stringify(item.routeDesc)}${item.vignettesDesc || item.vignettes || item.fuelTips ? ',' : ''}`);
    if (item.vignettesDesc || item.vignettes) {
      lines.push(`      vignettes: ${JSON.stringify(item.vignettesDesc || item.vignettes)}${item.fuelTips ? ',' : ''}`);
    }
    if (item.fuelTips) {
      lines.push(`      fuelTips: ${JSON.stringify(item.fuelTips)}`);
    }
    lines.push(`    }${isLast ? '' : ','}`);
  });
  lines.push('  },');
  return lines.join('\n');
}

if (args.includes('--full-matrix')) {
  const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');
  const { content, regionsData } = loadRegionsData(dataJsPath);
  const transfers = regionsData.transfers || {};

  // Dynamiczne wykrywanie wszystkich aktywnych regionów z REGIONS_DATA
  const REGIONS = Object.keys(regionsData).filter(k => k !== 'transfers' && k !== 'sardinia');
  const totalExpectedTransfers = REGIONS.length * (REGIONS.length - 1);

  console.log(`\n🚀 GENEROWANIE PEŁNEJ MACIERZY TRAS DLA ${REGIONS.length} REGIONÓW (${totalExpectedTransfers} TRANSFERÓW)...`);
  console.log(`--------------------------------------------------------------------------`);
  console.log(`Aktywne regiony: ${REGIONS.join(', ')}`);

  let existingCount = 0;
  let generatedCount = 0;
  const updatedTransfers = { ...transfers };

  REGIONS.forEach(e1 => {
    REGIONS.forEach(e2 => {
      if (e1 === e2) return;
      const key = `${e1}_to_${e2}`;
      const altKey = `${e1.replace(/-/g, '_')}_to_${e2.replace(/-/g, '_')}`;
      const existing = transfers[key] || transfers[altKey];
      if (existing && existing.vignettes && existing.fuelTips && !isForce) {
        existingCount++;
      } else {
        const reg1 = regionsData[e1] || {};
        const reg2 = regionsData[e2] || {};
        updatedTransfers[key] = generateCorridorTransfer(reg1, reg2, e1, e2);
        generatedCount++;
      }
    });
  });

  REGIONS.forEach(e1 => {
    const retKey = `${e1}_to_poland`;
    updatedTransfers[retKey] = generateReturnToPoland(regionsData[e1] || {}, e1);
  });

  console.log(`• Zachowane szczegółowe transfery: ${existingCount}`);
  console.log(`• Nowo wygenerowane relacje korytarzowe: ${generatedCount}`);
  console.log(`• Trasy powrotne do Polski: ${REGIONS.length}`);
  console.log(`• Łączna liczba wpisów w macierzy: ${Object.keys(updatedTransfers).length}`);

  if (isAiEnrich && !isOffline) {
    (async () => {
      if (!apiKey) {
        apiKey = await promptApiKey();
      }
      if (!apiKey) {
        console.error('❌ Nie podano klucza API. Anulowano operację.');
        process.exit(1);
      }
      console.log(`\n🤖 ROZPOCZYNAM WZBOGACANIE TREŚCI PRZEZ GEMINI FLASH (Klucz: ${apiKey.slice(0, 6)}...${apiKey.slice(-4)})...`);
      const pairsToEnrich = [];
      REGIONS.forEach(e1 => {
        REGIONS.forEach(e2 => {
          if (e1 === e2) return;
          pairsToEnrich.push({ e1, e2, key: `${e1}_to_${e2}` });
        });
      });
      const targetList = enrichLimit > 0 ? pairsToEnrich.slice(0, enrichLimit) : pairsToEnrich;
      console.log(`Do przetworzenia: ${targetList.length} relacji (z zachowaniem limitu 15 RPM).`);
      let successCount = 0;
      let skipCount = 0;
      for (let i = 0; i < targetList.length; i++) {
        const { e1, e2, key } = targetList[i];
        console.log(`[${i + 1}/${targetList.length}] Odpytywanie Gemini: ${e1} ➔ ${e2}...`);
        try {
          const p = getPromptTransfer(e1, e2);
          const { data: aiRes, model: usedModel } = await queryGemini(p);
          updatedTransfers[key] = aiRes;
          console.log(`   ✓ Zaktualizowano pomyślnie (odpowiedział: ${usedModel}).`);
          successCount++;
        } catch (err) {
          console.warn(`   ❌ Nie udało się zaktualizować relacji: ${err.message}`);
          if (err.isAuthError || err.message.includes('API key not valid') || err.message.includes('API_KEY_INVALID')) {
            console.error('\n❌ Przerwano: Podany klucz API jest nieprawidłowy.');
            console.error('👉 Pobierz darmowy klucz na: https://aistudio.google.com/app/apikey\n');
            process.exit(1);
          }
          if (err.isCapError || err.message.includes('spending cap')) {
            console.warn('\n⚠️ Wykryto limit wydatków (Spending Cap) Google AI Studio.');
            console.warn('   Dalsze relacje zostaną uzupełnione automatycznie przez silnik offline bez utraty danych!\n');
            break;
          }
          skipCount++;
        }
        if (i < targetList.length - 1) {
          await waitCountdown(5, '⏳ Odstęp ochronny (limit 15 RPM)');
        }
      }
      console.log(`\n📊 PODSUMOWANIE: Zaktualizowano: ${successCount}/${targetList.length} relacji (Pominięto: ${skipCount}).`);
      saveMatrixToFile(updatedTransfers, dataJsPath);
    })();
    return;
  }

  if (!shouldSave) {
    console.log(`\n💡 Podgląd zakończony pomyślnie.`);
    console.log(`   Aby zapisać wszystkie ${generatedCount} brakujących transferów do js/data.js, uruchom:`);
    console.log(`   node scripts/ai_generate_route.js --full-matrix --save\n`);
    process.exit(0);
  }

  saveMatrixToFile(updatedTransfers, dataJsPath);
}

function saveMatrixToFile(updatedTransfers, dataJsPath) {
  const currentContent = fs.readFileSync(dataJsPath, 'utf8');
  const formattedTransfers = formatTransfers(updatedTransfers);
  const regex = /[ ]*transfers:\s*\{[\s\S]*?\n\s*\},\s*(?=\n\s*garda:\s*\{)/;
  if (!regex.test(currentContent)) {
    console.error('❌ Nie udało się dopasować sekcji transfers w js/data.js.');
    process.exit(1);
  }

  const newContent = currentContent.replace(regex, formattedTransfers);
  fs.writeFileSync(dataJsPath, newContent, 'utf8');
  console.log(`\n💾 SUKCES! Zapisano pełną macierz (${Object.keys(updatedTransfers).length} relacji) do js/data.js!`);
  process.exit(0);
}

if (args.includes('--matrix') || args.includes('--list')) {
  const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');
  const { regionsData } = loadRegionsData(dataJsPath);
  const REGIONS = Object.keys(regionsData).filter(k => k !== 'transfers' && k !== 'sardinia');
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

async function main() {
  if (!apiKey && shouldSave) {
    apiKey = await promptApiKey();
  }

  const prompt = isSingle ? getPromptSingle(fromKey) : getPromptTransfer(fromKey, toKey);

  if (!apiKey) {
    console.log('\n📋 Nie podano klucza API (--key="..."). Oto gotowy prompt do wklejenia w ChatGPT / Gemini Web:\n');
    console.log('='.repeat(80));
    console.log(prompt);
    console.log('='.repeat(80));
    console.log('\n💡 Po uzyskaniu odpowiedzi JSON możesz wkleić ją do js/data.js w sekcji "transfers" lub w danym regionie.');
    return;
  }

  console.log(`📡 Analizowanie trasy: ${fromKey} ${isSingle ? '⇄ Piastów (stacjonarna)' : '➔ ' + toKey}...`);
  const { data: result, model: usedModel } = await queryGemini(prompt);

  console.log(`\n✅ Wygenerowano dane trasy (odpowiedział: ${usedModel}):`);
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