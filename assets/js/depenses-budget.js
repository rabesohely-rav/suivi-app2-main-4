(() => {
  'use strict';

  const STORAGE_KEY = 'dago.depenses.ongletDepenses.v1';
  const RATE_KEY = 'dago.exchange.eurMga.v1';
  const DEFAULT_RATE = 4715.93;

  const DEFAULT_EXPENSES = [
    {date:'2026-07-09',localite:'Andohanimandriseza',hebergement:'Chez Réré',nuiteeEur:'',nature:'AVIS Super cover',montantEur:213,retraitEur:'',statut:'prévu'},
    {date:'2026-07-10',localite:'Andohanimandriseza',hebergement:'Chez Réré',nuiteeEur:'',nature:'1ere partie Chauffeur',montantEur:'',retraitEur:1000,statut:'prévu'},
    {date:'2026-07-11',localite:'Antsirabe',hebergement:'lycée picot sisters',nuiteeEur:69,nature:'Plein avant départ',montantEur:85,retraitEur:'',statut:'prévu'},
    {date:'2026-07-12',localite:'Antsirabe',hebergement:'lycée picot sisters',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-13',localite:'Antsirabe - Miandrivazo',hebergement:'Princesse tsiribihina',nuiteeEur:46.5,nature:'Complément plein',montantEur:70,retraitEur:'',statut:'prévu'},
    {date:'2026-07-14',localite:'Miandrivazo - Morondava',hebergement:'select hotel',nuiteeEur:73,nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-15',localite:'Morondava',hebergement:'select hotel',nuiteeEur:'',nature:'Plein avant Belo',montantEur:85,retraitEur:'',statut:'prévu'},
    {date:'2026-07-16',localite:'Morondava - Belo/mer',hebergement:'Entremer',nuiteeEur:243.75,nature:'2eme partie Chauffeur',montantEur:330,retraitEur:'',statut:'prévu'},
    {date:'2026-07-17',localite:'Belo/mer',hebergement:'Entremer',nuiteeEur:-112,nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-18',localite:'Belo/mer',hebergement:'Entremer',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-19',localite:'Belo - Miandrivazo',hebergement:'Princesse tsiribihina',nuiteeEur:46.5,nature:'Complément',montantEur:70,retraitEur:'',statut:'prévu'},
    {date:'2026-07-20',localite:'Miandrivazo - Antsirabe',hebergement:'lycée picot sisters',nuiteeEur:38,nature:'Sécurisation retour Tana',montantEur:40,retraitEur:'',statut:'prévu'},
    {date:'2026-07-21',localite:'Antsirabe - Tana',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:600,statut:'prévu'},
    {date:'2026-07-22',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'Plein après récupération',montantEur:85,retraitEur:'',statut:'prévu'},
    {date:'2026-07-23',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:1076.73,nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-24',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-25',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-26',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-27',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-28',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-29',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-30',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-07-31',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'Plein avant Ampefy',montantEur:85,retraitEur:200,statut:'prévu'},
    {date:'2026-08-01',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-02',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-03',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-04',localite:'Andoharanofotsy',hebergement:'longoza ecolodge',nuiteeEur:234,nature:'Plein avant Andasibe',montantEur:85,retraitEur:'',statut:'prévu'},
    {date:'2026-08-05',localite:'Andoharanofotsy',hebergement:'longoza ecolodge',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-06',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-07',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'Complément si nécessaire',montantEur:60,retraitEur:'',statut:'prévu'},
    {date:'2026-08-08',localite:'Andoharanofotsy',hebergement:'E&D apartments',nuiteeEur:'',nature:'',montantEur:'',retraitEur:'',statut:'prévu'},
    {date:'2026-08-09',localite:'Andoharanofotsy',hebergement:'',nuiteeEur:'',nature:'Plein retour AVIS',montantEur:60,retraitEur:'',statut:'prévu'}
  ];

  const DEFAULT_CASH_PLAN = [
    {moment:'Retrait 1 – 10 juillet', montantEur:1000, couverture:'Route + carburant + restos locaux'},
    {moment:'Retrait 2 – 21 juillet', montantEur:600, couverture:'Fin road trip + carburant AVIS'},
    {moment:'Retrait 3 – sécurité', montantEur:200, couverture:'Imprévus (Coralie)'},
    {moment:'Total retiré conseillé', montantEur:1800, couverture:'~ majoritairement cash'}
  ];

  const state = loadState();
  let rate = loadRate();

  const $ = (selector) => document.querySelector(selector);
  const tbody = $('#expensesTable tbody');
  const cashPlanList = $('#cashPlanList');
  const euroFmt = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  const arFmt = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });

  function toNumber(value) {
    if (value === '' || value === null || value === undefined) return 0;
    return Number(String(value).replace(',', '.')) || 0;
  }
  function fmtAr(value) { return `${arFmt.format(Math.round(value))} Ar`; }
  function eur(value) { return euroFmt.format(value || 0); }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved?.expenses?.length) return saved;
    } catch (_) {}
    return { expenses: structuredClone(DEFAULT_EXPENSES), cashPlan: structuredClone(DEFAULT_CASH_PLAN) };
  }
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    toast('Sauvegardé localement.');
  }
  function loadRate() {
    try {
      const saved = JSON.parse(localStorage.getItem(RATE_KEY));
      if (saved?.rate) return saved;
    } catch (_) {}
    return { rate: DEFAULT_RATE, source: 'Excel initial', updatedAt: null };
  }
  function saveRate(nextRate, source) {
    rate = { rate: Number(nextRate), source, updatedAt: new Date().toISOString() };
    localStorage.setItem(RATE_KEY, JSON.stringify(rate));
    render();
  }

  async function fetchLiveRate() {
    const sources = [
      { url: 'https://open.er-api.com/v6/latest/EUR', parse: data => data?.rates?.MGA, name: 'open.er-api.com' },
      { url: 'https://api.exchangerate-api.com/v4/latest/EUR', parse: data => data?.rates?.MGA, name: 'exchangerate-api.com' },
      { url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json', parse: data => data?.eur?.mga, name: 'currency-api CDN' }
    ];
    for (const source of sources) {
      try {
        const response = await fetch(source.url, { cache: 'no-store' });
        if (!response.ok) continue;
        const data = await response.json();
        const nextRate = Number(source.parse(data));
        if (Number.isFinite(nextRate) && nextRate > 1000) {
          saveRate(nextRate, source.name);
          toast('Taux mis à jour.');
          return;
        }
      } catch (_) {}
    }
    toast('Impossible de joindre les APIs. Taux local conservé.');
  }

  function inputCell(rowIndex, key, type = 'text') {
    const value = state.expenses[rowIndex][key] ?? '';
    const step = type === 'number' ? ' step="0.01" inputmode="decimal"' : '';
    return `<input data-row="${rowIndex}" data-key="${key}" type="${type}" value="${String(value).replaceAll('"', '&quot;')}"${step}>`;
  }

  function renderTable() {
    tbody.innerHTML = state.expenses.map((row, i) => {
      const nuiteeAr = toNumber(row.nuiteeEur) * rate.rate;
      const montantAr = toNumber(row.montantEur) * rate.rate;
      const retraitAr = toNumber(row.retraitEur) * rate.rate;
      return `<tr>
        <td>${inputCell(i, 'date', 'date')}</td>
        <td>${inputCell(i, 'localite')}</td>
        <td>${inputCell(i, 'hebergement')}</td>
        <td>${inputCell(i, 'nuiteeEur', 'number')}</td>
        <td class="money-ar" data-row-total="${i}" data-calc="nuiteeEur">${row.nuiteeEur === '' ? '' : fmtAr(nuiteeAr)}</td>
        <td>${inputCell(i, 'nature')}</td>
        <td>${inputCell(i, 'montantEur', 'number')}</td>
        <td class="money-ar" data-row-total="${i}" data-calc="montantEur">${row.montantEur === '' ? '' : fmtAr(montantAr)}</td>
        <td>${inputCell(i, 'retraitEur', 'number')}</td>
        <td class="money-ar" data-row-total="${i}" data-calc="retraitEur">${row.retraitEur === '' ? '' : fmtAr(retraitAr)}</td>
        <td><select data-row="${i}" data-key="statut">
          ${['prévu','payé','à vérifier'].map(s => `<option value="${s}" ${row.statut === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select></td>
        <td><button type="button" class="delete-row" data-delete="${i}" aria-label="Supprimer la ligne">×</button></td>
      </tr>`;
    }).join('');
  }

  function renderCashPlan() {
    cashPlanList.innerHTML = state.cashPlan.map((item, i) => `
      <article class="cash-item">
        <label>Moment <input data-cash="${i}" data-key="moment" value="${String(item.moment).replaceAll('"','&quot;')}"></label>
        <label>Montant € <input type="number" step="0.01" data-cash="${i}" data-key="montantEur" value="${item.montantEur}"></label>
        <strong data-cash-total="${i}">${fmtAr(toNumber(item.montantEur) * rate.rate)}</strong>
        <label>Couverture <input data-cash="${i}" data-key="couverture" value="${String(item.couverture).replaceAll('"','&quot;')}"></label>
      </article>
    `).join('');
  }

  function calculateTotals() {
    const totals = {
      lodging: 0,
      other: 0,
      withdrawals: 0,
      paid: 0,
      toPay: 0,
      toCheck: 0
    };

    state.expenses.forEach((row) => {
      const lodging = toNumber(row.nuiteeEur);
      const other = toNumber(row.montantEur);
      const withdrawals = toNumber(row.retraitEur);
      const lineTotal = lodging + other;
      const status = String(row.statut || 'prévu').toLowerCase();

      totals.lodging += lodging;
      totals.other += other;
      totals.withdrawals += withdrawals;

      if (status === 'payé') {
        totals.paid += lineTotal;
      } else if (status === 'à vérifier') {
        totals.toCheck += lineTotal;
      } else {
        totals.toPay += lineTotal;
      }
    });

    totals.total = totals.lodging + totals.other;
    totals.cashBalance = totals.withdrawals - totals.other;
    return totals;
  }

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function renderSummary() {
    const totals = calculateTotals();

    setText('#sumLodging', eur(totals.lodging));
    setText('#sumLodgingAr', fmtAr(totals.lodging * rate.rate));
    setText('#sumOther', eur(totals.other));
    setText('#sumOtherAr', fmtAr(totals.other * rate.rate));
    setText('#sumTotal', eur(totals.total));
    setText('#sumTotalAr', fmtAr(totals.total * rate.rate));
    setText('#sumWithdrawals', eur(totals.withdrawals));
    setText('#sumWithdrawalsAr', fmtAr(totals.withdrawals * rate.rate));
    setText('#sumCashBalance', eur(totals.cashBalance));

    setText('#footLodging', eur(totals.lodging));
    setText('#footLodgingAr', fmtAr(totals.lodging * rate.rate));
    setText('#footOther', eur(totals.other));
    setText('#footOtherAr', fmtAr(totals.other * rate.rate));
    setText('#footWithdrawals', eur(totals.withdrawals));
    setText('#footWithdrawalsAr', fmtAr(totals.withdrawals * rate.rate));
    setText('#footCashBalance', eur(totals.cashBalance));
    setText('#footStatusTotals', `Payé : ${eur(totals.paid)} • À régler : ${eur(totals.toPay)} • À vérifier : ${eur(totals.toCheck)}`);

    $('#rateValue').textContent = arFmt.format(rate.rate);
    $('#manualRate').value = rate.rate;
    $('#rateMeta').textContent = `${rate.source || 'Local'}${rate.updatedAt ? ' • ' + new Date(rate.updatedAt).toLocaleString('fr-FR') : ''}`;
  }

  function render() { renderTable(); renderCashPlan(); renderSummary(); }

  function updateCalculatedRow(rowIndex) {
    const row = state.expenses[rowIndex];
    if (!row) return;
    document.querySelectorAll(`[data-row-total="${rowIndex}"]`).forEach((cell) => {
      const key = cell.dataset.calc;
      cell.textContent = row[key] === '' ? '' : fmtAr(toNumber(row[key]) * rate.rate);
    });
  }

  function updateCashTotal(cashIndex) {
    const item = state.cashPlan[cashIndex];
    const total = document.querySelector(`[data-cash-total="${cashIndex}"]`);
    if (item && total) total.textContent = fmtAr(toNumber(item.montantEur) * rate.rate);
  }

  function toast(message) {
    const existing = document.querySelector('.depenses-toast');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = 'depenses-toast';
    el.textContent = message;
    Object.assign(el.style, { position:'fixed', right:'16px', bottom:'16px', background:'#0f172a', color:'#fff', padding:'12px 16px', borderRadius:'999px', zIndex:9999, boxShadow:'0 10px 30px rgba(0,0,0,.2)' });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!target.matches('input[data-row], select[data-row], input[data-cash]')) return;

    const rowIndex = target.dataset?.row;
    const cashIndex = target.dataset?.cash;

    if (rowIndex !== undefined) {
      const index = Number(rowIndex);
      state.expenses[index][target.dataset.key] = target.type === 'number'
        ? (target.value === '' ? '' : Number(target.value))
        : target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderSummary();
      updateCalculatedRow(index);
    }

    if (cashIndex !== undefined) {
      const index = Number(cashIndex);
      state.cashPlan[index][target.dataset.key] = target.type === 'number'
        ? (target.value === '' ? '' : Number(target.value))
        : target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderSummary();
      updateCashTotal(index);
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    const rowIndex = target.dataset?.row;
    if (rowIndex === undefined || !target.matches('select[data-row]')) return;
    state.expenses[Number(rowIndex)][target.dataset.key] = target.value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  });

  document.addEventListener('click', (event) => {
    const deleteIndex = event.target.dataset?.delete;
    if (deleteIndex !== undefined) {
      state.expenses.splice(Number(deleteIndex), 1);
      saveState();
      render();
    }
  });

  $('#addRowBtn').addEventListener('click', () => {
    state.expenses.push({ date:'', localite:'', hebergement:'', nuiteeEur:'', nature:'', montantEur:'', retraitEur:'', statut:'prévu' });
    saveState();
    render();
  });
  $('#saveBtn').addEventListener('click', saveState);
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Revenir aux données de l’onglet dépenses Excel ?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state.expenses = structuredClone(DEFAULT_EXPENSES);
    state.cashPlan = structuredClone(DEFAULT_CASH_PLAN);
    render();
  });
  $('#refreshRateBtn').addEventListener('click', fetchLiveRate);
  $('#saveRateBtn').addEventListener('click', () => {
    const manual = Number($('#manualRate').value);
    if (!Number.isFinite(manual) || manual <= 0) return toast('Taux invalide.');
    saveRate(manual, 'Manuel');
    toast('Taux manuel enregistré.');
  });
  $('#exportBtn').addEventListener('click', () => {
    const payload = JSON.stringify({ ...state, rate }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `depenses-madagascar-${new Date().toISOString().slice(0,10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  });
  $('#importInput').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      if (!Array.isArray(imported.expenses)) throw new Error('Format invalide');
      state.expenses = imported.expenses;
      state.cashPlan = Array.isArray(imported.cashPlan) ? imported.cashPlan : state.cashPlan;
      if (imported.rate?.rate) saveRate(imported.rate.rate, imported.rate.source || 'Import JSON');
      saveState();
      render();
    } catch (error) { toast('Import impossible : JSON invalide.'); }
  });

  render();
  fetchLiveRate();
})();
