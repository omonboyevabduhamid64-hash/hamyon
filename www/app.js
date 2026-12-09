/* Hamyon — shaxsiy xarajatlar hisobi (offline, faqat telefonda saqlanadi) */
'use strict';

/* ---------- Capacitor plaginlari (brauzerda ishlamasa ham xato bermaydi) ---------- */
const CapX = window.capacitorExports;
const isNative = !!(CapX && CapX.Capacitor && CapX.Capacitor.isNativePlatform && CapX.Capacitor.isNativePlatform());
const plugin = (name) => (isNative ? CapX.registerPlugin(name) : null);
const Prefs = plugin('Preferences');
const FS = plugin('Filesystem');
const ShareP = plugin('Share');
const AppP = plugin('App');
const Updater = plugin('CapacitorUpdater');

/* ---------- Konstantalar ---------- */
const KEY = 'hamyon_data_v1';
const APP_VERSION = '1.1.0'; // release.ps1 avtomatik o'zgartiradi
const UPDATE_URL = 'https://github.com/omonboyevabduhamid64-hash/hamyon/releases/latest/download/latest.json';
const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
const MONTHS_SHORT = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
const WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const EMOJIS = ['🍔', '🛒', '🚕', '🚌', '⛽', '🏠', '💡', '📱', '👕', '💊', '🎮', '🎬', '☕', '🎁', '📚', '✈️',
  '💳', '🏦', '👶', '🐾', '💇', '🏋️', '🔧', '🚗', '🍽️', '🥖', '💧', '🔥', '🧾', '🎓', '❤️', '📦'];
const COLORS = ['#4f46e5', '#7c3aed', '#db2777', '#dc2626', '#ea580c', '#d97706', '#65a30d', '#16a34a',
  '#0d9488', '#0891b2', '#2563eb', '#64748b'];
const VIEW_NAMES = { home: 'Hamyon', history: 'Tarix', bank: 'Bank', stats: 'Statistika', settings: 'Sozlamalar' };
const METHOD = { card: { label: 'Karta', long: 'Karta orqali', icon: 'card' }, cash: { label: 'Naqd', long: 'Naqd pul bilan', icon: 'cash' } };

/* ---------- Ikonkalar (SVG) ---------- */
const ICONS = {
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-4a2 2 0 0 0 0 4h4v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/>',
  bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 16v-3M13 16V9M18 16V5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  down: '<path d="M12 4v12M6 10l6 6 6-6M5 21h14"/>',
  up: '<path d="M12 20V8M6 14l6-6 6 6M5 3h14"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  cloud: '<path d="M12 13v8M8 17l4-4 4 4"/><path d="M20 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M15.4 9.6a6 6 0 1 1-5.8 5.8"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
};
function icon(name) { return `<svg class="i" viewBox="0 0 24 24">${ICONS[name] || ''}</svg>`; }

/* ---------- Holat ---------- */
const EMPTY = () => ({ v: 2, categories: [], expenses: [], salaries: {}, bank: [], pinHash: null, lastMethod: 'card' });
let state = EMPTY();
let curMonth = monthKey(new Date());
let currentView = 'home';
let historyFilter = 'all';
let sheetOpen = false;
let locked = false;

/* ---------- Yordamchi funksiyalar ---------- */
function $(sel, root = document) { return root.querySelector(sel); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function pad(n) { return String(n).padStart(2, '0'); }
function monthKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
function dateStr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function todayStr() { return dateStr(new Date()); }
function groupNum(n) { return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function fmt(n) { return (n < 0 ? '−' : '') + groupNum(n) + " so'm"; }
function fmtShort(n) {
  const a = Math.abs(n);
  if (a >= 1e9) return (n / 1e9).toFixed(1).replace('.0', '') + ' mlrd';
  if (a >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + ' mln';
  if (a >= 1e3) return Math.round(n / 1e3) + ' ming';
  return String(Math.round(n));
}
function parseAmount(s) { return Number(String(s || '').replace(/[^\d]/g, '')) || 0; }
function monthLabel(key) { const [y, m] = key.split('-').map(Number); return MONTHS[m - 1] + ' ' + y; }
function shiftMonth(key, delta) { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + delta, 1)); }
function daysInMonth(key) { const [y, m] = key.split('-').map(Number); return new Date(y, m, 0).getDate(); }
function defaultDate() { return curMonth === monthKey(new Date()) ? todayStr() : curMonth + '-01'; }
function dayLabel(ds) {
  const [y, m, d] = ds.split('-').map(Number);
  const yest = new Date(); yest.setDate(yest.getDate() - 1);
  if (ds === todayStr()) return 'Bugun';
  if (ds === dateStr(yest)) return 'Kecha';
  return d + ' ' + MONTHS[m - 1].toLowerCase() + ', ' + WEEKDAYS[new Date(y, m - 1, d).getDay()].toLowerCase();
}
function catById(id) { return state.categories.find((c) => c.id === id); }
function catOrUnknown(id) { return catById(id) || { id, name: "O'chirilgan", emoji: '❔', color: '#64748b', limit: 0 }; }
function expensesOf(key) { return state.expenses.filter((e) => e.date.startsWith(key)); }
function bankOf(key) { return state.bank.filter((b) => b.date.startsWith(key)); }
function sum(arr) { return arr.reduce((s, e) => s + e.amount, 0); }
function methodOf(e) { return e.method === 'cash' ? 'cash' : 'card'; }
function getSalary(key) {
  if (state.salaries[key] != null) return state.salaries[key];
  const keys = Object.keys(state.salaries).filter((k) => k < key).sort();
  return keys.length ? state.salaries[keys[keys.length - 1]] : 0;
}
function bankBalance() { return state.bank.reduce((s, b) => s + (b.type === 'in' ? b.amount : -b.amount), 0); }
/** Oy bo'yicha pul oqimi: oylik + bankdan olingan − bankka qo'yilgan (oylikdan) − xarajatlar */
function monthFlow(key) {
  const salary = getSalary(key);
  const spent = sum(expensesOf(key));
  const bk = bankOf(key);
  const fromBank = sum(bk.filter((b) => b.type === 'out'));
  const toBank = sum(bk.filter((b) => b.type === 'in' && b.source === 'salary'));
  const budget = salary + fromBank - toBank;
  return { salary, spent, fromBank, toBank, budget, left: budget - spent };
}
function spentByCat(key) {
  const map = {};
  for (const e of expensesOf(key)) map[e.catId] = (map[e.catId] || 0) + e.amount;
  return map;
}
function tint(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}
async function sha256(text) {
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h;
}
function fillIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Saqlash ---------- */
function normalize(d) {
  const s = Object.assign(EMPTY(), d || {});
  if (!Array.isArray(s.bank)) s.bank = [];
  if (!Array.isArray(s.categories)) s.categories = [];
  if (!Array.isArray(s.expenses)) s.expenses = [];
  if (!s.salaries || typeof s.salaries !== 'object') s.salaries = {};
  s.v = 2;
  return s;
}
async function loadState() {
  let raw = null;
  if (Prefs) { try { raw = (await Prefs.get({ key: KEY })).value; } catch (e) { /* */ } }
  if (!raw) { try { raw = localStorage.getItem(KEY); } catch (e) { /* */ } }
  if (raw) { try { state = normalize(JSON.parse(raw)); } catch (e) { console.error("Ma'lumot buzilgan", e); } }
}
async function saveState() {
  const raw = JSON.stringify(state);
  try { localStorage.setItem(KEY, raw); } catch (e) { /* */ }
  if (Prefs) { try { await Prefs.set({ key: KEY, value: raw }); } catch (e) { console.error(e); } }
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg, kind = '') {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show ' + kind;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast ' + kind; }, kind ? 4000 : 2200);
}

/* ---------- Yashil galichka (muvaffaqiyat) ---------- */
let successTimer, successResolve;
function hideSuccess() {
  clearTimeout(successTimer);
  $('#success').classList.remove('show');
  if (successResolve) { const r = successResolve; successResolve = null; setTimeout(r, 200); }
}
function showSuccess(title, amount, subHTML) {
  return new Promise((resolve) => {
    if (successResolve) successResolve();
    const el = $('#success');
    $('#scTitle').textContent = title;
    $('#scAmt').textContent = amount || '';
    $('#scSub').innerHTML = subHTML || '';
    el.classList.remove('show');
    void el.offsetWidth; // animatsiyani qayta boshlash
    el.classList.add('show');
    if (navigator.vibrate) navigator.vibrate([20, 60, 30]);
    successResolve = resolve;
    successTimer = setTimeout(hideSuccess, 1700);
  });
}

