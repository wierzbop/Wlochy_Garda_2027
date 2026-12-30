function loadLeaflet(callback) {
  if (window.L) return callback();
  const urls = [
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
    'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
  ];
  function tryNext() {
    if (!urls.length) return callback();
    const s = document.createElement('script');
    s.src = urls.shift();
    s.onload = () => callback();
    s.onerror = tryNext;
    document.head.appendChild(s);
  }
  tryNext();
}

function initTripApp() {
  const regionKey = document.body.dataset.region || 'garda';
  const regData = REGIONS_DATA[regionKey] || REGIONS_DATA.garda;
  const sites = regData.sites;
  let EUR_PLN = 4.2850;
  try {
    const cachedRate = parseFloat(localStorage.getItem('nbp_eur_rate'));
    if (!isNaN(cachedRate) && cachedRate > 3 && cachedRate < 6) {
      EUR_PLN = cachedRate;
    }
  } catch (e) {}

  const REGION_FILES = {
    garda: 'garda_kempingi_2027_1.html',
    pisa: 'pisa.html',
    venice: 'venice.html',
    istria: 'istria.html'
  };

  let currentNights = 7;
  try {
    const savedNights = parseInt(localStorage.getItem('garda_nights'), 10);
    if (!isNaN(savedNights) && savedNights >= 1 && savedNights <= 30) {
      currentNights = savedNights;
    }
  } catch (e) {}

  let routeDay = 'fri';
  let routeTime = '21:30';
  let routeDuration = 15;
  const NIGHT_HOURS = ['18:00', '20:00', '21:30', '22:00', '23:00'];
  const DAY_HOURS = ['03:30', '04:00', '05:00', '06:00', '07:30'];

  let isMultiStageEnabled = true; // true = wyjazd 2-etapowy, false = tylko 1 kemping
  let totalVacationNights = 14;
  let tripPlan = 'garda_pisa'; // 'garda_pisa' | 'garda_venice' | 'garda_istria'
  let stage1Nights = 6;
  let stage2Nights = 8;

  try {
    const savedMulti = localStorage.getItem('trip_multi_stage_enabled');
    if (savedMulti !== null) isMultiStageEnabled = savedMulti === 'true';
    const savedTotal = parseInt(localStorage.getItem('trip_total_vacation_nights'), 10);
    if (!isNaN(savedTotal) && savedTotal >= 7 && savedTotal <= 21) totalVacationNights = savedTotal;
    const savedPlan = localStorage.getItem('trip_route_plan');
    if (savedPlan === 'garda_pisa' || savedPlan === 'garda_venice' || savedPlan === 'garda_istria') tripPlan = savedPlan;
    const s1 = parseInt(localStorage.getItem('trip_stage1_nights'), 10);
    if (!isNaN(s1) && s1 >= 2 && s1 <= 12) {
      stage1Nights = s1;
      stage2Nights = Math.max(2, totalVacationNights - s1);
    }
    const s2 = parseInt(localStorage.getItem('trip_stage2_nights'), 10);
    if (!isNaN(s2) && s2 >= 2 && s2 <= 12) {
      stage2Nights = s2;
      stage1Nights = Math.max(2, totalVacationNights - s2);
    }
  } catch (e) {}

  let fuelConsumption = 7.0;
  let fuelPricePln = 6.65;
  let fuelPriceEur = 1.55;

  try {
    const savedDay = localStorage.getItem('garda_route_day');
    if (savedDay === 'fri' || savedDay === 'sat') routeDay = savedDay;

    const savedDur = parseInt(localStorage.getItem('garda_route_duration'), 10);
    if (!isNaN(savedDur) && [14, 15, 16].includes(savedDur)) routeDuration = savedDur;

    const savedTime = localStorage.getItem('garda_route_time');
    if (savedTime && /^\d{2}:\d{2}$/.test(savedTime)) routeTime = savedTime;

    const savedCons = parseFloat(localStorage.getItem('garda_fuel_consumption'));
    if (!isNaN(savedCons) && savedCons > 0 && savedCons <= 30) fuelConsumption = savedCons;

    const savedPln = parseFloat(localStorage.getItem('garda_fuel_price_pln'));
    if (!isNaN(savedPln) && savedPln > 0) fuelPricePln = savedPln;

    const savedEur = parseFloat(localStorage.getItem('garda_fuel_price_eur'));
    if (!isNaN(savedEur) && savedEur > 0) fuelPriceEur = savedEur;
  } catch (e) {}

  let currentTier = 'comfort';
  try {
    const savedTier = localStorage.getItem('eurocamp_tier');
    if (savedTier && ['classic', 'comfort', 'azure', 'premium'].includes(savedTier)) {
      currentTier = savedTier;
    }
  } catch (e) {}

  const TIER_CONFIG = {
    classic: {
      multiplier: 0.88,
      label: 'Classic (-12%)',
      name: 'Classic',
      size: 'ok. 23–25 m² · 2 sypialnie',
      photo: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80',
      summary: 'Tradycyjny model Eurocamp. Kompaktowe wnętrze, aneks kuchenny, łazienka z prysznicem i drewniany taras ze stolikiem i parasolem.',
      features: ['Taras drewniany', 'Klimatyzacja (na kartę/w cenie)', 'Kompaktowa kuchnia', 'Łóżko 140x190 cm']
    },
    comfort: {
      multiplier: 0.94,
      label: 'Comfort ⭐ (Rekomendowany 4 os.)',
      name: 'Comfort',
      size: 'ok. 25–28 m² · 2 sypialnie',
      photo: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80',
      summary: 'Najpopularniejszy standard bazowy Eurocamp i rekomendowany wybór dla 4 osób. Częściowo zadaszony drewniany taras, wygodny salonik, pełna lodówka z zamrażarką i 2 sypialnie w najlepszej relacji jakości do ceny.',
      features: ['Zadaszony taras drewniany', 'Klimatyzacja w cenie', 'Pełna lodówka + zamrażarka', 'Optymalny budżet dla 4 os.']
    },
    azure: {
      multiplier: 1.0,
      label: 'Azure Lounge',
      name: 'Azure Lounge',
      size: 'ok. 30–32 m² · 2-3 sypialnie',
      photo: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80',
      summary: 'Flagowa seria Eurocamp. Szerokie przeszklenia tarasowe, duży zadaszony taras Lounge z sofą narożną, stół obiadowy i łóżko małżeńskie 160×200 cm.',
      features: ['Duży taras Lounge z zadaszeniem', 'Łóżko Queen-Size 160x200 cm', 'Nowoczesna kuchnia z wyspą', 'Klimatyzacja w standardzie']
    },
    premium: {
      multiplier: 1.25,
      label: 'Premium (+25%)',
      name: 'Premium / Ultimate',
      size: 'ok. 34–40 m² · 3 sypialnie',
      photo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      summary: 'Najwyższa luksusowa klasa domków Eurocamp. Wyposażona w zmywarkę do naczyń, ekspres do kawy Nespresso, grill oraz designerskie meble wypoczynkowe.',
      features: ['Zmywarka do naczyń', 'Ekspres Nespresso', 'Duży taras Lounge', 'Grill gazowy/elektryczny']
    }
  };

  let map = null;
  let markers = [];
  let currentSelectedIdx = 0;

  const cards = document.getElementById('cards');
  const tbody = document.getElementById('pricing-table-body');
  const rankingContainer = document.getElementById('ranking-list');
  const modal = document.getElementById('details-modal');

  function getNightsLabel(n) {
    if (n === 1) return '1 noc';
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
      return `${n} noce`;
    }
    return `${n} nocy`;
  }

  function getStageDatesAndSeason(nights) {
    const startBase = new Date(2027, 5, 19); // Sobota 19.06.2027
    let checkIn;
    const isStage2 = isMultiStageEnabled && regionKey !== 'garda';

    if (isStage2) {
      checkIn = new Date(startBase.getTime() + stage1Nights * 24 * 3600 * 1000);
    } else {
      checkIn = new Date(startBase.getTime());
    }

    const checkOut = new Date(checkIn.getTime() + nights * 24 * 3600 * 1000);

    let seasonSum = 0;
    for (let i = 0; i < nights; i++) {
      const d = new Date(checkIn.getTime() + i * 24 * 3600 * 1000);
      const day = d.getDate();
      const m = d.getMonth();
      if (m === 5) {
        seasonSum += day <= 25 ? 1.0 : 1.18; // po 25.06 skok o +18%
      } else {
        seasonSum += 1.45; // lipiec
      }
    }
    const seasonMultiplier = parseFloat((seasonSum / nights).toFixed(3));

    return { checkIn, checkOut, isStage2, seasonMultiplier };
  }

  function calcPrices(s, nights) {
    const tierMult = s.isEurocamp ? TIER_CONFIG[currentTier].multiplier : 1.0;
    const stageInfo = getStageDatesAndSeason(nights);
    const seasonMult = stageInfo.seasonMultiplier;
    const nightMinEur = Math.round(s.minEur * tierMult * seasonMult);
    const nightMaxEur = Math.round(s.maxEur * tierMult * seasonMult);
    const nightMinPln = Math.round((nightMinEur * EUR_PLN) / 10) * 10;
    const nightMaxPln = Math.round((nightMaxEur * EUR_PLN) / 10) * 10;

    const directFactor = s.directFactor || 1.10;
    const directNightMinEur = Math.round(s.minEur * directFactor * seasonMult);
    const directNightMaxEur = Math.round(s.maxEur * directFactor * seasonMult);

    const stay1MinEur = nightMinEur * nights;
    const stay1MaxEur = nightMaxEur * nights;
    const stay1MinPln = Math.round((stay1MinEur * EUR_PLN) / 50) * 50;
    const stay1MaxPln = Math.round((stay1MaxEur * EUR_PLN) / 50) * 50;

    const stay2MinEur = stay1MinEur * 2;
    const stay2MaxEur = stay1MaxEur * 2;
    const stay2MinPln = stay1MinPln * 2;
    const stay2MaxPln = stay1MaxPln * 2;

    const ppMinPln = Math.round(stay2MinPln / 8 / 10) * 10;
    const ppMaxPln = Math.round(stay2MaxPln / 8 / 10) * 10;

    const directStay1MinEur = directNightMinEur * nights;
    const directStay1MaxEur = directNightMaxEur * nights;
    const directStay1MinPln = Math.round((directStay1MinEur * EUR_PLN) / 50) * 50;
    const directStay1MaxPln = Math.round((directStay1MaxEur * EUR_PLN) / 50) * 50;
    const diffStay1Pln = Math.max(0, directStay1MinPln - stay1MinPln);

    return {
      nightEur: `${nightMinEur} – ${nightMaxEur} €`,
      nightPln: `~${nightMinPln} – ${nightMaxPln} zł`,
      stay1Eur: `${stay1MinEur.toLocaleString('pl-PL')} – ${stay1MaxEur.toLocaleString('pl-PL')} €`,
      stay1Pln: `~${stay1MinPln.toLocaleString('pl-PL')} – ${stay1MaxPln.toLocaleString('pl-PL')} zł`,
      stay2Eur: `${stay2MinEur.toLocaleString('pl-PL')} – ${stay2MaxEur.toLocaleString('pl-PL')} €`,
      stay2Pln: `~${stay2MinPln.toLocaleString('pl-PL')} – ${stay2MaxPln.toLocaleString('pl-PL')} zł`,
      perPerson: `${ppMinPln.toLocaleString('pl-PL')} – ${ppMaxPln.toLocaleString('pl-PL')} zł / os.`,
      directNightEur: `${directNightMinEur} – ${directNightMaxEur} €`,
      directStay1Eur: `${directStay1MinEur.toLocaleString('pl-PL')} – ${directStay1MaxEur.toLocaleString('pl-PL')} €`,
      directStay1Pln: `~${directStay1MinPln.toLocaleString('pl-PL')} – ${directStay1MaxPln.toLocaleString('pl-PL')} zł`,
      diffStay1Pln,
      tierName: s.isEurocamp ? TIER_CONFIG[currentTier].name : 'Standard',
      seasonMultiplier: seasonMult,
      isStage2: stageInfo.isStage2
    };
  }

  function renderTable(q = '') {
    if (!tbody) return;
    const normQ = q.toLowerCase().trim();
    tbody.innerHTML = sites.map((s, i) => {
      const targetText = [s.name, s.city, s.unit, s.tag, s.extras, s.verdict].join(' ').toLowerCase();
      if (normQ && !targetText.includes(normQ)) return '';
      const p = calcPrices(s, currentNights);
      return `
        <tr>
          <td>${i + 1}</td>
          <td>
            <b>${s.name}</b><br>
            ${s.isEurocamp
              ? `<span class="eurocamp-badge">Eurocamp ${s.eurocampCode}</span>`
              : `<span class="direct-badge">Tylko Direct / Booking</span>`}
          </td>
          <td>${s.city}</td>
          <td>
            ${s.unit}<br>
            <small style="color:#096c88;font-weight:700">${s.isEurocamp ? `Wariant: Eurocamp ${p.tierName}` : 'Wariant kempingu'}</small>
          </td>
          <td><span style="font-weight:700;color:#096c88">${p.nightEur}</span><br><span style="font-size:11.5px;color:#557082">${p.nightPln}</span></td>
          <td><b style="color:#096c88;font-size:14px">${p.stay1Eur}</b><br><span style="font-size:12px;color:#557082">(${p.stay1Pln})</span></td>
          <td><b>${p.stay2Eur}</b><br><span style="font-size:11.5px;color:#557082">(${p.stay2Pln})</span><br><span class="pp-badge" style="margin-top:4px">${p.perPerson}</span></td>
          <td>${s.extras}</td>
        </tr>
      `;
    }).join('');
  }

  function renderRanking() {
    if (!rankingContainer) return;
    const scoredSites = sites.map((s, originalIdx) => {
      let score = 100;
      s.penalties.forEach(p => (score += p.pts));
      return { ...s, score, originalIdx };
    });
    scoredSites.sort((a, b) => b.score - a.score);

    rankingContainer.innerHTML = scoredSites.map((s, rank) => {
      const posClass = rank === 0 ? 'top-1' : rank === 1 ? 'top-2' : rank === 2 ? 'top-3' : '';
      const medal = rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `#${rank + 1}`;
      const p = calcPrices(s, currentNights);
      const scoreColor = s.score >= 85 ? '#166534' : s.score >= 75 ? '#b45309' : '#991b1b';
      const scoreBg = s.score >= 85 ? '#dcfce7' : s.score >= 75 ? '#fef3c7' : '#fee2e2';

      return `
        <div class="ranking-card">
          <div style="text-align:center">
            <div class="ranking-pos ${posClass}">${medal}</div>
            <div style="font-size:11px;font-weight:700;color:#557082;margin-top:4px">MIEJSCE ${rank + 1}</div>
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:11px;background:#eef6f9;color:#096c88;padding:2px 6px;border-radius:4px;font-weight:700">Pinezka #${s.originalIdx + 1}</span>
              ${s.isEurocamp
                ? `<span class="eurocamp-badge">Eurocamp ${s.eurocampCode}</span>`
                : `<span class="direct-badge">Direct / Booking</span>`}
              <h3 style="margin:0;font-size:17px;color:#123c55">${s.name}</h3>
              <span class="badge">${s.tag}</span>
            </div>
            <div style="margin:8px 0;background:#f8fafc;border:1px solid #dce7ed;border-radius:10px;padding:10px 14px">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
                <span style="font-size:12px;font-weight:700;color:#096c88;background:#eef6f9;padding:3px 8px;border-radius:6px">
                  ${s.isEurocamp ? `⛺ Eurocamp (${p.tierName}) · 1 domek (${getNightsLabel(currentNights)})` : `🏨 Rezerwacja bezpośrednia · 1 domek (${getNightsLabel(currentNights)})`}
                </span>
                <span style="font-size:15px;font-weight:800;color:#096c88">
                  ${p.stay1Eur} <small style="font-size:12px;font-weight:600;color:#557082">(${p.stay1Pln})</small>
                </span>
              </div>
              <div style="margin-top:8px;padding-top:6px;border-top:1px dashed #dbe5eb;display:flex;justify-content:space-between;align-items:center;flex-wrap:gap;gap:8px">
                <span style="font-size:12px;color:#4c6577">Razem 2 domki (8 os.): <b style="color:#123c55">${p.stay2Eur}</b> <span style="font-size:11.5px;color:#627c8e">(${p.stay2Pln})</span></span>
                <span class="pp-badge">1 os.: ${p.perPerson}</span>
              </div>
            </div>
            <div style="font-size:12px;font-weight:600;color:#096c88;margin-bottom:6px">💡 Werdykt: ${s.verdict}</div>
            <ul class="penalties-list">
              ${s.penalties.map(pen => `
                <li>
                  <span class="${pen.type === 'penalty' ? 'penalty-tag' : 'bonus-tag'}">${pen.pts > 0 ? '+' + pen.pts : pen.pts} pkt</span>
                  <span>${pen.text}</span>
                </li>
              `).join('')}
            </ul>
          </div>
          <div class="ranking-score-box">
            <div class="ranking-score-val" style="color:${scoreColor}">${s.score}</div>
            <div class="ranking-score-lbl">Wskaźnik opłacalności</div>
            <div style="display:inline-block;padding:2px 8px;border-radius:10px;font-size:10.5px;font-weight:700;margin-top:4px;background:${scoreBg};color:${scoreColor}">
              ${s.score >= 85 ? 'Wysoka opłacalność' : s.score >= 75 ? 'Umiarkowana' : 'Dużo dopłat'}
            </div>
            <button type="button" class="btn" style="width:100%;margin-top:10px;padding:6px;font-size:11.5px" onclick="openDetailsModal(${s.originalIdx})">Szczegóły</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderChart() {
    const legend = document.getElementById('chart-legend');
    const wrapper = document.getElementById('svg-chart-wrapper');
    if (!legend || !wrapper) return;

    const periods = ['Maj', '1-15 Cze', '19-26 Cze (Wyjazd)', 'Lipiec', 'Sierpień', 'Wrzesień'];
    legend.innerHTML = sites.map(s => `
      <div class="legend-item">
        <div class="legend-color" style="background:${s.color}"></div>
        <span>${s.name}</span>
      </div>
    `).join('');

    const w = 760;
    const h = 320;
    const padX = 65;
    const padY = 40;
    const minVal = 50;
    const maxVal = 330;

    const getX = idx => padX + idx * ((w - padX - 25) / (periods.length - 1));
    const getY = val => h - padY - ((val - minVal) / (maxVal - minVal)) * (h - padY * 2);

    let gridSvg = '';
    for (let val = 60; val <= 300; val += 60) {
      const y = getY(val);
      gridSvg += `<line x1="${padX}" y1="${y}" x2="${w - 20}" y2="${y}" stroke="#e7eff3" stroke-width="1" />`;
      gridSvg += `<text x="${padX - 10}" y="${y + 4}" fill="#7b93a4" font-size="11" text-anchor="end">${val} €</text>`;
    }

    const tripX = getX(2);
    const tripBand = `
      <rect x="${tripX - 42}" y="${padY - 15}" width="84" height="${h - padY * 2 + 15}" fill="#e6f4ea" rx="6" opacity="0.85" />
      <text x="${tripX}" y="${padY - 20}" fill="#1e7e34" font-size="11.5" font-weight="700" text-anchor="middle">★ WASZ TERMIN</text>
    `;

    let xLabels = '';
    periods.forEach((p, idx) => {
      const x = getX(idx);
      xLabels += `<text x="${x}" y="${h - 15}" fill="${idx === 2 ? '#1e7e34' : '#52697a'}" font-size="${idx === 2 ? '12' : '11'}" font-weight="${idx === 2 ? '700' : '500'}" text-anchor="middle">${p}</text>`;
      xLabels += `<line x1="${x}" y1="${h - padY}" x2="${x}" y2="${h - padY + 5}" stroke="#b8cbd8" />`;
    });

    let linesSvg = '';
    sites.forEach(s => {
      let d = '';
      let dots = '';
      s.seasonCurve.forEach((val, idx) => {
        const cx = getX(idx);
        const cy = getY(val);
        d += idx === 0 ? `M ${cx} ${cy}` : ` L ${cx} ${cy}`;
        dots += `<circle cx="${cx}" cy="${cy}" r="${idx === 2 ? '5.5' : '4'}" fill="${s.color}" stroke="#fff" stroke-width="2"><title>${s.name}: ${val} €/noc (${periods[idx]})</title></circle>`;
      });
      linesSvg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />${dots}`;
    });

    wrapper.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">
        ${gridSvg}
        ${tripBand}
        ${linesSvg}
        ${xLabels}
      </svg>
    `;
  }

  function updateMarkersPopups() {
    sites.forEach((s, i) => {
      if (!markers[i]) return;
      const p = calcPrices(s, currentNights);
      markers[i].setPopupContent(`
        <div style="font-size:13px;line-height:1.45">
          <b style="font-size:14px;color:#123c55">${i + 1}. ${s.name}</b><br>
          <span style="color:#587182">${s.city}</span><br>
          <div style="margin:6px 0;background:#eef6f9;padding:8px;border-radius:6px">
            <div style="font-size:11.5px;color:#557082">Koszt 1 domku (${getNightsLabel(currentNights)}):</div>
            <div style="font-size:14px;font-weight:800;color:#096c88">${p.stay1Eur} <span style="font-size:11.5px;font-weight:normal;color:#333">(${p.stay1Pln})</span></div>
            <div style="font-size:11.5px;color:#557082;margin-top:3px">Razem 2 domki (8 os.): <b>${p.stay2Eur}</b> (${p.stay2Pln})</div>
            <div style="margin-top:4px"><span class="pp-badge">1 os.: ${p.perPerson}</span></div>
          </div>
          <div style="display:flex;gap:6px;margin-top:6px">
            <button type="button" class="btn" style="padding:4px 8px;font-size:11.5px" onclick="openDetailsModal(${i})">Pełna kalkulacja</button>
            <a target="_blank" rel="noopener noreferrer" href="${getDynamicBookingUrl(s, currentNights)}" style="font-size:12px;display:inline-flex;align-items:center;color:#096c88;font-weight:600">${s.isEurocamp ? 'Eurocamp ↗' : 'Oferta oficjalna ↗'}</a>
          </div>
        </div>
      `);
    });
  }

  function setupMap() {
    const mapEl = document.getElementById('map');
    if (!mapEl) return;
    if (window.L) {
      const isMobileScreen = window.innerWidth <= 768;
      map = L.map('map', {
        tap: !L.Browser.mobile
      }).setView(regData.mapCenter, regData.mapZoom);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri'
      }).addTo(map);

      sites.forEach((s, i) => {
        const pinIcon = L.divIcon({
          className: '',
          html: `<div class="custom-pin"><div class="custom-pin-bubble" style="background:${s.color}">${i + 1}</div><div class="custom-pin-arrow" style="border-top-color:${s.color}"></div></div>`,
          iconSize: [28, 34],
          iconAnchor: [14, 34],
          popupAnchor: [0, -34]
        });
        const m = L.marker([s.lat, s.lon], { icon: pinIcon }).addTo(map);
        m.bindPopup('');
        markers.push(m);
      });
      updateMarkersPopups();
      map.fitBounds(L.latLngBounds(sites.map(s => [s.lat, s.lon])).pad(0.2));
      setTimeout(() => { if (map) map.invalidateSize(); }, 250);
      window.addEventListener('resize', () => { if (map) map.invalidateSize(); });
    } else {
      mapEl.innerHTML = '<div style="padding:20px;height:100%;display:flex;flex-direction:column;gap:10px"><strong>Podgląd mapy alternatywnej</strong><iframe title="Mapa" style="border:0;flex:1;min-height:360px;width:100%" loading="lazy" src="https://www.openstreetmap.org/export/embed.html"></iframe></div>';
    }
  }

  window.openDetailsModal = function (idx) {
    const s = sites[idx];
    currentSelectedIdx = idx;
    const p = calcPrices(s, currentNights);
    document.getElementById('modal-tag').textContent = s.tag;
    document.getElementById('modal-title').textContent = s.name;
    document.getElementById('modal-city').textContent = `${s.city} · ${s.unit}`;
    document.getElementById('modal-desc').textContent = s.desc;
    document.getElementById('modal-night').innerHTML = `${p.nightEur} <small style="font-size:11.5px;color:#557082;font-weight:normal">(${p.nightPln})</small>`;
    document.getElementById('modal-lbl-week1').textContent = s.isEurocamp
      ? `Cena Eurocamp (${p.tierName}) za 1 domek (${getNightsLabel(currentNights)})`
      : `Cena bezpośrednia za 1 domek (${getNightsLabel(currentNights)})`;
    document.getElementById('modal-week1').innerHTML = `<span style="font-size:17px;color:#096c88">${p.stay1Eur}</span> <small style="font-size:12px;color:#557082">(${p.stay1Pln})</small>`;
    document.getElementById('modal-lbl-week2').textContent = `Łącznie 2 rodziny (2 domki × ${getNightsLabel(currentNights)})`;
    document.getElementById('modal-week2').innerHTML = `${p.stay2Eur} <small style="font-size:12px;color:#557082">(${p.stay2Pln})</small>`;
    document.getElementById('modal-per-person').innerHTML = `<span style="color:#135a43;font-weight:800">${p.perPerson}</span>`;
    document.getElementById('modal-extras').textContent = s.extras;
    document.getElementById('modal-linen').innerHTML = s.linen;
    document.getElementById('modal-deposit').innerHTML = s.deposit;
    document.getElementById('modal-link').href = getDynamicBookingUrl(s, currentNights);
    document.getElementById('modal-link').textContent = s.isEurocamp
      ? `Rezerwuj w Eurocamp (${getCalculatedStayDates().stayShort}) ↗`
      : 'Oficjalna strona kempingu ↗';

    const tierInfo = TIER_CONFIG[currentTier];
    const modalDesc = document.getElementById('modal-desc');
    const photoUrl = s.isEurocamp ? tierInfo.photo : (s.photo || tierInfo.photo);
    if (s.isEurocamp && tierInfo) {
      modalDesc.innerHTML = `
        ${s.desc}<br><br>
        <div style="background:#f1f7fa;border:1px solid #c9e2ef;border-radius:10px;padding:12px;display:grid;grid-template-columns:140px 1fr;gap:12px;align-items:center">
          <img src="${photoUrl}" alt="Eurocamp ${tierInfo.name} - ${s.name}" style="width:100%;height:92px;object-fit:cover;border-radius:8px;border:1px solid #bedbe8" loading="lazy">
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <b style="color:#096c88;font-size:13px">Eurocamp ${tierInfo.name} (${tierInfo.size})</b>
              <span class="eurocamp-badge" style="font-size:10px;padding:2px 6px">Kod: ${s.eurocampCode}</span>
            </div>
            <p style="margin:4px 0 0;font-size:12px;color:#4c6270;line-height:1.45">${tierInfo.summary}</p>
            <div style="margin-top:6px;font-size:11px;color:#166534;font-weight:700">✓ Standard domku w ofercie Eurocamp</div>
          </div>
        </div>
      `;
    }
    modal.classList.add('open');
  };

  if (modal) {
    document.getElementById('modal-close').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });

    document.getElementById('modal-btn-map').addEventListener('click', () => {
      modal.classList.remove('open');
      const mapTabBtn = document.querySelector('.tab-btn[data-tab="tab-map"]');
      if (mapTabBtn) mapTabBtn.click();
      const s = sites[currentSelectedIdx];
      if (map) {
        setTimeout(() => {
          map.invalidateSize();
          map.setView([s.lat, s.lon], 14);
          if (markers[currentSelectedIdx]) markers[currentSelectedIdx].openPopup();
        }, 150);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  function updateRouteTabInfo() {
    const destSub = document.getElementById('route-dest-sub');
    const guideTitle = document.getElementById('route-guide-title');
    const timelineBox = document.getElementById('route-timeline-box');
    const tollHeader = document.getElementById('toll-card-header');
    const tollBody = document.getElementById('toll-card-body');
    const fuelTipsBody = document.getElementById('fuel-tips-body');

    const t = REGIONS_DATA.transfers;
    const planTargets = {
      garda_pisa: { name: 'Garda ➔ Piza', transfer: t.garda_to_pisa, ret: t.pisa_to_poland, tollLoop: '480 – 520 zł' },
      garda_venice: { name: 'Garda ➔ Wenecja', transfer: t.garda_to_venice, ret: t.venice_to_poland, tollLoop: '360 – 390 zł' },
      garda_istria: { name: 'Garda ➔ Istria', transfer: t.garda_to_istria, ret: t.istria_to_poland, tollLoop: '430 – 470 zł' }
    };
    
    let activePlanKey = tripPlan;
    if (regionKey === 'istria') activePlanKey = 'garda_istria';
    else if (regionKey === 'venice') activePlanKey = 'garda_venice';
    else if (regionKey === 'pisa') activePlanKey = 'garda_pisa';

    const currentPlan = planTargets[activePlanKey] || planTargets.garda_pisa;
    const isStageTwoRegion = regionKey !== 'garda';
    const showTwoStages = isMultiStageEnabled || isStageTwoRegion;

    if (!showTwoStages) {
      // Tryb stacjonarny: tylko wybrany region
      if (destSub) destSub.textContent = `Cel: ${regData.routeTarget} · Dystans: ~${regData.distanceOneWay.toLocaleString('pl-PL')} km`;
      if (guideTitle) guideTitle.textContent = `🛣️ Trasa z Piastowa: ${regData.name} (w obie strony: ~${regData.distanceRoundtrip.toLocaleString('pl-PL')} km)`;
      if (timelineBox && regData.timelineHtml) {
        timelineBox.innerHTML = `
          ${regData.timelineHtml}
          <div class="route-step" style="margin-top:20px;border-top:1px dashed #cfdfe7;padding-top:16px">
            <h4>🇵🇱 ➔ Powrót do Polski (${regData.shortName} ➔ Piastów)</h4>
            <p>Dystans w drugą stronę: ~${regData.distanceOneWay} km. Wyjazd w drogę powrotną tą samą trasą przez Austrię i Czechy.</p>
          </div>
        `;
      }
      if (tollHeader && regData.tollHeader) tollHeader.textContent = regData.tollHeader;
      if (tollBody && regData.tollHtml) tollBody.innerHTML = regData.tollHtml;
    } else {
      // Tryb 2-etapowy: Garda (Etap 1) -> Transfer do Etapu 2 -> Powrót z Etapu 2 do Polski
      const gardaData = REGIONS_DATA.garda;
      const transferData = currentPlan.transfer;
      const returnData = currentPlan.ret;
      const totalLoopKm = 1315 + transferData.distanceKm + returnData.distanceKm;

      if (destSub) destSub.textContent = `Pętla 2-etapowa: Piastów ➔ Garda ➔ ${currentPlan.name.split('➔')[1].trim()} ➔ Piastów (~${totalLoopKm.toLocaleString('pl-PL')} km)`;
      if (guideTitle) guideTitle.textContent = `🛣️ Kompletna trasa pętli 2-etapowej: ${currentPlan.name} (~${totalLoopKm.toLocaleString('pl-PL')} km)`;
      if (timelineBox) {
        timelineBox.innerHTML = `
          <div style="background:#eef6f9;padding:10px 14px;border-radius:8px;font-size:12.5px;color:#123c55;margin-bottom:14px;font-weight:600">
            📍 Plan wyjazdu: Etap 1 nad Gardą (${stage1Nights} nocy) ➔ transfer do ${currentPlan.name.split('➔')[1].trim()} (${stage2Nights} nocy) ➔ powrót do Piastowa.
          </div>
          ${gardaData.timelineHtml}
          <div class="route-step" style="margin-top:20px;border-top:1px dashed #cfdfe7;padding-top:16px">
            <h4>🚗 ➔ ${transferData.name}</h4>
            <p><b>Dystans:</b> ~${transferData.distanceKm} km · <b>Czas jazdy:</b> ok. ${transferData.durationHours} · <b>Opłaty:</b> ok. ${transferData.tollEur} €.<br>${transferData.routeDesc}</p>
          </div>
          <div class="route-step last">
            <h4>🇵🇱 ➔ ${returnData.name}</h4>
            <p><b>Dystans:</b> ~${returnData.distanceKm} km · <b>Czas jazdy:</b> ok. ${returnData.durationHours} · <b>Opłaty:</b> ok. ${returnData.tollEur} €.<br>${returnData.routeDesc}</p>
          </div>
        `;
      }
      if (tollHeader) tollHeader.textContent = `🎟️ Winiety i opłaty drogowe (pełna pętla: ${currentPlan.name})`;
      if (tollBody) {
        tollBody.innerHTML = `
          <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
            <li><b>Winiety Czechy + Austria (w obie strony):</b> ok. <b>100 zł</b>.</li>
            <li><b>Dojazd do Gardy (A4/A23 Tarvisio):</b> ok. <b>28 € (~120 zł)</b>.</li>
            <li><b>Transfer z Gardy (${currentPlan.name}):</b> ok. <b>${transferData.tollEur} € (~${Math.round(transferData.tollEur * 4.3)} zł)</b>.</li>
            <li><b>Powrót z Etapu 2 do Polski:</b> ok. <b>${returnData.tollEur} € (~${Math.round(returnData.tollEur * 4.3)} zł)</b>.</li>
            <li><b>Razem opłaty drogowe za całe auto:</b> ok. <b>${currentPlan.tollLoop}</b>.</li>
          </ul>
        `;
      }
    }
    if (fuelTipsBody && regData.fuelTipsHtml) fuelTipsBody.innerHTML = regData.fuelTipsHtml;
    updateFuelCost();
  }

  function syncLiveExchangeRate() {
    function applyRate(rateVal) {
      if (rateVal && !isNaN(rateVal)) {
        EUR_PLN = parseFloat(rateVal.toFixed(4));
        try { localStorage.setItem('nbp_eur_rate', EUR_PLN); } catch (e) {}
        const rateEl = document.getElementById('current-eur-rate');
        if (rateEl) {
          rateEl.textContent = `${EUR_PLN.toFixed(4).replace('.', ',')} zł`;
        }
        const searchEl = document.getElementById('search');
        const qVal = searchEl ? searchEl.value.trim() : '';
        renderTable(qVal);
        renderRanking();
        updateMarkersPopups();
        updateFuelCost();
        renderCards(qVal);
      }
    }

    const rateEl = document.getElementById('current-eur-rate');
    if (rateEl) rateEl.textContent = `${EUR_PLN.toFixed(4).replace('.', ',')} zł`;

    fetch('data/live_prices.json')
      .then(res => {
        if (!res.ok) throw new Error('live_prices');
        return res.json();
      })
      .then(data => {
        if (data && data.currency && data.currency.nbp_rate) {
          applyRate(data.currency.nbp_rate);
        }
      })
      .catch(() => {
        fetch('https://api.nbp.pl/api/exchangerates/rates/a/eur/last/1/?format=json', { headers: { 'Accept': 'application/json' } })
          .then(r => r.json())
          .then(json => {
            if (json && json.rates && json.rates[0] && json.rates[0].mid) {
              applyRate(json.rates[0].mid);
            }
          })
          .catch(() => applyRate(EUR_PLN));
      });
  }

  function getDynamicBookingUrl(s, nights) {
    if (!s || !s.url) return '#';

    const stay = getCalculatedStayDates();
    const pad = n => String(n).padStart(2, '0');
    const inIso = `${stay.checkInDate.getFullYear()}-${pad(stay.checkInDate.getMonth() + 1)}-${pad(stay.checkInDate.getDate())}`;
    const outIso = `${stay.checkOutDate.getFullYear()}-${pad(stay.checkOutDate.getMonth() + 1)}-${pad(stay.checkOutDate.getDate())}`;

    try {
      // 1. Obsługa platformy mybookingsite.io (np. Baia Holiday) z parametrami w hashu (#home?...)
      if (s.url.includes('mybookingsite.io')) {
        let updatedUrl = s.url;
        if (updatedUrl.includes('checkIn=')) {
          updatedUrl = updatedUrl.replace(/checkIn=\d{4}-\d{2}-\d{2}/, `checkIn=${inIso}`);
        }
        if (updatedUrl.includes('checkOut=')) {
          updatedUrl = updatedUrl.replace(/checkOut=\d{4}-\d{2}-\d{2}/, `checkOut=${outIso}`);
        }
        return updatedUrl;
      }

      // 2. Obsługa Eurocamp - przekazujemy wyliczone daty w parametrach zapytania bez zmiany ścieżki
      if (s.isEurocamp) {
        const urlObj = new URL(s.url);
        urlObj.searchParams.set('arrivalDate', inIso);
        urlObj.searchParams.set('departureDate', outIso);
        urlObj.searchParams.set('adults', '4');
        return urlObj.toString();
      }

      // 3. Obsługa Booking.com
      const urlObj = new URL(s.url);
      if (urlObj.hostname.includes('booking.com')) {
        urlObj.searchParams.set('checkin', inIso);
        urlObj.searchParams.set('checkout', outIso);
        urlObj.searchParams.set('group_adults', '4');
        return urlObj.toString();
      }

      // 4. Pozostałe bezpośrednie silniki rezerwacji
      urlObj.searchParams.set('checkin', inIso);
      urlObj.searchParams.set('checkout', outIso);
      return urlObj.toString();
    } catch (e) {
      return s.url;
    }
  }

  function renderCards(q = '') {
    if (!cards) return;
    cards.innerHTML = '';
    const normQ = q.toLowerCase().trim();
    const matchedIndices = [];

    sites.forEach((s, i) => {
      const searchTarget = [s.name, s.city, s.desc, s.tag, s.unit, s.verdict, s.extras].join(' ').toLowerCase();
      if (normQ && !searchTarget.includes(normQ)) {
        if (map && markers[i]) map.removeLayer(markers[i]);
        return;
      }
      matchedIndices.push(i);
      if (map && markers[i]) markers[i].addTo(map);
      const p = calcPrices(s, currentNights);
      const c = document.createElement('article');
      c.className = 'card';
      c.innerHTML = `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <span class="badge">${s.tag}</span>
          ${s.isEurocamp
            ? `<span class="eurocamp-badge">Eurocamp ${s.eurocampCode}</span>`
            : `<span class="direct-badge">Tylko Direct / Booking</span>`}
        </div>
        <h3>${i + 1}. ${s.name}</h3>
        <p><b>${s.city}</b> · ${s.unit} ${s.isEurocamp ? `<b style="color:#096c88">(${p.tierName})</b>` : ''}</p>
        <div class="price-strip">
          <div class="price-row-main">
            <span class="family-badge">${s.isEurocamp ? `⛺ CENA EUROCAMP (${p.tierName}) · 1 DOMEK` : `🏨 CENA BEZPOŚREDNIA · 1 DOMEK`}</span>
            <div class="price-val-main">
              <b>${p.stay1Eur}</b>
              <span class="price-pln-main">(${p.stay1Pln})</span>
            </div>
          </div>
          ${p.isStage2 && p.seasonMultiplier > 1.02 ? `
            <div style="margin-top:6px;font-size:11px;background:#fef3c7;color:#92400e;padding:3px 8px;border-radius:6px;font-weight:700">
              📈 Etap 2: Stawka uwzględnia wyższy sezon po 25.06 (+${Math.round((p.seasonMultiplier - 1) * 100)}%)
            </div>` : ''}
          <div class="price-sub-box">
            <div class="sub-item">
              <span class="sub-title">Łącznie za 2 domki (8 osób):</span>
              <span class="sub-price"><b>${p.stay2Eur}</b> <span class="pln-dim">(${p.stay2Pln})</span></span>
            </div>
            <div class="sub-item pp-item">
              <span class="sub-title">Na 1 osobę:</span>
              <span class="pp-badge">${p.perPerson}</span>
            </div>
          </div>
          ${s.isEurocamp ? `
            <div style="margin-top:8px;padding-top:7px;border-top:1px dashed #cadbe4;font-size:12px;color:#475569;line-height:1.45">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px">
                <span>Przez Booking / recepcję (1 domek):</span>
                <b style="color:#64748b">${p.directStay1Pln}</b>
              </div>
              ${p.diffStay1Pln > 0 ? `<div style="color:#166534;font-weight:700;margin-top:3px">✓ W Eurocamp oszczędzasz ok. ${p.diffStay1Pln.toLocaleString('pl-PL')} zł na 1 domku (${(p.diffStay1Pln * 2).toLocaleString('pl-PL')} zł za 2 domki)</div>` : ''}
            </div>
          ` : `
            <div style="margin-top:8px;padding-top:7px;border-top:1px dashed #cadbe4;font-size:11.5px;color:#64748b">
              ℹ️ <i>Obiekt poza Eurocampem – rezerwacja bezpośrednio na recepcji lub Booking.com</i>
            </div>
          `}
        </div>
        <div class="toolbar">
          <button type="button" class="btn" onclick="openDetailsModal(${i})">Cennik i szczegóły</button>
          <button type="button" class="btn btn-secondary btn-center">Lokalizacja</button>
          <a href="${getDynamicBookingUrl(s, currentNights)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;margin-left:auto;color:#096c88;font-weight:600">${s.isEurocamp ? 'Eurocamp ↗' : 'Rezerwacja oficjalna ↗'}</a>
        </div>
      `;
      c.querySelector('.btn-center').addEventListener('click', () => {
        if (map) {
          map.setView([s.lat, s.lon], 14);
          if (markers[i]) markers[i].openPopup();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      cards.appendChild(c);
    });

    // Wyszukiwanie w pozostałych regionach
    let crossMatches = [];
    if (normQ && typeof REGIONS_DATA !== 'undefined') {
      Object.keys(REGIONS_DATA).forEach(otherKey => {
        if (otherKey === regionKey) return;
        const otherReg = REGIONS_DATA[otherKey];
        const regMatch = otherReg.name.toLowerCase().includes(normQ) || otherReg.shortName.toLowerCase().includes(normQ);
        const matchingSites = otherReg.sites.filter(s =>
          [s.name, s.city, s.desc, s.tag, s.unit].join(' ').toLowerCase().includes(normQ)
        );
        if (regMatch || matchingSites.length > 0) {
          crossMatches.push({
            name: otherReg.name,
            file: REGION_FILES[otherKey] || otherKey + '.html',
            count: matchingSites.length
          });
        }
      });
    }

    if (crossMatches.length > 0) {
      const banner = document.createElement('div');
      banner.className = 'search-cross-banner';
      banner.innerHTML = `
        <div style="font-size:12.5px;font-weight:700;color:#855c00;margin-bottom:6px">💡 Znaleziono pasujące kempingi / regiony:</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${crossMatches.map(m => `
            <a href="${m.file}" class="btn" style="background:#e67e22;font-size:11.5px;padding:4px 10px;border-radius:14px">
              Przejdź do: ${m.name} ${m.count ? `(${m.count})` : ''} ↗
            </a>
          `).join('')}
        </div>
      `;
      cards.prepend(banner);
    }

    if (matchedIndices.length === 0 && crossMatches.length === 0 && normQ) {
      const noRes = document.createElement('div');
      noRes.className = 'no-results-box';
      noRes.innerHTML = `
        <div style="font-size:24px;margin-bottom:6px">🔍</div>
        <p style="margin:0 0 10px;font-size:13px">Brak kempingów dla frazy: <b>"${q}"</b> w tym regionie.</p>
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('reset').click()">Wyczyść filtr</button>
      `;
      cards.appendChild(noRes);
    }

    if (map && normQ && matchedIndices.length > 0) {
      const coords = matchedIndices.map(idx => [sites[idx].lat, sites[idx].lon]);
      map.fitBounds(L.latLngBounds(coords).pad(0.25));
    }
  }

  function setTier(tierKey) {
    if (!TIER_CONFIG[tierKey]) return;
    currentTier = tierKey;
    try { localStorage.setItem('eurocamp_tier', currentTier); } catch (e) {}
    document.querySelectorAll('#tier-chips .chip-btn').forEach(ch => {
      ch.classList.toggle('active', ch.dataset.tier === currentTier);
    });
    renderTable();
    renderRanking();
    updateMarkersPopups();
    const searchEl = document.getElementById('search');
    const qVal = searchEl ? searchEl.value.trim() : '';
    renderCards(qVal);
    if (modal && modal.classList.contains('open')) openDetailsModal(currentSelectedIdx);
  }

  function updateTripPlanUI() {
    const planContainer = document.getElementById('trip-plan-container');
    if (!planContainer) return;

    const daysShort = ['niedz', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];
    const pad = n => String(n).padStart(2, '0');
    const s1EndD = new Date(2027, 5, 19 + stage1Nights);
    const s1EndShort = `${pad(s1EndD.getDate())}.${pad(s1EndD.getMonth() + 1)}`;
    const s2EndD = new Date(s1EndD.getTime() + stage2Nights * 24 * 3600 * 1000);
    const s2EndShort = `${pad(s2EndD.getDate())}.${pad(s2EndD.getMonth() + 1)}`;
    const returnDate = new Date(2027, 5, 19 + totalVacationNights + 1);
    const returnDateStr = `${daysShort[returnDate.getDay()]}. ${pad(returnDate.getDate())}.${pad(returnDate.getMonth() + 1)}`;

    const stage1Name = 'Garda';
    const stage1File = 'garda_kempingi_2027_1.html';
    const isCurrentStage1 = regionKey === 'garda';

    let stage2Name = 'Piza 🇮🇹';
    let stage2File = 'pisa.html';
    if (tripPlan === 'garda_venice') {
      stage2Name = 'Wenecja 🎭';
      stage2File = 'venice.html';
    } else if (tripPlan === 'garda_istria') {
      stage2Name = 'Istria 🇭🇷';
      stage2File = 'istria.html';
    }
    const isCurrentStage2 = (tripPlan === 'garda_istria' && regionKey === 'istria') ||
                            (tripPlan === 'garda_venice' && regionKey === 'venice') ||
                            (tripPlan === 'garda_pisa' && regionKey === 'pisa');

    if (!isMultiStageEnabled) {
      planContainer.innerHTML = `
        <div class="trip-plan-bar">
          <div class="trip-stages-compact">
            <span class="stage-pill current">
              <span class="stage-num">Pobyt</span>
              <b>${regData.shortName}</b>
              <span class="stage-dates">${getNightsLabel(currentNights)} · 19.06 – ${s1EndShort}</span>
            </span>
          </div>
          <button type="button" class="plan-pill-btn" id="btn-open-wizard">⚙️ Zmień plan / włącz 2 etapy</button>
        </div>
      `;
      const wizardBtn = document.getElementById('btn-open-wizard');
      if (wizardBtn) wizardBtn.addEventListener('click', () => openTripWizardModal(false));
      return;
    }

    planContainer.innerHTML = `
      <div class="trip-plan-bar">
        <div class="trip-stages-compact">
          <a href="${stage1File}" class="stage-pill ${isCurrentStage1 ? 'current' : ''}" title="Kliknij, aby przejść do ofert Etapu 1">
            <span class="stage-num">Etap 1</span>
            <b>${stage1Name}</b>
            <span class="stage-dates">${stage1Nights} nocy · 19.06–${s1EndShort}</span>
          </a>
          <span class="stage-arrow">➔</span>
          <a href="${stage2File}" class="stage-pill ${isCurrentStage2 ? 'current' : ''}" title="Kliknij, aby przejść do ofert Etapu 2">
            <span class="stage-num">Etap 2</span>
            <b>${stage2Name}</b>
            <span class="stage-dates">${stage2Nights} nocy · ${s1EndShort}–${s2EndShort}</span>
          </a>
          <span class="stage-arrow">➔</span>
          <span class="return-pill">🇵🇱 Powrót: ${returnDateStr}</span>
        </div>
        <button type="button" class="plan-pill-btn" id="btn-open-wizard">⚙️ Zmień plan (${totalVacationNights} dni)</button>
      </div>
    `;
    const wizardBtn = document.getElementById('btn-open-wizard');
    if (wizardBtn) wizardBtn.addEventListener('click', () => openTripWizardModal(false));
  }

  function openTripWizardModal(isInitial = false) {
    let wizardModal = document.getElementById('trip-wizard-modal');
    if (!wizardModal) {
      wizardModal = document.createElement('div');
      wizardModal.id = 'trip-wizard-modal';
      wizardModal.className = 'wizard-backdrop';
      wizardModal.innerHTML = `
        <div class="wizard-modal">
          <div class="wizard-header">
            <h2>🧭 Zaplanuj Swój Wyjazd · Włochy 2027</h2>
            <p>Wybierz formułę urlopu, kempingi oraz podział dni (18.06 – 04.07.2027)</p>
          </div>
          <div class="wizard-body">
            <div>
              <div class="wizard-section-title">1. Formuła wyjazdu:</div>
              <div class="wizard-choice-grid">
                <button type="button" class="wizard-card-btn" id="wz-mode-multi">
                  <b style="color:#096c88;display:block">🗺️ Trasa 2-etapowa (Objazd)</b>
                  <small style="color:#557082">Północne jeziora/laguna + morze w Toskanii</small>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-mode-single">
                  <b style="color:#123c55;display:block">🏨 Pobyt stacjonarny</b>
                  <small style="color:#557082">Cały urlop na 1 wybranym kempingu</small>
                </button>
              </div>
            </div>

            <div id="wz-box-route-multi">
              <div class="wizard-section-title">2. Wybór trasy dwuetapowej:</div>
              <div class="wizard-choice-grid">
                <button type="button" class="wizard-card-btn" id="wz-plan-garda">
                  <b>🏞️ Garda ➔ 🏖️ Piza</b>
                  <small style="color:#557082;display:block">Jezioro Garda, a potem plaże Toskanii</small>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-plan-venice">
                  <b>🏞️ Garda ➔ 🎭 Wenecja</b>
                  <small style="color:#557082;display:block">Jezioro Garda, a potem Riwiera Wenecka</small>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-plan-garda-istria">
                  <b>🏞️ Garda ➔ 🇭🇷 Istria</b>
                  <small style="color:#557082;display:block">Jezioro Garda, a potem plaże Chorwacji</small>
                </button>
              </div>
            </div>

            <div id="wz-box-route-single" style="display:none">
              <div class="wizard-section-title">2. Wybierz region docelowy:</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">
                <button type="button" class="wizard-card-btn" id="wz-dest-garda">
                  <b>🏞️ Jezioro Garda</b>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-dest-venice">
                  <b>🎭 Wenecja / Adriatyk</b>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-dest-pisa">
                  <b>🏖️ Piza / Toskania</b>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-dest-istria">
                  <b>🇭🇷 Istria (Chorwacja)</b>
                </button>
              </div>
            </div>

            <div>
              <div class="wizard-section-title">3. Łączny czas urlopu we Włoszech:</div>
              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                <select id="wz-select-total" style="padding:8px 12px;border:1px solid #bacbd5;border-radius:8px;font-size:14px;font-weight:700;color:#123c55">
                  <option value="10">10 nocy (sob. 19.06 – wt. 29.06)</option>
                  <option value="11">11 nocy (sob. 19.06 – śr. 30.06)</option>
                  <option value="12">12 nocy (sob. 19.06 – czw. 01.07)</option>
                  <option value="13">13 nocy (sob. 19.06 – pt. 02.07)</option>
                  <option value="14" selected>14 nocy (standard: sob. 19.06 – sob. 03.07)</option>
                </select>
                <span style="font-size:12px;color:#27ae60;font-weight:700">🇵🇱 Powrót do Polski: niedziela przed południem</span>
              </div>
            </div>

            <div id="wz-box-split">
              <div class="wizard-section-title">4. Podział nocy między etapami:</div>
              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                <label style="font-size:13px;font-weight:600;color:#123c55">Etap 1:</label>
                <input type="range" id="wz-range-stage1" min="2" max="12" value="6" style="flex:1;min-width:140px">
                <b id="wz-val-stage1" style="color:#096c88;font-size:14px">6 nocy</b>
              </div>
              <div id="wz-split-summary" style="margin-top:8px;background:#f0f7fa;border:1px solid #cce2ee;border-radius:8px;padding:8px 12px;font-size:12px;color:#335266">
              </div>
            </div>
          </div>
          <div class="wizard-footer">
            ${isInitial ? '' : '<button type="button" class="btn btn-secondary" id="wz-btn-cancel">Anuluj</button>'}
            <button type="button" class="btn" id="wz-btn-submit" style="padding:10px 18px;font-size:14px">Zatwierdź i przejdź do kempingów ➔</button>
          </div>
        </div>
      `;
      document.body.appendChild(wizardModal);
    }

    let wzMulti = isMultiStageEnabled;
    let wzPlan = tripPlan;
    let wzSingleDest = regionKey;
    let wzTotal = totalVacationNights;
    let wzS1 = Math.min(wzTotal - 2, stage1Nights);

    const btnMulti = document.getElementById('wz-mode-multi');
    const btnSingle = document.getElementById('wz-mode-single');
    const boxMulti = document.getElementById('wz-box-route-multi');
    const boxSingle = document.getElementById('wz-box-route-single');
    const boxSplit = document.getElementById('wz-box-split');
    const btnGarda = document.getElementById('wz-plan-garda');
    const btnVenice = document.getElementById('wz-plan-venice');
    const btnGardaIstria = document.getElementById('wz-plan-garda-istria');
    const btnDestG = document.getElementById('wz-dest-garda');
    const btnDestV = document.getElementById('wz-dest-venice');
    const btnDestP = document.getElementById('wz-dest-pisa');
    const btnDestI = document.getElementById('wz-dest-istria');
    const selTotal = document.getElementById('wz-select-total');
    const rangeS1 = document.getElementById('wz-range-stage1');
    const valS1 = document.getElementById('wz-val-stage1');
    const splitSum = document.getElementById('wz-split-summary');

    function syncWzUI() {
      btnMulti.classList.toggle('active', wzMulti);
      btnSingle.classList.toggle('active', !wzMulti);
      boxMulti.style.display = wzMulti ? 'block' : 'none';
      boxSingle.style.display = wzMulti ? 'none' : 'block';
      boxSplit.style.display = wzMulti ? 'block' : 'none';

      btnGarda.classList.toggle('active', wzPlan === 'garda_pisa');
      btnVenice.classList.toggle('active', wzPlan === 'garda_venice');
      if (btnGardaIstria) btnGardaIstria.classList.toggle('active', wzPlan === 'garda_istria');

      btnDestG.classList.toggle('active', wzSingleDest === 'garda');
      btnDestV.classList.toggle('active', wzSingleDest === 'venice');
      btnDestP.classList.toggle('active', wzSingleDest === 'pisa');
      if (btnDestI) btnDestI.classList.toggle('active', wzSingleDest === 'istria');

      selTotal.value = String(wzTotal);
      rangeS1.max = String(wzTotal - 2);
      wzS1 = Math.min(wzTotal - 2, Math.max(2, wzS1));
      rangeS1.value = String(wzS1);
      valS1.textContent = `${wzS1} nocy`;

      const wzS2 = wzTotal - wzS1;
      const name1 = 'Garda';
      let name2 = 'Piza';
      if (wzPlan === 'garda_venice') name2 = 'Wenecja';
      else if (wzPlan === 'garda_istria') name2 = 'Istria';
      const d1 = new Date(2027, 5, 19 + wzS1);
      const d2 = new Date(2027, 5, 19 + wzTotal);
      const pad = n => String(n).padStart(2, '0');
      const d1Str = `${pad(d1.getDate())}.${pad(d1.getMonth() + 1)}`;
      const d2Str = `${pad(d2.getDate())}.${pad(d2.getMonth() + 1)}`;
      splitSum.innerHTML = `<b>Etap 1 (${name1}):</b> ${wzS1} nocy (19.06 – ${d1Str}) ➔ <b>Etap 2 (${name2}):</b> ${wzS2} nocy (${d1Str} – ${d2Str})`;
    }

    btnMulti.onclick = () => { wzMulti = true; syncWzUI(); };
    btnSingle.onclick = () => { wzMulti = false; syncWzUI(); };
    btnGarda.onclick = () => { wzPlan = 'garda_pisa'; syncWzUI(); };
    btnVenice.onclick = () => { wzPlan = 'garda_venice'; syncWzUI(); };
    if (btnGardaIstria) btnGardaIstria.onclick = () => { wzPlan = 'garda_istria'; syncWzUI(); };
    btnDestG.onclick = () => { wzSingleDest = 'garda'; syncWzUI(); };
    btnDestV.onclick = () => { wzSingleDest = 'venice'; syncWzUI(); };
    btnDestP.onclick = () => { wzSingleDest = 'pisa'; syncWzUI(); };
    if (btnDestI) btnDestI.onclick = () => { wzSingleDest = 'istria'; syncWzUI(); };
    selTotal.onchange = e => { wzTotal = parseInt(e.target.value, 10) || 14; syncWzUI(); };
    rangeS1.oninput = e => { wzS1 = parseInt(e.target.value, 10) || 6; syncWzUI(); };

    const cancelBtn = document.getElementById('wz-btn-cancel');
    if (cancelBtn) cancelBtn.onclick = () => wizardModal.classList.remove('open');

    document.getElementById('wz-btn-submit').onclick = () => {
      isMultiStageEnabled = wzMulti;
      totalVacationNights = wzTotal;
      tripPlan = wzPlan;
      stage1Nights = wzS1;
      stage2Nights = wzTotal - wzS1;

      try {
        localStorage.setItem('trip_wizard_completed', 'true');
        localStorage.setItem('trip_multi_stage_enabled', String(isMultiStageEnabled));
        localStorage.setItem('trip_total_vacation_nights', String(totalVacationNights));
        localStorage.setItem('trip_route_plan', tripPlan);
        localStorage.setItem('trip_stage1_nights', String(stage1Nights));
        localStorage.setItem('trip_stage2_nights', String(stage2Nights));
      } catch (err) {}

      wizardModal.classList.remove('open');
      const targetRegion = isMultiStageEnabled ? 'garda' : wzSingleDest;
      if (targetRegion !== regionKey && REGION_FILES[targetRegion]) {
        window.location.href = REGION_FILES[targetRegion];
      } else {
        currentNights = isMultiStageEnabled ? (regionKey === 'pisa' ? stage2Nights : stage1Nights) : totalVacationNights;
        setNights(currentNights);
      }
    };

    syncWzUI();
    wizardModal.classList.add('open');
  }

  function setNights(n) {
    currentNights = Math.max(1, Math.min(30, parseInt(n, 10) || 7));
    try { localStorage.setItem('garda_nights', currentNights); } catch (e) {}
    if (isMultiStageEnabled) {
      if (regionKey !== 'garda') {
        stage2Nights = Math.max(2, Math.min(totalVacationNights - 2, currentNights));
        stage1Nights = Math.max(2, totalVacationNights - stage2Nights);
      } else {
        stage1Nights = Math.max(2, Math.min(totalVacationNights - 2, currentNights));
        stage2Nights = Math.max(2, totalVacationNights - stage1Nights);
      }
      try { localStorage.setItem('trip_stage1_nights', stage1Nights); } catch (e) {}
      try { localStorage.setItem('trip_stage2_nights', stage2Nights); } catch (e) {}
    }
    const input = document.getElementById('nights-input');
    const badge = document.getElementById('nights-badge');
    if (input) input.value = currentNights;
    if (badge) badge.textContent = getNightsLabel(currentNights);
    document.querySelectorAll('.quick-chips .chip-btn').forEach(ch => {
      ch.classList.toggle('active', parseInt(ch.dataset.nights, 10) === currentNights);
    });
    const th1 = document.getElementById('th-stay1');
    const th2 = document.getElementById('th-stay2');
    if (th1) th1.textContent = `1 domek (${getNightsLabel(currentNights)})`;
    if (th2) th2.textContent = `Razem 2 domki (8 os.) (${getNightsLabel(currentNights)})`;

    renderTable();
    renderRanking();
    updateMarkersPopups();
    updateETA();
    updateTripPlanUI();
    updateRouteTabInfo();
    const searchEl = document.getElementById('search');
    const qVal = searchEl ? searchEl.value.trim() : '';
    renderCards(qVal);
    renderTable(qVal);
    if (modal && modal.classList.contains('open')) {
      openDetailsModal(currentSelectedIdx);
    }
  }

  function setTripPlan(planKey) {
    tripPlan = planKey;
    try { localStorage.setItem('trip_route_plan', tripPlan); } catch (e) {}
    updateTripPlanUI();
    renderTable();
    renderRanking();
    renderCards(document.getElementById('search') ? document.getElementById('search').value.trim() : '');
  }

  function updateFuelCost() {
    let distanceTotal = regData.distanceRoundtrip;
    let activePlanKey = tripPlan;
    if (regionKey === 'istria') activePlanKey = 'garda_istria';
    else if (regionKey === 'venice') activePlanKey = 'garda_venice';
    else if (regionKey === 'pisa') activePlanKey = 'garda_pisa';

    const isStageTwoRegion = regionKey !== 'garda';
    const showTwoStages = isMultiStageEnabled || isStageTwoRegion;

    if (showTwoStages) {
      // Baza: Piastów -> Garda (1315 km) + transfer + powrót z Etapu 2
      const distStage1 = 1315;
      let distTransfer = 275;
      let distReturn = 1480;

      if (activePlanKey === 'garda_venice') {
        distTransfer = 160;
        distReturn = 1240;
      } else if (activePlanKey === 'garda_istria') {
        distTransfer = 350;
        distReturn = 1240;
      }
      distanceTotal = distStage1 + distTransfer + distReturn;
    }
    const DISTANCE_ROUNDTRIP = distanceTotal;
    const litersTotal = (DISTANCE_ROUNDTRIP / 100) * fuelConsumption;
    const costPlnTotal = Math.round(litersTotal * fuelPricePln);
    const costEurTotal = Math.round(litersTotal * fuelPriceEur);
    const costPlnOneWay = Math.round(costPlnTotal / 2);
    const costEurOneWay = Math.round(costEurTotal / 2);

    const totalEl = document.getElementById('fuel-total-cost');
    const litersEl = document.getElementById('fuel-liters');
    const titleEl = document.getElementById('fuel-calc-title');
    const subEl = document.getElementById('fuel-calc-sub');

    if (titleEl) {
      const planName = activePlanKey === 'garda_pisa' ? 'Garda + Piza' : (activePlanKey === 'garda_venice' ? 'Garda + Wenecja' : 'Garda + Istria');
      titleEl.textContent = showTwoStages
        ? `⛽ Koszt paliwa w pętli 2-etapowej (${planName} · ~${DISTANCE_ROUNDTRIP.toLocaleString('pl-PL')} km łącznie)`
        : `⛽ Szacunkowy koszt paliwa (${regData.name} · ${DISTANCE_ROUNDTRIP.toLocaleString('pl-PL')} km w obie strony)`;
    }
    if (subEl) {
      const destName = activePlanKey === 'garda_pisa' ? 'Piza' : (activePlanKey === 'garda_venice' ? 'Wenecja' : 'Istria');
      subEl.textContent = showTwoStages ? `Trasa: Piastów ➔ Garda ➔ ${destName} ➔ Piastów (~${DISTANCE_ROUNDTRIP.toLocaleString('pl-PL')} km)` : `Trasa: Piastów ⇄ ${regData.shortName} (2 × ${regData.distanceOneWay.toLocaleString('pl-PL')} km)`;
    }
    if (totalEl) totalEl.innerHTML = `~${costPlnTotal.toLocaleString('pl-PL')} zł <small style="font-size:12.5px;color:#557082;font-weight:600">(~${costEurTotal.toLocaleString('pl-PL')} €)</small>`;
    if (litersEl) litersEl.innerHTML = `Zużycie: ~${Math.round(litersTotal)} l paliwa · 1 strona lądem: ~${costPlnOneWay.toLocaleString('pl-PL')} zł (~${costEurOneWay} €)`;
  }

  function getCalculatedStayDates() {
    const [hStr, mStr] = routeTime.split(':');
    const depH = parseInt(hStr, 10) || (routeDay === 'fri' ? 21 : 4);
    const depM = parseInt(mStr, 10) || 0;
    const depDate = new Date(2027, 5, routeDay === 'fri' ? 18 : 19, depH, depM);
    const arrDate = new Date(depDate.getTime() + routeDuration * 3600 * 1000);

    let checkInDate;
    if (isMultiStageEnabled && regionKey !== 'garda') {
      // W Pizie check-in następuje po zakończeniu Etapu 1
      const startBase = new Date(arrDate.getFullYear(), arrDate.getMonth(), arrDate.getDate());
      checkInDate = new Date(startBase.getFullYear(), startBase.getMonth(), startBase.getDate() + stage1Nights);
    } else {
      checkInDate = new Date(arrDate.getFullYear(), arrDate.getMonth(), arrDate.getDate());
    }

    const checkOutDate = new Date(checkInDate.getFullYear(), checkInDate.getMonth(), checkInDate.getDate() + currentNights);

    const daysNom = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
    const daysGen = ['niedzieli', 'poniedziałku', 'wtorku', 'środy', 'czwartku', 'piątku', 'soboty'];
    const pad = n => String(n).padStart(2, '0');

    const inNom = daysNom[checkInDate.getDay()];
    const inGen = daysGen[checkInDate.getDay()];
    const inDay = pad(checkInDate.getDate());
    const inMon = pad(checkInDate.getMonth() + 1);

    const outNom = daysNom[checkOutDate.getDay()];
    const outGen = daysGen[checkOutDate.getDay()];
    const outDay = pad(checkOutDate.getDate());
    const outMon = pad(checkOutDate.getMonth() + 1);
    const outYr = checkOutDate.getFullYear();

    return {
      checkInDate,
      checkOutDate,
      arrDate,
      arrH: arrDate.getHours(),
      arrHStr: pad(arrDate.getHours()),
      arrMStr: pad(arrDate.getMinutes()),
      depH,
      arrDayName: inNom.charAt(0).toUpperCase() + inNom.slice(1),
      arrDateStr: `${inDay}.${inMon}`,
      staySpan: `od ${inGen} ${inDay}.${inMon}.${checkInDate.getFullYear()} do ${outGen} ${outDay}.${outMon}.${outYr} (${getNightsLabel(currentNights)})`,
      stayShort: `od ${inNom.slice(0, 3)}. ${inDay}.${inMon} do ${outNom.slice(0, 3)}. ${outDay}.${outMon}`
    };
  }

  function updateETA() {
    const stay = getCalculatedStayDates();
    const arrDate = stay.arrDate;
    const subTitle = document.getElementById('header-subtitle');
    const stayChip = document.getElementById('stay-dates-chip');
    const etaTime = document.getElementById('eta-display-time');
    const etaStay = document.getElementById('eta-stay-dates');
    const verdictEl = document.getElementById('eta-display-verdict');

    if (subTitle) subTitle.textContent = `Termin pobytu (${regData.name}): ${stay.staySpan} · Wariant: 2 domki × 4 osoby`;
    if (stayChip) stayChip.textContent = stay.stayShort;
    if (etaTime) etaTime.textContent = `${stay.arrDayName} ${stay.arrDateStr} · godz. ${stay.arrHStr}:${stay.arrMStr}`;
    if (etaStay) etaStay.innerHTML = `📅 <b>Okres pobytu (${getNightsLabel(currentNights)}):</b> ${stay.staySpan}`;

    let verdict = '';
    const arrH = stay.arrH;
    if (regionKey === 'sardinia') {
      verdict = '🚢 <b>TRASA Z PROMEM MORSKIM:</b> Przyjazd do Livorno wieczorem (ok. 19:30–20:30). Zaokrętowanie na nocny prom (odpłynięcie ok. 21:30–22:30). Nocleg w 4-osobowej kabinie. Przypłynięcie na Sardynię (Olbia/Golfo Aranci) o 06:30–07:00 rano!';
    } else if (arrDate.getDay() === 6 && arrH >= 12 && arrH <= 14) {
      verdict = '🎯 <b>IDEALNY PLAN DOTARCIA (12:00–14:00):</b> Celujesz w przyjazd w samo południe w sobotę 19 czerwca. Poranny szczyt na zjazdach mija, rejestrujecie się na recepcji, załatwiacie opaski kempingowe i idziecie na obiad przed odbiorem kluczy do domków (od 15:00).';
    } else if (regionKey === 'venice') {
      verdict = '🟢 <b>NAJBLIŻSZA TRASA Z POLSKI (~1 240 km):</b> Półwysep Cavallino leży zaledwie 35 min rejsu tramwajem wodnym (vaporetto) od Placu św. Marka w Wenecji. Przyjazd rano pozwala odebrać opaski basenowe/plażowe przed popołudniowym check-in!';
    } else if (arrH >= 6 && arrH <= 10) {
      verdict = '🟢 <b>REKOMENDOWANY CZAS PRZYJAZDU:</b> Przyjeżdżacie rano, omijając poranne zatory na zjazdach. W recepcji od razu rejestrujecie załogę, zakładacie opaski i wchodzicie na plażę/baseny. Bagaże czekają w autach do odbioru kluczy (15:00–16:00).';
    } else if (arrH > 10 && arrH <= 14) {
      verdict = '🟡 <b>SZCZYT WYMIANY TURNUSÓW:</b> W sobotę między 10:00 a 14:00 na ostatnich 30–50 km autostrady mogą tworzyć się spowolnienia. Warto zjechać na obiad przed zjazdem z autostrady.';
    } else if (arrH > 14 && arrH <= 19) {
      verdict = '🔵 <b>IDEALNIE NA CHECK-IN:</b> Przyjazd w oknie gotowości domków (15:00–17:00). Od razu odbieracie klucze i rozpakowujecie się na kempingu.';
    } else {
      verdict = '🔴 <b>UWAGA NA CISZĘ NOCNĄ:</b> Przyjazd po 22:00/23:00 oznacza zamknięte szlabany dla aut. Auto nocuje na parkingu przed bramą, a formalności załatwia się z nocnym stróżem.';
    }
    if (verdictEl) verdictEl.innerHTML = verdict;
  }

  function renderRouteTimeChips() {
    const hours = routeDay === 'fri' ? NIGHT_HOURS : DAY_HOURS;
    if (!hours.includes(routeTime)) {
      routeTime = routeDay === 'fri' ? '18:00' : '04:00';
      try { localStorage.setItem('garda_route_time', routeTime); } catch (e) {}
      const input = document.getElementById('route-time-input');
      if (input) input.value = routeTime;
    }
    const container = document.getElementById('route-time-chips');
    if (!container) return;
    container.innerHTML = hours.map(h => `
      <button type="button" class="chip-btn ${h === routeTime ? 'active' : ''}" data-rtime="${h}">${h}</button>
    `).join('');
    container.querySelectorAll('.chip-btn').forEach(b => {
      b.addEventListener('click', () => {
        routeTime = b.dataset.rtime;
        try { localStorage.setItem('garda_route_time', routeTime); } catch (e) {}
        const input = document.getElementById('route-time-input');
        if (input) input.value = routeTime;
        renderRouteTimeChips();
        updateETA();
      });
    });
  }

  function setupRouteEvents() {
    document.querySelectorAll('.route-pill-btn[data-rday]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.route-pill-btn[data-rday]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        routeDay = btn.dataset.rday;
        try { localStorage.setItem('garda_route_day', routeDay); } catch (e) {}
        renderRouteTimeChips();
        updateETA();
      });
    });
    document.querySelectorAll('.route-pill-btn[data-rdur]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.route-pill-btn[data-rdur]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        routeDuration = parseInt(btn.dataset.rdur, 10);
        try { localStorage.setItem('garda_route_duration', routeDuration); } catch (e) {}
        renderRouteTimeChips();
        updateETA();
      });
    });
    const routeTimeInput = document.getElementById('route-time-input');
    if (routeTimeInput) {
      routeTimeInput.addEventListener('change', e => {
        routeTime = e.target.value;
        try { localStorage.setItem('garda_route_time', routeTime); } catch (e) {}
        renderRouteTimeChips();
        updateETA();
      });
    }

    document.querySelectorAll('.route-pill-btn[data-rday]').forEach(b => {
      b.classList.toggle('active', b.dataset.rday === routeDay);
    });
    document.querySelectorAll('.route-pill-btn[data-rdur]').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.rdur, 10) === routeDuration);
    });
    if (routeTimeInput) routeTimeInput.value = routeTime;
    renderRouteTimeChips();
    updateETA();

    const fuelConsInput = document.getElementById('fuel-consumption');
    const fuelPlnInput = document.getElementById('fuel-price-pln');
    const fuelEurInput = document.getElementById('fuel-price-eur');

    if (fuelConsInput && fuelPlnInput && fuelEurInput) {
      fuelConsInput.value = fuelConsumption;
      fuelPlnInput.value = fuelPricePln.toFixed(2);
      fuelEurInput.value = fuelPriceEur.toFixed(2);

      fuelConsInput.addEventListener('input', e => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) {
          fuelConsumption = val;
          try { localStorage.setItem('garda_fuel_consumption', fuelConsumption); } catch (err) {}
          updateFuelCost();
        }
      });

      fuelPlnInput.addEventListener('input', e => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) {
          fuelPricePln = val;
          fuelPriceEur = parseFloat((val / EUR_PLN).toFixed(2));
          fuelEurInput.value = fuelPriceEur.toFixed(2);
          try {
            localStorage.setItem('garda_fuel_price_pln', fuelPricePln);
            localStorage.setItem('garda_fuel_price_eur', fuelPriceEur);
          } catch (err) {}
          updateFuelCost();
        }
      });

      fuelEurInput.addEventListener('input', e => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) {
          fuelPriceEur = val;
          fuelPricePln = parseFloat((val * EUR_PLN).toFixed(2));
          fuelPlnInput.value = fuelPricePln.toFixed(2);
          try {
            localStorage.setItem('garda_fuel_price_eur', fuelPriceEur);
            localStorage.setItem('garda_fuel_price_pln', fuelPricePln);
          } catch (err) {}
          updateFuelCost();
        }
      });

      updateFuelCost();
    }
  }

  const nightsInput = document.getElementById('nights-input');
  if (nightsInput) nightsInput.addEventListener('change', e => setNights(e.target.value));
  const nightsDec = document.getElementById('nights-dec');
  if (nightsDec) nightsDec.addEventListener('click', () => setNights(currentNights - 1));
  const nightsInc = document.getElementById('nights-inc');
  if (nightsInc) nightsInc.addEventListener('click', () => setNights(currentNights + 1));
  document.querySelectorAll('.chip-btn[data-nights]').forEach(ch => {
    ch.addEventListener('click', () => setNights(ch.dataset.nights));
  });

  document.querySelectorAll('#tier-chips .chip-btn').forEach(ch => {
    ch.addEventListener('click', () => setTier(ch.dataset.tier));
  });
  document.querySelectorAll('#tier-chips .chip-btn').forEach(ch => {
    ch.classList.toggle('active', ch.dataset.tier === currentTier);
  });

  const searchInput = document.getElementById('search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      const val = e.target.value.trim();
      renderCards(val);
      renderTable(val);
    });
  }
  const resetBtn = document.getElementById('reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      renderCards();
      renderTable();
      if (map) map.fitBounds(L.latLngBounds(sites.map(s => [s.lat, s.lon])).pad(0.2));
    });
  }

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add('active');
      const controlBar = document.querySelector('.control-bar');
      if (controlBar) {
        controlBar.style.display = (btn.dataset.tab === 'tab-map') ? 'flex' : 'none';
      }
      if (btn.dataset.tab === 'tab-map' && map) {
        setTimeout(() => map.invalidateSize(), 200);
      }
    });
  });

  setupMap();
  setupRouteEvents();
  syncLiveExchangeRate();
  updateTripPlanUI();
  updateRouteTabInfo();

  if (isMultiStageEnabled) {
    if (regionKey !== 'garda' && stage2Nights) {
      currentNights = stage2Nights;
    } else if (stage1Nights) {
      currentNights = stage1Nights;
    }
  } else {
    currentNights = totalVacationNights;
  }

  renderChart();
  setNights(currentNights);

  if (localStorage.getItem('trip_wizard_completed') !== 'true') {
    openTripWizardModal(true);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadLeaflet(initTripApp);
});