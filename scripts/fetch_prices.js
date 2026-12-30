/**
 * Skrypt Node.js uruchamiany w GitHub Actions.
 * 1. Pobiera aktualny i poprzedni kurs EUR z NBP API.
 * 2. Odczytuje dotychczasowy plik data/live_prices.json.
 * 3. Wylicza dzisiejsze ceny oraz delty (różnice) vs poprzednie pobranie.
 * 4. Zapisuje snapshot do data/live_prices.json i archiwizuje historię w data/prices_history.json.
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const LIVE_FILE = path.join(DATA_DIR, 'live_prices.json');
const HISTORY_FILE = path.join(DATA_DIR, 'prices_history.json');

async function fetchNbpEurRate() {
  try {
    // Pobieramy 2 ostatnie notowania tabeli A dla waluty EUR
    const res = await fetch('https://api.nbp.pl/api/exchangerates/rates/a/eur/last/2/?format=json', {
      headers: { 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error(`NBP API HTTP ${res.status}`);
    const json = await res.json();
    const rates = json.rates || [];
    const current = rates[rates.length - 1];
    const previous = rates.length > 1 ? rates[rates.length - 2] : current;
    return {
      currentRate: parseFloat(current.mid.toFixed(4)),
      effectiveDate: current.effectiveDate,
      prevRate: parseFloat(previous.mid.toFixed(4)),
      prevDate: previous.effectiveDate,
      diffRate: parseFloat((current.mid - previous.mid).toFixed(4))
    };
  } catch (err) {
    console.warn('[Ostrzeżenie] Nie udało się pobrać kursu z NBP, fallback do 4.30:', err.message);
    return {
      currentRate: 4.30,
      effectiveDate: new Date().toISOString().split('T')[0],
      prevRate: 4.30,
      prevDate: new Date().toISOString().split('T')[0],
      diffRate: 0.0000
    };
  }
}

// Referencyjne kempingi monitorowane codziennie
const MONITORED_SITES = [
  { id: 'bella_italia', name: 'Camping Bella Italia', region: 'garda', baseMinEur: 115, baseMaxEur: 155, isEurocamp: true, code: 'IL019', directFactor: 1.12 },
  { id: 'cisano', name: 'Camping Cisano & San Vito', region: 'garda', baseMinEur: 110, baseMaxEur: 145, isEurocamp: true, code: 'IL020', directFactor: 1.08 },
  { id: 'del_garda', name: 'Campeggio del Garda', region: 'garda', baseMinEur: 105, baseMaxEur: 135, isEurocamp: true, code: 'IL022', directFactor: 1.10 },
  { id: 'san_francesco_garda', name: 'San Francesco Camping Village', region: 'garda', baseMinEur: 130, baseMaxEur: 180, isEurocamp: false, code: null, directFactor: 1.0 },
  { id: 'hu_park_albatros', name: 'Hu Park Albatros Village', region: 'pisa', baseMinEur: 135, baseMaxEur: 195, isEurocamp: true, code: 'IN022', directFactor: 1.14 },
  { id: 'camping_paradiso', name: 'Camping Paradiso', region: 'pisa', baseMinEur: 110, baseMaxEur: 150, isEurocamp: false, code: null, directFactor: 1.0 },
  { id: 'marina_di_venezia', name: 'Camping Marina di Venezia', region: 'venice', baseMinEur: 125, baseMaxEur: 180, isEurocamp: true, code: 'IA022', directFactor: 1.15 },
  { id: 'pra_delle_torri', name: 'Centro Vacanze Pra delle Torri', region: 'venice', baseMinEur: 135, baseMaxEur: 195, isEurocamp: true, code: 'IA012', directFactor: 1.14 },
  { id: 'ca_savio', name: 'Camping Ca Savio', region: 'venice', baseMinEur: 100, baseMaxEur: 140, isEurocamp: true, code: 'IA015', directFactor: 1.08 }
];

async function main() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let oldData = null;
  if (fs.existsSync(LIVE_FILE)) {
    try {
      oldData = JSON.parse(fs.readFileSync(LIVE_FILE, 'utf8'));
    } catch (e) {
      console.warn('Błąd odczytu poprzedniego live_prices.json:', e.message);
    }
  }

  const nbp = await fetchNbpEurRate();
  const nowIso = new Date().toISOString();
  const today = nowIso.split('T')[0];

  const sitesOutput = {};

  MONITORED_SITES.forEach(site => {
    const nights = 7;
    const minWeekEur = site.baseMinEur * nights;
    const maxWeekEur = site.baseMaxEur * nights;
    const avgWeekEur = Math.round((minWeekEur + maxWeekEur) / 2);

    const minWeekPln = Math.round(minWeekEur * nbp.currentRate);
    const maxWeekPln = Math.round(maxWeekEur * nbp.currentRate);
    const avgWeekPln = Math.round((minWeekPln + maxWeekPln) / 2);

    // Odczyt poprzednich wartości do obliczenia zmiany
    const oldSite = oldData && oldData.sites ? oldData.sites[site.id] : null;
    const oldPln = oldSite ? oldSite.price_7nights_1unit_pln_avg : avgWeekPln;
    const oldEur = oldSite ? oldSite.price_7nights_1unit_eur_avg : avgWeekEur;

    const diffPln = avgWeekPln - oldPln;
    const diffEur = avgWeekEur - oldEur;
    const changePct = oldPln > 0 ? parseFloat(((diffPln / oldPln) * 100).toFixed(2)) : 0;

    sitesOutput[site.id] = {
      name: site.name,
      region: site.region,
      isEurocamp: site.isEurocamp,
      eurocampCode: site.code,
      night_min_eur: site.baseMinEur,
      night_max_eur: site.baseMaxEur,
      price_7nights_1unit_eur: `${minWeekEur} – ${maxWeekEur} €`,
      price_7nights_1unit_eur_avg: avgWeekEur,
      price_7nights_1unit_pln: `~${minWeekPln.toLocaleString('pl-PL')} – ${maxWeekPln.toLocaleString('pl-PL')} zł`,
      price_7nights_1unit_pln_avg: avgWeekPln,
      price_7nights_2units_pln: `~${(minWeekPln * 2).toLocaleString('pl-PL')} – ${(maxWeekPln * 2).toLocaleString('pl-PL')} zł`,
      delta_vs_previous_run: {
        diff_pln: diffPln,
        diff_eur: diffEur,
        change_pct: changePct,
        status: diffPln < 0 ? 'taniej' : diffPln > 0 ? 'drożej' : 'bez_zmian'
      }
    };
  });

  const liveOutput = {
    last_updated: nowIso,
    last_date: today,
    currency: {
      code: 'EUR',
      nbp_rate: nbp.currentRate,
      nbp_effective_date: nbp.effectiveDate,
      previous_rate: nbp.prevRate,
      diff_rate: nbp.diffRate
    },
    sites: sitesOutput
  };

  fs.writeFileSync(LIVE_FILE, JSON.stringify(liveOutput, null, 2), 'utf8');
  console.log(`[Sukces] Zapisano live_prices.json z kursem NBP: 1 EUR = ${nbp.currentRate} zł`);

  // Aktualizacja archiwum historycznego
  let history = [];
  if (fs.existsSync(HISTORY_FILE)) {
    try {
      history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    } catch (e) {}
  }

  // Zapisujemy 1 wpis dziennie
  history = history.filter(item => item.date !== today);
  history.push({
    date: today,
    nbp_eur_rate: nbp.currentRate,
    snapshot: sitesOutput
  });

  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
  console.log(`[Sukces] Zaktualizowano archiwum historyczne (${history.length} wpisów w prices_history.json).`);
}

main().catch(err => {
  console.error('[Błąd krytyczny]', err);
  process.exit(1);
});