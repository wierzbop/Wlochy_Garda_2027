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

  function recalculateSummary() {
    const isS2 = enableS2 ? enableS2.checked : true;
    if (cardS2) cardS2.style.display = isS2 ? 'block' : 'none';

    // Etap 1
    const s1PriceUnit = parseFloat(document.getElementById('stage1-price-unit').value) || 0;
    const s1Cur = document.getElementById('stage1-currency').value;
    const s1Units = parseInt(document.getElementById('stage1-unit-count').value, 10) || 1;
    const s1Extras = parseFloat(document.getElementById('stage1-extras').value) || 0;
    const s1DepositUnit = parseFloat(document.getElementById('stage1-deposit').value) || 0;
    const s1DueDate = document.getElementById('stage1-due-date').value;

    const s1UnitPln = s1Cur === 'EUR' ? s1PriceUnit * EUR_RATE : s1PriceUnit;
    const s1DepositUnitPln = s1Cur === 'EUR' ? s1DepositUnit * EUR_RATE : s1DepositUnit;
    const s1TotalPln = s1UnitPln * s1Units + s1Extras;

    // Etap 2
    let s2TotalPln = 0;
    let s2UnitPln = 0;
    let s2DepositUnitPln = 0;
    let s2Units = 1;
    let s2DueDate = '';
    if (isS2) {
      const s2PriceUnit = parseFloat(document.getElementById('stage2-price-unit').value) || 0;
      const s2Cur = document.getElementById('stage2-currency').value;
      s2Units = parseInt(document.getElementById('stage2-unit-count').value, 10) || 1;
      const s2Extras = parseFloat(document.getElementById('stage2-extras').value) || 0;
      const s2DepositUnit = parseFloat(document.getElementById('stage2-deposit').value) || 0;
      s2DueDate = document.getElementById('stage2-due-date').value;

      s2UnitPln = s2Cur === 'EUR' ? s2PriceUnit * EUR_RATE : s2PriceUnit;
      s2DepositUnitPln = s2Cur === 'EUR' ? s2DepositUnit * EUR_RATE : s2DepositUnit;
      s2TotalPln = s2UnitPln * s2Units + s2Extras;
    }

    // Transport
    const tollPln = parseFloat(document.getElementById('travel-toll-pln').value) || 0;
    const fuelPln = parseFloat(document.getElementById('travel-fuel-pln').value) || 0;
    const cars = parseInt(document.getElementById('travel-cars-count').value, 10) || 1;
    const travelTotalPln = (tollPln + fuelPln) * cars;

    // Sumy
    const totalPln = Math.round(s1TotalPln + s2TotalPln + travelTotalPln);
    const totalEur = Math.round(totalPln / EUR_RATE);

    // Koszt 1 rodziny (1 domek z etapu 1 + 1 domek z etapu 2 + 1 auto)
    const familyPln = Math.round(s1UnitPln + (isS2 ? s2UnitPln : 0) + (s1Extras / s1Units) + (isS2 ? (parseFloat(document.getElementById('stage2-extras').value) || 0) / s2Units : 0) + (tollPln + fuelPln));
    const familyEur = Math.round(familyPln / EUR_RATE);
    const familyDepositPln = Math.round(s1DepositUnitPln + (isS2 ? s2DepositUnitPln : 0));
    const familyRemainingPln = Math.max(0, Math.round(s1UnitPln - s1DepositUnitPln + (isS2 ? s2UnitPln - s2DepositUnitPln : 0) + (s1Extras / s1Units) + (isS2 ? (parseFloat(document.getElementById('stage2-extras').value) || 0) / s2Units : 0)));
    const perPersonPln = Math.round(totalPln / 8);

    document.getElementById('sum-total-pln').textContent = `~${totalPln.toLocaleString('pl-PL')} zł`;
    document.getElementById('sum-total-eur').textContent = `~${totalEur.toLocaleString('pl-PL')} €`;
    document.getElementById('sum-family-pln').textContent = `~${familyPln.toLocaleString('pl-PL')} zł`;
    document.getElementById('sum-family-eur').textContent = `~${familyEur.toLocaleString('pl-PL')} €`;
    document.getElementById('sum-person-pln').textContent = `~${perPersonPln.toLocaleString('pl-PL')} zł / os.`;

    const balanceEl = document.getElementById('sum-family-balance');
    if (balanceEl) {
      let dueText = '';
      if (s1DueDate) dueText += ` (Etap 1 do ${s1DueDate})`;
      if (isS2 && s2DueDate) dueText += ` (Etap 2 do ${s2DueDate})`;
      balanceEl.innerHTML = `Wpłacono zaliczek: <b>~${familyDepositPln.toLocaleString('pl-PL')} zł</b><br>` +
        `Pozostało do dopłaty: <b>~${familyRemainingPln.toLocaleString('pl-PL')} zł</b>${dueText ? `<br><small style="color:#047857">${dueText}</small>` : ''}`;
    }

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
        units: document.getElementById('stage1-unit-count').value,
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
        units: document.getElementById('stage2-unit-count').value,
        extras: document.getElementById('stage2-extras').value,
        deposit: document.getElementById('stage2-deposit').value,
        dueDate: document.getElementById('stage2-due-date').value
      },
      travel: {
        toll: document.getElementById('travel-toll-pln').value,
        fuel: document.getElementById('travel-fuel-pln').value,
        cars: document.getElementById('travel-cars-count').value
      }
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
      if (data.s1.units) document.getElementById('stage1-unit-count').value = data.s1.units;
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
      if (data.s2.units) document.getElementById('stage2-unit-count').value = data.s2.units;
      if (data.s2.extras) document.getElementById('stage2-extras').value = data.s2.extras;
      if (data.s2.deposit !== undefined) document.getElementById('stage2-deposit').value = data.s2.deposit;
      if (data.s2.dueDate) document.getElementById('stage2-due-date').value = data.s2.dueDate;
    }
    if (data.travel) {
      if (data.travel.toll) document.getElementById('travel-toll-pln').value = data.travel.toll;
      if (data.travel.fuel) document.getElementById('travel-fuel-pln').value = data.travel.fuel;
      if (data.travel.cars) document.getElementById('travel-cars-count').value = data.travel.cars;
    }
  }

  s1In.addEventListener('change', () => { syncNightsFromDates(s1In, s1Out, s1Nights); recalculateSummary(); });
  s1Out.addEventListener('change', () => { syncNightsFromDates(s1In, s1Out, s1Nights); recalculateSummary(); });
  s1Nights.addEventListener('input', () => { syncDatesFromNights(s1In, s1Out, s1Nights); recalculateSummary(); });

  s2In.addEventListener('change', () => { syncNightsFromDates(s2In, s2Out, s2Nights); recalculateSummary(); });
  s2Out.addEventListener('change', () => { syncNightsFromDates(s2In, s2Out, s2Nights); recalculateSummary(); });
  s2Nights.addEventListener('input', () => { syncDatesFromNights(s2In, s2Out, s2Nights); recalculateSummary(); });

  if (enableS2) enableS2.addEventListener('change', recalculateSummary);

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
      const totalPln = document.getElementById('sum-total-pln').textContent;
      const familyPln = document.getElementById('sum-family-pln').textContent;
      const personPln = document.getElementById('sum-person-pln').textContent;
      const balanceEl = document.getElementById('sum-family-balance');
      const balanceText = balanceEl ? balanceEl.innerText.replace(/\n/g, ' · ') : '';

      const text = `🇮🇹 *PODSUMOWANIE REZERWACJI WŁOCHY 2027 (8 OSÓB / 2 RODZINY)*\n\n` +
        `🏕️ *Etap 1:* ${s1Site}\n📅 Termin: ${s1Dates}${s1Due ? `\n⏳ Termin dopłaty: ${s1Due}${d1Text}` : ''}\n\n` +
        (isS2 ? `🏖️ *Etap 2:* ${s2Site}\n📅 Termin: ${s2Dates}${s2Due ? `\n⏳ Termin dopłaty: ${s2Due}${d2Text}` : ''}\n\n` : '') +
        `💳 *Status płatności 1 rodziny:* ${balanceText}\n\n` +
        `👨‍👩‍👧‍👦 *Dla 1 rodziny (4 os. + auto):* ${familyPln}\n` +
        `👤 *Na 1 osobę:* ${personPln}\n` +
        `💰 *Razem cały wyjazd (2 domki / 8 os.):* ${totalPln}`;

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

  loadStateFromStorage();
  recalculateSummary();
})();