/**
 * js/wizard.js
 * Moduł interaktywnego kreatora wyjazdu, wyszukiwarki regionów i podglądu pętli.
 */

const TripWizard = (function () {
  function open(options) {
    const {
      isInitial = false,
      currentRegionKey = 'garda',
      isMultiStageEnabled = true,
      stage1Region = 'garda',
      stage2Region = 'pisa',
      totalVacationNights = 14,
      stage1Nights = 6,
      eurPlnRate = 4.285,
      fuelConsumption = 7.0,
      fuelPricePln = 6.65,
      onSave
    } = options;

    let wizardModal = document.getElementById('trip-wizard-modal');
    if (!wizardModal) {
      wizardModal = document.createElement('div');
      wizardModal.id = 'trip-wizard-modal';
      wizardModal.className = 'wizard-backdrop';
      wizardModal.innerHTML = `
        <div class="wizard-modal">
          <div class="wizard-header">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div>
            <h2>🧭 Zaplanuj Swój Wyjazd · Włochy 2027</h2>
            <p>Wybierz formułę urlopu, kempingi oraz podział dni (18.06 – 04.07.2027)</p>
              </div>
              <button type="button" id="wz-btn-close-top" style="background:none;border:none;color:#fff;font-size:24px;cursor:pointer;line-height:1">&times;</button>
            </div>
          </div>
          <div class="wizard-body">
            <div>
              <label for="wz-region-search" class="wizard-section-title">🔍 Wyszukiwarka regionów w bazie:</label>
              <input type="text" id="wz-region-search" placeholder="Wpisz np. Balaton, Istria, Garda, Piza, Bari, Bled..." style="width:100%;padding:9px 12px;border:1px solid #bacbd5;border-radius:8px;font-size:13.5px;margin-bottom:6px">
            </div>

            <div>
              <div class="wizard-section-title">1. Formuła wyjazdu:</div>
              <div class="wizard-choice-grid">
                <button type="button" class="wizard-card-btn" id="wz-mode-multi">
                  <b style="color:#096c88;display:block">🗺️ Trasa 2-etapowa (Objazd)</b>
                  <small style="color:#557082">Dwa regiony, pętla z dojazdem i transferem</small>
                </button>
                <button type="button" class="wizard-card-btn" id="wz-mode-single">
                  <b style="color:#123c55;display:block">🏨 Pobyt stacjonarny</b>
                  <small style="color:#557082">Cały urlop na 1 wybranym kempingu</small>
                </button>
              </div>
            </div>

            <div id="wz-box-route-multi">
              <div class="wizard-section-title">2. Szybkie popularne pętle lub wybór własny:</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
                <button type="button" class="chip-btn" id="wz-quick-gp">🏞️ Garda ➔ 🏖️ Piza</button>
                <button type="button" class="chip-btn" id="wz-quick-gv">🏞️ Garda ➔ 🎭 Wenecja</button>
                <button type="button" class="chip-btn" id="wz-quick-gi">🏞️ Garda ➔ 🇭🇷 Istria</button>
                <button type="button" class="chip-btn" id="wz-quick-bi">🇭🇺 Balaton ➔ 🇭🇷 Istria</button>
                <button type="button" class="chip-btn" id="wz-quick-gbari">🏞️ Garda ➔ 🇮🇹 Apulia (Bari)</button>
              </div>
              <div class="wizard-choice-grid">
                <div>
                  <label for="wz-select-s1" style="font-size:12px;font-weight:700;color:#123c55;display:block;margin-bottom:4px">⛺ Etap 1 (Baza startowa):</label>
                  <select id="wz-select-s1" style="width:100%;padding:8px 10px;border:1px solid #bacbd5;border-radius:8px;font-size:13px;font-weight:600;color:#123c55"></select>
                </div>
                <div>
                  <label for="wz-select-s2" style="font-size:12px;font-weight:700;color:#123c55;display:block;margin-bottom:4px">🏖️ Etap 2 (Drugi region):</label>
                  <select id="wz-select-s2" style="width:100%;padding:8px 10px;border:1px solid #bacbd5;border-radius:8px;font-size:13px;font-weight:600;color:#123c55"></select>
                </div>
              </div>
            </div>

            <div id="wz-box-route-single" style="display:none">
              <div class="wizard-section-title">2. Wybierz region docelowy (pobyt stacjonarny):</div>
              <div id="wz-single-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;max-height:180px;overflow-y:auto;padding:2px"></div>
            </div>

            <div id="wz-live-route-preview" style="background:#eef6f9;border:1px solid #c0dce8;border-radius:10px;padding:12px 14px;font-size:12.5px;line-height:1.5;color:#123c55">
            </div>

            <div>
              <div class="wizard-section-title">3. Łączny czas urlopu:</div>
              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                <select id="wz-select-total" style="padding:8px 12px;border:1px solid #bacbd5;border-radius:8px;font-size:14px;font-weight:700;color:#123c55">
                  <option value="10">10 nocy (sob. 19.06 – wt. 29.06)</option>
                  <option value="11">11 nocy (sob. 19.06 – śr. 30.06)</option>
                  <option value="12">12 nocy (sob. 19.06 – czw. 01.07)</option>
                  <option value="13">13 nocy (sob. 19.06 – pt. 02.07)</option>
                  <option value="14">14 nocy (standard: sob. 19.06 – sob. 03.07)</option>
                </select>
                <span style="font-size:12px;color:#27ae60;font-weight:700">🇵🇱 Powrót do Polski: niedziela przed południem</span>
              </div>
            </div>

            <div id="wz-box-split">
              <div class="wizard-section-title">4. Podział nocy między etapami:</div>
              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                <label for="wz-range-stage1" style="font-size:13px;font-weight:600;color:#123c55">Etap 1:</label>
                <input type="range" id="wz-range-stage1" min="2" max="12" value="6" style="flex:1;min-width:140px">
                <b id="wz-val-stage1" style="color:#096c88;font-size:14px">6 nocy</b>
              </div>
              <div id="wz-split-summary" style="margin-top:8px;background:#f0f7fa;border:1px solid #cce2ee;border-radius:8px;padding:8px 12px;font-size:12px;color:#335266">
              </div>
            </div>
          </div>
          <div class="wizard-footer">
            <button type="button" class="btn btn-secondary" id="wz-btn-cancel">Anuluj</button>
            <button type="button" class="btn" id="wz-btn-submit" style="padding:10px 18px;font-size:14px">Zatwierdź i przejdź do kempingów ➔</button>
          </div>
        </div>
      `;
      document.body.appendChild(wizardModal);
    }

    let wzMulti = typeof isMultiStageEnabled === 'boolean' ? isMultiStageEnabled : true;
    let wzS1Reg = stage1Region || 'garda';
    let wzS2Reg = stage2Region || 'pisa';
    let wzSingleDest = stage1Region || currentRegionKey || 'garda';
    let wzTotal = parseInt(totalVacationNights, 10) || 14;
    let wzS1 = Math.min(wzTotal - 2, Math.max(2, parseInt(stage1Nights, 10) || 6));

    const btnMulti = document.getElementById('wz-mode-multi');
    const btnSingle = document.getElementById('wz-mode-single');
    const boxMulti = document.getElementById('wz-box-route-multi');
    const boxSingle = document.getElementById('wz-box-route-single');
    const boxSplit = document.getElementById('wz-box-split');
    const selS1 = document.getElementById('wz-select-s1');
    const selS2 = document.getElementById('wz-select-s2');
    const singleGrid = document.getElementById('wz-single-grid');
    const searchInput = document.getElementById('wz-region-search');
    const previewBox = document.getElementById('wz-live-route-preview');
    const selTotal = document.getElementById('wz-select-total');
    const rangeS1 = document.getElementById('wz-range-stage1');
    const valS1 = document.getElementById('wz-val-stage1');
    const splitSum = document.getElementById('wz-split-summary');

    function populateSelects(q = '') {
      const normQ = q.toLowerCase().trim();
      const keys = Object.keys(REGIONS_DATA).filter(k => k !== 'transfers' && k !== 'sardinia');
      const filtered = keys.filter(k => {
        const r = REGIONS_DATA[k];
        if (!normQ) return true;
        return (r.name || '').toLowerCase().includes(normQ) || (r.shortName || '').toLowerCase().includes(normQ);
      });

      selS1.innerHTML = filtered.map(k => `<option value="${k}">${REGIONS_DATA[k].shortName || REGIONS_DATA[k].name}</option>`).join('');
      selS2.innerHTML = filtered.map(k => `<option value="${k}">${REGIONS_DATA[k].shortName || REGIONS_DATA[k].name}</option>`).join('');
      if (filtered.includes(wzS1Reg)) {
        selS1.value = wzS1Reg;
      } else if (filtered.length > 0) {
        wzS1Reg = filtered[0];
      }
      if (filtered.includes(wzS2Reg)) {
        selS2.value = wzS2Reg;
      } else if (filtered.length > 0) {
        wzS2Reg = filtered[0];
      }

      singleGrid.innerHTML = filtered.map(k => `
        <button type="button" class="wizard-card-btn ${wzSingleDest === k ? 'active' : ''}" data-singledest="${k}" style="padding:8px 10px;font-size:12px">
          <b>${REGIONS_DATA[k].shortName || REGIONS_DATA[k].name}</b>
        </button>
      `).join('');
      singleGrid.querySelectorAll('[data-singledest]').forEach(b => {
        b.onclick = () => { wzSingleDest = b.dataset.singledest; syncWzUI(); };
      });
    }

    if (searchInput) {
      searchInput.oninput = e => populateSelects(e.target.value);
    }
    populateSelects('');

    function syncWzUI() {
      btnMulti.classList.toggle('active', wzMulti);
      btnSingle.classList.toggle('active', !wzMulti);
      boxMulti.style.display = wzMulti ? 'block' : 'none';
      boxSingle.style.display = wzMulti ? 'none' : 'block';
      boxSplit.style.display = wzMulti ? 'block' : 'none';

      selTotal.value = String(wzTotal);
      rangeS1.max = String(wzTotal - 2);
      wzS1 = Math.min(wzTotal - 2, Math.max(2, wzS1));
      rangeS1.value = String(wzS1);
      valS1.textContent = `${wzS1} nocy`;

      const wzS2 = wzTotal - wzS1;
      const name1 = REGIONS_DATA[wzS1Reg]?.shortName || wzS1Reg;
      const name2 = REGIONS_DATA[wzS2Reg]?.shortName || wzS2Reg;
      const d1 = new Date(2027, 5, 19 + wzS1);
      const d2 = new Date(2027, 5, 19 + wzTotal);
      const pad = n => String(n).padStart(2, '0');
      const d1Str = `${pad(d1.getDate())}.${pad(d1.getMonth() + 1)}`;
      const d2Str = `${pad(d2.getDate())}.${pad(d2.getMonth() + 1)}`;
      splitSum.innerHTML = `<b>Etap 1 (${name1}):</b> ${wzS1} nocy (19.06 – ${d1Str}) ➔ <b>Etap 2 (${name2}):</b> ${wzS2} nocy (${d1Str} – ${d2Str})`;

      const routing = window.TripRouting || (typeof TripRouting !== 'undefined' ? TripRouting : null);
      const preview = routing && typeof routing.calculateTripRoute === 'function'
        ? routing.calculateTripRoute(wzMulti ? wzS1Reg : wzSingleDest, wzS2Reg, wzMulti, eurPlnRate, fuelConsumption, fuelPricePln)
        : null;
      if (previewBox) {
        if (wzMulti && preview) {
          const r1Name = preview.reg1?.shortName || preview.reg1?.name || wzS1Reg;
          const r2Name = preview.reg2?.shortName || preview.reg2?.name || wzS2Reg;
          previewBox.innerHTML = `
            <div style="font-weight:700;margin-bottom:4px">🚗 Podgląd trasy w pętli 2-etapowej:</div>
            • Trasa: <b>Piastów ➔ ${r1Name} ➔ ${r2Name} ➔ Piastów</b><br>
            • Dystans całkowity: <b>~${(preview.totalKm || 0).toLocaleString('pl-PL')} km</b> (transfer: ~${preview.distTransfer || 0} km, powrót: ~${preview.distReturn || 0} km)<br>
            • Szacunkowe opłaty drogowe: <b>ok. ${preview.totalTollsPln || 0} zł</b> · Paliwo: <b>ok. ${(preview.fuelCostPln || 0).toLocaleString('pl-PL')} zł</b>
          `;
        } else if (preview) {
          const r1Name = preview.reg1?.shortName || preview.reg1?.name || wzSingleDest;
          previewBox.innerHTML = `
            <div style="font-weight:700;margin-bottom:4px">🏨 Podgląd pobytu stacjonarnego:</div>
            • Trasa: <b>Piastów ⇄ ${r1Name}</b> (2 × ~${preview.distPolandToS1 || 0} km = ~${preview.totalKm || 0} km w obie strony)<br>
            • Paliwo: <b>ok. ${(preview.fuelCostPln || 0).toLocaleString('pl-PL')} zł</b>
          `;
        }
      }
    }

    btnMulti.onclick = () => { wzMulti = true; syncWzUI(); };
    btnSingle.onclick = () => { wzMulti = false; syncWzUI(); };
    if (selS1) selS1.onchange = e => { wzS1Reg = e.target.value; syncWzUI(); };
    if (selS2) selS2.onchange = e => { wzS2Reg = e.target.value; syncWzUI(); };

    const qGP = document.getElementById('wz-quick-gp');
    const qGV = document.getElementById('wz-quick-gv');
    const qGI = document.getElementById('wz-quick-gi');
    const qBI = document.getElementById('wz-quick-bi');
    const qGBari = document.getElementById('wz-quick-gbari');

    if (qGP) qGP.onclick = () => { wzS1Reg = 'garda'; wzS2Reg = 'pisa'; selS1.value = wzS1Reg; selS2.value = wzS2Reg; syncWzUI(); };
    if (qGV) qGV.onclick = () => { wzS1Reg = 'garda'; wzS2Reg = 'venice'; selS1.value = wzS1Reg; selS2.value = wzS2Reg; syncWzUI(); };
    if (qGI) qGI.onclick = () => { wzS1Reg = 'garda'; wzS2Reg = 'istria'; selS1.value = wzS1Reg; selS2.value = wzS2Reg; syncWzUI(); };
    if (qBI) qBI.onclick = () => { wzS1Reg = 'balaton'; wzS2Reg = 'istria'; selS1.value = wzS1Reg; selS2.value = wzS2Reg; syncWzUI(); };
    if (qGBari) qGBari.onclick = () => { wzS1Reg = 'garda'; wzS2Reg = 'bari_apulia'; selS1.value = wzS1Reg; selS2.value = wzS2Reg; syncWzUI(); };

    selTotal.onchange = e => { wzTotal = parseInt(e.target.value, 10) || 14; syncWzUI(); };
    rangeS1.oninput = e => { wzS1 = parseInt(e.target.value, 10) || 6; syncWzUI(); };

    const cancelBtn = document.getElementById('wz-btn-cancel');
    if (cancelBtn) cancelBtn.onclick = () => wizardModal.classList.remove('open');
    const closeTopBtn = document.getElementById('wz-btn-close-top');
    if (closeTopBtn) closeTopBtn.onclick = () => wizardModal.classList.remove('open');

    wizardModal.onclick = e => {
      if (e.target === wizardModal) wizardModal.classList.remove('open');
    };

    const handleEsc = e => {
      if (e.key === 'Escape') {
        wizardModal.classList.remove('open');
        document.removeEventListener('keydown', handleEsc);
      }
    };
    document.addEventListener('keydown', handleEsc);

    document.getElementById('wz-btn-submit').onclick = () => {
if (typeof window !== 'undefined') {
  window.TripWizard = TripWizard;
}

      wizardModal.classList.remove('open');
      if (typeof onSave === 'function') {
        onSave({
          isMultiStageEnabled: wzMulti,
          stage1Region: selS1 && selS1.value ? selS1.value : wzS1Reg,
          stage2Region: selS2 && selS2.value ? selS2.value : wzS2Reg,
          singleDestRegion: wzSingleDest,
          totalVacationNights: wzTotal,
          stage1Nights: wzS1,
          stage2Nights: wzTotal - wzS1
        });
      }
    };

    syncWzUI();
    wizardModal.classList.add('open');
  }

  return { open };
})();