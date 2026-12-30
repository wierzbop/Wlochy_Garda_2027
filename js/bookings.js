/**
 * Obsługa formularza rezerwacji i kalkulatora rzeczywistych kosztów (rezerwacje.html)
 */

(function () {
  const STORAGE_KEY = 'trip_actual_bookings_data';
  let EUR_RATE = 4.2850;
  try {
    const cached = parseFloat(localStorage.getItem('nbp_eur_rate'));
    if (!isNaN(cached) && cached > 3 && cached < 6) EUR_RATE = cached;
  } catch (e) {}

  const s1In = document.getElementById('stage1-checkin');
  const s1Out = document.getElementById('stage1-checkout');
  const s1Nights = document.getElementById('stage1-nights');

  const s2In = document.getElementById('stage2-checkin');
  const s2Out = document.getElementById('stage2-checkout');
  const s2Nights = document.getElementById('stage2-nights');

  const enableS2 = document.getElementById('enable-stage2-check');
  const cardS2 = document.getElementById('stage2-card');

  function findSiteByName(siteName) {
    if (typeof REGIONS_DATA === 'undefined') return null;
    for (const rKey of ['garda', 'pisa', 'venice', 'istria', 'sardinia']) {
      const reg = REGIONS_DATA[rKey];
      if (reg && reg.sites) {
        const found = reg.sites.find(s => s.name === siteName);
        if (found) return { ...found, regionKey: rKey };
      }
    }
    return null;
  }

  function estimateSitePriceEur(siteObj, inDateStr, nights, tierName) {
    if (!siteObj) return 1000;
    let tierMult = 0.94; // domyślnie Comfort
    const tLower = (tierName || '').toLowerCase();
    if (tLower.includes('classic')) tierMult = 0.88;
    else if (tLower.includes('azure')) tierMult = 1.0;
    else if (tLower.includes('premium')) tierMult = 1.25;

    const checkIn = new Date(inDateStr || '2027-06-19');
    let seasonSum = 0;
    for (let i = 0; i < nights; i++) {
      const d = new Date(checkIn.getTime() + i * 24 * 3600 * 1000);
      const m = d.getMonth();
      const day = d.getDate();
      if (m === 5) {
        seasonSum += (day <= 25) ? 1.0 : 1.18;
      } else {
        seasonSum += 1.45; // lipiec
      }
    }
    const seasonMult = seasonSum / Math.max(1, nights);
    const baseAvgEur = (siteObj.minEur + siteObj.maxEur) / 2;
    return Math.round(baseAvgEur * tierMult * seasonMult * nights);
  }

  function syncNightsFromDates(inEl, outEl, nightsEl) {
    if (!inEl || !outEl || !nightsEl) return;
    const dIn = new Date(inEl.value);
    const dOut = new Date(outEl.value);
    if (!isNaN(dIn) && !isNaN(dOut) && dOut > dIn) {
      const diffDays = Math.round((dOut - dIn) / (24 * 3600 * 1000));
      nightsEl.value = diffDays;
    }
  }

  function syncDatesFromNights(inEl, outEl, nightsEl) {
    if (!inEl || !outEl || !nightsEl) return;
    const dIn = new Date(inEl.value);
    const n = parseInt(nightsEl.value, 10) || 1;
    if (!isNaN(dIn)) {
      const dOut = new Date(dIn.getTime() + n * 24 * 3600 * 1000);
      const pad = v => String(v).padStart(2, '0');
      outEl.value = `${dOut.getFullYear()}-${pad(dOut.getMonth() + 1)}-${pad(dOut.getDate())}`;
    }
  }

  function getDaysUntil(dateStr) {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    if (isNaN(target.getTime())) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatDaysLeft(days) {
    if (days < 0) {
      const abs = Math.abs(days);
      return `termin minął ${abs} ${abs === 1 ? 'dzień' : 'dni'} temu!`;
    }
    if (days === 0) return 'termin upływa dzisiaj!';
    if (days === 1) return 'został 1 dzień!';
    return `zostało ${days} dni`;
  }

  function validateBookingsAndDates(isS2) {
    const s1ValBox = document.getElementById('stage1-date-validation');
    const s2ValBox = document.getElementById('stage2-date-validation');
    const contValBox = document.getElementById('stages-continuity-validation');
    const hintEl = document.getElementById('stage-mode-hint');

    const dIn1 = new Date(s1In.value + 'T00:00:00');
    const dOut1 = new Date(s1Out.value + 'T00:00:00');
    const n1 = parseInt(s1Nights.value, 10) || 0;
    const diff1 = Math.round((dOut1 - dIn1) / (24 * 3600 * 1000));

    // Walidacja Etapu 1
    if (s1ValBox) {
      if (isNaN(dIn1.getTime()) || isNaN(dOut1.getTime())) {
        s1ValBox.innerHTML = '<div class="validation-pill validation-error">❌ Wprowadź poprawne daty zameldowania i wymeldowania w Etapie 1.</div>';
      } else if (dOut1 <= dIn1) {
        s1ValBox.innerHTML = '<div class="validation-pill validation-error">❌ Data wymeldowania w Etapie 1 musi być późniejsza niż data zameldowania!</div>';
      } else if (n1 !== diff1) {
        s1ValBox.innerHTML = `<div class="validation-pill validation-warning">⚠️ Rozbieżność w Etapie 1: Wybrany zakres dat (${s1In.value} – ${s1Out.value}) to <b>${diff1} nocy</b>, a w polu liczba nocy wpisano <b>${n1}</b>. <button type="button" class="btn btn-secondary" style="padding:2px 8px;font-size:11px;margin-left:6px" id="btn-fix-s1-nights">Dopasuj do kalendarza (${diff1} nocy)</button></div>`;
        const fixBtn = document.getElementById('btn-fix-s1-nights');
        if (fixBtn) {
          fixBtn.onclick = () => {
            s1Nights.value = diff1;
            applySiteEstimatesIfNoBooking(1);
            recalculateSummary();
          };
        }
      } else if (!isS2) {
        if (s1In.value === '2027-06-19' && s1Out.value === '2027-07-03' && n1 === 14) {
          s1ValBox.innerHTML = '<div class="validation-pill validation-info">✓ Pobyt stacjonarny pokrywa cały urlop (14 nocy: 19.06 – 03.07.2027).</div>';
        } else {
          s1ValBox.innerHTML = `<div class="validation-pill validation-warning">ℹ️ Wybrano ${n1} nocy (${s1In.value} – ${s1Out.value}). Cały turnus urlopowy we Włoszech to 14 nocy (19.06 – 03.07.2027). <button type="button" class="btn btn-secondary" style="padding:2px 8px;font-size:11px;margin-left:6px" id="btn-expand-full-stay">Ustaw pełne 14 nocy (19.06 – 03.07)</button></div>`;
          const expBtn = document.getElementById('btn-expand-full-stay');
          if (expBtn) {
            expBtn.onclick = () => {
              s1In.value = '2027-06-19';
              s1Out.value = '2027-07-03';
              s1Nights.value = 14;
              applySiteEstimatesIfNoBooking(1);
              recalculateSummary();
            };
          }
        }
      } else {
        s1ValBox.innerHTML = '';
      }
    }

    if (!isS2) {
      if (s2ValBox) s2ValBox.innerHTML = '';
      if (contValBox) contValBox.innerHTML = '';
      if (hintEl) hintEl.textContent = 'Tryb stacjonarny: 1 kemping na cały urlop';
      return;
    }

    if (hintEl) hintEl.textContent = 'Tryb objazdowy: podział na 2 kempingi';

    // Walidacja Etapu 2
    const dIn2 = new Date(s2In.value + 'T00:00:00');
    const dOut2 = new Date(s2Out.value + 'T00:00:00');
    const n2 = parseInt(s2Nights.value, 10) || 0;
    const diff2 = Math.round((dOut2 - dIn2) / (24 * 3600 * 1000));

    if (s2ValBox) {
      if (isNaN(dIn2.getTime()) || isNaN(dOut2.getTime())) {
        s2ValBox.innerHTML = '<div class="validation-pill validation-error">❌ Wprowadź poprawne daty zameldowania i wymeldowania w Etapie 2.</div>';
      } else if (dOut2 <= dIn2) {
        s2ValBox.innerHTML = '<div class="validation-pill validation-error">❌ Data wymeldowania w Etapie 2 musi być późniejsza niż data zameldowania!</div>';
      } else if (n2 !== diff2) {
        s2ValBox.innerHTML = `<div class="validation-pill validation-warning">⚠️ Rozbieżność w Etapie 2: Wybrany zakres dat (${s2In.value} – ${s2Out.value}) to <b>${diff2} nocy</b>, a w polu liczba nocy wpisano <b>${n2}</b>. <button type="button" class="btn btn-secondary" style="padding:2px 8px;font-size:11px;margin-left:6px" id="btn-fix-s2-nights">Dopasuj do kalendarza (${diff2} nocy)</button></div>`;
        const fixBtn2 = document.getElementById('btn-fix-s2-nights');
        if (fixBtn2) {
          fixBtn2.onclick = () => {
            s2Nights.value = diff2;
            applySiteEstimatesIfNoBooking(2);
            recalculateSummary();
          };
        }
      } else {
        s2ValBox.innerHTML = '';
      }
    }

    // Ciągłość między Etapem 1 a 2
    if (contValBox && !isNaN(dOut1.getTime()) && !isNaN(dIn2.getTime())) {
      if (s1Out.value !== s2In.value) {
        if (dIn2 < dOut1) {
          contValBox.innerHTML = `<div class="validation-pill validation-error" style="margin-top:8px">⚠️ <b>Konflikt dat między etapami:</b> Wymeldowanie z Etapu 1 (${s1Out.value}) jest późniejsze niż zameldowanie w Etapie 2 (${s2In.value}) – rezerwacje nakładają się na siebie!</div>`;
        } else {
          contValBox.innerHTML = `<div class="validation-pill validation-warning" style="margin-top:8px">⚠️ <b>Luka między etapami:</b> Wymeldowanie z Etapu 1 przypada na ${s1Out.value}, a zameldowanie w Etapie 2 na ${s2In.value} (brak noclegu w tym okresie).</div>`;
        }
      } else {
        const totalNightsBoth = n1 + n2;
        if (totalNightsBoth !== 14) {
          contValBox.innerHTML = `<div class="validation-pill validation-info" style="margin-top:8px">ℹ️ Płynne przejście między etapami w dniu <b>${s1Out.value}</b>. Łącznie zaplanowano ${totalNightsBoth} nocy (standardowy turnus: 14 nocy).</div>`;
        } else {
          contValBox.innerHTML = `<div class="validation-pill validation-info" style="margin-top:8px">✓ Ciągłość zachowana: Wymeldowanie Etap 1 = Zameldowanie Etap 2 (${s1Out.value}). Łącznie 14 nocy (19.06 – 03.07.2027).</div>`;
        }
      }
    }
  }

  function applySiteEstimatesIfNoBooking(stageNum) {
    const nrInput = document.getElementById(`stage${stageNum}-booking-nr`);
    const priceInput = document.getElementById(`stage${stageNum}-price-unit`);
    const curSelect = document.getElementById(`stage${stageNum}-currency`);
    const siteSelect = document.getElementById(`stage${stageNum}-site`);
    const inInput = document.getElementById(`stage${stageNum}-checkin`);
    const nightsInput = document.getElementById(`stage${stageNum}-nights`);
    const tierInput = document.getElementById(`stage${stageNum}-tier`);
    if (!nrInput || !priceInput || !siteSelect) return;

    // Jeśli użytkownik NIE wpisał własnego numeru rezerwacji, przeliczamy stawkę z metodologii
    if (!nrInput.value.trim()) {
      const site = findSiteByName(siteSelect.value);
      if (site) {
        const nights = parseInt(nightsInput.value, 10) || 7;
        const estEur = estimateSitePriceEur(site, inInput.value, nights, tierInput.value);
        if (curSelect.value === 'EUR') {
          priceInput.value = estEur;
        } else {
          priceInput.value = Math.round(estEur * EUR_RATE);
        }
      }
    }
  }

  function updateStatusBadges(isS2) {
    const s1Nr = (document.getElementById('stage1-booking-nr').value || '').trim();
    const s2Nr = (document.getElementById('stage2-booking-nr').value || '').trim();
    const b1 = document.getElementById('stage1-status-badge');
    const b2 = document.getElementById('stage2-status-badge');
    const banner = document.getElementById('booking-source-banner');

    if (b1) {
      b1.style.background = s1Nr ? '#dcfce7' : '#e0f2fe';
      b1.style.color = s1Nr ? '#166534' : '#0369a1';
      b1.textContent = s1Nr ? '🟢 Potwierdzona rezerwacja' : 'ℹ️ Szacunek wg metodologii';
    }
    if (b2) {
      b2.style.background = s2Nr ? '#dcfce7' : '#e0f2fe';
      b2.style.color = s2Nr ? '#166534' : '#0369a1';
      b2.textContent = s2Nr ? '🟢 Potwierdzona rezerwacja' : 'ℹ️ Szacunek wg metodologii';
    }

    if (banner) {
      const allConfirmed = s1Nr && (!isS2 || s2Nr);
      banner.style.background = allConfirmed ? '#ecfdf5' : '#eff6ff';
      banner.style.border = allConfirmed ? '1px solid #a7f3d0' : '1px solid #bfdbfe';
      banner.style.color = allConfirmed ? '#065f46' : '#1e40af';
      banner.innerHTML = allConfirmed
        ? '🟢 <b>Ceny z potwierdzonych rezerwacji:</b> Koszty wyliczone na podstawie wprowadzonych przez Ciebie numerów i kwot rezerwacji.'
        : 'ℹ️ <b>Dane szacunkowe:</b> Część lub całość kwot została wyznaczona na podstawie <b>opracowanej metodologii</b> i aktualnego kursu NBP (wpisz nr rezerwacji, aby potwierdzić ostateczny koszt).';
    }
  }

  function recalculateSummary() {
    const isS2 = enableS2 ? enableS2.checked : true;
    if (cardS2) cardS2.style.display = isS2 ? 'block' : 'none';

    // Etap 1
    const s1PriceUnit = parseFloat(document.getElementById('stage1-price-unit').value) || 0;
    const s1Cur = document.getElementById('stage1-currency').value;
    const s1Extras = parseFloat(document.getElementById('stage1-extras').value) || 0;
    const s1DepositUnit = parseFloat(document.getElementById('stage1-deposit').value) || 0;
    const s1DueDate = document.getElementById('stage1-due-date').value;

    const s1UnitPln = s1Cur === 'EUR' ? s1PriceUnit * EUR_RATE : s1PriceUnit;
    const s1DepositUnitPln = s1Cur === 'EUR' ? s1DepositUnit * EUR_RATE : s1DepositUnit;

    // Etap 2
    let s2UnitPln = 0;
    let s2DepositUnitPln = 0;
    let s2Extras = 0;
    let s2DueDate = '';
    if (isS2) {
      const s2PriceUnit = parseFloat(document.getElementById('stage2-price-unit').value) || 0;
      const s2Cur = document.getElementById('stage2-currency').value;
      s2Extras = parseFloat(document.getElementById('stage2-extras').value) || 0;
      const s2DepositUnit = parseFloat(document.getElementById('stage2-deposit').value) || 0;
      s2DueDate = document.getElementById('stage2-due-date').value;

      s2UnitPln = s2Cur === 'EUR' ? s2PriceUnit * EUR_RATE : s2PriceUnit;
      s2DepositUnitPln = s2Cur === 'EUR' ? s2DepositUnit * EUR_RATE : s2DepositUnit;
    }

    // Transport i ubezpieczenie (1 auto + polisa rodziny)
    const tollPln = parseFloat(document.getElementById('travel-toll-pln').value) || 0;
    const fuelPln = parseFloat(document.getElementById('travel-fuel-pln').value) || 0;
    const insurancePln = parseFloat(document.getElementById('travel-insurance-pln') ? document.getElementById('travel-insurance-pln').value : 0) || 0;
    const travelTotalPln = tollPln + fuelPln + insurancePln;

    // Koszt 1 rodziny (1 domek z etapu 1 + 1 domek z etapu 2 + 1 auto + polisa)
    const stayOnlyPln = Math.round(s1UnitPln + (isS2 ? s2UnitPln : 0) + s1Extras + (isS2 ? s2Extras : 0));
    const familyPln = Math.round(stayOnlyPln + travelTotalPln);
    const familyEur = Math.round(familyPln / EUR_RATE);
    const familyDepositPln = Math.round(s1DepositUnitPln + (isS2 ? s2DepositUnitPln : 0));
    const familyRemainingPln = Math.max(0, Math.round(s1UnitPln - s1DepositUnitPln + (isS2 ? s2UnitPln - s2DepositUnitPln : 0) + s1Extras + (isS2 ? s2Extras : 0)));
    
    const familyMembersSelect = document.getElementById('family-members-count');
    const familyMembers = familyMembersSelect ? (parseInt(familyMembersSelect.value, 10) || 4) : 4;

    // Per capita: sam domek vs całość
    const perPersonStayPln = Math.round(stayOnlyPln / familyMembers);
    const perPersonStay3Pln = Math.round(stayOnlyPln / 3);
    const perPersonStay4Pln = Math.round(stayOnlyPln / 4);

    const perPersonPln = Math.round(familyPln / familyMembers);
    const perPerson3Pln = Math.round(familyPln / 3);
    const perPerson4Pln = Math.round(familyPln / 4);

    document.getElementById('sum-family-pln').textContent = `~${familyPln.toLocaleString('pl-PL')} zł`;
    document.getElementById('sum-family-eur').textContent = `~${familyEur.toLocaleString('pl-PL')} €`;

    const stayPersonEl = document.getElementById('sum-person-stay-pln');
    const stayPersonAltEl = document.getElementById('sum-person-stay-alt');
    if (stayPersonEl) stayPersonEl.textContent = `~${perPersonStayPln.toLocaleString('pl-PL')} zł / os.`;
    if (stayPersonAltEl) stayPersonAltEl.innerHTML = `3 os.: <b>~${perPersonStay3Pln.toLocaleString('pl-PL')} zł</b> · 4 os.: <b>~${perPersonStay4Pln.toLocaleString('pl-PL')} zł</b>`;

    document.getElementById('sum-person-pln').textContent = `~${perPersonPln.toLocaleString('pl-PL')} zł / os.`;
    const altEl = document.getElementById('sum-person-alt');
    if (altEl) {
      altEl.innerHTML = `3 os.: <b>~${perPerson3Pln.toLocaleString('pl-PL')} zł</b> · 4 os.: <b>~${perPerson4Pln.toLocaleString('pl-PL')} zł</b>`;
    }

    const balanceEl = document.getElementById('sum-family-balance');
    if (balanceEl) {
      let dueText = '';
      if (s1DueDate) dueText += ` (Etap 1 do ${s1DueDate})`;
      if (isS2 && s2DueDate) dueText += ` (Etap 2 do ${s2DueDate})`;
      balanceEl.innerHTML = `Wpłacono zaliczek: <b>~${familyDepositPln.toLocaleString('pl-PL')} zł</b><br>` +
        `Pozostało do dopłaty: <b>~${familyRemainingPln.toLocaleString('pl-PL')} zł</b>${dueText ? `<br><small style="color:#047857">${dueText}</small>` : ''}`;
    }

    updateStatusBadges(isS2);
    validateBookingsAndDates(isS2);

    const countdownEl = document.getElementById('due-countdown-box');
    if (countdownEl) {
      const items = [];
      const s1Rem = s1UnitPln - s1DepositUnitPln;
      const s2Rem = isS2 ? (s2UnitPln - s2DepositUnitPln) : 0;

      if (s1DueDate && s1Rem > 0) {
        const d1 = getDaysUntil(s1DueDate);
        if (d1 !== null) {
          items.push({
            stage: 'Etap 1',
            date: s1DueDate,
            days: d1,
            remPln: Math.round(s1Rem)
          });
        }
      }

      if (isS2 && s2DueDate && s2Rem > 0) {
        const d2 = getDaysUntil(s2DueDate);
        if (d2 !== null) {
          items.push({
            stage: 'Etap 2',
            date: s2DueDate,
            days: d2,
            remPln: Math.round(s2Rem)
          });
        }
      }

      if (items.length === 0) {
        if (familyRemainingPln <= 0 && (s1PriceUnit > 0 || (isS2 && s2PriceUnit > 0))) {
          countdownEl.style.display = 'block';
          countdownEl.className = 'countdown-alert alert-success';
          countdownEl.innerHTML = '🎉 <b>Wszystkie opłaty uregulowane!</b> Brak zaległości w dopłatach.';
        } else {
          countdownEl.style.display = 'none';
        }
      } else {
        items.sort((a, b) => a.days - b.days);
        const closest = items[0];
        let alertClass = 'alert-info';
        if (closest.days <= 7) alertClass = 'alert-danger';
        else if (closest.days <= 30) alertClass = 'alert-warning';

        countdownEl.style.display = 'block';
        countdownEl.className = `countdown-alert ${alertClass}`;
        const lines = items.map(item => {
          const badgeText = formatDaysLeft(item.days);
          const isUrgent = item.days <= 30;
          return `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;gap:6px">` +
            `<span><b>${item.stage}:</b> do ${item.date}</span>` +
            `<span class="due-badge ${isUrgent ? 'badge-urgent' : ''}">${badgeText}</span>` +
            `</div>`;
        }).join('');

        countdownEl.innerHTML = `
          <div style="font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.3px;display:flex;align-items:center;gap:5px">
            ⏳ Odliczanie do dopłaty reszty:
          </div>
          ${lines}
        `;
      }
    }

    saveStateToStorage();
  }

  function saveStateToStorage() {
    const data = {
      isS2: enableS2 ? enableS2.checked : true,
      s1: {
        site: document.getElementById('stage1-site').value,
        in: s1In.value,
        out: s1Out.value,
        nights: s1Nights.value,
        op: document.getElementById('stage1-operator').value,
        tier: document.getElementById('stage1-tier').value,
        nr: document.getElementById('stage1-booking-nr').value,
        price: document.getElementById('stage1-price-unit').value,
        cur: document.getElementById('stage1-currency').value,
        extras: document.getElementById('stage1-extras').value,
        deposit: document.getElementById('stage1-deposit').value,
        dueDate: document.getElementById('stage1-due-date').value
      },
      s2: {
        site: document.getElementById('stage2-site').value,
        in: s2In.value,
        out: s2Out.value,
        nights: s2Nights.value,
        op: document.getElementById('stage2-operator').value,
        tier: document.getElementById('stage2-tier').value,
        nr: document.getElementById('stage2-booking-nr').value,
        price: document.getElementById('stage2-price-unit').value,
        cur: document.getElementById('stage2-currency').value,
        extras: document.getElementById('stage2-extras').value,
        deposit: document.getElementById('stage2-deposit').value,
        dueDate: document.getElementById('stage2-due-date').value
      },
      travel: {
        toll: document.getElementById('travel-toll-pln').value,
        fuel: document.getElementById('travel-fuel-pln').value,
        insurance: document.getElementById('travel-insurance-pln') ? document.getElementById('travel-insurance-pln').value : '250',
      },
      familyMembers: document.getElementById('family-members-count') ? document.getElementById('family-members-count').value : '4'
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function loadStateFromStorage() {
    let data = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) data = JSON.parse(raw);
    } catch (e) {}

    if (!data) return;
    if (enableS2 && typeof data.isS2 !== 'undefined') enableS2.checked = data.isS2;
    if (data.s1) {
      if (data.s1.site) document.getElementById('stage1-site').value = data.s1.site;
      if (data.s1.in) s1In.value = data.s1.in;
      if (data.s1.out) s1Out.value = data.s1.out;
      if (data.s1.nights) s1Nights.value = data.s1.nights;
      if (data.s1.op) document.getElementById('stage1-operator').value = data.s1.op;
      if (data.s1.tier) document.getElementById('stage1-tier').value = data.s1.tier;
      if (data.s1.nr) document.getElementById('stage1-booking-nr').value = data.s1.nr;
      if (data.s1.price) document.getElementById('stage1-price-unit').value = data.s1.price;
      if (data.s1.cur) document.getElementById('stage1-currency').value = data.s1.cur;
      if (data.s1.extras) document.getElementById('stage1-extras').value = data.s1.extras;
      if (data.s1.deposit !== undefined) document.getElementById('stage1-deposit').value = data.s1.deposit;
      if (data.s1.dueDate) document.getElementById('stage1-due-date').value = data.s1.dueDate;
    }
    if (data.s2) {
      if (data.s2.site) document.getElementById('stage2-site').value = data.s2.site;
      if (data.s2.in) s2In.value = data.s2.in;
      if (data.s2.out) s2Out.value = data.s2.out;
      if (data.s2.nights) s2Nights.value = data.s2.nights;
      if (data.s2.op) document.getElementById('stage2-operator').value = data.s2.op;
      if (data.s2.tier) document.getElementById('stage2-tier').value = data.s2.tier;
      if (data.s2.nr) document.getElementById('stage2-booking-nr').value = data.s2.nr;
      if (data.s2.price) document.getElementById('stage2-price-unit').value = data.s2.price;
      if (data.s2.cur) document.getElementById('stage2-currency').value = data.s2.cur;
      if (data.s2.extras) document.getElementById('stage2-extras').value = data.s2.extras;
      if (data.s2.deposit !== undefined) document.getElementById('stage2-deposit').value = data.s2.deposit;
      if (data.s2.dueDate) document.getElementById('stage2-due-date').value = data.s2.dueDate;
    }
    if (data.travel) {
      if (data.travel.toll) document.getElementById('travel-toll-pln').value = data.travel.toll;
      if (data.travel.fuel) document.getElementById('travel-fuel-pln').value = data.travel.fuel;
      if (data.travel.insurance !== undefined && document.getElementById('travel-insurance-pln')) {
        document.getElementById('travel-insurance-pln').value = data.travel.insurance;
      }
    }
    if (data.familyMembers) {
      const famSelect = document.getElementById('family-members-count');
      if (famSelect) famSelect.value = data.familyMembers;
    }
  }

  const s1Site = document.getElementById('stage1-site');
  const s2Site = document.getElementById('stage2-site');
  const s1Tier = document.getElementById('stage1-tier');
  const s2Tier = document.getElementById('stage2-tier');

  if (s1Site) s1Site.addEventListener('change', () => { applySiteEstimatesIfNoBooking(1); recalculateSummary(); });
  if (s2Site) s2Site.addEventListener('change', () => { applySiteEstimatesIfNoBooking(2); recalculateSummary(); });

  s1In.addEventListener('change', () => {
    syncNightsFromDates(s1In, s1Out, s1Nights);
    applySiteEstimatesIfNoBooking(1);
    recalculateSummary();
  });
  s1Out.addEventListener('change', () => {
    syncNightsFromDates(s1In, s1Out, s1Nights);
    applySiteEstimatesIfNoBooking(1);
    const s2Nr = (document.getElementById('stage2-booking-nr').value || '').trim();
    if (!s2Nr && enableS2 && enableS2.checked) {
      // Automatycznie łączymy zameldowanie Etapu 2 z dniem wymeldowania z Etapu 1
      s2In.value = s1Out.value;
      syncNightsFromDates(s2In, s2Out, s2Nights);
      applySiteEstimatesIfNoBooking(2);
    }
    recalculateSummary();
  });
  s1Nights.addEventListener('input', () => {
    syncDatesFromNights(s1In, s1Out, s1Nights);
    applySiteEstimatesIfNoBooking(1);
    recalculateSummary();
  });

  s2In.addEventListener('change', () => {
    syncNightsFromDates(s2In, s2Out, s2Nights);
    applySiteEstimatesIfNoBooking(2);
    recalculateSummary();
  });
  s2Out.addEventListener('change', () => {
    syncNightsFromDates(s2In, s2Out, s2Nights);
    applySiteEstimatesIfNoBooking(2);
    recalculateSummary();
  });
  s2Nights.addEventListener('input', () => {
    syncDatesFromNights(s2In, s2Out, s2Nights);
    applySiteEstimatesIfNoBooking(2);
    recalculateSummary();
  });

  if (s1Tier) s1Tier.addEventListener('change', () => { applySiteEstimatesIfNoBooking(1); recalculateSummary(); });
  if (s2Tier) s2Tier.addEventListener('change', () => { applySiteEstimatesIfNoBooking(2); recalculateSummary(); });

  if (enableS2) {
    enableS2.addEventListener('change', () => {
      const isS2 = enableS2.checked;
      const s1Nr = (document.getElementById('stage1-booking-nr').value || '').trim();
      const s2Nr = (document.getElementById('stage2-booking-nr').value || '').trim();

      if (!isS2) {
        // Tryb stacjonarny: rozszerzamy pobyt w domku 1 na cały urlop (14 nocy: 19.06 - 03.07)
        if (!s1Nr || parseInt(s1Nights.value, 10) <= 7) {
          s1In.value = '2027-06-19';
          s1Out.value = '2027-07-03';
          s1Nights.value = 14;
          applySiteEstimatesIfNoBooking(1);
        }
      } else {
        // Powrót do 2 etapów: przywracamy podział 6 + 8 nocy
        if (!s1Nr && parseInt(s1Nights.value, 10) >= 13) {
          s1In.value = '2027-06-19';
          s1Out.value = '2027-06-25';
          s1Nights.value = 6;
          applySiteEstimatesIfNoBooking(1);
        }
        if (!s2Nr) {
          s2In.value = '2027-06-25';
          s2Out.value = '2027-07-03';
          s2Nights.value = 8;
          applySiteEstimatesIfNoBooking(2);
        }
      }
      recalculateSummary();
    });
  }

  document.querySelectorAll('.form-control').forEach(el => {
    el.addEventListener('input', recalculateSummary);
    el.addEventListener('change', recalculateSummary);
  });

  const copyBtn = document.getElementById('btn-copy-summary');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const isS2 = enableS2 ? enableS2.checked : true;
      const s1Site = document.getElementById('stage1-site').value;
      const s1Dates = `${s1In.value} – ${s1Out.value} (${s1Nights.value} nocy)`;
      const s1Due = document.getElementById('stage1-due-date').value;
      const d1 = getDaysUntil(s1Due);
      const d1Text = d1 !== null ? ` (${formatDaysLeft(d1)})` : '';
      const s2Site = document.getElementById('stage2-site').value;
      const s2Dates = `${s2In.value} – ${s2Out.value} (${s2Nights.value} nocy)`;
      const s2Due = document.getElementById('stage2-due-date').value;
      const d2 = getDaysUntil(s2Due);
      const d2Text = d2 !== null ? ` (${formatDaysLeft(d2)})` : '';
      const familyPln = document.getElementById('sum-family-pln').textContent;
      const personPln = document.getElementById('sum-person-pln').textContent;
      const balanceEl = document.getElementById('sum-family-balance');
      const balanceText = balanceEl ? balanceEl.innerText.replace(/\n/g, ' · ') : '';
      const altEl = document.getElementById('sum-person-alt');
      const altText = altEl ? altEl.innerText.trim() : '';

      const text = `🇮🇹 *PODSUMOWANIE REZERWACJI WŁOCHY 2027 (1 RODZINA)*\n\n` +
        `🏕️ *Etap 1:* ${s1Site}\n📅 Termin: ${s1Dates}${s1Due ? `\n⏳ Termin dopłaty: ${s1Due}${d1Text}` : ''}\n\n` +
        (isS2 ? `🏖️ *Etap 2:* ${s2Site}\n📅 Termin: ${s2Dates}${s2Due ? `\n⏳ Termin dopłaty: ${s2Due}${d2Text}` : ''}\n\n` : '') +
        `💳 *Status płatności 1 rodziny:* ${balanceText}\n\n` +
        `👨‍👩‍👧‍👦 *Dla 1 rodziny (1 domek + auto + polisa):* ${familyPln}\n` +
        `👤 *Na 1 osobę:* ${personPln}` + (altText ? `\n   _(${altText})_` : '');

      navigator.clipboard.writeText(text).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = '✓ Skopiowano do schowka!';
        setTimeout(() => (copyBtn.textContent = original), 2200);
      });
    });
  }

  const resetBtn = document.getElementById('btn-reset-bookings');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Czy na pewno chcesz wyczyścić zapisane dane rezerwacji i przywrócić domyślne?')) {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        window.location.reload();
      }
    });
  }

  // EKSPORT I IMPORT DANYCH LOCALSTORAGE (JSON)
  const exportBtn = document.getElementById('btn-export-json');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const backup = {};
      const relevantKeys = [
        'trip_actual_bookings_data',
        'trip_wizard_completed',
        'trip_multi_stage_enabled',
        'trip_total_vacation_nights',
        'trip_route_plan',
        'trip_stage1_nights',
        'trip_stage2_nights',
        'eurocamp_tier',
        'nbp_eur_rate',
        'garda_nights',
        'garda_route_day',
        'garda_route_time',
        'garda_route_duration',
        'garda_fuel_consumption',
        'garda_fuel_price_pln',
        'garda_fuel_price_eur'
      ];
      relevantKeys.forEach(k => {
        const val = localStorage.getItem(k);
        if (val !== null) backup[k] = val;
      });
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().split('T')[0];
      a.href = url;
      a.download = `wlochy_2027_rezerwacje_backup_${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  const importInput = document.getElementById('import-json-input');
  if (importInput) {
    importInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
          alert('✓ Dane zostały pomyślnie zaimportowane!');
          window.location.reload();
        } catch (err) {
          alert('❌ Błąd pliku kopii zapasowej: nieprawidłowy format JSON.');
        }
      };
      reader.readAsText(file);
    });
  }

  loadStateFromStorage();
  recalculateSummary();
})();