/* ---------- Sheet (pastdan chiquvchi oyna) ---------- */
function openSheet(html, onMount) {
  const sh = $('#sheet');
  sh.innerHTML = '<div class="grab"></div>' + html;
  sh.scrollTop = 0;
  $('#sheetBackdrop').classList.add('open');
  sh.classList.add('open');
  sheetOpen = true;
  if (onMount) onMount(sh);
}
function closeSheet() {
  $('#sheet').classList.remove('open');
  $('#sheetBackdrop').classList.remove('open');
  sheetOpen = false;
  if (document.activeElement) document.activeElement.blur();
}
function confirmSheet(title, text, okLabel, danger = true) {
  return new Promise((resolve) => {
    openSheet(`<h2>${esc(title)}</h2><p style="color:var(--muted);margin-top:-6px">${esc(text)}</p>
      <div class="btn-row"><button class="btn ghost" id="cNo">Bekor qilish</button>
      <button class="btn" id="cYes" style="${danger ? 'background:var(--bad)' : ''}">${esc(okLabel)}</button></div>`, (sh) => {
      $('#cNo', sh).onclick = () => { closeSheet(); resolve(false); };
      $('#cYes', sh).onclick = () => { closeSheet(); resolve(true); };
    });
  });
}
function bindAmountInput(input) {
  input.addEventListener('input', () => {
    const n = parseAmount(input.value);
    input.value = n ? groupNum(n) : '';
  });
}
function segHTML(id, options, active) {
  return `<div class="seg" id="${id}">${options.map((o) =>
    `<button type="button" data-m="${o.value}" class="${o.value === active ? 'active' : ''}">${o.icon ? icon(o.icon) : ''}${esc(o.label)}</button>`).join('')}</div>`;
}
function bindSeg(root, id, onChange) {
  root.querySelectorAll(`#${id} button`).forEach((b) => b.onclick = () => {
    root.querySelectorAll(`#${id} button`).forEach((x) => x.classList.toggle('active', x === b));
    onChange(b.dataset.m);
  });
}

/* ---------- Navigatsiya ---------- */
function greeting() {
  const h = new Date().getHours();
  return h < 5 ? 'Xayrli tun' : h < 12 ? 'Xayrli tong' : h < 18 ? 'Xayrli kun' : 'Xayrli kech';
}
function setView(v) {
  currentView = v;
  document.querySelectorAll('.view').forEach((el) => el.classList.toggle('active', el.id === 'view-' + v));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
  $('#settingsBtn').classList.toggle('active', v === 'settings');
  $('#monthSwitch').classList.toggle('hidden', v === 'settings' || v === 'bank');
  $('#viewName').textContent = VIEW_NAMES[v];
  $('#greet').textContent = v === 'home' ? greeting() + '!' : 'Hamyon';
  render();
  window.scrollTo(0, 0);
}
function render() {
  $('#monthLabel').textContent = monthLabel(curMonth);
  if (currentView === 'home') renderHome();
  else if (currentView === 'history') renderHistory();
  else if (currentView === 'bank') renderBank();
  else if (currentView === 'stats') renderStats();
  else renderSettings();
}

/* ---------- Ro'yxat elementlari ---------- */
function entriesOf(key) {
  const a = expensesOf(key).map((e) => ({ kind: 'exp', ref: e, date: e.date, at: e.createdAt || '' }));
  const b = bankOf(key).map((t) => ({ kind: 'bank', ref: t, date: t.date, at: t.createdAt || '' }));
  return a.concat(b).sort((x, y) => (y.date + y.at).localeCompare(x.date + x.at));
}
function methodBadge(m) { return `<span class="badge ${m}">${icon(METHOD[m].icon)}${METHOD[m].label}</span>`; }
function entryHTML(en, ctx = 'wallet') {
  if (en.kind === 'exp') {
    const e = en.ref, c = catOrUnknown(e.catId);
    return `<div class="tx" data-kind="exp" data-id="${e.id}">
      <div class="cat-ico" style="background:${tint(c.color, 0.15)}">${c.emoji}</div>
      <div class="tx-body"><div class="tx-title">${esc(c.name)}</div>
        <div class="tx-note">${methodBadge(methodOf(e))}<span class="t">${e.note ? esc(e.note) : dayLabel(e.date)}</span></div></div>
      <div class="tx-amt minus">−${groupNum(e.amount)}</div></div>`;
  }
  const t = en.ref;
  const out = t.type === 'out';
  const title = out ? "Bankdan pul o'tkazildi" : "Bankka qo'yildi";
  const sub = t.note ? esc(t.note) : out ? 'Oylik qoldiqqa' : t.source === 'salary' ? "Oylik qoldig'idan" : 'Boshqa daromad';
  let amt, cls;
  if (ctx === 'bank') { amt = (out ? '−' : '+') + groupNum(t.amount); cls = out ? 'minus' : 'plus'; }
  else if (out) { amt = '+' + groupNum(t.amount); cls = 'plus'; }
  else if (t.source === 'salary') { amt = '−' + groupNum(t.amount); cls = 'minus'; }
  else { amt = groupNum(t.amount); cls = ''; }
  return `<div class="tx" data-kind="bank" data-id="${t.id}">
    <div class="cat-ico" style="background:var(--bank);color:#fff">${icon(out ? 'down' : 'up')}</div>
    <div class="tx-body"><div class="tx-title">${title}</div><div class="tx-note"><span class="t">${sub}</span></div></div>
    <div class="tx-amt ${cls}">${amt}</div></div>`;
}
function bindEntries(root) {
  root.querySelectorAll('[data-kind="exp"]').forEach((r) => r.onclick = () => openExpenseEditor(state.expenses.find((x) => x.id === r.dataset.id)));
  root.querySelectorAll('[data-kind="bank"]').forEach((r) => r.onclick = () => openBankDetail(state.bank.find((x) => x.id === r.dataset.id)));
}
function emptyHTML(ic, title, text, btn) {
  return `<div class="card empty"><div class="e-ico">${icon(ic)}</div><div class="e-title">${title}</div><div>${text}</div>${btn || ''}</div>`;
}

/* ---------- Asosiy ekran ---------- */
function catRowHTML(c, spent) {
  const lim = c.limit || 0;
  const pct = lim ? Math.min(100, (spent / lim) * 100) : 0;
  let cls = '', sub = '';
  if (lim) {
    const left = lim - spent;
    if (spent > lim) { cls = 'bad'; sub = `<span class="bad">Limit ${fmt(spent - lim)} ga oshdi!</span>`; }
    else if (spent >= lim * 0.8) { cls = 'warn'; sub = `<span class="warn">${fmt(left)} qoldi</span>`; }
    else sub = `<span>${fmt(left)} qoldi</span>`;
  } else sub = "<span>Limit qo'yilmagan</span>";
  return `<div class="cat-row" data-cat="${c.id}">
    <div class="cat-ico" style="background:${tint(c.color, 0.15)}">${c.emoji}</div>
    <div class="cat-body">
      <div class="cat-top"><span class="cat-name">${esc(c.name)}</span><span class="cat-amt">${fmt(spent)}</span></div>
      ${lim ? `<div class="progress ${cls}"><div style="width:${pct}%;background:${c.color}"></div></div>` : ''}
      <div class="cat-sub">${sub}${lim ? `<span>limit ${fmtShort(lim)}</span>` : ''}</div>
    </div></div>`;
}
function renderHome() {
  const el = $('#view-home');
  const f = monthFlow(curMonth);
  const pct = f.budget > 0 ? Math.min(100, (f.spent / f.budget) * 100) : (f.spent ? 100 : 0);
  const byCat = spentByCat(curMonth);
  const bal = bankBalance();

  let html = `<div class="hero ${f.left < 0 ? 'over' : ''}">
    <div class="h-label">${icon('wallet')} ${f.left < 0 ? 'Oylik tugadi — kamomad' : 'Oylik qoldiq'}</div>
    <div class="h-big">${f.left < 0 ? '−' : ''}${groupNum(f.left)}<small>so'm</small></div>
    <div class="h-meta">${Math.round(pct)}% sarflandi${f.toBank ? ` · Bankka qo'yildi: ${fmtShort(f.toBank)}` : ''}</div>
    <div class="bar"><div style="width:${pct}%"></div></div>
    <div class="h-row">
      <button class="h-pill" id="editSalary"><span>Oylik ✎</span><b>${fmtShort(f.salary)}</b></button>
      <div class="h-pill"><span>Bankdan</span><b>+${fmtShort(f.fromBank)}</b></div>
      <div class="h-pill"><span>Sarflandi</span><b>${fmtShort(f.spent)}</b></div>
    </div></div>`;

  html += `<div class="quick">
    <button id="qExp"><span class="q-ico red">${icon('minus')}</span>Xarajat</button>
    <button id="qOut"><span class="q-ico green">${icon('down')}</span>Bankdan olish</button>
    <button id="qIn"><span class="q-ico blue">${icon('up')}</span>Bankka qo'yish</button></div>`;

  if (f.left < 0) {
    html += `<div class="alert bad">${icon('alert')}<div>Oylik tugadi! Kamomad: <b>${fmt(-f.left)}</b></div>
      ${bal > 0 ? '<button class="a-btn" id="coverDeficit">Bankdan olish</button>' : ''}</div>`;
  }

  html += `<button class="card bank-mini" id="bankMini"><span class="b-ico">${icon('bank')}</span>
    <span class="b-body"><small>Bankdagi jamg'arma</small><b>${fmt(bal)}</b></span><span class="chev">${icon('right')}</span></button>`;

  if (!state.categories.length) {
    html += emptyHTML('tag', "Hali kategoriya yo'q", 'Xarajatlarni yozish uchun avval kategoriya yarating (masalan: Ovqat, Transport).',
      `<button class="btn" id="firstCat" style="margin-top:16px">${icon('plus')} Kategoriya yaratish</button>`);
  } else {
    const over = state.categories.filter((c) => c.limit && (byCat[c.id] || 0) > c.limit);
    const near = state.categories.filter((c) => c.limit && (byCat[c.id] || 0) <= c.limit && (byCat[c.id] || 0) >= c.limit * 0.8);
    if (over.length) html += `<div class="alert bad">${icon('alert')}<div><b>Limit oshdi:</b> ${over.map((c) => esc(c.name)).join(', ')}</div></div>`;
    if (near.length) html += `<div class="alert warn">${icon('alert')}<div><b>Limitga yaqin:</b> ${near.map((c) => esc(c.name)).join(', ')}</div></div>`;

    const cats = [...state.categories].sort((a, b) => (byCat[b.id] || 0) - (byCat[a.id] || 0));
    html += `<div class="section-title">Kategoriyalar <small>${cats.length} ta</small></div>
      <div class="card list">${cats.map((c) => catRowHTML(c, byCat[c.id] || 0)).join('')}</div>`;
  }

  const entries = entriesOf(curMonth);
  html += `<div class="section-title">Oxirgi amallar ${entries.length > 6 ? '<button class="link" id="seeAll">Hammasi</button>' : ''}</div>`;
  html += entries.length
    ? `<div class="card list">${entries.slice(0, 6).map((e) => entryHTML(e)).join('')}</div>`
    : emptyHTML('receipt', "Hali amal yo'q", "Pastdagi <b>+</b> tugmasi bilan birinchi xarajatni qo'shing.");

  el.innerHTML = html;
  $('#editSalary').onclick = openSalaryEditor;
  $('#qExp').onclick = () => openExpenseEditor();
  $('#qOut').onclick = () => openBankWithdraw();
  $('#qIn').onclick = () => openBankDeposit();
  $('#bankMini').onclick = () => setView('bank');
  const cd = $('#coverDeficit'); if (cd) cd.onclick = () => openBankWithdraw(-f.left);
  const fc = $('#firstCat'); if (fc) fc.onclick = () => openCategoryEditor();
  const sa = $('#seeAll'); if (sa) sa.onclick = () => setView('history');
  el.querySelectorAll('.cat-row').forEach((r) => r.onclick = () => { historyFilter = r.dataset.cat; setView('history'); });
  bindEntries(el);
}

/* ---------- Tarix ---------- */
function renderHistory() {
  const el = $('#view-history');
  if (historyFilter !== 'all' && !['bank', 'card', 'cash'].includes(historyFilter) && !catById(historyFilter)) historyFilter = 'all';
  let entries = entriesOf(curMonth);
  const fl = historyFilter;
  if (fl === 'bank') entries = entries.filter((e) => e.kind === 'bank');
  else if (fl === 'card' || fl === 'cash') entries = entries.filter((e) => e.kind === 'exp' && methodOf(e.ref) === fl);
  else if (fl !== 'all') entries = entries.filter((e) => e.kind === 'exp' && e.ref.catId === fl);

  const chip = (f, label, ic) => `<button class="chip ${fl === f ? 'active' : ''}" data-f="${f}">${ic ? icon(ic) : ''}${label}</button>`;
  let html = `<div class="chips">${chip('all', 'Hammasi')}${chip('bank', 'Bank', 'bank')}${chip('card', 'Karta', 'card')}${chip('cash', 'Naqd', 'cash')}
    ${state.categories.map((c) => chip(c.id, c.emoji + ' ' + esc(c.name))).join('')}</div>`;

  const exps = entries.filter((e) => e.kind === 'exp').map((e) => e.ref);
  const bks = entries.filter((e) => e.kind === 'bank').map((e) => e.ref);
  if (fl === 'bank') {
    html += `<div class="stat-grid"><div class="stat"><small>Bankdan olindi</small><b style="color:var(--good)">+${fmt(sum(bks.filter((b) => b.type === 'out')))}</b></div>
      <div class="stat"><small>Bankka qo'yildi</small><b>${fmt(sum(bks.filter((b) => b.type === 'in')))}</b></div></div>`;
  } else {
    html += `<div class="stat-grid"><div class="stat"><small>Jami xarajat</small><b>${fmt(sum(exps))}</b></div>
      <div class="stat"><small>Amallar soni</small><b>${entries.length} ta</b></div></div>`;
  }

  if (!entries.length) {
    html += emptyHTML('search', 'Hech narsa topilmadi', 'Bu oyda tanlangan filtr bo\'yicha amal yo\'q.');
  } else {
    const groups = {};
    for (const e of entries) (groups[e.date] = groups[e.date] || []).push(e);
    for (const d of Object.keys(groups).sort().reverse()) {
      const daySpent = sum(groups[d].filter((e) => e.kind === 'exp').map((e) => e.ref));
      html += `<div class="day-head"><span>${dayLabel(d)}</span><span>${daySpent ? '−' + groupNum(daySpent) : ''}</span></div>
        <div class="card list" style="margin-bottom:6px">${groups[d].map((e) => entryHTML(e)).join('')}</div>`;
    }
  }
  el.innerHTML = html;
  el.querySelectorAll('.chip').forEach((b) => b.onclick = () => { historyFilter = b.dataset.f; renderHistory(); });
  bindEntries(el);
}

/* ---------- Bank ---------- */
function renderBank() {
  const el = $('#view-bank');
  const bal = bankBalance();
  const thisMonth = bankOf(monthKey(new Date()));
  const mIn = sum(thisMonth.filter((b) => b.type === 'in'));
  const mOut = sum(thisMonth.filter((b) => b.type === 'out'));

  let html = `<div class="hero bank">
    <div class="h-label">${icon('bank')} Bankdagi jamg'arma</div>
    <div class="h-big">${bal < 0 ? '−' : ''}${groupNum(bal)}<small>so'm</small></div>
    <div class="h-meta">Shu oy: +${fmtShort(mIn)} qo'yildi · −${fmtShort(mOut)} olindi</div>
    <div class="h-actions">
      <button class="h-btn solid" id="bOut">${icon('down')} Oylikka o'tkazish</button>
      <button class="h-btn" id="bIn">${icon('up')} Bankka qo'shish</button>
    </div></div>`;

  if (!state.bank.length) {
    html += emptyHTML('bank', "Jamg'arma hali kiritilmagan",
      "Hozir bankda (yoki chetga) qancha pul to'plab qo'yganingizni kiriting. Oylik tugasa, shu yerdan oylik qoldiqqa o'tkazasiz.",
      `<button class="btn green" id="bStart" style="margin-top:16px">${icon('plus')} Jamg'armani kiritish</button>`);
  } else {
    const all = state.bank.map((t) => ({ kind: 'bank', ref: t, date: t.date, at: t.createdAt || '' }))
      .sort((x, y) => (y.date + y.at).localeCompare(x.date + x.at));
    html += `<div class="section-title">O'tkazmalar tarixi <small>${all.length} ta</small></div>`;
    const groups = {};
    for (const e of all) (groups[e.date] = groups[e.date] || []).push(e);
    for (const d of Object.keys(groups).sort().reverse()) {
      html += `<div class="day-head"><span>${dayLabel(d)}</span></div>
        <div class="card list" style="margin-bottom:6px">${groups[d].map((e) => entryHTML(e, 'bank')).join('')}</div>`;
    }
  }
  el.innerHTML = html;
  $('#bOut').onclick = () => openBankWithdraw();
  $('#bIn').onclick = () => openBankDeposit();
  const st = $('#bStart'); if (st) st.onclick = () => openBankDeposit({ source: 'external', note: "Boshlang'ich jamg'arma" });
  bindEntries(el);
}

function quickAmtHTML(list) {
  return list.length ? `<div class="quick-amt">${list.map((q) => `<button type="button" data-v="${q.v}">${esc(q.label)}</button>`).join('')}</div>` : '';
}
function bindQuickAmt(sh, input) {
  sh.querySelectorAll('.quick-amt button').forEach((b) => b.onclick = () => { input.value = groupNum(Number(b.dataset.v)); });
}

function openBankWithdraw(prefill) {
  const bal = bankBalance();
  if (bal <= 0) {
    toast("Bankda pul yo'q. Avval jamg'armani kiriting", 'warn');
    openBankDeposit({ source: 'external' });
    return;
  }
  const f = monthFlow(curMonth);
  const quick = [];
  if (f.left < 0) quick.push({ v: Math.min(bal, -f.left), label: 'Kamomadni yopish' });
  for (const v of [100000, 500000, 1000000]) if (v <= bal) quick.push({ v, label: fmtShort(v) });
  quick.push({ v: bal, label: 'Hammasi' });

  openSheet(`<h2>Bankdan oylikka o'tkazish</h2>
    <div class="sub-info"><span>Bankda mavjud</span><b>${fmt(bal)}</b></div>
    <div class="field"><input class="input amount" id="bwAmt" inputmode="numeric" placeholder="0 so'm" value="${prefill ? groupNum(Math.min(prefill, bal)) : ''}"/>
      ${quickAmtHTML(quick)}</div>
    <div class="field"><label>Sana</label><input class="input" type="date" id="bwDate" value="${defaultDate()}"/></div>
    <div class="field"><label>Izoh (ixtiyoriy)</label><input class="input" id="bwNote" maxlength="80" placeholder="Masalan: oylik yetmadi"/></div>
    <button class="btn green" id="bwSave">${icon('down')} O'tkazish</button>`, (sh) => {
    const amt = $('#bwAmt', sh); bindAmountInput(amt); bindQuickAmt(sh, amt);
    if (!prefill) setTimeout(() => amt.focus(), 300);
    $('#bwSave', sh).onclick = async () => {
      const amount = parseAmount(amt.value);
      const date = $('#bwDate', sh).value;
      if (!amount) { toast('Summani kiriting', 'warn'); return; }
      if (amount > bal) { toast(`Bankda faqat ${fmt(bal)} bor`, 'bad'); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Sanani tanlang', 'warn'); return; }
      state.bank.push({ id: uid(), type: 'out', amount, date, note: $('#bwNote', sh).value.trim(), createdAt: new Date().toISOString() });
      await saveState();
      closeSheet();
      curMonth = date.slice(0, 7);
      render();
      await showSuccess("O'tkazildi!", '+' + fmt(amount), `${icon('bank')} Bankdan → oylik qoldiqqa`);
    };
  });
}

function openBankDeposit(opts = {}) {
  let source = opts.source || 'salary';
  const date0 = defaultDate();
  const renderInfo = (sh) => {
    const f = monthFlow(($('#bdDate', sh).value || date0).slice(0, 7));
    $('#bdInfo', sh).innerHTML = source === 'salary'
      ? `<span>Oylik qoldig'i</span><b>${fmt(f.left)}</b>`
      : `<span>Bankdagi jamg'arma</span><b>${fmt(bankBalance())}</b>`;
    $('#bdHint', sh).textContent = source === 'salary'
      ? "Bu summa oylik qoldig'ingizdan ayrilib, bankka qo'shiladi."
      : "Oylikka ta'sir qilmaydi — masalan, oldin to'plangan pul, sovg'a yoki qo'shimcha daromad.";
  };
  openSheet(`<h2>Bankka pul qo'yish</h2>
    <div class="field"><label>Pul qayerdan?</label>${segHTML('bdSrc', [
      { value: 'salary', label: "Oylik qoldig'idan", icon: 'wallet' },
      { value: 'external', label: 'Boshqa pul', icon: 'coins' }], source)}</div>
    <div class="sub-info" id="bdInfo"></div>
    <div class="field"><input class="input amount" id="bdAmt" inputmode="numeric" placeholder="0 so'm"/>
      <div class="hint" id="bdHint"></div></div>
    <div class="field"><label>Sana</label><input class="input" type="date" id="bdDate" value="${date0}"/></div>
    <div class="field"><label>Izoh (ixtiyoriy)</label><input class="input" id="bdNote" maxlength="80" placeholder="Masalan: jamg'arma" value="${esc(opts.note || '')}"/></div>
    <button class="btn" id="bdSave">${icon('up')} Bankka qo'yish</button>`, (sh) => {
    const amt = $('#bdAmt', sh); bindAmountInput(amt);
    renderInfo(sh);
    bindSeg(sh, 'bdSrc', (v) => { source = v; renderInfo(sh); });
    $('#bdDate', sh).onchange = () => renderInfo(sh);
    setTimeout(() => amt.focus(), 300);
    $('#bdSave', sh).onclick = async () => {
      const amount = parseAmount(amt.value);
      const date = $('#bdDate', sh).value;
      if (!amount) { toast('Summani kiriting', 'warn'); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Sanani tanlang', 'warn'); return; }
      if (source === 'salary') {
        const left = monthFlow(date.slice(0, 7)).left;
        if (amount > left) { toast(left > 0 ? `Oylik qoldig'ida faqat ${fmt(left)} bor` : "Oylik qoldig'ida pul yo'q", 'bad'); return; }
      }
      state.bank.push({ id: uid(), type: 'in', source, amount, date, note: $('#bdNote', sh).value.trim(), createdAt: new Date().toISOString() });
      await saveState();
      closeSheet();
      render();
      await showSuccess("Bankka qo'yildi!", fmt(amount), `${icon('bank')} Jamg'arma: ${fmt(bankBalance())}`);
    };
  });
}

function openBankDetail(t) {
  if (!t) return;
  const out = t.type === 'out';
  openSheet(`<h2>${out ? "Bankdan pul o'tkazildi" : "Bankka qo'yildi"}</h2>
    <div class="sub-info"><span>Summa</span><b>${fmt(t.amount)}</b></div>
    <div class="sub-info"><span>Sana</span><b>${dayLabel(t.date)}</b></div>
    <div class="sub-info"><span>Yo'nalish</span><b>${out ? 'Bank → Oylik qoldiq' : t.source === 'salary' ? 'Oylik qoldiq → Bank' : 'Boshqa pul → Bank'}</b></div>
    ${t.note ? `<div class="sub-info"><span>Izoh</span><b>${esc(t.note)}</b></div>` : ''}
    <button class="btn danger" id="btDel">${icon('trash')} O'chirish</button>`, (sh) => {
    $('#btDel', sh).onclick = async () => {
      if (!out && bankBalance() - t.amount < 0) { toast("O'chirib bo'lmaydi: bank balansi manfiy bo'lib qoladi", 'bad'); return; }
      const ok = await confirmSheet("O'tkazma o'chirilsinmi?", `${fmt(t.amount)} lik yozuv o'chiriladi va balanslar qayta hisoblanadi.`, "O'chirish");
      if (!ok) return;
      state.bank = state.bank.filter((x) => x.id !== t.id);
      await saveState(); render(); toast("O'tkazma o'chirildi");
    };
  });
}

/* ---------- Statistika ---------- */
function donutSVG(parts, total) {
  const R = 52, r = 34, C = 64;
  if (!total) return `<svg width="128" height="128" viewBox="0 0 128 128"><circle cx="64" cy="64" r="43" fill="none" stroke="var(--card-2)" stroke-width="18"/></svg>`;
  let a0 = -Math.PI / 2, paths = '';
  for (const p of parts) {
    const frac = p.value / total;
    if (frac >= 0.9999) { paths += `<circle cx="64" cy="64" r="43" fill="none" stroke="${p.color}" stroke-width="18"/>`; break; }
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const pt = (rad, a) => [C + rad * Math.cos(a), C + rad * Math.sin(a)].map((v) => v.toFixed(2)).join(' ');
    paths += `<path d="M ${pt(R, a0)} A ${R} ${R} 0 ${large} 1 ${pt(R, a1)} L ${pt(r, a1)} A ${r} ${r} 0 ${large} 0 ${pt(r, a0)} Z" fill="${p.color}" stroke="var(--card)" stroke-width="2"/>`;
    a0 = a1;
  }
  return `<svg width="128" height="128" viewBox="0 0 128 128">${paths}</svg>`;
}
function barsSVG(values, labels, opts = {}) {
  const W = 340, H = 150, padL = 4, padB = 18, padT = 14;
  const max = Math.max(1, ...values, opts.line || 0);
  const bw = (W - padL * 2) / values.length;
  let s = '';
  values.forEach((v, i) => {
    const h = ((H - padB - padT) * v) / max;
    const x = padL + i * bw + bw * 0.18;
    const w = Math.max(2, bw * 0.64);
    const y = H - padB - h;
    const col = opts.colorFn ? opts.colorFn(v, i) : 'var(--primary)';
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(v ? 2 : 0, h).toFixed(1)}" rx="${Math.min(5, w / 2).toFixed(1)}" fill="${col}"/>`;
    if (labels[i]) s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle">${labels[i]}</text>`;
    if (opts.valueLabels && v) s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle">${fmtShort(v)}</text>`;
  });
  if (opts.line) {
    const y = H - padB - ((H - padB - padT) * opts.line) / max;
    s += `<line x1="0" x2="${W}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--bad)" stroke-dasharray="4 4" stroke-width="1.2"/>
      <text x="${W - 2}" y="${(y - 4).toFixed(1)}" text-anchor="end" style="fill:var(--bad)">${opts.lineLabel || ''}</text>`;
  }
  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
function renderStats() {
  const el = $('#view-stats');
  const exps = expensesOf(curMonth);
  const f = monthFlow(curMonth);
  const total = f.spent;
  const byCat = spentByCat(curMonth);
  const days = daysInMonth(curMonth);
  const nowKey = monthKey(new Date());
  const isCur = curMonth === nowKey;
  const passedDays = isCur ? new Date().getDate() : (curMonth < nowKey ? days : 0);
  const avg = passedDays ? total / passedDays : 0;

  const parts = Object.keys(byCat).map((id) => { const c = catOrUnknown(id); return { name: c.name, emoji: c.emoji, color: c.color, value: byCat[id] }; })
    .sort((a, b) => b.value - a.value);

  let html = `<div class="stat-grid">
    <div class="stat"><small>Jami sarflandi</small><b>${fmt(total)}</b></div>
    <div class="stat"><small>Byudjetning</small><b>${f.budget > 0 ? Math.round((total / f.budget) * 100) + '%' : '—'}</b></div>
    <div class="stat"><small>Kunlik o'rtacha</small><b>${fmt(avg)}</b></div>
    <div class="stat"><small>${isCur ? 'Kuniga sarflash mumkin' : 'Eng katta xarajat'}</small><b>${isCur
      ? fmt(Math.max(0, f.left / Math.max(1, days - passedDays + 1)))
      : fmt(exps.reduce((m, e) => Math.max(m, e.amount), 0))}</b></div></div>`;

  html += `<div class="card"><h3>Pul qayerga ketdi?</h3>`;
  if (!parts.length) html += `<div class="empty">Bu oyda xarajat yo'q.</div>`;
  else {
    html += `<div class="donut-wrap">${donutSVG(parts, total)}<div class="legend">${parts.map((p) =>
      `<div><i style="background:${p.color}"></i><span>${p.emoji} ${esc(p.name)}</span><b>${Math.round((p.value / total) * 100)}%</b></div>`).join('')}</div></div>`;
    html += `<div style="margin-top:12px">${parts.map((p) => `<div class="cat-sub" style="font-size:13.5px;color:var(--text);padding:7px 0;border-bottom:1px solid var(--line)">
      <span>${p.emoji} ${esc(p.name)}</span><b>${fmt(p.value)}</b></div>`).join('')}</div>`;
  }
  html += `</div>`;

  // To'lov usuli
  const cardSum = sum(exps.filter((e) => methodOf(e) === 'card'));
  const cashSum = total - cardSum;
  const cardPct = total ? (cardSum / total) * 100 : 50;
  html += `<div class="card"><h3>To'lov usuli</h3>
    <div class="split">${total ? `<div style="width:${cardPct}%;background:var(--primary)"></div><div style="width:${100 - cardPct}%;background:var(--good)"></div>` : ''}</div>
    <div class="split-legend">
      <div><span class="q-ico blue">${icon('card')}</span><div><small>Karta · ${total ? Math.round(cardPct) : 0}%</small><b>${fmt(cardSum)}</b></div></div>
      <div><span class="q-ico green">${icon('cash')}</span><div><small>Naqd · ${total ? Math.round(100 - cardPct) : 0}%</small><b>${fmt(cashSum)}</b></div></div>
    </div></div>`;

  // Bank oqimi
  html += `<div class="stat-grid">
    <div class="stat"><small>Bankdan olindi</small><b style="color:var(--good)">+${fmt(f.fromBank)}</b></div>
    <div class="stat"><small>Bankka qo'yildi</small><b>${fmt(f.toBank)}</b></div></div>`;

  // Kunlik grafik
  const daily = Array.from({ length: days }, () => 0);
  for (const e of exps) daily[Number(e.date.slice(8, 10)) - 1] += e.amount;
  const dayLabels = daily.map((_, i) => ((i + 1) % 5 === 0 || i === 0 ? String(i + 1) : ''));
  html += `<div class="card"><h3>Kunlik xarajatlar</h3>${barsSVG(daily, dayLabels, {
    line: avg || 0, lineLabel: avg ? "o'rtacha " + fmtShort(avg) : '',
  })}</div>`;

  // Oxirgi 6 oy
  const months = Array.from({ length: 6 }, (_, i) => shiftMonth(curMonth, i - 5));
  const flows = months.map(monthFlow);
  html += `<div class="card"><h3>Oxirgi 6 oy</h3>${barsSVG(flows.map((x) => x.spent), months.map((k) => MONTHS_SHORT[Number(k.slice(5)) - 1]), {
    valueLabels: true,
    colorFn: (v, i) => (flows[i].budget && v > flows[i].budget ? 'var(--bad)' : i === 5 ? 'var(--primary)' : tint('#8b8cff', 0.5)),
  })}<div class="hint">Qizil ustun — byudjetdan ko'p sarflangan oy.</div></div>`;

  el.innerHTML = html;
}

/* ---------- Sozlamalar ---------- */
function setItem(id, ic, title, sub, extra = '') {
  return `<button class="set-item ${extra}" id="${id}"><span class="s-ico">${ic.length > 2 ? icon(ic) : ic}</span><span class="s-body"><div class="s-title">${title}</div>
    <div class="s-sub">${sub}</div></span><span class="chev">${icon('right')}</span></button>`;
}
function renderSettings() {
  const el = $('#view-settings');
  const nowKey = monthKey(new Date());
  el.innerHTML = `
    <div class="section-title">Oylik</div>
    <div class="card list">${setItem('sSalary', 'coins', 'Oylik summasi', `${fmt(getSalary(nowKey))} — ${monthLabel(nowKey)}`)}</div>
    <div class="section-title">Kategoriyalar va limitlar <button class="link" id="sAddCat">+ Qo'shish</button></div>
    <div class="card list">
      ${state.categories.length ? state.categories.map((c) => `<button class="set-item" data-cat="${c.id}">
        <span class="s-ico" style="background:${tint(c.color, 0.15)}">${c.emoji}</span>
        <span class="s-body"><div class="s-title">${esc(c.name)}</div><div class="s-sub">${c.limit ? 'Oylik limit: ' + fmt(c.limit) : "Limit yo'q"}</div></span>
        <span class="chev">${icon('right')}</span></button>`).join('')
        : `<div class="empty" style="padding:16px">Kategoriya yo'q. «+ Qo'shish» ni bosing.</div>`}
    </div>
    <div class="section-title">Xavfsizlik</div>
    <div class="card list">${setItem('sPin', 'lock', 'PIN-kod', state.pinHash ? "Yoqilgan — o'zgartirish yoki o'chirish" : "O'chirilgan — yoqish")}</div>
    <div class="section-title">Ilova</div>
    <div class="card list">${setItem('sUpdate', 'refresh', 'Yangilanishni tekshirish', `Hozirgi versiya: v${APP_VERSION}`)}</div>
    <div class="section-title">Ma'lumotlar</div>
    <div class="card list">
      ${setItem('sCsv', 'file', 'Excel (CSV) ga eksport', "Barcha xarajat va o'tkazmalar jadvalda")}
      ${setItem('sBackup', 'cloud', 'Zaxira nusxa olish', "Telegram yoki Drive'ga saqlab qo'ying")}
      ${setItem('sRestore', 'restore', 'Zaxiradan tiklash', '.json zaxira faylni tanlang')}
      ${setItem('sWipe', 'trash', "Barcha ma'lumotni o'chirish", "Qaytarib bo'lmaydi", 'danger')}
    </div>
    <div class="hint" style="text-align:center;margin-top:18px">Hamyon v${APP_VERSION} · Ma'lumotlar faqat shu telefonda saqlanadi</div>`;

  $('#sSalary').onclick = openSalaryEditor;
  $('#sUpdate').onclick = () => checkForUpdate(true);
  $('#sAddCat').onclick = () => openCategoryEditor();
  el.querySelectorAll('[data-cat]').forEach((b) => b.onclick = () => openCategoryEditor(catById(b.dataset.cat)));
  $('#sPin').onclick = openPinSettings;
  $('#sCsv').onclick = exportCSV;
  $('#sBackup').onclick = exportBackup;
  $('#sRestore').onclick = () => $('#importFile').click();
  $('#sWipe').onclick = async () => {
    if (await confirmSheet("Hammasini o'chirish?", "Barcha xarajatlar, bank o'tkazmalari, kategoriyalar va oylik ma'lumotlari butunlay o'chiriladi.", "O'chirish")) {
      const pin = state.pinHash;
      state = EMPTY(); state.pinHash = pin;
      await saveState(); render(); toast("Ma'lumotlar o'chirildi");
    }
  };
}

/* ---------- Oylik muharriri ---------- */
function openSalaryEditor() {
  const key = currentView === 'settings' ? monthKey(new Date()) : curMonth;
  const cur = getSalary(key);
  openSheet(`<h2>Oylik summasi</h2>
    <div class="field"><label>${monthLabel(key)} uchun oylik</label>
      <input class="input amount" id="salIn" inputmode="numeric" placeholder="0 so'm" value="${cur ? groupNum(cur) : ''}"/>
      <div class="hint">Keyingi oylarda ham shu summa ishlatiladi, toki siz uni o'zgartirmaguningizcha.</div></div>
    <button class="btn" id="salSave">${icon('check')} Saqlash</button>`, (sh) => {
    const inp = $('#salIn', sh); bindAmountInput(inp);
    setTimeout(() => inp.focus(), 300);
    $('#salSave', sh).onclick = async () => {
      state.salaries[key] = parseAmount(inp.value);
      await saveState(); closeSheet(); render(); toast('Oylik saqlandi');
    };
  });
}

/* ---------- Xarajat (to'lov) qo'shish / tahrirlash ---------- */
function openExpenseEditor(exp) {
  if (!state.categories.length) {
    toast('Avval kategoriya yarating', 'warn');
    openCategoryEditor();
    return;
  }
  const isEdit = !!exp;
  let catId = exp ? exp.catId : (catById(historyFilter) ? historyFilter : state.categories[0].id);
  let method = exp ? methodOf(exp) : (state.lastMethod === 'cash' ? 'cash' : 'card');
  const f = monthFlow(curMonth);
  openSheet(`<h2>${isEdit ? 'Xarajatni tahrirlash' : "Yangi to'lov"}</h2>
    ${isEdit ? '' : `<div class="sub-info"><span>Oylik qoldiq</span><b style="color:${f.left < 0 ? 'var(--bad)' : 'inherit'}">${fmt(f.left)}</b></div>`}
    <div class="field"><input class="input amount" id="exAmt" inputmode="numeric" placeholder="0 so'm" value="${exp ? groupNum(exp.amount) : ''}"/></div>
    <div class="field"><label>Qanday to'lanadi?</label>${segHTML('exMethod', [
      { value: 'card', label: 'Karta', icon: 'card' }, { value: 'cash', label: 'Naqd', icon: 'cash' }], method)}</div>
    <div class="field"><label>Kategoriya</label><div class="cat-grid" id="exCats">
      ${state.categories.map((c) => `<button class="cat-pick ${c.id === catId ? 'active' : ''}" data-id="${c.id}"><span class="e">${c.emoji}</span><span>${esc(c.name)}</span></button>`).join('')}
    </div></div>
    <div class="field"><label>Sana</label><input class="input" type="date" id="exDate" value="${exp ? exp.date : defaultDate()}"/></div>
    <div class="field"><label>Izoh (ixtiyoriy)</label><input class="input" id="exNote" maxlength="80" placeholder="Masalan: tushlik" value="${exp ? esc(exp.note) : ''}"/></div>
    <button class="btn" id="exSave">${icon('check')} ${isEdit ? 'Saqlash' : "To'lash"}</button>
    ${isEdit ? `<button class="btn danger" id="exDel" style="margin-top:6px">${icon('trash')} O'chirish</button>` : ''}`, (sh) => {
    const amt = $('#exAmt', sh); bindAmountInput(amt);
    if (!isEdit) setTimeout(() => amt.focus(), 300);
    bindSeg(sh, 'exMethod', (m) => { method = m; });
    sh.querySelectorAll('.cat-pick').forEach((b) => b.onclick = () => {
      catId = b.dataset.id;
      sh.querySelectorAll('.cat-pick').forEach((x) => x.classList.toggle('active', x === b));
    });
    $('#exSave', sh).onclick = async () => {
      const amount = parseAmount(amt.value);
      const date = $('#exDate', sh).value;
      if (!amount) { toast('Summani kiriting', 'warn'); amt.focus(); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Sanani tanlang', 'warn'); return; }
      const note = $('#exNote', sh).value.trim();
      const mk = date.slice(0, 7);
      const before = spentByCat(mk)[catId] || 0;
      const leftBefore = monthFlow(mk).left;
      if (isEdit) Object.assign(exp, { amount, catId, date, note, method });
      else state.expenses.push({ id: uid(), amount, catId, date, note, method, createdAt: new Date().toISOString() });
      state.lastMethod = method;
      await saveState();
      closeSheet();
      curMonth = mk;
      render();
      const c = catById(catId);
      if (isEdit) toast('Saqlandi');
      else await showSuccess("To'landi!", '−' + fmt(amount), `${icon(METHOD[method].icon)} ${METHOD[method].long} · ${esc(c ? c.name : '')}`);
      // Ogohlantirishlar
      const after = spentByCat(mk)[catId] || 0;
      const leftAfter = monthFlow(mk).left;
      if (c && c.limit && after > c.limit) toast(`⛔ ${c.name}: limit ${fmt(after - c.limit)} ga oshdi!`, 'bad');
      else if (leftAfter < 0 && leftBefore >= 0) toast("Oylik tugadi! Bankdan o'tkazishingiz mumkin", 'bad');
      else if (c && c.limit && after >= c.limit * 0.8 && before < c.limit * 0.8) toast(`⚠️ ${c.name}: limitning ${Math.round((after / c.limit) * 100)}% ishlatildi`, 'warn');
    };
    if (isEdit) $('#exDel', sh).onclick = async () => {
      state.expenses = state.expenses.filter((x) => x.id !== exp.id);
      await saveState(); closeSheet(); render(); toast("Xarajat o'chirildi");
    };
  });
}

/* ---------- Kategoriya muharriri ---------- */
function openCategoryEditor(cat) {
  const isEdit = !!cat;
  let emoji = cat ? cat.emoji : EMOJIS[state.categories.length % EMOJIS.length];
  let color = cat ? cat.color : COLORS[state.categories.length % COLORS.length];
  openSheet(`<h2>${isEdit ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya'}</h2>
    <div class="field"><label>Nomi</label><input class="input" id="cName" maxlength="24" placeholder="Masalan: Ovqat" value="${cat ? esc(cat.name) : ''}"/></div>
    <div class="field"><label>Oylik limit (ixtiyoriy)</label><input class="input" id="cLimit" inputmode="numeric" placeholder="Masalan: 2 000 000" value="${cat && cat.limit ? groupNum(cat.limit) : ''}"/>
      <div class="hint">Bu kategoriyaga bir oyda shu summadan ko'p sarflasangiz, ilova ogohlantiradi. Bo'sh qoldirsangiz — limit yo'q.</div></div>
    <div class="field"><label>Belgi</label><div class="emoji-grid" id="cEmojis">${EMOJIS.map((e) => `<button class="${e === emoji ? 'active' : ''}">${e}</button>`).join('')}</div></div>
    <div class="field"><label>Rang</label><div class="color-row" id="cColors">${COLORS.map((c) => `<button data-c="${c}" class="${c === color ? 'active' : ''}" style="background:${c}"></button>`).join('')}</div></div>
    <button class="btn" id="cSave">${icon('check')} ${isEdit ? 'Saqlash' : 'Yaratish'}</button>
    ${isEdit ? `<button class="btn danger" id="cDel" style="margin-top:6px">${icon('trash')} Kategoriyani o'chirish</button>` : ''}`, (sh) => {
    bindAmountInput($('#cLimit', sh));
    if (!isEdit) setTimeout(() => $('#cName', sh).focus(), 300);
    sh.querySelectorAll('#cEmojis button').forEach((b) => b.onclick = () => {
      emoji = b.textContent; sh.querySelectorAll('#cEmojis button').forEach((x) => x.classList.toggle('active', x === b));
    });
    sh.querySelectorAll('#cColors button').forEach((b) => b.onclick = () => {
      color = b.dataset.c; sh.querySelectorAll('#cColors button').forEach((x) => x.classList.toggle('active', x === b));
    });
    $('#cSave', sh).onclick = async () => {
      const name = $('#cName', sh).value.trim();
      if (!name) { toast('Nomini kiriting', 'warn'); return; }
      if (state.categories.some((c) => c.name.toLowerCase() === name.toLowerCase() && (!cat || c.id !== cat.id))) { toast('Bunday kategoriya bor', 'warn'); return; }
      const limit = parseAmount($('#cLimit', sh).value);
      if (isEdit) Object.assign(cat, { name, limit, emoji, color });
      else state.categories.push({ id: uid(), name, limit, emoji, color });
      await saveState(); closeSheet(); render(); toast(isEdit ? 'Saqlandi' : 'Kategoriya yaratildi');
    };
    if (isEdit) $('#cDel', sh).onclick = async () => {
      const n = state.expenses.filter((e) => e.catId === cat.id).length;
      const ok = await confirmSheet(`«${cat.name}» o'chirilsinmi?`,
        n ? `Bu kategoriyadagi ${n} ta xarajat ham o'chiriladi.` : "Bu kategoriyada xarajat yo'q.", "O'chirish");
      if (!ok) return;
      state.categories = state.categories.filter((c) => c.id !== cat.id);
      state.expenses = state.expenses.filter((e) => e.catId !== cat.id);
      if (historyFilter === cat.id) historyFilter = 'all';
      await saveState(); render(); toast("Kategoriya o'chirildi");
    };
  });
}

/* ---------- Eksport / zaxira ---------- */
async function shareFile(filename, content, mime) {
  if (isNative && FS && ShareP) {
    try {
      const res = await FS.writeFile({ path: filename, data: content, directory: 'CACHE', encoding: 'utf8' });
      await ShareP.share({ title: filename, url: res.uri, dialogTitle: 'Faylni saqlash yoki yuborish' });
      return true;
    } catch (e) {
      if (String(e && e.message).toLowerCase().includes('cancel')) return false;
      console.error(e); toast("Faylni ulashib bo'lmadi: " + (e.message || e), 'bad'); return false;
    }
  }
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return true;
}
function csvCell(v) { const s = String(v ?? ''); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
async function exportCSV() {
  if (!state.expenses.length && !state.bank.length) { toast("Eksport uchun ma'lumot yo'q", 'warn'); return; }
  const rows = [['Sana', 'Turi', 'Kategoriya', "To'lov usuli", "Summa (so'm)", 'Izoh']];
  const all = [
    ...state.expenses.map((e) => [e.date, 'Xarajat', catOrUnknown(e.catId).name, METHOD[methodOf(e)].label, -e.amount, e.note || '']),
    ...state.bank.map((b) => [b.date, b.type === 'out' ? "Bankdan oylikka o'tkazma" : (b.source === 'salary' ? "Oylikdan bankka" : 'Bankka (boshqa pul)'), '', '',
      b.type === 'out' ? b.amount : -b.amount, b.note || '']),
  ].sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  rows.push(...all);
  rows.push([]);
  rows.push(['Oy', 'Oylik', 'Bankdan olindi', "Bankka qo'yildi", 'Sarflandi', 'Qoldi']);
  const months = [...new Set([...state.expenses, ...state.bank].map((e) => e.date.slice(0, 7)))].sort();
  for (const m of months) { const f = monthFlow(m); rows.push([m, f.salary, f.fromBank, f.toBank, f.spent, f.left]); }
  rows.push([]);
  rows.push(['Bank balansi', bankBalance()]);
  const csv = '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n');
  if (await shareFile(`hamyon_${todayStr()}.csv`, csv, 'text/csv')) toast('CSV fayl tayyor');
}
async function exportBackup() {
  const data = JSON.stringify({ app: 'hamyon', version: APP_VERSION, exportedAt: new Date().toISOString(), data: { ...state, pinHash: null } }, null, 1);
  if (await shareFile(`hamyon_zaxira_${todayStr()}.json`, data, 'application/json')) toast('Zaxira fayl tayyor');
}
$('#importFile').addEventListener('change', async (ev) => {
  const f = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  try {
    const obj = JSON.parse(await f.text());
    const d = obj && obj.app === 'hamyon' ? obj.data : null;
    if (!d || !Array.isArray(d.categories) || !Array.isArray(d.expenses)) throw new Error('format');
    const ok = await confirmSheet('Zaxiradan tiklansinmi?',
      `Fayldagi ${d.categories.length} ta kategoriya, ${d.expenses.length} ta xarajat va ${(d.bank || []).length} ta bank o'tkazmasi yuklanadi. Hozirgi ma'lumotlar almashtiriladi.`, 'Tiklash', false);
    if (!ok) return;
    const pin = state.pinHash;
    state = normalize(d); state.pinHash = pin;
    await saveState(); render(); toast("Ma'lumotlar tiklandi");
  } catch (e) {
    toast('Bu fayl Hamyon zaxirasi emas', 'bad');
  }
});

/* ---------- PIN-kod ---------- */
let pinBuffer = '';
let pinMode = null; // {type:'unlock'} | {type:'set', step, first} | {type:'verify', then}
function buildKeypad() {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'cancel', '0', 'del'];
  $('#keypad').innerHTML = keys.map((k) => k === 'del' ? '<button class="fn" data-k="del">⌫</button>'
    : k === 'cancel' ? '<button class="fn" data-k="cancel" id="pinCancel">Bekor</button>'
      : `<button data-k="${k}">${k}</button>`).join('');
  $('#keypad').querySelectorAll('button').forEach((b) => b.onclick = () => onPinKey(b.dataset.k));
}
function drawDots() { document.querySelectorAll('#pinDots span').forEach((s, i) => s.classList.toggle('on', i < pinBuffer.length)); }
function showLock(title, mode, cancellable) {
  pinMode = mode; pinBuffer = ''; drawDots();
  $('#lockTitle').textContent = title; $('#lockMsg').textContent = '';
  $('#pinCancel').classList.toggle('blank', !cancellable);
  $('#lock').classList.remove('hidden');
}
function hideLock() { $('#lock').classList.add('hidden'); pinMode = null; locked = false; }
function pinError(msg) {
  const d = $('#pinDots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
  $('#lockMsg').textContent = msg; pinBuffer = ''; setTimeout(drawDots, 200);
  if (navigator.vibrate) navigator.vibrate(120);
}
async function onPinKey(k) {
  if (k === 'cancel') { if (pinMode && pinMode.type !== 'unlock') hideLock(); return; }
  if (k === 'del') { pinBuffer = pinBuffer.slice(0, -1); drawDots(); return; }
  if (!pinMode || pinBuffer.length >= 4) return;
  pinBuffer += k; drawDots();
  if (pinBuffer.length < 4) return;
  const entered = pinBuffer;
  await wait(120);
  if (pinMode.type === 'unlock' || pinMode.type === 'verify') {
    if ((await sha256('hamyon:' + entered)) === state.pinHash) {
      const then = pinMode.then; hideLock(); if (then) then();
    } else pinError("Noto'g'ri PIN-kod");
  } else if (pinMode.type === 'set') {
    if (pinMode.step === 1) { showLock('PIN-kodni takrorlang', { type: 'set', step: 2, first: entered }, true); }
    else if (entered === pinMode.first) {
      state.pinHash = await sha256('hamyon:' + entered);
      await saveState(); hideLock(); render();
      showSuccess("PIN o'rnatildi!", '', `${icon('lock')} Ilova endi himoyalangan`);
    } else { showLock('Yangi PIN-kod kiriting', { type: 'set', step: 1 }, true); pinError('PIN-kodlar mos kelmadi'); }
  }
}
function openPinSettings() {
  if (!state.pinHash) { showLock('Yangi PIN-kod kiriting', { type: 'set', step: 1 }, true); return; }
  openSheet(`<h2>PIN-kod</h2>
    <button class="btn" id="pChange">${icon('lock')} PIN-kodni o'zgartirish</button>
    <button class="btn ghost" id="pOff" style="margin-top:10px">PIN-kodni o'chirish</button>`, (sh) => {
    $('#pChange', sh).onclick = () => { closeSheet(); showLock('Hozirgi PIN-kod', { type: 'verify', then: () => showLock('Yangi PIN-kod kiriting', { type: 'set', step: 1 }, true) }, true); };
    $('#pOff', sh).onclick = () => {
      closeSheet();
      showLock('Hozirgi PIN-kod', { type: 'verify', then: async () => { state.pinHash = null; await saveState(); render(); toast("PIN-kod o'chirildi"); } }, true);
    };
  });
}
function lockIfNeeded() {
  if (state.pinHash && !locked) { locked = true; closeSheet(); hideSuccess(); showLock('PIN-kodni kiriting', { type: 'unlock' }, false); }
}

/* ---------- Yangilanish (ilova ichida, qayta yuklab olmasdan) ---------- */
let updateChecking = false;
let lastUpdateCheck = 0;
function cmpVer(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d > 0 ? 1 : -1; }
  return 0;
}
async function fetchLatest() {
  const url = UPDATE_URL + '?t=' + Date.now();
  if (isNative && CapX.CapacitorHttp) {
    const r = await CapX.CapacitorHttp.get({ url, responseType: 'json', connectTimeout: 12000, readTimeout: 12000 });
    if (r.status !== 200) throw new Error('HTTP ' + r.status);
    return typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
  }
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function checkForUpdate(manual = false) {
  if (updateChecking || UPDATE_URL.includes('__OWNER__')) { if (manual && !updateChecking) toast('Yangilanish manzili hali sozlanmagan', 'warn'); return; }
  if (!manual && Date.now() - lastUpdateCheck < 3 * 3600e3) return;
  updateChecking = true; lastUpdateCheck = Date.now();
  if (manual) toast('Yangilanish tekshirilmoqda...');
  try {
    const info = await fetchLatest();
    let build = 0;
    if (AppP) { try { build = Number((await AppP.getInfo()).build) || 0; } catch (e) { /* */ } }
    const busy = sheetOpen || !$('#lock').classList.contains('hidden') || $('#success').classList.contains('show');
    if (!manual && busy) { lastUpdateCheck = 0; return; } // keyinroq qayta urinadi
    if (info.apkUrl && info.nativeVersion && build && info.nativeVersion > build) showApkUpdate(info);
    else if (info.url && cmpVer(info.version, APP_VERSION) > 0) showWebUpdate(info);
    else if (manual) toast(`Sizda eng so'nggi versiya (v${APP_VERSION}) ✓`);
  } catch (e) {
    if (manual) toast("Internetga ulanib bo'lmadi. Keyinroq urinib ko'ring", 'warn');
  } finally { updateChecking = false; }
}
function updateSheetHead(info, title) {
  return `<div class="upd-hero">${icon('download')}</div>
    <h2 style="text-align:center">${title}</h2>
    <div class="sub-info"><span>Hozirgi versiya</span><b>v${APP_VERSION}</b></div>
    <div class="sub-info"><span>Yangi versiya</span><b style="color:var(--good)">v${esc(info.version)}</b></div>
    ${info.notes ? `<div class="field"><label>Nima o'zgardi</label><div class="upd-notes">${esc(info.notes).replace(/\n/g, '<br>')}</div></div>` : ''}`;
}
function showWebUpdate(info) {
  openSheet(`${updateSheetHead(info, 'Yangi versiya mavjud!')}
    <div class="upd-progress hidden" id="updProg"><div class="progress"><div id="updBar" style="width:0%"></div></div>
      <div class="hint" id="updTxt">Yuklanmoqda... 0%</div></div>
    <button class="btn" id="updGo">${icon('download')} Yangilash</button>
    <button class="btn ghost" id="updLater" style="margin-top:10px">Keyinroq</button>
    <div class="hint" style="text-align:center;margin-top:10px">Ma'lumotlaringiz saqlanib qoladi</div>`, (sh) => {
    $('#updLater', sh).onclick = closeSheet;
    $('#updGo', sh).onclick = async () => {
      if (!Updater) { toast('Yangilash faqat telefondagi ilovada ishlaydi', 'warn'); return; }
      $('#updGo', sh).disabled = true; $('#updLater', sh).classList.add('hidden');
      $('#updGo', sh).innerHTML = 'Yuklanmoqda...';
      $('#updProg', sh).classList.remove('hidden');
      let handle;
      try {
        handle = await Updater.addListener('download', (ev) => {
          const p = Math.max(0, Math.min(100, Math.round(ev.percent || 0)));
          const bar = $('#updBar'); if (bar) bar.style.width = p + '%';
          const tx = $('#updTxt'); if (tx) tx.textContent = `Yuklanmoqda... ${p}%`;
        });
        await saveState();
        const bundle = await Updater.download({ url: info.url, version: String(info.version) });
        try { localStorage.setItem('hamyon_prev_version', APP_VERSION); } catch (e) { /* */ }
        $('#updTxt', sh).textContent = "O'rnatilmoqda...";
        await Updater.set({ id: bundle.id }); // ilova yangi versiya bilan qayta ochiladi
      } catch (e) {
        console.error(e);
        toast("Yangilab bo'lmadi: " + (e.message || e), 'bad');
        const go = $('#updGo', sh);
        if (go) { go.disabled = false; go.innerHTML = `${icon('download')} Qayta urinish`; $('#updLater', sh).classList.remove('hidden'); }
      } finally { if (handle && handle.remove) handle.remove(); }
    };
  });
}
function showApkUpdate(info) {
  openSheet(`${updateSheetHead(info, 'Yangi APK versiya')}
    <div class="hint" style="margin-bottom:14px">Bu yangilanish ilovaning ichki qismini o'zgartiradi, shuning uchun yangi APK o'rnatish kerak.
      Yuklangan faylni ochib, «O'rnatish» ni bosing — ma'lumotlaringiz saqlanib qoladi.</div>
    <button class="btn" id="apkGo">${icon('download')} APK ni yuklab olish</button>
    <button class="btn ghost" id="apkLater" style="margin-top:10px">Keyinroq</button>`, (sh) => {
    $('#apkLater', sh).onclick = closeSheet;
    $('#apkGo', sh).onclick = () => { closeSheet(); window.location.href = info.apkUrl; };
  });
}
function announceUpdated() {
  let prev = null;
  try { prev = localStorage.getItem('hamyon_prev_version'); localStorage.removeItem('hamyon_prev_version'); } catch (e) { /* */ }
  if (prev && prev !== APP_VERSION) setTimeout(() => showSuccess('Yangilandi!', 'v' + APP_VERSION, `${icon('refresh')} Ilova yangi versiyaga o'tdi`), 500);
}

/* ---------- Ishga tushirish ---------- */
async function init() {
  if (Updater) Updater.notifyAppReady().catch(() => {}); // yangi versiya to'g'ri ochilganini tasdiqlaydi
  fillIcons();
  buildKeypad();
  await loadState();

  document.querySelectorAll('.nav-btn').forEach((b) => b.onclick = () => setView(b.dataset.view));
  $('#settingsBtn').onclick = () => setView(currentView === 'settings' ? 'home' : 'settings');
  $('#prevMonth').onclick = () => { curMonth = shiftMonth(curMonth, -1); render(); };
  $('#nextMonth').onclick = () => { curMonth = shiftMonth(curMonth, 1); render(); };
  $('#fab').onclick = () => openExpenseEditor();
  $('#sheetBackdrop').onclick = closeSheet;
  $('#success').onclick = hideSuccess;

  if (AppP) {
    AppP.addListener('backButton', () => {
      if (!$('#lock').classList.contains('hidden')) {
        if (pinMode && pinMode.type !== 'unlock') hideLock(); else AppP.minimizeApp();
      } else if ($('#success').classList.contains('show')) hideSuccess();
      else if (sheetOpen) closeSheet();
      else if (currentView !== 'home') setView('home');
      else AppP.minimizeApp();
    });
    let bgAt = 0;
    AppP.addListener('appStateChange', ({ isActive }) => {
      if (!isActive) bgAt = Date.now();
      else {
        if (bgAt && Date.now() - bgAt > 30000) lockIfNeeded(); // 30 soniyadan ko'p fonda tursa qulflanadi
        setTimeout(() => checkForUpdate(false), 3000);
      }
    });
  }

  lockIfNeeded();
  setView('home');
  if (!locked) announceUpdated();
  if (isNative) setTimeout(() => checkForUpdate(false), 2500);
  if (!state.categories.length && !Object.keys(state.salaries).length) {
    setTimeout(() => toast('Xush kelibsiz! Avval oylikni kiriting va kategoriya yarating'), 400);
  }
}
init();
