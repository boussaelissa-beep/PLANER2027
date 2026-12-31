'use strict';
const SUPABASE_URL = "https://zwljssmzxggnnfekcctq.supabase.co";
const SUPABASE_KEY = "sb_publishable_SMRui7UE6ztfS1Z-zg8oIQ_g6DB3MM2";
const supabaseClient = window.supabase && /^https:\/\/.+/.test(SUPABASE_URL) && !SUPABASE_KEY.startsWith('YOUR_')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

(() => {
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clamp = (n, a, b) => Math.min(b, Math.max(a, Number(n) || 0));
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const nice = (s, o = {weekday:'short', day:'numeric', month:'short', year:'numeric'}) => parse(s).toLocaleDateString('en-GB', o);
const daysIn = m => new Date(2027, m + 1, 0).getDate();
const date27 = (m, d) => `2027-${pad(m + 1)}-${pad(d)}`;
const money = n => (Number(n) || 0).toLocaleString('en-US', {maximumFractionDigits:2}) + ' DA';
const sum = a => a.reduce((s, x) => s + (Number(x.amount) || 0), 0);
const safeImg = v => typeof v === 'string' && v.startsWith('data:image/') ? v : '';
const percent = (a, b) => b ? Math.round(a / b * 100) : 0;

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MCOL = ['#cfe8ff','#ffd6e5','#cdeedd','#fff3b8','#d9c8f5','#ffdfc4','#bde8ee','#ffe29a','#e8d3f0','#ffd0b5','#e6d3c3','#d3dcff'];
const PAL = ['#f48fb1','#ffc2d6','#c9b1f0','#a9d4ff','#a8e0c0','#ffe680','#ffbe98','#d98ca6','#a8325e','#5a3b4a'];
const CATS = ['Food','Transport','Education','Shopping','Self-care','Entertainment','Gifts','Other'];
const GCATS = ['Personal','Academic','Programming and career','Financial','Health','Spiritual','Self-care','Creative','Social'];
const BCATS = ['Personal','Travel','Learning','Career','Fun','Self-care','New experiences'];
const AREAS = ['Health','Family','Friends','Hobbies','Rest','Money','Work / Study','Learning'];
const ETYPES = {Event:'#c9b1f0',Task:'#a9d4ff',Appointment:'#a8e0c0',Exam:'#ffe680',Deadline:'#ffbe98',Personal:'#f48fb1',Reminder:'#fff3b8',Holiday:'#cdeedd',Celebration:'#e8c6f0','Special occasion':'#ffd0b5'};
const BDAY = '#ffc2d6';
const TYPES = {Task:'📝',Study:'📚',Personal:'🎀',Appointment:'📌','Self-care':'🛁',Prayer:'🕌',Reminder:'⭐'};
const MOODS = [['Happy','#ffe680'],['Excited','#ffbe98'],['Calm','#a8e0c0'],['Okay','#e6ddd5'],['Tired','#c9b1f0'],['Sad','#a9d4ff'],['Anxious','#d8e8a0'],['Angry','#ff9d9d'],['Overwhelmed','#e2a8d8']];
const SUBS = ['cover','calendar','story','garden','plan','budget','habits','mood','weekly','review','notes'];
const FIRST = '2026-12-27';
const WEEKS = 53;
const HABITS = ['Prayer','Quran reading','Studying','Coding practice','Drinking water','Healthy eating','Skincare','Sleeping early','Reading','Avoiding too much social media'];
const REFLECT = [['done','What did I accomplish this week?'],['happy','What made me happy?'],['hard','What was difficult?'],['improve','What could I improve next week?'],['grateful','What am I grateful for?'],['focus','What is my main focus for next week?']];

const svg = (inner, label = '') => `<svg viewBox="0 0 64 64" role="img" aria-label="${label}">${inner}</svg>`;
const circ = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, c = '#5a3b4a', w = 2) => path(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round"`);
const ART = {
  flower:[0,72,144,216,288].map(a => `<ellipse cx="32" cy="18" rx="10" ry="15" fill="#ffa9c6" transform="rotate(${a} 32 32)"/>`).join('') + circ(32,32,9,'#ffe680'),
  bow:path('M32 30C12 6 2 22 8 34s18 2 24-4C38 36 50 46 56 34S52 6 32 30Z','#f48fb1') + path('M28 32L16 58l10-4 4 8 4-28ZM36 32l12 26-10-4-4 8-4-28Z','#f7a8c4') + circ(32,31,7,'#d9678f'),
  heart:path('M32 56C-6 32 8 6 22 10c6 2 9 6 10 9 1-3 4-7 10-9C56 6 70 32 32 56Z','#ff8fb0') + circ(20,22,4,'#fff'),
  star:path('M32 4l8 19 20 2-15 14 5 21-18-11-18 11 5-21L4 25l20-2Z','#ffd95e'),
  butterfly:path('M31 30C18 2 0 10 6 26s16 10 25 6C14 34 8 52 18 56s12-10 14-22c2 12 4 26 14 22s4-22-13-24c9 4 19 10 25-6S46 2 33 30Z','#b9a0ee') + line('M32 22v30M32 22L24 8M32 22L40 8'),
  cat:path('M10 8l14 12q8-3 16 0L54 8l2 26q0 22-24 22T8 34Z','#ffd9b8') + circ(23,32,3,'#5a3b4a') + circ(41,32,3,'#5a3b4a') + circ(18,40,4,'#ffb0c4') + circ(46,40,4,'#ffb0c4') + line('M28 40q2 3 4 0q2 3 4 0M2 36l10 2M2 46l11-3M62 36l-10 2M62 46l-11-3'),
  ribbon:path('M32 6a16 16 0 100 32 16 16 0 100-32Z','#ffc2d6') + circ(32,22,9,'#fff') + path('M22 34L12 60l11-4 6 8 5-25ZM42 34l10 26-11-4-6 8-5-25Z','#d98ca6'),
  cloud:path('M16 50a13 13 0 010-26q2-14 17-14t18 16a12 12 0 01-2 24Z','#cfe8ff') + circ(25,36,2,'#5a3b4a') + circ(41,36,2,'#5a3b4a') + line('M30 41q3 3 6 0'),
  mushroom:path('M22 30h20l4 26q-14 8-28 0Z','#fff1dc') + path('M4 34Q8 6 32 6t28 28q-28 8-56 0Z','#f27a98') + circ(20,22,5,'#fff') + circ(40,16,4,'#fff') + circ(46,28,4,'#fff'),
  cupcake:path('M14 34h36l-6 26H20Z','#bde0fe') + path('M10 36q-2-14 12-14 2-14 14-12t10 12q12 2 8 14-22 8-44 0Z','#ffb7d0') + circ(32,9,6,'#e0436a'),
  book:path('M8 10q14-6 24 4v44q-10-9-24-4ZM56 10q-14-6-24 4v44q10-9 24-4Z','#c9b1f0') + line('M13 20q8-2 13 2M13 29q8-2 13 2M38 22q5-4 13-2M38 31q5-4 13-2','#fff',3),
  coffee:path('M12 24h34v18q0 16-17 16T12 42Z','#ffc2d6') + line('M46 30q14 0 10 10t-12 6','#f48fb1',5) + line('M22 6q-6 7 0 13M34 6q-6 7 0 13','#d98ca6',3) + path('M29 46c-12-7-7-16 0-9 7-7 12 2 0 9Z','#fff'),
  pencil:path('M40 6l18 18-32 32L8 38Z','#ffb7d0') + path('M8 38l18 18-22 6Z','#ffe2bd') + path('M4 62l3-10 7 8Z','#5a3b4a') + path('M46 0l18 18-6 6L40 6Z','#c9b1f0')
};
const art = (n, cls = 'deco') => `<span class="${cls}">${svg(ART[n] || ART.heart, n)}</span>`;
const decor = (...n) => n.map(x => art(x)).join('');

const KEY = 'mp27state', IMGPRE = 'mp27db:';
const SYNC_KEY = 'mp27sync', TABLE = 'planner_sync';
let idb = null, dead = false, timer = 0;
const blankMeta = user => ({user, rev:0, dirty:false, pending:{}, blobs:{}});
let meta = blankMeta('');
try { meta = {...meta, ...JSON.parse(localStorage.getItem(SYNC_KEY))}; } catch (e) { console.warn(e); }
let cloudId = '', cloudEmail = '', cloudStatus = '', syncTimer = 0, syncing = false, syncAgain = false, declined = false;
function saveMeta() { try { localStorage.setItem(SYNC_KEY, JSON.stringify(meta)); } catch (e) { console.warn(e); } }
const cache = new Map();
const DB = {
  init() {
    return new Promise(res => {
      const fallback = () => {
        try { Object.keys(localStorage).filter(k => k.startsWith(IMGPRE)).forEach(k => cache.set(k.slice(IMGPRE.length), localStorage.getItem(k))); } catch (e) { console.warn(e); }
        res();
      };
      try {
        const rq = indexedDB.open('mp27', 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
        rq.onerror = fallback;
        rq.onsuccess = () => {
          idb = rq.result;
          const cur = idb.transaction('kv').objectStore('kv').openCursor();
          cur.onsuccess = () => { const c = cur.result; if (c) { cache.set(c.key, c.value); c.continue(); } else res(); };
          cur.onerror = fallback;
        };
      } catch (e) { fallback(); }
    });
  },
  get:k => cache.get(k),
  write(fn) {
    return new Promise((res, rej) => {
      const t = idb.transaction('kv', 'readwrite');
      fn(t.objectStore('kv'));
      t.oncomplete = () => { flag('ok'); res(); };
      t.onabort = t.onerror = () => { flag('err'); rej(t.error); };
    });
  },
  set(k, v, remote) {
    cache.set(k, v); flag('busy');
    if (!remote) markBlob(k, 'set');
    if (idb) return this.write(s => s.put(v, k)).catch(() => toast('Could not save: storage may be full'));
    try { localStorage.setItem(IMGPRE + k, v); flag('ok'); } catch (e) { flag('err'); toast('Could not save: storage is full'); }
    return Promise.resolve();
  },
  del(k, remote) {
    cache.delete(k);
    if (!remote) markBlob(k, 'del');
    if (idb) return this.write(s => s.delete(k)).catch(console.warn);
    localStorage.removeItem(IMGPRE + k); return Promise.resolve();
  },
  async clear() { for (const k of [...cache.keys()]) await this.del(k); }
};
function flag(s) {
  const el = $('#saved');
  el.className = s === 'ok' ? '' : s;
  el.textContent = s === 'ok' ? '✓ Saved' : s === 'busy' ? 'Saving…' : '⚠ Not saved';
}

const DEF = () => ({
  v:1,
  cover:{title:'My Digital Planner', name:'Marwa', sub:'A New Year, A New Chapter', img:'', color:'#ffd6e5'},
  t:{}, l:{}, days:{}, weeks:{}, birthdays:[], events:[], goals:[], hab:{}, mood:{}, water:{}, garden:{}, gratitude:[], tx:[], savings:[], media:[], bucket:[], notes:[], stickers:{}, myStickers:[],
  habits:HABITS.map((name, i) => ({id:'h' + i, name, color:PAL[i % 7]})),
  wheel:{start:Array(8).fill(0), end:Array(8).fill(0)},
  letters:[['Write in January, open in March','2027-03-01'],['Write in April, open in September','2027-09-01'],['Write in October, open next January','2028-01-01'],['A letter to my future self','2027-12-31']].map((x, i) => ({id:'L' + i, title:x[0], openOn:x[1], body:'', lock:false})),
  frames:['A place','A habit','A skill','A gift to myself','A feeling','A big dream'].map((label, i) => ({id:'f' + i, label, img:'', cap:'', color:['#ffd6e5','#d9c8f5','#cfe8ff','#cdeedd','#fff3b8','#f7c4d4'][i]}))
});
function merge(saved) {
  const d = DEF();
  if (!saved || typeof saved !== 'object') return d;
  for (const k in d) {
    const v = saved[k];
    if (v && typeof v === typeof d[k] && Array.isArray(v) === Array.isArray(d[k])) d[k] = (k === 'cover' || k === 'wheel') ? {...d[k], ...v} : v;
  }
  return d;
}
let S;
function persist() {
  clearTimeout(timer); timer = 0;
  if (dead) return;
  try { localStorage.setItem(KEY, JSON.stringify(S)); flag('ok'); }
  catch (e) { flag('err'); toast('Could not save: browser storage is full or blocked'); }
}
function save() {
  flag('busy'); clearTimeout(timer); timer = setTimeout(persist, 250);
  if (!meta.dirty) { meta.dirty = true; saveMeta(); }
  queueSync();
}

const weekStart = w => addDays(FIRST, w * 7);
const weekDates = w => Array.from({length:7}, (_, i) => addDays(weekStart(w), i));
const weekOf = d => clamp(Math.floor(Math.round((parse(d) - parse(FIRST)) / 864e5) / 7), 0, WEEKS - 1);
const weekRange = w => `${nice(weekStart(w), {day:'numeric', month:'long', year:'numeric'})} – ${nice(addDays(weekStart(w), 6), {day:'numeric', month:'long', year:'numeric'})}`;
const dayData = d => S.days[d] || {items:[], note:''};
const editDay = d => S.days[d] || (S.days[d] = {items:[], note:''});
const weekData = k => S.weeks[k] || {goals:[], notes:'', ref:{}};
const editWeek = k => S.weeks[k] || (S.weeks[k] = {goals:[], notes:'', ref:{}});

function migrate() {
  if (S.v >= 2) return;
  try { const raw = localStorage.getItem(KEY); if (raw) localStorage.setItem(KEY + '-before-weekly', raw); } catch (e) { console.warn(e); }
  const add = (date, t, type, done, time) => { if (t) editDay(date).items.push({id:uid(), t, type, done:!!done, time:time || ''}); };
  const append = (obj, key, label, v) => { if (v) obj[key] = (obj[key] ? obj[key] + '\n' : '') + label + ': ' + v; };
  const dayLabels = {hours:'Study hours', subject:'Study subject', notes:'Notes', grat:'Gratitude', reflect:'Reflection', tomorrow:'Tomorrow’s plan'};
  const weekLabels = {study:'Study schedule', appts:'Appointments', notes:'Notes', proud:'Things I am proud of'};
  const old = k => k.startsWith('day/') || k.startsWith('week/');
  Object.entries(S.l).filter(([k]) => old(k)).forEach(([k, items]) => {
    const [r, f] = k.split('|'), [a, b] = r.split('/');
    items.forEach(i => {
      if (a === 'day') add(b, i.t, 'Task', i.d);
      else if (/^d\d$/.test(f)) add(addDays(FIRST, 7 * +b + 1 + +f[1]), i.t, 'Task', i.d);
      else editWeek(weekStart(+b)).goals.push({id:uid(), t:i.t, d:!!i.d, goal:'', doneOn:''});
    });
  });
  Object.entries(S.t).filter(([k]) => old(k)).forEach(([k, v]) => {
    const [r, f] = k.split('|'), [a, b] = r.split('/');
    if (a === 'day') {
      if (/^top\d$/.test(f)) add(b, v, 'Task', S.t[r + '|c' + f[3]]);
      else if (/^h\d+$/.test(f)) add(b, v, 'Task', false, pad(f.slice(1)) + ':00');
      else if (!/^c\d$/.test(f) && v) append(editDay(b), 'note', dayLabels[f] || f, v);
    } else if (v) {
      const w = editWeek(weekStart(+b));
      if (f === 'reflect') w.ref.done = v; else append(w, 'notes', weekLabels[f] || f, v);
    }
  });
  Object.keys(S.l).filter(old).forEach(k => delete S.l[k]);
  Object.keys(S.t).filter(old).forEach(k => delete S.t[k]);
  S.events.filter(e => e.type === 'Birthday').forEach(e => S.birthdays.push({id:e.id, name:e.title, date:e.date, note:e.note || '', color:e.color || BDAY, icon:'🎂'}));
  S.events = S.events.filter(e => e.type !== 'Birthday');
  S.v = 2;
  persist();
}

let toastT;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
}
function cheer(el) {
  const r = el.getBoundingClientRect();
  ['♥','✿','★','♥','✿','★'].forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'cheer'; s.textContent = c;
    s.style.left = r.left + 'px'; s.style.top = r.top + 'px';
    s.style.setProperty('--x', Math.round(Math.cos(i) * 45) + 'px');
    s.style.setProperty('--y', Math.round(Math.sin(i) * 45 - 20) + 'px');
    document.body.append(s); setTimeout(() => s.remove(), 850);
  });
}
const btn = (label, a, data = {}, cls = '', title = '') => `<button type="button" class="${cls}" data-a="${a}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')} ${title ? `title="${esc(title)}" aria-label="${esc(title)}"` : ''}>${label}</button>`;
const link = (label, to, cls = '') => btn(label, 'go', {to}, cls);
const card = (title, body, style = '') => `<section class="card" ${style ? `style="${style}"` : ''}>${title ? `<h3>${title}</h3>` : ''}${body}</section>`;
const grid = (...x) => `<div class="grid">${x.join('')}</div>`;
const empty = text => `<div class="empty">${art('cat')}<p>${text}</p></div>`;
const bar = (p, c = '#f48fb1') => `<div class="bar2" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${clamp(p, 0, 100)}%;background:${esc(c)}"></i></div>`;
const title = (t, sub = '') => `<h2>${art('flower')} ${t} ${art('butterfly')}</h2>${sub ? `<p class="row center muted">${sub}</p>` : ''}`;
const tText = key => S.t[key] || '';
const ta = (ns, name, label, rows = 4) => `<label class="card f"><span>${label}</span><textarea rows="${rows}" data-k="${ns}|${name}">${esc(tText(ns + '|' + name))}</textarea></label>`;
function list(ns, name, label) {
  const key = `${ns}|${name}`, items = S.l[key] || [], n = items.filter(i => i.d).length;
  return card(label, `${bar(percent(n, items.length))}<small>${n} of ${items.length} done</small>
    ${items.map(i => `<div class="row"><input type="checkbox" data-check="${key}" data-id="${esc(i.id)}" ${i.d ? 'checked' : ''} aria-label="Done"><input type="text" class="grow ${i.d ? 'done' : ''}" data-li="${key}" data-id="${esc(i.id)}" value="${esc(i.t)}" aria-label="Item">${btn('✕','ldel',{key, id:i.id},'','Delete item')}</div>`).join('') || '<p class="muted">Nothing here yet 🌷</p>'}
    <div class="row noprint"><input type="text" class="grow" data-add="${key}" placeholder="Add something…" aria-label="Add to ${esc(label)}">${btn('＋','ladd',{key},'','Add item')}</div>`);
}

let closeHook = null;
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; const f = closeHook; closeHook = null; if (f) f(); }
function openModal(html) {
  closeModal();
  const m = $('#modal'); m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false;
  const first = $('button,input,textarea,select', m); if (first) first.focus({preventScroll:true});
}
function ask(msg, word = '') {
  return new Promise(res => {
    openModal(`<h3>Are you sure? 🎀</h3><p>${esc(msg)}</p>${word ? `<label>Type ${word} to confirm<input id="word" autocomplete="off"></label>` : ''}<div class="row center"><button id="no">Cancel</button><button id="yes" class="danger">Yes, continue</button></div>`);
    let ok = false; closeHook = () => res(ok);
    $('#no').onclick = closeModal;
    $('#yes').onclick = () => { if (word && $('#word').value.trim() !== word) return toast(`Please type ${word}`); ok = true; closeModal(); };
  });
}
function form(heading, fields, onSave, onDelete) {
  const field = f => {
    const v = f.v ?? '', a = `name="${f.n}"`;
    let c;
    if (f.type === 'textarea') c = `<textarea ${a} rows="${f.rows || 3}">${esc(v)}</textarea>`;
    else if (f.type === 'select') c = `<select ${a}>${f.opts.map(o => `<option ${String(o) === String(v) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if (f.type === 'check') return `<label><input type="checkbox" ${a} ${v ? 'checked' : ''}> ${f.l}</label>`;
    else if (f.type === 'file') c = `<input type="file" accept="image/*" ${a}>`;
    else if (f.type === 'color') c = `<input type="color" ${a} value="${esc(v || '#f48fb1')}"><span class="row">${PAL.map(p => `<button type="button" class="sw" style="--c:${p}" data-a="pick" data-c="${p}" title="${p}" aria-label="Color ${p}"></button>`).join('')}</span>`;
    else c = `<input type="${f.type || 'text'}" ${a} value="${esc(v)}" ${f.req ? 'required' : ''} ${f.type === 'number' ? 'min="0" step="any"' : ''}>`;
    return `<label>${f.l}${c}</label>`;
  };
  openModal(`<h3>${heading}</h3><form id="mf">${fields.map(field).join('')}<div class="row center"><button type="button" id="cancel">Cancel</button>${onDelete ? '<button type="button" id="del" class="danger">Delete</button>' : ''}<button class="primary">Save</button></div></form>`);
  $('#cancel').onclick = closeModal;
  if (onDelete) $('#del').onclick = async () => { if (await ask('Delete this item? This cannot be undone.')) { onDelete(); done('Deleted'); } };
  $('#mf').onsubmit = async e => {
    e.preventDefault();
    const out = {}, el = e.target.elements;
    fields.forEach(f => { const x = el.namedItem(f.n); out[f.n] = f.type === 'check' ? x.checked : f.type === 'file' ? x.files[0] : x.value.trim(); });
    try { await onSave(out); done('Saved ♡'); } catch (err) { console.error(err); toast('Sorry, that did not work. Try another file or value.'); }
  };
}
function done(msg) { save(); closeModal(); render(true); toast(msg); }
function readImage(file, max = 1200, png = false) {
  return new Promise((res, rej) => {
    if (!file || !file.type.startsWith('image/')) return rej(new Error('Not an image'));
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.max(1, img.width * k); c.height = Math.max(1, img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL(png ? 'image/png' : 'image/jpeg', .85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Bad image')); };
    img.src = url;
  });
}
async function storeImage(file, old, max, png) {
  const id = 'img:' + uid();
  await DB.set(id, await readImage(file, max, png));
  if (old) await DB.del(old);
  return id;
}
const imgTag = (id, cls, alt) => safeImg(DB.get(id)) ? `<img class="${cls}" src="${esc(DB.get(id))}" alt="${esc(alt)}">` : '';

const bdayOn = (b, d) => {
  const md = b.date.slice(5), x = d.slice(5);
  return md === x || (md === '02-29' && x === '02-28' && new Date(+d.slice(0, 4), 1, 29).getMonth() !== 1);
};
const eventsOn = d => [
  ...S.birthdays.filter(b => bdayOn(b, d)).map(b => ({id:b.id, type:'Birthday', title:`${b.icon} ${b.name}`, color:b.color, note:b.note, time:'', date:d, bday:true})),
  ...S.events.filter(e => e.date === d || (e.yearly && e.date.slice(5) === d.slice(5))).map(e => ({...e, date:d})).sort((a, b) => String(a.time).localeCompare(b.time))
];
const eventsIn = m => Array.from({length:daysIn(m)}, (_, i) => eventsOn(date27(m, i + 1))).flat();
const evColor = e => e.color || (e.type === 'Birthday' ? BDAY : ETYPES[e.type]) || '#c9b1f0';
const editBtn = e => e.bday ? btn('✏️','bday',{id:e.id},'','Edit birthday') : btn('✏️','ev',{id:e.id, date:e.date},'','Edit or delete');
const eventRow = (e, withDate) => `<div class="event" style="background:${esc(evColor(e))}"><span>${withDate ? `<b>${esc(nice(e.date, {day:'numeric', month:'short'}))}</b> · ` : ''}${esc(e.time)} <b>${esc(e.title)}</b><small>${esc(e.type)}${e.note ? ' · ' + esc(e.note) : ''}</small></span>${editBtn(e)}</div>`;
function eventForm(date, id) {
  const e = S.events.find(x => x.id === id) || {title:'', type:'Event', date, time:'', color:'', note:'', yearly:false, done:false};
  form(id ? 'Edit event' : 'New event', [
    {n:'title', l:'Name', v:e.title, req:true}, {n:'type', l:'Type', type:'select', opts:Object.keys(ETYPES), v:e.type},
    {n:'date', l:'Date', type:'date', v:e.date, req:true}, {n:'time', l:'Time (optional)', type:'time', v:e.time},
    {n:'yearly', l:'Repeat every year', type:'check', v:e.yearly},
    {n:'auto', l:'Use the default color for this type', type:'check', v:!e.color},
    {n:'color', l:'Custom color', type:'color', v:e.color || ETYPES[e.type]}, {n:'note', l:'Details', type:'textarea', v:e.note}
  ], v => {
    const data = {...v, color:v.auto ? '' : v.color}; delete data.auto;
    if (id) Object.assign(e, data); else S.events.push({id:uid(), done:false, ...data});
  }, id && (() => S.events = S.events.filter(x => x.id !== id)));
}
function bdayForm(id, date) {
  const b = S.birthdays.find(x => x.id === id) || {name:'', date:date || '2027-01-01', note:'', color:BDAY, icon:'🎂'};
  form(id ? 'Edit birthday' : 'New birthday', [
    {n:'name', l:'Person’s name', v:b.name, req:true}, {n:'date', l:'Birthday', type:'date', v:b.date, req:true},
    {n:'note', l:'Note (optional)', type:'textarea', v:b.note}, {n:'icon', l:'Icon', type:'select', opts:['🎂','🎀','🎁','💖','🌸','🦋','🐱','⭐'], v:b.icon},
    {n:'color', l:'Color', type:'color', v:b.color}
  ], v => { if (id) Object.assign(b, v); else S.birthdays.push({id:uid(), ...v}); }, id && (() => S.birthdays = S.birthdays.filter(x => x.id !== id)));
}
function dayModal(d) {
  openModal(`<h3>${esc(nice(d, {weekday:'long', day:'numeric', month:'long', year:'numeric'}))}</h3>${eventsOn(d).map(e => eventRow(e)).join('') || '<p class="muted">Nothing on this date yet 🌷</p>'}
  <div class="row center">${btn('＋ Event','ev',{date:d},'primary')}${btn('🎂 Birthday','bday',{date:d})}${link('📖 Open week','day/' + d)}${btn('Close','close')}</div>`);
}

const winsOf = id => Object.values(S.weeks).flatMap(w => w.goals).filter(g => g.goal === id && g.d);
const goalPct = g => g.done ? 100 : Math.max(clamp(g.prog, 0, 100), g.target > 0 ? Math.min(100, percent(winsOf(g.id).length, +g.target)) : 0);
const goalDone = g => goalPct(g) >= 100;
const goalDate = g => g.doneOn || winsOf(g.id).map(x => x.doneOn).sort().pop() || '';
function goalForm(id, cat) {
  const g = S.goals.find(x => x.id === id) || {cat:cat || GCATS[0], title:'', desc:'', deadline:'2027-12-31', pr:'Medium', prog:0, done:false, target:0};
  form(id ? 'Edit goal' : 'New goal', [
    {n:'cat', l:'Category', type:'select', opts:GCATS, v:g.cat}, {n:'title', l:'Goal title', v:g.title, req:true},
    {n:'desc', l:'Description', type:'textarea', v:g.desc}, {n:'deadline', l:'Deadline', type:'date', v:g.deadline},
    {n:'pr', l:'Priority', type:'select', opts:['Low','Medium','High'], v:g.pr}, {n:'prog', l:'Progress %', type:'number', v:g.prog},
    {n:'target', l:'Linked weekly wins needed to finish (0 = manual only)', type:'number', v:g.target || 0},
    {n:'done', l:'Completed', type:'check', v:g.done}
  ], v => {
    v.target = +v.target || 0;
    v.prog = v.done ? 100 : clamp(v.prog, 0, 100); v.done = v.prog === 100;
    v.doneOn = v.done ? (g.doneOn || today()) : '';
    if (id) Object.assign(g, v); else S.goals.push({id:uid(), ...v});
  }, id && (() => S.goals = S.goals.filter(x => x.id !== id)));
}

function monthGrid(m, cell, big) {
  const off = new Date(2027, m, 1).getDay();
  return `<div class="cal ${big ? 'big' : ''}">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:daysIn(m)}, (_, i) => cell(date27(m, i + 1), i + 1)).join('')}</div>`;
}
const calCell = big => (d, n) => {
  const ev = eventsOn(d), inner = big ? ev.slice(0, 3).map(e => `<span class="ev" style="background:${esc(evColor(e))}">${esc(e.title)}</span>`).join('') + (ev.length > 3 ? `<small>+${ev.length - 3}</small>` : '') : `<span class="dots">${ev.slice(0, 4).map(e => `<i style="background:${esc(evColor(e))}"></i>`).join('')}</span>`;
  return btn(`<span>${n}</span>${inner}`, 'dayModal', {date:d}, d === today() ? 'today' : '', nice(d));
};
const face = i => {
  const [name, col] = MOODS[i];
  const mouth = ['M20 39q12 14 24 0','M20 37q12 22 24 0Z','M23 41q9 6 18 0','M23 43h18','M25 44q7-4 14 0','M22 46q10-12 20 0','M21 44q5-6 11 0t11 0','M23 46q9-9 18 0','M26 44a6 6 0 1012 0a6 6 0 10-12 0'][i];
  const eyes = i === 2 || i === 4 ? line('M17 26q5 5 10 0M37 26q5 5 10 0') : circ(23,26,3.5,'#5a3b4a') + circ(41,26,3.5,'#5a3b4a');
  return svg(circ(32,32,29,col) + eyes + line(mouth) + (i === 7 ? line('M16 17l12 6M48 17l-12 6') : ''), name);
};
function moodStats(prefix) {
  const vals = Object.entries(S.mood).filter(([d]) => d.startsWith(prefix)).map(x => x[1]);
  if (!vals.length) return '<p class="muted">No moods recorded yet.</p>';
  const counts = MOODS.map((_, i) => vals.filter(v => v === i).length), top = counts.indexOf(Math.max(...counts));
  return `<p><b>${vals.length}</b> days tracked · most frequent: <b>${MOODS[top][0]}</b></p>` + MOODS.map((m, i) => counts[i] ? `<div>${m[0]}: ${counts[i]} (${percent(counts[i], vals.length)}%)${bar(percent(counts[i], vals.length), m[1])}</div>` : '').join('');
}
const moodPicker = d => `<div class="faces">${MOODS.map((m, i) => btn(face(i) + m[0], 'mood', {date:d, v:i}, S.mood[d] === i ? 'on' : '')).join('')}</div>`;
function moodView(m) {
  const ns = 'feelings/' + m;
  return grid(card('Daily mood calendar', monthGrid(m, (d, n) => btn(`${MOODS[S.mood[d]] ? face(S.mood[d]) : ''}<small>${n}</small>`, 'moodModal', {date:d}, '', nice(d)))),
    card('Color legend', `<div class="row">${MOODS.map(x => `<span class="tag" style="background:${x[1]}">${x[0]}</span>`).join('')}</div>`),
    card(MONTHS[m] + ' summary', moodStats('2027-' + pad(m + 1))), card('Year statistics', moodStats('2027')),
    ta(ns,'feel','How I feel'), ta(ns,'happy','What made me happy'), ta(ns,'better','What made me feel better'));
}
function flowerSVG(f) {
  const c = f.c || '#eee4e8', big = f.done ? 1.25 : f.c || f.t ? 1 : .65, y = f.done ? 18 : f.c || f.t ? 25 : 34;
  return svg(line(`M32 62V${y}`, '#7bbf8a', 4) + path('M32 52q-14 0-16-10 12-2 16 10Z', '#9ed3a9') + `<g transform="translate(32 ${y}) scale(${big})">${[0,60,120,180,240,300].map(a => `<ellipse cy="-10" rx="6" ry="9" fill="${esc(c)}" transform="rotate(${a})"/>`).join('')}${circ(0,0,6,'#ffd95e')}</g>` + (f.done ? path('M52 4l2 6 6 1-5 4 1 6-4-3-5 3 2-6-5-4h6Z', '#ffbf2e') : ''), esc(f.t || 'flower'));
}
const flowersOf = m => S.garden[m] || (S.garden[m] = Array.from({length:8}, () => ({c:'', t:'', done:false})));
const gardenCard = m => {
  const f = flowersOf(m);
  return card(`${MONTHS[m]} garden`, `<div class="flowers">${f.map((x, i) => btn(flowerSVG(x), 'flower', {m, i}, '', x.t || `Flower ${i + 1}`)).join('')}</div><small>${f.filter(x => x.done).length} of 8 achievements bloomed</small>`, `background:${MCOL[m]}55`);
};
function hill() {
  return `<div class="hill">${MONTHS.map((n, m) => {
    const goals = S.goals.filter(g => goalDone(g) && goalDate(g).slice(0, 7) === '2027-' + pad(m + 1)).length;
    const score = flowersOf(m).filter(f => f.done).length + goals, h = 18 + Math.min(score, 12) * 9;
    return `<div><svg viewBox="0 0 40 140" aria-label="${n}: ${score} achievements">${line(`M20 138V${138 - h}`, '#6fae7c', 4)}${score > 2 ? path('M20 118q-18-2-18-16 16 0 18 16Z','#9ed3a9') : ''}<circle cx="20" cy="${138 - h}" r="${4 + Math.min(score, 10)}" fill="${score ? PAL[m % 7] : '#b9dfb0'}"/><circle cx="20" cy="${138 - h}" r="3" fill="#ffd95e"/></svg>${n.slice(0, 3)}<br>${score}</div>`;
  }).join('')}</div>`;
}
const STORY = [
  ['The Gate Behind the Ivy','On the first frosty morning of the year, a small cat named Mimi chased a silver moth to the end of the lane. Behind a curtain of ivy she found a little gate that had never been there before. Beyond it slept a garden under snow, and in the middle sat a locked box, humming very softly.'],
  ['The Ribbon Key','Mimi visited every day, curling beside the box to keep it warm. One pink evening, a robin dropped a ribbon at her paws with a tiny brass key tied to the end. The key fit the first of twelve keyholes. Inside lay a single seed and a note: “Plant what you hope for.”'],
  ['Where Hope Takes Root','She dug a careful hole with her paws and hid the seed inside. Nothing happened for days, and Mimi nearly gave up. Then a green curl pushed through the soil, and the box clicked, as if it had been waiting for her patience.'],
  ['The Rain Letters','April rain washed the stones and revealed words carved on the path. They were signed by someone called M. “If you are reading this,” they said, “the garden has chosen you.” Mimi looked at the initial for a very long time.'],
  ['The Butterfly Court','The garden burst into color, and butterflies arrived to hold court among the foxgloves. Their queen told Mimi that the box held no treasure, only memories not yet made. The fifth keyhole opened and released the scent of strawberries.'],
  ['The Midsummer Door','On the longest day, Mimi found a door in the trunk of the old fig tree. Inside was a room full of jars, each glowing with someone’s small happy moment. One empty jar had a label with her name. She placed a memory of warm sunshine inside.'],
  ['The Quiet Pond','The heat made everyone slow, so Mimi rested beside the pond. In the water she saw not only her face but every brave thing she had done since winter. Resting, she learned, was part of growing too.'],
  ['The Stranger at Dusk','An old grey cat appeared at the gate, asking for directions she did not seem to need. She knew where the robin nested and which stone was loose. Before leaving she whispered, “The box remembers you, even when you forget.”'],
  ['The Map Inside the Lid','Behind the velvet lining of the box, Mimi discovered a map drawn in faded ink. It marked a corner of the garden where nothing grew. Instead of avoiding it, she began to tend it, one patch at a time.'],
  ['Lanterns in the Leaves','Golden leaves covered the paths, and fireflies filled little lanterns. Mimi invited her friends, the hedgehog and the shy rabbit, to see the garden. Shared with others, it shone brighter than ever, and the tenth lock opened on its own.'],
  ['The Name on the Letters','November winds uncovered a portrait of the old grey cat, smiling beside the box. Under it was one word: Mimi. The letters had come from the cat she would one day become, sent back to guide her through this very year.'],
  ['The Last Key','Snow returned, and only one keyhole remained. Mimi had no key, until she understood that the ribbon itself was what she needed. The box opened to blank pages and a fresh pencil. She took them gently and began to write the next story.']
];
function storyView(m, inMonth) {
  const ns = 'story/' + m, [t, x] = STORY[m], to = k => inMonth ? `month/${k}/story` : 'story/' + k;
  return `<article class="card" style="background:${MCOL[m]}66"><p class="center muted">${MONTHS[m]} · Chapter ${m + 1} of 12</p>${bar((m + 1) / 12 * 100, '#a8325e')}<h3 class="center">${t}</h3><p class="row center">${decor('cat', 'flower', m > 6 ? 'star' : 'butterfly')}</p><p style="font-family:var(--serif);font-size:1.12rem">${x}</p><div class="row center">${m ? link('‹ Previous chapter', to(m - 1)) : ''}${m < 11 ? link('Next chapter ›', to(m + 1), 'primary') : link('The End · Year in Review', 'review', 'primary')}</div></article>${ta(ns,'memory','My own memories of ' + MONTHS[m], 7)}`;
}
function budgetView(m) {
  const pre = '2027-' + pad(m + 1), tx = S.tx.filter(t => String(t.date).startsWith(pre)).sort((a, b) => a.date.localeCompare(b.date));
  const inc = sum(tx.filter(t => t.type === 'income')), exp = sum(tx.filter(t => t.type === 'expense')), sav = sum(tx.filter(t => t.type === 'saving'));
  return grid(card('Summary', `<p>Monthly income: <b>${money(inc)}</b></p><p>Monthly expenses: <b>${money(exp)}</b></p><p>Savings: <b>${money(sav)}</b></p><p>Remaining balance: <b style="color:${inc - exp - sav < 0 ? '#b0002a' : '#256b45'}">${money(inc - exp - sav)}</b></p>${btn('＋ Add transaction','tx',{m},'primary')}`),
    card('Spending by category', CATS.map((c, i) => { const v = sum(tx.filter(t => t.type === 'expense' && t.cat === c)); return `<div>${c}: ${money(v)}${bar(percent(v, exp), PAL[i])}</div>`; }).join(''))) +
    card('Transactions', tx.map(t => `<div class="row"><span class="tag">${esc(t.type)}</span><span class="grow">${esc(nice(t.date, {day:'numeric', month:'short'}))} · ${esc(t.cat)} ${esc(t.note)}</span><b>${money(t.amount)}</b>${btn('✏️','tx',{m, id:t.id},'','Edit or delete')}</div>`).join('') || empty('No transactions yet.'));
}
function habitsView(m) {
  const n = daysIn(m), days = Array.from({length:n}, (_, i) => i + 1), on = (h, d) => S.hab[`${h.id}:${date27(m, d)}`];
  const total = S.habits.reduce((s, h) => s + days.filter(d => on(h, d)).length, 0), pct = percent(total, S.habits.length * n);
  return `<div class="card">${bar(pct)}<p>Monthly progress: <b>${pct}%</b> (${total} check-ins)</p><div class="row">${btn('＋ New habit','habit',{},'primary')}${btn('Clear this month','clearHab',{m})}${btn('Reset habit list','resetHab',{},'danger')}</div>
  <p class="muted">Tap a cell to color it; tap again to clear. This grid shares its ticks with your weekly tracker.</p><div class="scroll"><table class="habits"><tr><th>Habit</th>${days.map(d => `<th>${d}</th>`).join('')}<th>%</th></tr>
  ${S.habits.map(h => `<tr><td>${btn(esc(h.name),'habit',{id:h.id})}</td>${days.map(d => `<td><button type="button" data-a="hab" data-id="${esc(h.id)}" data-date="${date27(m, d)}" style="background:${esc(on(h, d) || '#fff')}" title="${esc(h.name)}, day ${d}" aria-label="${esc(h.name)}, day ${d}" aria-pressed="${!!on(h, d)}">${on(h, d) ? '♥' : ''}</button></td>`).join('')}<td>${percent(days.filter(d => on(h, d)).length, n)}</td></tr>`).join('')}
  <tr><th>Daily %</th>${days.map(d => `<td><small>${percent(S.habits.filter(h => on(h, d)).length, S.habits.length)}</small></td>`).join('')}<td></td></tr></table></div></div>`;
}
const PLAN = [['goals','Monthly goals'],['top','Top 3 priorities'],['dates','Important dates'],['todo','Things to do'],['learn','Things to learn'],['buy','Things to buy'],['avoid','Things to avoid'],['care','Self-care plans']];

function weekStats(w) {
  const dates = weekDates(w);
  const items = dates.flatMap(d => dayData(d).items);
  const evs = dates.flatMap(d => eventsOn(d)).filter(e => e.type === 'Task' && !e.bday);
  const evDone = dates.reduce((n, d) => n + eventsOn(d).filter(e => e.type === 'Task' && S.t[`evdone|${e.id}|${d}`]).length, 0);
  const total = items.length + evs.length, ok = items.filter(i => i.done).length + evDone;
  const checks = S.habits.reduce((n, h) => n + dates.filter(d => S.hab[`${h.id}:${d}`]).length, 0);
  const goals = weekData(weekStart(w)).goals;
  return {total, ok, left:total - ok, pct:percent(ok, total), habit:percent(checks, S.habits.length * 7), goals:goals.length, goalsOk:goals.filter(g => g.d).length};
}
const ring = (p, label, col) => `<div><svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${label}: ${p}%"><circle cx="50" cy="50" r="42" stroke="#f4e8ee"/><circle cx="50" cy="50" r="42" stroke="${col}" pathLength="100" stroke-dasharray="${p} 100" stroke-linecap="${p ? 'round' : 'butt'}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle">${p}%</text></svg><div>${label}</div></div>`;
function dayCard(d) {
  const data = dayData(d), evs = eventsOn(d), water = S.water[d] || 0;
  const taskEvs = evs.filter(e => e.type === 'Task' && !e.bday);
  const total = data.items.length + taskEvs.length;
  const ok = data.items.filter(i => i.done).length + taskEvs.filter(e => S.t[`evdone|${e.id}|${d}`]).length;
  return `<section class="card day ${d === today() ? 'now' : ''}" id="day-${d}"><h3><span>${nice(d, {weekday:'long'})}</span><small>${nice(d, {day:'numeric', month:'short'})}</small></h3>
  ${total ? bar(percent(ok, total), '#7fcf9f') + `<small>${ok} of ${total} done${ok === total ? ' 🎉' : ''}</small>` : ''}
  ${evs.map(e => e.type === 'Task' && !e.bday ? `<div class="event" style="background:${esc(evColor(e))}"><input type="checkbox" data-evtick="evdone|${esc(e.id)}|${d}" ${S.t[`evdone|${e.id}|${d}`] ? 'checked' : ''} aria-label="Done"><span>${esc(e.time)} <b>${esc(e.title)}</b></span>${editBtn(e)}</div>` : eventRow(e)).join('')}
  ${data.items.map(i => `<div class="task ${i.type === 'Reminder' ? 'remind' : ''}"><input type="checkbox" data-tick="${d}" data-id="${esc(i.id)}" ${i.done ? 'checked' : ''} aria-label="Done"><span title="${esc(i.type)}">${TYPES[i.type] || '📝'}</span><input type="text" class="${i.done ? 'done' : ''}" data-item="${d}" data-id="${esc(i.id)}" value="${esc(i.t)}" aria-label="Task">${i.time ? `<small>${esc(i.time)}</small>` : ''}${btn('⋯','item',{date:d, id:i.id},'noprint','Type and time')}${btn('✕','delItem',{date:d, id:i.id},'noprint','Delete task')}</div>`).join('')}
  ${total ? '' : '<p class="muted center">A free, open day 🌷</p>'}
  <div class="quick"><input type="text" data-addday="${d}" placeholder="Add a task…" enterkeyhint="done" aria-label="Add a task"><select data-type="${d}" aria-label="Kind of task">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v} ${k}</option>`).join('')}</select>${btn('＋','addItem',{date:d},'primary','Add task')}</div>
  <textarea rows="2" data-dnote="${d}" placeholder="Notes for this day…" aria-label="Day notes">${esc(data.note)}</textarea>
  <div class="row noprint">${btn('＋ Event or appointment','ev',{date:d})}${btn(`${MOODS[S.mood[d]] ? MOODS[S.mood[d]][0] : 'Mood'} 🙂`,'moodModal',{date:d})}${btn(`💧 ${water}/8`,'water',{date:d},'','Add a glass of water')}</div></section>`;
}
let openRef = false;
function weekView(w) {
  const start = weekStart(w), data = weekData(start), dates = weekDates(w), st = weekStats(w), weekend = [5, 6].includes(new Date().getDay());
  const habitTable = S.habits.length ? `<table class="wh"><tr><th>Habit</th>${dates.map(d => `<th>${nice(d, {weekday:'short'}).slice(0, 2)}</th>`).join('')}</tr>${S.habits.map(h => `<tr><td>${btn(esc(h.name),'habit',{id:h.id},'','Edit or delete ' + h.name)}</td>${dates.map(d => { const on = S.hab[`${h.id}:${d}`]; return `<td><button type="button" data-a="hab" data-id="${esc(h.id)}" data-date="${d}" style="background:${esc(on || '#fff')}" aria-pressed="${!!on}" aria-label="${esc(h.name)}, ${nice(d)}">${on ? '♥' : ''}</button></td>`; }).join('')}</tr>`).join('')}</table>` : empty('No habits yet. Plant your first one!');
  return title('Week ' + pad(w + 1), weekRange(w)) +
    `<div class="row center noprint">${w ? link('‹ Previous', 'week/' + (w - 1)) : ''}${link('📍 Current week', 'week/' + weekOf(today()), 'primary')}${w < WEEKS - 1 ? link('Next ›', 'week/' + (w + 1)) : ''}</div>
    <div class="row center noprint"><select data-nav aria-label="Choose week">${Array.from({length:WEEKS}, (_, i) => `<option value="week/${i}" ${i === w ? 'selected' : ''}>Week ${pad(i + 1)} · ${nice(weekStart(i), {day:'numeric', month:'short'})}</option>`).join('')}</select><label>📅 <input type="date" id="pickDate" min="${FIRST}" max="2028-01-01" value="${start}" aria-label="Pick a date"></label></div>
    ${weekend && w === weekOf(today()) && w < WEEKS - 1 ? `<div class="empty noprint">It’s the weekend 🌸 A cozy moment to plan ahead. ${link('Plan next week →', 'week/' + (w + 1))}</div>` : ''}` +
    card('Weekly Progress', `<div class="rings">${ring(st.pct, 'Tasks', '#f48fb1')}${ring(st.habit, 'Habits', '#a98be0')}${ring(percent(st.goalsOk, st.goals), 'Goals', '#6fc492')}</div><div class="nums"><span class="tag">Total tasks: ${st.total}</span><span class="tag">Completed: ${st.ok}</span><span class="tag">Remaining: ${st.left}</span><span class="tag">Goals done: ${st.goalsOk} of ${st.goals}</span></div>`) +
    card('Weekly Goals 🎯', `${bar(percent(st.goalsOk, st.goals), '#6fc492')}<small>${percent(st.goalsOk, st.goals)}% complete</small>${data.goals.map(g => `<div class="row"><input type="checkbox" data-wgc="${start}" data-id="${esc(g.id)}" ${g.d ? 'checked' : ''} aria-label="Goal done"><input type="text" class="grow ${g.d ? 'done' : ''}" data-wg="${start}" data-id="${esc(g.id)}" value="${esc(g.t)}" aria-label="Weekly goal">${btn('✕','delWg',{week:start, id:g.id},'noprint','Delete goal')}${S.goals.length ? `<select data-wgl="${start}" data-id="${esc(g.id)}" style="width:100%" aria-label="Linked 2027 goal"><option value="">🔗 Link to a 2027 goal (optional)</option>${S.goals.map(y => `<option value="${esc(y.id)}" ${g.goal === y.id ? 'selected' : ''}>${esc(y.title)}</option>`).join('')}</select>` : ''}</div>`).join('') || '<p class="muted center">What would make this week lovely? 💗</p>'}
      <div class="row noprint"><input type="text" class="grow" data-addgoal="${start}" placeholder="New weekly goal…" enterkeyhint="done" aria-label="New weekly goal">${btn('＋','addWg',{week:start},'primary','Add goal')}</div><div class="row noprint">${link('✨ My 2027 goals', 'goals')}</div>`) +
    `<div class="days">${dates.map(dayCard).join('')}</div>` +
    card('Weekly Habit Tracker 🌿', `${bar(st.habit, '#a98be0')}<small>${st.habit}% this week</small>${habitTable}<div class="row noprint">${btn('＋ New habit','habit',{},'primary')}<span class="muted">Tap a habit’s name to edit or delete it.</span></div>`) +
    card('Weekly Notes 📝', `<textarea class="bignotes" rows="10" data-wnote="${start}" placeholder="Thoughts, ideas, study notes, shopping list…" aria-label="Weekly notes">${esc(data.notes)}</textarea>`) +
    `<details class="card" data-fold ${openRef ? 'open' : ''}><summary>🌙 Weekly Reflection (optional)</summary>${REFLECT.map(([k, q]) => `<label class="f"><span>${q}</span><textarea rows="3" data-ref="${start}" data-key="${k}">${esc(data.ref[k])}</textarea></label>`).join('')}</details>`;
}
function itemForm(date, id) {
  const i = editDay(date).items.find(x => x.id === id);
  form('Edit task', [{n:'t', l:'Task', v:i.t, req:true}, {n:'type', l:'Kind', type:'select', opts:Object.keys(TYPES), v:i.type}, {n:'time', l:'Time (optional)', type:'time', v:i.time}, {n:'date', l:'Day', type:'date', v:date, req:true}, {n:'all', l:'Also copy to every other day of this week', type:'check'}], v => {
    const {date:to, all, ...data} = v;
    Object.assign(i, data);
    if (to !== date) { editDay(date).items = editDay(date).items.filter(x => x !== i); editDay(to).items.push(i); }
    if (all) weekDates(weekOf(to)).filter(d => d !== to && !dayData(d).items.some(x => x.t === i.t && x.type === i.type)).forEach(d => editDay(d).items.push({...i, id:uid(), done:false}));
  }, () => editDay(date).items = editDay(date).items.filter(x => x !== i));
}
function wheelView(kind) {
  const levels = S.wheel[kind], P = (r, a) => `${(200 + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(200 + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`;
  const cols = ['#ff9fbf','#c9b1f0','#a9d4ff','#a8e0c0','#ffe680','#ffbe98','#e2a8d8','#b7dce8'];
  let s = '';
  AREAS.forEach((name, i) => {
    const a = i * 45 - 90, b = a + 45;
    for (let l = 1; l <= 10; l++) {
      const r = l * 15, q = r - 15;
      s += `<path d="M${P(r, a)}A${r} ${r} 0 0 1 ${P(r, b)}L${P(q, b)}A${q} ${q} 0 0 0 ${P(q, a)}Z" fill="${l <= levels[i] ? cols[i] : l % 2 ? '#fff7fa' : '#fbeef4'}" data-a="wheel" data-kind="${kind}" data-i="${i}" data-l="${l}" tabindex="0" role="button" aria-label="${name} level ${l}"><title>${name}: ${l}</title></path>`;
    }
    const [x, y] = P(174, a + 22.5).split(' ');
    s += `<text x="${x}" y="${y}" text-anchor="${+x > 205 ? 'start' : +x < 195 ? 'end' : 'middle'}">${name}</text>`;
  });
  return `<div class="card"><h3 class="center">Life Wheel: ${kind === 'start' ? 'Start' : 'End'} of Year</h3><svg class="wheel" viewBox="-55 0 510 400">${s}</svg><div class="row center">${AREAS.map((n, i) => `<span class="tag" style="background:${cols[i]}">${n} ${+levels[i]}/10</span>`).join('')}</div></div>`;
}
const jarShape = (g, x, y) => g.shape === 'Flower'
  ? [0,72,144,216,288].map(a => `<circle cx="${x}" cy="${y - 8}" r="7" fill="${esc(g.color)}" transform="rotate(${a} ${x} ${y})"/>`).join('') + circ(x, y, 5, '#fff3b8')
  : `<path transform="translate(${x - 16} ${y - 16}) scale(.5)" d="M32 56C-6 32 8 6 22 10c6 2 9 6 10 9 1-3 4-7 10-9C56 6 70 32 32 56Z" fill="${esc(g.color)}" stroke="#fff" stroke-width="3"/>`;
function jarView() {
  const items = S.gratitude.slice(-48);
  return title('Gratitude Jar', `${S.gratitude.length} good things collected`) + `<div class="row center">${btn('＋ Add a good moment','grat',{},'primary')}</div>` +
    ` <svg class="jar" viewBox="0 0 300 380" aria-label="Gratitude jar"><rect x="30" y="55" width="240" height="318" rx="48" fill="#e8f6ff" fill-opacity=".7" stroke="#a9d4ff" stroke-width="5"/><rect x="60" y="14" width="180" height="42" rx="14" fill="#f48fb1"/><rect x="50" y="50" width="200" height="16" rx="8" fill="#ffc2d6"/><g transform="translate(118 36)">${ART.bow}</g>
  ${items.map((g, i) => `<g data-a="grat" data-id="${esc(g.id)}" tabindex="0" role="button"><title>${esc(g.date)}: ${esc(g.text)}</title>${jarShape(g, 62 + (i % 6) * 34 + (Math.floor(i / 6) % 2) * 8, 348 - Math.floor(i / 6) * 31)}</g>`).join('')}
  <path d="M46 100q-4 110 4 220" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/></svg>` +
    card('Previous entries', [...S.gratitude].sort((a, b) => b.date.localeCompare(a.date)).map(g => `<div class="row"><span style="color:${esc(g.color)};font-size:1.5rem">${g.shape === 'Flower' ? '✿' : '♥'}</span><span class="grow"><b>${esc(g.date)}</b> ${esc(g.text)}</span>${btn('✏️','grat',{id:g.id},'','Edit or delete')}</div>`).join('') || empty('Your jar is waiting for its first happy moment.'));
}
const locked = L => L.lock && today() < L.openOn;
function lettersView() {
  return title('Letters to the Future', 'Seal your words and meet them later') + `<div class="row center">${btn('＋ New letter','letter',{},'primary')}</div>` +
    grid(...S.letters.map(L => `<section class="card envelope">${art(locked(L) ? 'ribbon' : 'heart')}<h3>${esc(L.title)}</h3><p>Open on ${esc(nice(L.openOn))}</p><p class="muted">${locked(L) ? '🔒 Sealed until that day' : L.body ? 'Written' : 'Blank, ready for you'}</p><div class="row center">${locked(L) ? '' : btn('💌 Read','read',{id:L.id}) + btn('✍️ Write / edit','letter',{id:L.id})}${btn('🗑️','delLetter',{id:L.id},'','Delete letter')}</div></section>`)) +
    (S.letters.length ? '' : empty('No letters yet.'));
}
function visionView() {
  return title('Vision Board', 'Your dreams, pinned like Polaroids') + ta('vision','quote','A quote that moves me', 2) +
    `<div class="row center">${btn('＋ Add frame','frame',{},'primary')}${btn('🌸 Add stickers','stickerPanel')}</div><div class="grid frames">${S.frames.map(f => `<section class="card" style="background:${esc(f.color)}"><h3>${esc(f.label)}</h3>${imgTag(f.img, 'photo', f.label) || `<div class="photo">${art('flower')}<br>Add a picture</div>`}<p class="center" style="font-family:var(--serif)">${esc(f.cap)}</p><div class="row center">${btn('✏️ Edit / photo','frame',{id:f.id})}${f.img ? btn('Remove photo','delPhoto',{id:f.id}) : ''}${btn('🗑️','delFrame',{id:f.id},'','Delete frame')}</div></section>`).join('')}</div>`;
}
function goalsView() {
  return title('Goals of 2027', `${S.goals.filter(goalDone).length} of ${S.goals.length} completed`) + bar(S.goals.length ? S.goals.reduce((n, g) => n + goalPct(g), 0) / S.goals.length : 0, '#a98be0') + grid(...GCATS.map(c => card(c + ' goals', S.goals.filter(g => g.cat === c).map(g => {
    const p = goalPct(g), wins = winsOf(g.id).length, linked = Object.values(S.weeks).flatMap(w => w.goals).filter(x => x.goal === g.id).length;
    return `<div class="card"><label class="row"><input type="checkbox" data-goal="${esc(g.id)}" ${goalDone(g) ? 'checked' : ''}><b class="grow ${goalDone(g) ? 'done' : ''}">${esc(g.title)}</b></label><p>${esc(g.desc)}</p><span class="tag">${esc(g.pr)} priority</span> <span class="tag">${g.deadline ? esc(nice(g.deadline)) : 'No deadline'}</span> ${goalDone(g) ? '<span class="tag">✓ Completed</span>' : ''}${bar(p)}<small>${p}%${linked ? ` · ${wins} of ${linked} linked weekly goals done` : ''}</small><input type="range" min="0" max="100" value="${p}" data-prog="${esc(g.id)}" aria-label="Progress" style="width:100%">${list('goals', g.id, 'Steps')}<div class="row">${btn('✏️ Edit / delete','goal',{id:g.id})}</div></div>`;
  }).join('') + btn('＋ Add goal','goal',{cat:c}))));
}
const PAPERS = {Blank:'', Lined:'lined', Grid:'gridp', Dotted:'dotted'};
function clean(html) {
  const tpl = document.createElement('template'); tpl.innerHTML = String(html || '');
  $$('*', tpl.content).reverse().forEach(el => {
    const tag = el.tagName.toUpperCase();
    if (!/^(B|I|U|BR|DIV|P|SPAN|FONT|STRONG|EM|UL|OL|LI)$/.test(tag)) { if (/^(SCRIPT|STYLE|IFRAME|SVG|OBJECT)$/.test(tag)) el.remove(); else el.replaceWith(...el.childNodes); return; }
    const c = el.style.color, b = el.style.backgroundColor, f = el.getAttribute('color');
    [...el.attributes].forEach(a => el.removeAttribute(a.name));
    if (c) el.style.color = c; if (b) el.style.backgroundColor = b;
    if (f && /^#[0-9a-f]{6}$/i.test(f)) el.setAttribute('color', f);
  });
  return tpl.innerHTML;
}
function notesView(scope) {
  const notes = S.notes.filter(n => n.scope === scope);
  return `<div class="row center noprint">${Object.keys(PAPERS).map(p => btn(`＋ ${p} paper`, 'note', {scope, paper:p})).join('')}</div>` + (notes.map(n => `<section class="card" style="margin:14px 0"><div class="row"><input type="text" class="grow" data-nt="${esc(n.id)}" value="${esc(n.title)}" aria-label="Note title">${btn('🗑️','delNote',{id:n.id},'','Delete note')}</div>
  <div class="row noprint"><select data-size="${esc(n.id)}" aria-label="Font size">${[14,16,18,22,28].map(s => `<option value="${s}" ${n.size === s ? 'selected' : ''}>${s}px</option>`).join('')}</select>
  <label>Text <input type="color" data-fmt="foreColor" data-id="${esc(n.id)}" value="#5a3b4a"></label><label>Highlight <input type="color" data-fmt="hiliteColor" data-id="${esc(n.id)}" value="#fff3b8"></label>
  ${btn('<b>B</b>','fmt',{c:'bold'},'','Bold')}${btn('<i>I</i>','fmt',{c:'italic'},'','Italic')}${btn('<u>U</u>','fmt',{c:'underline'},'','Underline')}${btn('Clear formatting','clearFmt',{id:n.id})}</div>
  <div class="rich ${PAPERS[n.paper] || ''}" contenteditable="true" data-note="${esc(n.id)}" style="font-size:${+n.size || 16}px" role="textbox" aria-multiline="true" aria-label="Note text">${clean(n.html)}</div></section>`).join('') || empty('No notes yet. Pick a paper style above.'));
}
const MSTAT = {book:['To read','Reading','Completed'], movie:['To watch','Watching','Completed'], show:['To watch','Watching','Completed']};
function mediaView(kinds, heading) {
  const groups = kinds.includes('book') ? [['Books to read','book',false],['Books completed','book',true]] : [['Movies to watch','movie',false],['TV shows to watch','show',false],['Movies completed','movie',true],['Shows completed','show',true]];
  return title(heading) + `<div class="row center">${kinds.map(k => btn('＋ Add ' + k, 'media', {kind:k}, 'primary')).join('')}</div>` + grid(...groups.map(([label, kind, fin]) => card(label, S.media.filter(x => x.kind === kind && (x.status === 'Completed') === fin).map(x => `<div class="row" style="align-items:flex-start">${imgTag(x.img, 'thumb', x.title) || art('book')}<div class="grow"><b>${esc(x.title)}</b><div>${'★'.repeat(clamp(x.rating, 0, 5))}${'☆'.repeat(5 - clamp(x.rating, 0, 5))}</div><span class="tag">${esc(x.status)}</span><p>${esc(x.review)}</p><em>${esc(x.quotes)}</em></div>${btn('✏️','media',{kind, id:x.id},'','Edit or delete')}</div>`).join('') || '<p class="muted">Nothing yet ♡</p>')));
}
function savingsView() {
  return title('Savings Journey') + `<div class="row center">${btn('＋ New savings goal','savGoal',{},'primary')}</div>` + grid(...S.savings.map(g => card(esc(g.name), `<p>${money(g.saved)} of ${money(g.target)}</p>${bar(percent(g.saved, g.target), '#7fcf9f')}<div class="row">${btn('✏️ Edit / delete','savGoal',{id:g.id})}</div>`))) + (S.savings.length ? '' : empty('Plant your first savings goal.')) +
    card('2027 money overview', `<div class="scroll"><table><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th><th>Left</th></tr>${MONTHS.map((n, m) => { const t = S.tx.filter(x => String(x.date).startsWith('2027-' + pad(m + 1))), v = k => sum(t.filter(x => x.type === k)); return `<tr><td>${link(n.slice(0, 3), `month/${m}/budget`)}</td><td>${money(v('income'))}</td><td>${money(v('expense'))}</td><td>${money(v('saving'))}</td><td>${money(v('income') - v('expense') - v('saving'))}</td></tr>`; }).join('')}</table></div>`);
}

const INDEX = {
  Special:[['Year Garden','garden'],['Story Book','story/0'],['Letters to the Future','letters'],['How Do You Feel?','feelings/0'],['Gratitude Jar','gratitude']],
  Planning:[['Weekly Planner','week'],['Year at a Glance','year'],['Important Dates','dates'],['Goals','goals'],['Vision Board','vision'],['Bucket List','bucket']],
  Life:[['Life Wheel','wheel/start'],['Savings Journey','savings'],['Self-Care','selfcare'],['Books to Read','books'],['Movies and Shows','movies'],['Gratitude Jar','gratitude']],
  Months:MONTHS.map((m, i) => [m, 'month/' + i]),
  'Notes and Review':[['Notes','notes'],['Year-End Life Wheel','wheel/end'],['Year in Review','review'],['Back Cover','back']]
};
const VIEWS = {
  cover() {
    const c = S.cover;
    return `<div class="cover" style="background:linear-gradient(160deg,${esc(c.color)},#fffaf4,#d9c8f5)"><p class="row center">${decor('flower','bow','heart','butterfly')}</p><h1>2027</h1><h2>${esc(c.title)}</h2><p style="font-family:var(--serif);font-style:italic;font-size:1.3rem">${esc(c.sub)}</p>
    ${imgTag(c.img, '', 'Cover picture') || art('cat', 'cat deco')}<p class="row center"><label>This story belongs to <input type="text" id="coverName" value="${esc(c.name)}" placeholder="Your name"></label></p>
    <div class="row center">${link('📖 Open Planner','index','primary')}${link('🗓️ This week','week')}${btn('🎀 Personalize cover','personalize')}</div><p class="row center">${decor('star','ribbon','flower','heart')}</p></div>`;
  },
  index:() => title('Index', 'My 2027 Story — A Digital Planner') + grid(...Object.entries(INDEX).map(([k, v], i) => card(`${art(['star','pencil','heart','flower','book'][i])} ${k}`, `<div class="indexlist">${v.map(([l, to]) => link(l, to)).join('')}</div>`))),
  year:() => title('Year at a Glance', 'Tap a date to see or add events. Tap a month name to open its planner.') + `<div class="row center"><span class="tag" style="background:${BDAY}">Birthday</span>${Object.entries(ETYPES).map(([k, c]) => `<span class="tag" style="background:${c}">${k}</span>`).join('')}</div><div class="row center">${btn('🎂 Add birthday','bday',{},'primary')}</div>` + grid(...MONTHS.map((n, m) => card(link(n, `month/${m}/calendar`), monthGrid(m, calCell(false))))),
  dates:() => title('Important Dates') + `<div class="row center">${btn('＋ Add event','ev',{date:'2027-01-01'},'primary')}${btn('🎂 Add birthday','bday')}</div>` +
    card('Birthdays 🎂', [...S.birthdays].sort((a, b) => a.date.slice(5).localeCompare(b.date.slice(5))).map(b => `<div class="event" style="background:${esc(b.color)}"><span>${esc(b.icon)} <b>${esc(b.name)}</b> · ${esc(nice(b.date, {day:'numeric', month:'long'}))}<small>${esc(b.note)}</small></span>${btn('✏️','bday',{id:b.id},'','Edit birthday')}</div>`).join('') || empty('No birthdays yet.')) +
    card('Events and occasions', [...S.events].sort((a, b) => a.date.localeCompare(b.date)).map(e => eventRow(e, true)).join('') || empty('No important dates yet.')),
  goals:goalsView,
  vision:visionView,
  bucket:() => title('Bucket List') + grid(...BCATS.map(c => card(c, S.bucket.filter(b => b.cat === c).map(b => `<div class="row"><input type="checkbox" data-bucket="${esc(b.id)}" ${b.d ? 'checked' : ''} aria-label="Completed"><span class="grow ${b.d ? 'done' : ''}">${esc(b.t)}</span>${btn('✏️','bucket',{id:b.id},'','Edit or delete')}</div>`).join('') + btn('＋ Add','bucket',{cat:c})))),
  wheel:k => { const kind = k === 'end' ? 'end' : 'start', ns = 'wheel/' + kind; return title('Life Wheel', 'Tap a ring to color your satisfaction from 1 to 10. Tap the same level again to lower it.') + `<div class="row center">${link('Start of Year','wheel/start',kind === 'start' ? 'on' : '')}${link('End of Year','wheel/end',kind === 'end' ? 'on' : '')}</div>` + wheelView(kind) + grid(ta(ns,'improve','What I want to improve'), ta(ns,'step','My first step'), ta(ns,'progress','My progress')); },
  savings:savingsView,
  selfcare:() => title('Cozy Self-Care', 'Be gentle with yourself') + grid(list('selfcare','morning','Morning routine'), list('selfcare','night','Night routine'), list('selfcare','reset','Weekly reset'), list('selfcare','check','Self-care checklist'), list('selfcare','happy','Things that make me happy'), list('selfcare','sad','Things to do when I feel sad'), ta('selfcare','affirm','Personal affirmations', 5), ta('selfcare','letter','A letter to myself', 7), ta('selfcare','fav','My favorite things', 5)),
  books:() => mediaView(['book'], 'Books'),
  movies:() => mediaView(['movie','show'], 'Movies and Shows'),
  gratitude:jarView,
  garden:() => title('Year Garden', 'It grows with every achieved flower and completed goal') + hill() + grid(...MONTHS.map((_, m) => gardenCard(m))),
  story:m => title('The Story of 2027') + storyView(m),
  letters:lettersView,
  feelings:m => title('How Do You Feel?', MONTHS[m]) + `<div class="tabs noprint">${MONTHS.map((n, i) => link(n.slice(0, 3), 'feelings/' + i, i === m ? 'on' : '')).join('')}</div>` + moodView(m),
  week:weekView,
  month(m, sub) {
    const n = MONTHS[m], ns = `month/${m}/${sub}`;
    const tabs = `<div class="tabs noprint">${SUBS.map(s => link(s === 'cover' ? 'Cover' : s === 'weekly' ? 'Weekly Planning' : s === 'story' ? 'Monthly Story' : s[0].toUpperCase() + s.slice(1), s === 'cover' ? 'month/' + m : `month/${m}/${s}`, s === sub ? 'on' : '')).join('')}</div>`;
    const body = {
      cover:() => `<div class="cover" style="background:radial-gradient(#fff 3px,transparent 4px) 0 0/30px 30px,${MCOL[m]}"><p class="row center">${decor(['cloud','heart','flower','butterfly','flower','star','cloud','star','book','mushroom','coffee','ribbon'][m], 'bow')}</p><p>Chapter ${m + 1}</p><h1 style="font-size:clamp(2.4rem,9vw,5rem)">${n}</h1><h2>2027</h2><p>${esc(STORY[m][0])}</p>${art(['coffee','bow','butterfly','cupcake','flower','cat','cloud','cupcake','pencil','cat','book','heart'][m], 'cat deco')}<p class="row center">${link('Open calendar', `month/${m}/calendar`, 'primary')}</p></div>`,
      calendar:() => title(n + ' Calendar') + `<div class="row center noprint">${m ? link('‹ ' + MONTHS[m - 1], `month/${m - 1}/calendar`) : ''}<select data-nav aria-label="Choose month">${MONTHS.map((x, i) => `<option value="month/${i}/calendar" ${i === m ? 'selected' : ''}>${x} 2027</option>`).join('')}</select>${m < 11 ? link(MONTHS[m + 1] + ' ›', `month/${m + 1}/calendar`) : ''}</div><div class="row center noprint">${btn('＋ Event','ev',{date:date27(m, 1)},'primary')}${btn('🎂 Birthday','bday',{date:date27(m, 1)})}</div>` + card('', monthGrid(m, calCell(true), true)) + card('This month', eventsIn(m).map(e => eventRow(e, true)).join('') || '<p class="muted">No entries yet. Tap any day 🌷</p>'),
      story:() => title('Monthly Story') + storyView(m, true),
      garden:() => title(n + ' Garden') + gardenCard(m),
      plan:() => title(n + ' Plan') + grid(...PLAN.map(([k, l]) => list(ns, k, l)), ta(ns,'motivation','Monthly motivation'), ta(ns,'affirm','Monthly affirmation')),
      budget:() => title(n + ' Budget') + budgetView(m),
      habits:() => title(n + ' Habits') + habitsView(m),
      mood:() => title(n + ' Mood') + moodView(m),
      weekly:() => title(n + ' Weekly Planning') + grid(...Array.from({length:WEEKS}, (_, w) => w).filter(w => weekStart(w) <= date27(m, daysIn(m)) && addDays(weekStart(w), 6) >= date27(m, 1)).map(w => { const s = weekStats(w); return card('Week ' + pad(w + 1), `<p>${weekRange(w)}</p>${bar(s.pct)}<small>${s.ok} of ${s.total} tasks done</small><div class="row">${link('Open week', 'week/' + w, 'primary')}</div>`); })),
      review:() => title(n + ' Review') + grid(ta(ns,'wins','What went well'), ta(ns,'hard','What was challenging'), ta(ns,'learned','What I learned'), ta(ns,'memory','Favorite memory'), ta(ns,'next','What I will change next month')),
      notes:() => title(n + ' Notes') + notesView('m' + m)
    }[sub];
    return tabs + body();
  },
  notes:() => title('Notes and Writing') + notesView('main'),
  review:() => title('Year in Review', 'Look how far you came') + grid(...[['achieve','My biggest achievements'],['memories','My favorite memories'],['learned','What I learned'],['overcame','What I overcame'],['favmonth','My favorite month'],['grateful','Things I am grateful for'],['people','People who supported me'],['leave','Things I want to leave behind'],['hopes','My hopes for 2028']].map(([k, l]) => ta('review', k, l))) + card('Goals I completed', S.goals.filter(goalDone).map(g => `<p>✓ ${esc(g.title)}</p>`).join('') || '<p class="muted">Completed goals appear here automatically.</p>') + wheelView('end') + ta('review','future','A letter to my future self', 10),
  back:() => `<div class="cover" style="background:linear-gradient(#d9c8f5,#ffd6e5)"><p class="row center">${decor('star','butterfly','star')}</p><h2>The End… and a new beginning</h2><p>${esc(S.cover.name || 'Dear friend')}, every page you filled is part of your story.</p>${art('cat','cat deco')}<p style="font-family:var(--serif)">My 2027 Story</p><div class="row center">${link('Back to the cover','cover','primary')}${link('Year in Review','review')}</div></div>`,
  search(q) {
    const term = q.toLowerCase(), hits = [];
    const add = (kind, text, to) => { if (String(text || '').toLowerCase().includes(term)) hits.push(`<div class="row"><span class="tag">${kind}</span><span class="grow">${esc(String(text).slice(0, 120))}</span>${link('Open', to)}</div>`); };
    if (term) {
      Object.entries(S.days).forEach(([d, x]) => { x.items.forEach(i => add('Task', i.t, 'day/' + d)); add('Day note', x.note, 'day/' + d); });
      Object.entries(S.weeks).forEach(([k, w]) => { const to = 'week/' + weekOf(k); w.goals.forEach(g => add('Weekly goal', g.t, to)); add('Weekly note', w.notes, to); Object.values(w.ref).forEach(v => add('Reflection', v, to)); });
      S.notes.forEach(n => { const d = document.createElement('template'); d.innerHTML = clean(n.html); add('Note', n.title + ': ' + d.content.textContent, n.scope === 'main' ? 'notes' : `month/${n.scope.slice(1)}/notes`); });
      S.goals.forEach(g => add('2027 goal', g.title + ' ' + g.desc, 'goals'));
      Object.entries(S.l).forEach(([k, a]) => a.forEach(i => add('List', i.t, k.split('|')[0])));
      Object.entries(S.t).filter(([k]) => !k.startsWith('evdone|')).forEach(([k, v]) => add('Writing', v, k.split('|')[0]));
      S.events.forEach(e => add('Event', e.title + ' ' + e.note, 'day/' + e.date));
      S.birthdays.forEach(b => add('Birthday', b.name + ' ' + b.note, 'dates'));
      S.bucket.forEach(b => add('Bucket', b.t, 'bucket'));
    }
    return title('Search', esc(q)) + card(`${hits.length} result(s)`, hits.join('') || empty('No matches. Try another word.'));
  },
  settings() {
    const drawn = [...cache.keys()].filter(k => k.startsWith('draw:')).map(k => k.slice(5));
    const pages = [...PAGES, ...Array.from({length:WEEKS - 1}, (_, i) => 'week/' + (i + 1))];
    return title('Settings and Backup') + grid(
      cloudCard(),
      card('About saving', '<p>Everything saves automatically in <b>this browser on this device</b>. With cloud sync signed in, it is also copied to your Supabase account. Export a backup often.</p>'),
      card('Backup and transfer', `<p>You can also move your planner by hand: export here, send the file to the other device, then import it there. Importing replaces what is on that device.</p><div class="row">${btn('⬇️ Export backup (JSON)','export',{},'primary')}</div><label class="f"><span>Import a backup</span><input type="file" id="import" accept=".json,application/json"></label>`),
      card('Download drawings (PNG)', drawn.map(r => `<div class="row"><span class="grow">${esc(label(r))}</span>${btn('⬇️ PNG','png',{route:r})}</div>`).join('') || '<p class="muted">No drawings yet.</p>'),
      card('Print', `<p>Each page has its own print button. To print several pages, choose them here.</p><div class="row">${btn('🖨️ Choose pages to print','printPick')}</div>`),
      card('Reset one page', `<select id="resetSel" aria-label="Page to reset" style="width:100%">${pages.filter(p => p !== 'settings').map(p => `<option value="${p}">${esc(label(p))}</option>`).join('')}</select><div class="row">${btn('Reset selected page','resetPage',{},'danger')}</div>`),
      card('Start over', `<p>Erases all writing, pictures and drawings.</p>${btn('Reset entire planner','resetAll',{},'danger')}`));
  }
};
const PAGES = ['cover','index','week/0','year','dates','goals','vision','bucket','wheel/start','savings','selfcare','books','movies','gratitude','garden','story/0','letters','feelings/0',
  ...MONTHS.flatMap((_, m) => SUBS.map(s => s === 'cover' ? 'month/' + m : `month/${m}/${s}`)), 'notes','wheel/end','review','back','settings'];
function label(r) {
  const [a, b, c] = r.split('/');
  if (a === 'month') return `${MONTHS[b]} · ${c || 'cover'}`;
  if (a === 'day') return nice(b);
  if (a === 'week') return 'Week ' + pad(+b + 1);
  if (a === 'story') return 'Story chapter ' + (+b + 1);
  if (a === 'feelings') return 'Feelings · ' + MONTHS[b];
  if (a === 'wheel') return 'Life Wheel · ' + b;
  return a[0].toUpperCase() + a.slice(1);
}
function html(r) {
  let [a, b, c] = r.split('/');
  if (!Object.hasOwn(VIEWS, a)) a = 'index';
  if (a === 'month') return VIEWS.month(clamp(b, 0, 11), SUBS.includes(c) ? c : 'cover');
  if (a === 'story' || a === 'feelings') return VIEWS[a](clamp(b, 0, 11));
  if (a === 'week') return VIEWS.week(clamp(b, 0, WEEKS - 1));
  if (a === 'search') { let q = b || ''; try { q = decodeURIComponent(q); } catch (e) { console.warn(e); } return VIEWS.search(q); }
  return VIEWS[a](b);
}

let route = '', mode = 'write', focusDate = '';
const currentRoute = () => location.hash.replace(/^#\/?/, '') || 'cover';
const go = to => { closeModal(); if (currentRoute() === to) render(); else location.hash = '/' + to; };
function render(keep) {
  const target = currentRoute(), [ta0, tb] = target.split('/');
  if (ta0 === 'day') { focusDate = /^\d{4}-\d\d-\d\d$/.test(tb) ? tb : today(); location.replace('#/week/' + weekOf(focusDate)); return; }
  if (target === 'week') { location.replace('#/week/' + weekOf(today())); return; }
  const y = scrollY, page = $('#page'), changed = route !== target;
  route = target;
  try { page.innerHTML = html(route); } catch (e) { console.error(e); page.innerHTML = empty('Something went wrong on this page.') + link('Back to index','index'); }
  if (route !== 'cover' && route !== 'settings') page.insertAdjacentHTML('beforeend', `<div class="row center noprint">${btn('‹ Previous','step',{d:-1})}${link('🏠 Index','index')}${btn('Next ›','step',{d:1})}${btn('🖨️ Print page','print')}${btn('↺ Reset page','resetPage')}</div>`);
  if (changed || !keep) {
    page.style.animation = 'none'; void page.offsetWidth; page.style.animation = '';
    loadDrawing(); selected = null; scrollTo(0, 0);
  } else scrollTo(0, y);
  const [a, b] = route.split('/');
  $$('#months button').forEach((x, i) => x.classList.toggle('on', a === 'month' && i === +b));
  $$('#nav button').forEach(x => x.classList.toggle('on', x.dataset.to.split('/')[0] === a));
  $('#quick').value = a === 'week' ? 'week/0' : PAGES.includes(route) ? route : '';
  applyMode(); sizeCanvas(); drawStickers();
  if (focusDate) { $('#day-' + focusDate)?.scrollIntoView({block:'center'}); focusDate = ''; }
}
function step(d) {
  const [a, b] = route.split('/');
  if (a === 'week') return go('week/' + clamp(+b + d, 0, WEEKS - 1));
  if (a === 'story' || a === 'feelings') { const n = +b + d; if (n >= 0 && n < 12) return go(a + '/' + n); }
  const i = PAGES.indexOf(a === 'story' || a === 'feelings' ? a + '/0' : route);
  go(PAGES[(Math.max(i, 0) + d + PAGES.length) % PAGES.length]);
}
function applyMode() {
  document.body.classList.remove('view','write','draw'); document.body.classList.add(mode);
  $$('[data-a=mode]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
  $('#drawbar').hidden = mode !== 'draw';
  $$('#page textarea, #page input[type=text]').forEach(x => x.readOnly = mode === 'view');
  $$('#page [data-note]').forEach(x => x.contentEditable = mode !== 'view');
}

const canvas = $('#draw'), ctx = canvas.getContext('2d');
let strokes = [], undoS = [], redoS = [], cur = null, base = null, tool = 'pen';
const readStrokes = r => { try { const v = JSON.parse(DB.get('draw:' + r) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
function loadDrawing() { strokes = readStrokes(route); undoS = []; redoS = []; cur = null; }
function paint(c, s, w) {
  if (!s.p || !s.p.length) return;
  c.save();
  c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = s.c;
  c.globalCompositeOperation = s.t === 'eraser' ? 'destination-out' : 'source-over';
  c.globalAlpha = s.t === 'marker' ? .32 : s.t === 'pencil' ? .65 : 1;
  c.lineWidth = s.s * w * ({marker:4, eraser:5, pencil:.7}[s.t] || 1);
  c.beginPath();
  const p = s.p.map(q => [q[0] * w, q[1] * w]);
  c.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
  const last = p[p.length - 1];
  c.lineTo(last[0] + .01, last[1]);
  c.stroke(); c.restore();
}
function redraw() {
  const w = parseFloat(canvas.style.width) || 1;
  ctx.clearRect(0, 0, w, parseFloat(canvas.style.height) || 1);
  strokes.forEach(s => paint(ctx, s, w));
}
function sizeCanvas() {
  const p = $('#page'), w = p.offsetWidth, h = p.offsetHeight;
  const k = Math.min(window.devicePixelRatio || 1, Math.sqrt(12e6 / Math.max(1, w * h)));
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
  ctx.setTransform(k, 0, 0, k, 0, 0);
  redraw();
}
const point = e => { const r = canvas.getBoundingClientRect(); return [+((e.clientX - r.left) / r.width).toFixed(5), +((e.clientY - r.top) / r.width).toFixed(5)]; };
const storeDrawing = () => strokes.length ? DB.set('draw:' + route, JSON.stringify(strokes)) : DB.del('draw:' + route).then(() => flag('ok'));
function change(next) { undoS.push(strokes); redoS = []; strokes = next; redraw(); storeDrawing(); }
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'draw' || cur || e.button > 0) return;
  e.preventDefault(); canvas.setPointerCapture(e.pointerId);
  cur = {id:e.pointerId, t:tool, c:$('#pen').value, s:+$('#size').value / canvas.clientWidth, p:[point(e)]};
  base = document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
  base.getContext('2d').drawImage(canvas, 0, 0);
  move();
});
function move() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(base, 0, 0); ctx.restore();
  paint(ctx, cur, parseFloat(canvas.style.width));
}
canvas.addEventListener('pointermove', e => { if (cur && e.pointerId === cur.id) { cur.p.push(point(e)); move(); } });
const endStroke = e => {
  if (!cur || e.pointerId !== cur.id) return;
  const {id, ...s} = cur; cur = null; base = null; change([...strokes, s]);
};
canvas.addEventListener('pointerup', endStroke);
canvas.addEventListener('pointercancel', endStroke);
function drawingImage(data, bg) {
  const w = 1200, maxY = data.reduce((m, s) => s.p.reduce((n, p) => Math.max(n, p[1]), m), 0);
  const c = document.createElement('canvas'); c.width = w; c.height = Math.min(8000, Math.ceil(maxY * w + 60));
  const layer = document.createElement('canvas'); layer.width = w; layer.height = c.height;
  data.forEach(s => paint(layer.getContext('2d'), s, w));
  const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(layer, 0, 0); return c;
}
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Download started ♡');
}
function downloadPNG(r) {
  const data = r === route ? strokes : readStrokes(r);
  if (!data.length) return toast('There is no drawing on this page yet');
  drawingImage(data, '#fffaf4').toBlob(b => download(b, `planner-${r.replace(/\//g, '-')}.png`), 'image/png');
}

let selected = null;
const stickersHere = () => S.stickers[route] || [];
const stickerInner = s => Object.hasOwn(ART, s.type) ? svg(ART[s.type], s.type) : safeImg(DB.get(s.type)) ? `<img src="${esc(DB.get(s.type))}" alt="My sticker">` : '';
const stickerStyle = (s, w) => `left:${+s.x * w}px;top:${+s.y * w}px;width:${+s.s * w}px;transform:translate(-50%,-50%) rotate(${+s.r || 0}deg)`;
function drawStickers() {
  const w = $('#page').offsetWidth;
  $('#stickers').innerHTML = stickersHere().map(s => `<div class="stk ${s.id === selected ? 'sel' : ''}" data-s="${esc(s.id)}" style="${stickerStyle(s, w)}">${stickerInner(s)}</div>`).join('');
  $('#stickerBar').hidden = !stickersHere().some(s => s.id === selected);
}
function stickerPanel() {
  $('#stickerPanel').innerHTML = Object.keys(ART).map(n => btn(svg(ART[n], n), 'addSticker', {type:n}, 's', n)).join('') +
    S.myStickers.map(id => btn(`<img src="${esc(safeImg(DB.get(id)))}" alt="My sticker">`, 'addSticker', {type:id}, 's', 'My sticker') + btn('✕','delMySticker',{id},'','Remove uploaded sticker')).join('') +
    `<label>Upload my sticker <input type="file" accept="image/*" id="upSticker"></label>` + btn('Close','stickerPanel');
}
function addSticker(type) {
  const sheet = $('#sheet'), w = $('#page').offsetWidth, h = $('#page').offsetHeight;
  const y = clamp(innerHeight / 2 - sheet.getBoundingClientRect().top, 60, h - 60);
  const s = {id:uid(), type, x:.5, y:y / w, s:clamp(90 / w, .06, .3), r:0};
  (S.stickers[route] || (S.stickers[route] = [])).push(s);
  selected = s.id; $('#stickerPanel').hidden = true;
  if (mode === 'draw') { mode = 'write'; applyMode(); }
  save(); drawStickers(); toast('Drag your sticker to move it');
}
$('#stickers').addEventListener('pointerdown', e => {
  const el = e.target.closest('.stk'); if (!el) return;
  e.preventDefault();
  const s = stickersHere().find(x => x.id === el.dataset.s), w = $('#page').offsetWidth, h = $('#page').offsetHeight;
  selected = s.id; $$('.stk').forEach(x => x.classList.toggle('sel', x === el)); $('#stickerBar').hidden = false;
  const sx = e.clientX, sy = e.clientY, ox = s.x, oy = s.y;
  el.setPointerCapture(e.pointerId);
  el.onpointermove = ev => { s.x = clamp(ox + (ev.clientX - sx) / w, 0, 1); s.y = clamp(oy + (ev.clientY - sy) / w, 0, h / w); el.style.cssText = stickerStyle(s, w); };
  el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; save(); };
});

async function resetPage(r) {
  if (!await ask(`Reset "${label(r)}"? Its writing, entries, drawing and stickers will be erased. Items shared with other pages (such as habits ticks or moods) are erased there too.`)) return;
  let [a, b, c] = r.split('/');
  if (a === 'month' && c === 'story') a = 'story';
  if (a === 'month' && c === 'mood') a = 'feelings';
  const m = +b, pre = '2027-' + pad(m + 1);
  const ns = a === 'story' || a === 'feelings' ? `${a}/${b}` : r;
  [S.t, S.l].forEach(o => Object.keys(o).forEach(k => { if (k.startsWith(ns + '|')) delete o[k]; }));
  const habitKeys = test => Object.keys(S.hab).forEach(k => { if (test(k.split(':')[1])) delete S.hab[k]; });
  if (a === 'week') {
    const dates = weekDates(+b);
    delete S.weeks[weekStart(+b)];
    dates.forEach(d => { delete S.days[d]; delete S.mood[d]; delete S.water[d]; });
    habitKeys(d => dates.includes(d));
    Object.keys(S.t).forEach(k => { if (k.startsWith('evdone|') && dates.includes(k.split('|')[2])) delete S.t[k]; });
  }
  if (a === 'month') {
    if (c === 'calendar') S.events = S.events.filter(e => !e.date.startsWith(pre));
    if (c === 'garden') delete S.garden[m];
    if (c === 'budget') S.tx = S.tx.filter(t => !t.date.startsWith(pre));
    if (c === 'habits') habitKeys(d => d.startsWith(pre));
    if (c === 'notes') S.notes = S.notes.filter(n => n.scope !== 'm' + m);
  }
  if (a === 'feelings') Object.keys(S.mood).forEach(k => { if (k.startsWith(pre)) delete S.mood[k]; });
  if (a === 'wheel') S.wheel[b] = Array(8).fill(0);
  if (a === 'year' || a === 'dates') S.events = [];
  if (a === 'dates') S.birthdays = [];
  if (a === 'goals') { S.goals = []; Object.keys(S.l).forEach(k => { if (k.startsWith('goals|')) delete S.l[k]; }); }
  if (a === 'garden') S.garden = {};
  if (a === 'gratitude') S.gratitude = [];
  if (a === 'letters') S.letters = DEF().letters;
  if (a === 'bucket') S.bucket = [];
  if (a === 'savings') S.savings = [];
  if (a === 'books' || a === 'movies') {
    const hit = x => (x.kind === 'book') === (a === 'books');
    for (const x of S.media.filter(hit)) if (x.img) await DB.del(x.img);
    S.media = S.media.filter(x => !hit(x));
  }
  if (a === 'vision') { for (const f of S.frames) if (f.img) await DB.del(f.img); S.frames = DEF().frames; }
  if (a === 'notes') S.notes = S.notes.filter(n => n.scope !== 'main');
  if (a === 'cover') { if (S.cover.img) await DB.del(S.cover.img); S.cover = DEF().cover; }
  delete S.stickers[r];
  await DB.del('draw:' + r);
  if (r === route) loadDrawing();
  save(); render(true); toast('Page reset');
}
function exportData() {
  persist();
  const data = {app:'my2027planner', version:2, date:new Date().toISOString(), state:S, db:Object.fromEntries(cache)};
  download(new Blob([JSON.stringify(data)], {type:'application/json'}), `my-2027-planner-backup-${today()}.json`);
}
async function importData(file) {
  try {
    const d = JSON.parse(await file.text());
    if (d.app !== 'my2027planner' || !d.state || typeof d.db !== 'object' || !d.db) throw new Error('Not a planner backup');
    if (!await ask('Importing replaces everything currently in this planner on this device. Continue?')) return;
    localStorage.setItem(KEY, JSON.stringify(merge(d.state)));
    dead = true; clearTimeout(timer); clearTimeout(syncTimer);
    localStorage.removeItem(SYNC_KEY);
    await DB.clear();
    for (const [k, v] of Object.entries(d.db)) if (typeof v === 'string' && /^(img|draw):/.test(k)) await DB.set(k, v);
    location.hash = '/index'; location.reload();
  } catch (e) { console.error(e); toast('Import failed: ' + e.message); }
}
function printPick() {
  const extra = Array.from({length:WEEKS - 1}, (_, i) => 'week/' + (i + 1));
  openModal(`<h3>Print selected pages</h3><form id="pf">${[...PAGES.filter(p => p !== 'settings'), ...extra].map(p => `<label><input type="checkbox" value="${p}"> ${esc(label(p))}</label>`).join('')}<div class="row center">${btn('Cancel','close')}<button class="primary">🖨️ Print</button></div></form>`);
  $('#pf').onsubmit = e => {
    e.preventDefault();
    const picks = $$('input:checked', e.target).map(x => x.value);
    if (!picks.length) return toast('Choose at least one page');
    const w = $('#page').offsetWidth;
    closeModal();
    $('#printRoot').innerHTML = picks.map(r => {
      const data = readStrokes(r);
      return `<div class="printpage" style="width:${w}px">${html(r)}${data.length ? `<img src="${drawingImage(data).toDataURL()}" alt="Drawing">` : ''}${(S.stickers[r] || []).map(s => `<div class="stk" style="${stickerStyle(s, w)}">${stickerInner(s)}</div>`).join('')}</div>`;
    }).join('');
    document.body.classList.add('printing');
    setTimeout(() => print(), 300);
  };
}

function markBlob(k, op) {
  if (dead) return;
  meta.pending[k] = op; saveMeta(); queueSync();
}
function queueSync() {
  if (!supabaseClient || !cloudId) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(sync, 2500);
}
function status(text) {
  cloudStatus = text;
  const el = $('#cloudStatus'); if (el) el.textContent = text;
}
const busy = () => !$('#modal').hidden || !!cur || !!document.activeElement?.matches('#page input:not([type=checkbox]), #page textarea, #page [contenteditable=true]');
const must = ({data, error}) => { if (error) throw error; return data; };
const rows = () => supabaseClient.from(TABLE);
function choose() {
  return new Promise(res => {
    openModal(`<h3>☁️ Which version should we keep?</h3><p>This device and your cloud account have different writing. The version you do not pick is replaced. Pictures and drawings from both are kept when they are on different pages.</p><div class="row center">${btn('⬇️ Export this device first','export')}<button type="button" id="useCloud" class="primary">Use the cloud version</button><button type="button" id="useDevice">Send this device to the cloud</button><button type="button" id="later">Decide later</button></div>`);
    let pick = ''; closeHook = () => res(pick);
    $('#useCloud').onclick = () => { pick = 'cloud'; closeModal(); };
    $('#useDevice').onclick = () => { pick = 'device'; closeModal(); };
    $('#later').onclick = closeModal;
  });
}
async function pullState(force) {
  const row = must(await rows().select('value,rev').eq('key', 'state').single());
  if (!force && (meta.dirty || busy())) return;
  S = merge(JSON.parse(row.value));
  meta.rev = +row.rev; meta.dirty = false;
  migrate(); persist(); saveMeta(); render(true);
}
async function adopt(pick, remote) {
  const keys = [...cache.keys()].filter(k => pick === 'device' || !remote[k]);
  meta = blankMeta(cloudId);
  keys.forEach(k => meta.pending[k] = 'set');
  if (pick === 'device') { meta.rev = remote.state; meta.dirty = true; saveMeta(); }
  else await pullState(true);
}
async function syncBlobs(remote) {
  let changed = false, drawingChanged = false;
  const touched = k => { changed = true; if (k === 'draw:' + route) drawingChanged = true; };
  for (const k of Object.keys(remote)) {
    if (k === 'state' || meta.pending[k] || meta.blobs[k] === remote[k]) continue;
    const row = must(await rows().select('value').eq('key', k).single());
    if (meta.pending[k]) continue;
    await DB.set(k, row.value, true); meta.blobs[k] = remote[k]; touched(k);
  }
  for (const k of Object.keys(meta.blobs)) {
    if (remote[k] || meta.pending[k]) continue;
    await DB.del(k, true); delete meta.blobs[k]; touched(k);
  }
  for (const [k, op] of Object.entries(meta.pending)) {
    if (dead) return;
    const value = cache.get(k);
    if (op === 'set' && value !== undefined) {
      const rev = Date.now();
      must(await rows().upsert({user_id:cloudId, key:k, value, rev}, {onConflict:'user_id,key'}));
      meta.blobs[k] = rev;
    } else {
      must(await rows().delete().eq('user_id', cloudId).eq('key', k));
      delete meta.blobs[k];
    }
    if (meta.pending[k] === op && cache.get(k) === value) delete meta.pending[k];
    saveMeta();
  }
  saveMeta();
  if (changed && !busy()) { if (drawingChanged) loadDrawing(); render(true); }
}
async function pushState() {
  if (!meta.dirty || dead) return;
  const value = JSON.stringify(S), rev = Date.now();
  meta.dirty = false;
  try {
    if (meta.rev) {
      const updated = must(await rows().update({value, rev}).eq('user_id', cloudId).eq('key', 'state').eq('rev', meta.rev).select('key'));
      if (!updated.length) { meta.dirty = true; syncAgain = true; saveMeta(); return; }
    } else must(await rows().insert({user_id:cloudId, key:'state', value, rev}));
    meta.rev = rev; saveMeta();
  } catch (e) { meta.dirty = true; saveMeta(); throw e; }
}
async function sync() {
  if (!supabaseClient || !cloudId || dead || declined) return;
  if (syncing) { syncAgain = true; return; }
  syncing = true; status('Syncing…');
  try {
    if (timer) persist();
    const remote = Object.fromEntries(must(await rows().select('key,rev')).map(r => [r.key, +r.rev]));
    if (!remote.state) {
      meta = blankMeta(cloudId); meta.dirty = true;
      cache.forEach((v, k) => meta.pending[k] = 'set');
    } else if (meta.user !== cloudId) {
      const untouched = !cache.size && JSON.stringify(S) === JSON.stringify({...DEF(), v:2});
      if (!untouched && busy()) return status('Waiting until you finish typing');
      const pick = untouched ? 'cloud' : await choose();
      if (!pick) { declined = true; return status('Paused. Press Sync now to decide.'); }
      await adopt(pick, remote);
    } else if (remote.state !== meta.rev) {
      if (busy()) return status('Waiting until you finish typing');
      if (meta.dirty) {
        const pick = await choose();
        if (!pick) { declined = true; return status('Paused. Press Sync now to decide.'); }
        await adopt(pick, remote);
      } else await pullState(false);
    }
    await syncBlobs(remote);
    await pushState();
    status('Synced at ' + new Date().toLocaleTimeString('en-GB'));
  } catch (e) {
    console.error(e);
    status('Sync failed: ' + (e.message || 'no connection') + '. Your data is safe on this device.');
  } finally {
    syncing = false;
    if (syncAgain) { syncAgain = false; queueSync(); }
  }
}

function cloudCard() {
  if (!supabaseClient) return card('Cloud sync ☁️', `<p class="muted">${window.supabase ? 'Add your Supabase URL and key at the top of script.js.' : 'The Supabase library did not load. Check your internet connection.'}</p><p class="muted">Your planner keeps saving on this device.</p>`);
  if (!cloudId) return card('Cloud sync ☁️', `<div class="row"><input type="email" class="grow" id="cloudMail" placeholder="Email" autocomplete="username" aria-label="Email"></div><div class="row"><input type="password" class="grow" id="cloudPass" data-cloud="1" placeholder="Password" autocomplete="current-password" aria-label="Password"></div><div class="row">${btn('Sign in','cloudLogin',{},'primary')}${btn('Create account','cloudSignup')}</div>`);
  return card('Cloud sync ☁️', `<p>Signed in as <b>${esc(cloudEmail)}</b></p><p class="muted" id="cloudStatus">${esc(cloudStatus)}</p><div class="row">${btn('🔄 Sync now','cloudSync',{},'primary')}${btn('Sign out','cloudLogout')}</div>`);
}
function startSync() {
  if (!supabaseClient) return;
  supabaseClient.auth.getSession().then(({ data }) => {
    const s = data?.session;
    if (s?.user) {
      cloudId = s.user.id;
      cloudEmail = s.user.email || '';
      if (route === 'settings') render(true);
      setTimeout(sync, 0);
    }
  });
  supabaseClient.auth.onAuthStateChange((event, session) => {
    const next = session?.user.id || '';
    if (next === cloudId) return;
    cloudId = next; cloudEmail = session?.user.email || ''; cloudStatus = ''; declined = false;
    if (route === 'settings') render(true);
    if (cloudId) setTimeout(sync, 0);
  });
  addEventListener('online', sync);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  setInterval(() => { if (!document.hidden) sync(); }, 30000);
}

const find = (a, id) => a.find(x => x.id === id);
function refocus(sel) { const el = $(sel); if (el) el.focus({preventScroll:true}); }
const ACT = {
  go:d => go(d.to),
  back:() => history.length > 1 ? history.back() : go('index'),
  step:d => step(+d.d),
  close:closeModal,
  pick:(d, el) => { const l = el.closest('label'); $('input[type=color]', l).value = d.c; const auto = $('[name=auto]', el.form); if (auto) auto.checked = false; },
  mode:d => { mode = d.m; selected = null; applyMode(); drawStickers(); if (mode === 'draw') sizeCanvas(); },
  tool:d => { tool = d.t; $$('[data-a=tool]').forEach(b => b.classList.toggle('on', b.dataset.t === tool)); },
  color:d => { $('#pen').value = d.c; },
  undo:() => { if (!undoS.length) return toast('Nothing to undo'); redoS.push(strokes); strokes = undoS.pop(); redraw(); storeDrawing(); },
  redo:() => { if (!redoS.length) return toast('Nothing to redo'); undoS.push(strokes); strokes = redoS.pop(); redraw(); storeDrawing(); },
  clearDraw:async () => { if (strokes.length && await ask('Clear the whole drawing on this page?')) change([]); },
  png:d => downloadPNG(d.route || route),
  print:() => print(),
  printPick,
  export:exportData,
  cloudLogin:async () => {
    const email = $('#cloudMail').value.trim(), password = $('#cloudPass').value;
    if (!email || !password) return toast('Enter your email and password');
    document.activeElement?.blur();
    const {error} = await supabaseClient.auth.signInWithPassword({email, password});
    toast(error ? 'Sign in failed: ' + error.message : 'Signed in ♡');
  },
  cloudSignup:async () => {
    const email = $('#cloudMail').value.trim(), password = $('#cloudPass').value;
    if (!email || !password) return toast('Enter your email and password');
    if (password.length < 6) return toast('Password must be at least 6 characters');
    document.activeElement?.blur();
    const {data, error} = await supabaseClient.auth.signUp({email, password});
    if (error) return toast('Sign up failed: ' + error.message);
    toast(data.session ? 'Account created & signed in ♡' : 'Check your email to confirm your account');
  },
  cloudLogout:async () => { await supabaseClient.auth.signOut({scope:'local'}); toast('Signed out. Your data stays on this device.'); },
  cloudSync:() => { declined = false; return sync(); },
  stickerPanel:() => { const p = $('#stickerPanel'); p.hidden = !p.hidden; if (!p.hidden) stickerPanel(); },
  addSticker:d => addSticker(d.type),
  delMySticker:async d => {
    if (!await ask('Remove this uploaded sticker from the panel and all pages?')) return;
    S.myStickers = S.myStickers.filter(x => x !== d.id);
    Object.keys(S.stickers).forEach(k => S.stickers[k] = S.stickers[k].filter(s => s.type !== d.id));
    await DB.del(d.id); save(); stickerPanel(); drawStickers();
  },
  sk:async d => {
    const s = find(stickersHere(), selected); if (!s) return;
    if (d.op === 'big') s.s = Math.min(.8, s.s * 1.15);
    if (d.op === 'small') s.s = Math.max(.03, s.s / 1.15);
    if (d.op === 'left') s.r -= 15;
    if (d.op === 'right') s.r += 15;
    if (d.op === 'done') selected = null;
    if (d.op === 'del') { if (!await ask('Delete this sticker?')) return; S.stickers[route] = stickersHere().filter(x => x !== s); selected = null; }
    save(); drawStickers();
  },
  addItem:d => {
    const input = $(`#page [data-addday="${d.date}"]`), t = input.value.trim(), type = $(`#page [data-type="${d.date}"]`).value;
    if (!t) return toast('Write your task first');
    editDay(d.date).items.push({id:uid(), t, type, done:false, time:''});
    save(); render(true);
    $(`#page [data-type="${d.date}"]`).value = type;
    refocus(`#page [data-addday="${d.date}"]`);
  },
  item:d => itemForm(d.date, d.id),
  delItem:async d => { if (await ask('Delete this task?')) { editDay(d.date).items = editDay(d.date).items.filter(x => x.id !== d.id); done('Task deleted'); } },
  addWg:d => {
    const t = $(`#page [data-addgoal="${d.week}"]`).value.trim();
    if (!t) return toast('Write your goal first');
    editWeek(d.week).goals.push({id:uid(), t, d:false, goal:'', doneOn:''});
    save(); render(true); refocus(`#page [data-addgoal="${d.week}"]`);
  },
  delWg:async d => { if (await ask('Delete this weekly goal?')) { editWeek(d.week).goals = editWeek(d.week).goals.filter(x => x.id !== d.id); done('Goal deleted'); } },
  ev:d => eventForm(d.date, d.id),
  bday:d => bdayForm(d.id, d.date),
  dayModal:d => dayModal(d.date),
  moodModal:d => openModal(`<h3>${esc(nice(d.date))}</h3>${moodPicker(d.date)}<div class="row center">${btn('Close','close')}</div>`),
  mood:d => { if (S.mood[d.date] === +d.v) delete S.mood[d.date]; else S.mood[d.date] = +d.v; done('Mood updated'); },
  water:d => { S.water[d.date] = ((S.water[d.date] || 0) + 1) % 9; save(); render(true); toast(S.water[d.date] ? `💧 ${S.water[d.date]} of 8 glasses` : 'Water count restarted'); },
  ladd:d => {
    const sel = `#page [data-add="${CSS.escape(d.key)}"]`, t = $(sel).value.trim();
    if (!t) return toast('Write something first');
    (S.l[d.key] || (S.l[d.key] = [])).push({id:uid(), t, d:false});
    save(); render(true); refocus(sel);
  },
  ldel:async d => { if (await ask('Delete this item?')) { S.l[d.key] = S.l[d.key].filter(x => x.id !== d.id); save(); render(true); } },
  goal:d => goalForm(d.id, d.cat),
  bucket:d => {
    const b = find(S.bucket, d.id) || {cat:d.cat, t:'', d:false};
    form('Bucket list item', [{n:'t', l:'Dream', v:b.t, req:true}, {n:'cat', l:'Category', type:'select', opts:BCATS, v:b.cat}, {n:'d', l:'Completed', type:'check', v:b.d}],
      v => { if (d.id) Object.assign(b, v); else S.bucket.push({id:uid(), ...v}); }, d.id && (() => S.bucket = S.bucket.filter(x => x !== b)));
  },
  flower:d => {
    const f = flowersOf(+d.m)[+d.i];
    form(`${MONTHS[d.m]} flower ${+d.i + 1}`, [{n:'c', l:'Flower color', type:'color', v:f.c || '#f48fb1'}, {n:'t', l:'What does it represent?', v:f.t}, {n:'done', l:'Achievement reached ⭐', type:'check', v:f.done}],
      v => Object.assign(f, v), () => Object.assign(f, {c:'', t:'', done:false}));
  },
  grat:d => {
    const g = find(S.gratitude, d.id) || {date:today(), text:'', color:'#f48fb1', shape:'Heart'};
    form('A good moment', [{n:'date', l:'Date', type:'date', v:g.date, req:true}, {n:'text', l:'What happened?', type:'textarea', v:g.text}, {n:'shape', l:'Shape', type:'select', opts:['Heart','Flower'], v:g.shape}, {n:'color', l:'Color', type:'color', v:g.color}],
      v => { if (d.id) Object.assign(g, v); else S.gratitude.push({id:uid(), ...v}); }, d.id && (() => S.gratitude = S.gratitude.filter(x => x !== g)));
  },
  letter:d => {
    const L = find(S.letters, d.id) || {title:'', body:'', openOn:'2027-12-31', lock:false};
    if (d.id && locked(L)) return toast('This letter is still sealed');
    form(d.id ? 'Edit letter' : 'New letter', [{n:'title', l:'Title', v:L.title, req:true}, {n:'body', l:'Dear future me…', type:'textarea', rows:10, v:L.body}, {n:'openOn', l:'Open on', type:'date', v:L.openOn, req:true}, {n:'lock', l:'🔒 Lock until that date', type:'check', v:L.lock}],
      v => { if (d.id) Object.assign(L, v); else S.letters.push({id:uid(), ...v}); });
  },
  read:d => { const L = find(S.letters, d.id); if (L && !locked(L)) openModal(`<h3>${esc(L.title)}</h3><p class="letter">${esc(L.body) || 'This letter is still blank.'}</p><div class="row center">${btn('Close','close')}</div>`); },
  delLetter:async d => { if (await ask('Delete this letter forever?')) { S.letters = S.letters.filter(x => x.id !== d.id); done('Letter deleted'); } },
  frame:d => {
    const f = find(S.frames, d.id) || {label:'My dream', img:'', cap:'', color:'#ffd6e5'};
    form('Polaroid frame', [{n:'label', l:'Theme', v:f.label}, {n:'file', l:'Picture from my device', type:'file'}, {n:'cap', l:'Caption', v:f.cap}, {n:'color', l:'Frame color', type:'color', v:f.color}], async v => {
      const {file, ...data} = v;
      if (file) data.img = await storeImage(file, f.img);
      Object.assign(f, data); if (!d.id) S.frames.push({...f, id:uid()});
    });
  },
  delPhoto:async d => { const f = find(S.frames, d.id); if (await ask('Remove this picture?')) { await DB.del(f.img); f.img = ''; done('Picture removed'); } },
  delFrame:async d => { const f = find(S.frames, d.id); if (await ask('Delete this frame and its picture?')) { if (f.img) await DB.del(f.img); S.frames = S.frames.filter(x => x !== f); done('Frame deleted'); } },
  personalize:() => {
    const c = S.cover;
    form('Personalize my cover', [{n:'title', l:'Title', v:c.title}, {n:'name', l:'Name', v:c.name}, {n:'sub', l:'Subtitle', v:c.sub}, {n:'color', l:'Cover color', type:'color', v:c.color}, {n:'file', l:'Cover picture', type:'file'}, {n:'remove', l:'Remove the current picture', type:'check'}], async v => {
      const {file, remove, ...data} = v;
      if (remove && c.img) { await DB.del(c.img); c.img = ''; }
      if (file) data.img = await storeImage(file, c.img);
      Object.assign(c, data);
    });
  },
  media:d => {
    const x = find(S.media, d.id) || {kind:d.kind, title:'', img:'', rating:0, status:MSTAT[d.kind][0], review:'', quotes:''};
    form(`${d.id ? 'Edit' : 'Add'} ${d.kind}`, [{n:'title', l:'Title', v:x.title, req:true}, {n:'file', l:'Cover image', type:'file'}, {n:'rating', l:'Rating (stars)', type:'select', opts:[0,1,2,3,4,5], v:x.rating}, {n:'status', l:'Status', type:'select', opts:MSTAT[d.kind], v:x.status}, {n:'review', l:'My review', type:'textarea', v:x.review}, {n:'quotes', l:'Favorite quotes', type:'textarea', v:x.quotes}], async v => {
      const {file, ...data} = v;
      data.rating = +data.rating;
      if (file) data.img = await storeImage(file, x.img, 600);
      Object.assign(x, data); if (!d.id) S.media.push({...x, id:uid()});
    }, d.id && (() => { if (x.img) DB.del(x.img); S.media = S.media.filter(y => y !== x); }));
  },
  tx:d => {
    const m = +d.m, t = find(S.tx, d.id) || {date:date27(m, 1), type:'expense', amount:'', cat:'Food', note:''};
    form('Transaction', [{n:'type', l:'Type', type:'select', opts:['income','expense','saving'], v:t.type}, {n:'amount', l:'Amount (DA)', type:'number', v:t.amount, req:true}, {n:'cat', l:'Category', type:'select', opts:CATS, v:t.cat}, {n:'date', l:'Date', type:'date', v:t.date, req:true}, {n:'note', l:'Note', v:t.note}], v => {
      v.amount = Math.max(0, +v.amount || 0);
      if (d.id) Object.assign(t, v); else S.tx.push({id:uid(), ...v});
    }, d.id && (() => S.tx = S.tx.filter(x => x !== t)));
  },
  savGoal:d => {
    const g = find(S.savings, d.id) || {name:'', target:'', saved:0};
    form('Savings goal', [{n:'name', l:'What am I saving for?', v:g.name, req:true}, {n:'target', l:'Target (DA)', type:'number', v:g.target, req:true}, {n:'saved', l:'Saved so far (DA)', type:'number', v:g.saved}], v => {
      v.target = +v.target || 0; v.saved = +v.saved || 0;
      if (d.id) Object.assign(g, v); else S.savings.push({id:uid(), ...v});
    }, d.id && (() => S.savings = S.savings.filter(x => x !== g)));
  },
  habit:d => {
    const h = find(S.habits, d.id) || {name:'', color:'#f48fb1'};
    form(d.id ? 'Edit habit' : 'New habit', [{n:'name', l:'Habit name', v:h.name, req:true}, {n:'color', l:'Color', type:'color', v:h.color}], v => {
      if (d.id) { Object.keys(S.hab).forEach(k => { if (k.startsWith(h.id + ':')) S.hab[k] = v.color; }); Object.assign(h, v); }
      else S.habits.push({id:uid(), ...v});
    }, d.id && (() => { S.habits = S.habits.filter(x => x !== h); Object.keys(S.hab).forEach(k => { if (k.startsWith(h.id + ':')) delete S.hab[k]; }); }));
  },
  hab:(d, el) => {
    const k = `${d.id}:${d.date}`;
    if (S.hab[k]) delete S.hab[k]; else { S.hab[k] = find(S.habits, d.id).color; cheer(el); }
    const x = $('#page .habits')?.parentElement.scrollLeft;
    save(); render(true);
    const table = $('#page .habits'); if (table) table.parentElement.scrollLeft = x;
  },
  clearHab:async d => { if (await ask(`Clear all habit marks for ${MONTHS[d.m]}?`)) { Object.keys(S.hab).forEach(k => { if (k.split(':')[1].startsWith('2027-' + pad(+d.m + 1))) delete S.hab[k]; }); done('Month cleared'); } },
  resetHab:async () => { if (await ask('Restore the default habits and erase all habit marks for every week and month?')) { S.habits = DEF().habits; S.hab = {}; done('Habits reset'); } },
  wheel:d => { const a = S.wheel[d.kind], i = +d.i, l = +d.l; a[i] = a[i] === l ? l - 1 : l; save(); render(true); },
  note:d => { S.notes.push({id:uid(), scope:d.scope, paper:d.paper, size:16, title:d.paper + ' note', html:''}); save(); render(true); const n = $$('#page [data-note]').pop(); n.scrollIntoView({block:'center'}); n.focus(); },
  delNote:async d => { if (await ask('Delete this note?')) { S.notes = S.notes.filter(x => x.id !== d.id); done('Note deleted'); } },
  fmt:d => { if (mode !== 'view') document.execCommand(d.c); },
  clearFmt:async d => {
    if (!await ask('Remove all formatting from this note? Your words stay.')) return;
    const n = find(S.notes, d.id), t = document.createElement('template');
    t.innerHTML = clean(n.html).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>|<(div|p|li)[^>]*>/gi, '\n');
    n.html = esc(t.content.textContent.replace(/\n{2,}/g, '\n').trim()).replace(/\n/g, '<br>');
    done('Formatting cleared');
  },
  resetPage:() => resetPage(route === 'settings' ? $('#resetSel').value : route),
  resetAll:async () => {
    if (!await ask(`This permanently erases EVERY page, picture and drawing${cloudId ? ', including your cloud copy' : ''}. Export a backup first if you may want them.`, 'RESET')) return;
    dead = true; clearTimeout(timer); clearTimeout(syncTimer);
    if (cloudId) {
      const {error} = await rows().delete().eq('user_id', cloudId);
      if (error) { dead = false; return toast('Could not erase the cloud copy, so nothing was deleted'); }
    }
    localStorage.removeItem(KEY); localStorage.removeItem(KEY + '-before-weekly'); localStorage.removeItem(SYNC_KEY); await DB.clear(); location.hash = ''; location.reload();
  }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || !Object.hasOwn(ACT, b.dataset.a)) return;
  Promise.resolve(ACT[b.dataset.a](b.dataset, b, e)).catch(err => { console.error(err); toast('Sorry, something went wrong'); });
});
document.addEventListener('mousedown', e => { if (e.target.closest('[data-a=fmt]')) e.preventDefault(); });
document.addEventListener('input', e => {
  const el = e.target, d = el.dataset;
  if (d.k) S.t[d.k] = el.value;
  else if (d.li) { const i = find(S.l[d.li] || [], d.id); if (i) i.t = el.value; }
  else if (d.item) find(editDay(d.item).items, d.id).t = el.value;
  else if (d.dnote) editDay(d.dnote).note = el.value;
  else if (d.wg) find(editWeek(d.wg).goals, d.id).t = el.value;
  else if (d.wnote) editWeek(d.wnote).notes = el.value;
  else if (d.ref) editWeek(d.ref).ref[d.key] = el.value;
  else if (d.note) find(S.notes, d.note).html = el.innerHTML;
  else if (d.nt) find(S.notes, d.nt).title = el.value;
  else if (el.id === 'coverName') S.cover.name = el.value;
  else return;
  save();
});
document.addEventListener('change', async e => {
  const el = e.target, d = el.dataset;
  if (el.id === 'quick') { if (el.value) go(el.value === 'week/0' ? 'week' : el.value); }
  else if (el.hasAttribute('data-nav')) go(el.value);
  else if (el.id === 'pickDate') { if (el.value) { focusDate = el.value; const to = 'week/' + weekOf(el.value); go(to); } }
  else if (d.tick) { find(editDay(d.tick).items, d.id).done = el.checked; if (el.checked) cheer(el); save(); render(true); }
  else if (d.evtick) { if (el.checked) { S.t[d.evtick] = '1'; cheer(el); } else delete S.t[d.evtick]; save(); render(true); }
  else if (d.wgc) { const g = find(editWeek(d.wgc).goals, d.id); g.d = el.checked; g.doneOn = el.checked ? today() : ''; if (el.checked) { cheer(el); toast('Weekly goal done! 🌷'); } save(); render(true); }
  else if (d.wgl) { find(editWeek(d.wgl).goals, d.id).goal = el.value; save(); render(true); }
  else if (d.check) { find(S.l[d.check], d.id).d = el.checked; if (el.checked) cheer(el); save(); render(true); }
  else if (d.goal) {
    const g = find(S.goals, d.goal); g.done = el.checked; g.prog = el.checked ? 100 : 0; g.doneOn = el.checked ? today() : '';
    if (!el.checked && goalDone(g)) toast('Linked weekly goals still complete this one'); else toast(el.checked ? 'Goal completed! Your garden grew 🌷' : 'Goal reopened');
    save(); render(true);
  }
  else if (d.prog) { const g = find(S.goals, d.prog); g.prog = +el.value; g.done = g.prog === 100; g.doneOn = g.done ? (g.doneOn || today()) : ''; save(); render(true); }
  else if (d.bucket) { find(S.bucket, d.bucket).d = el.checked; save(); render(true); }
  else if (d.size) { find(S.notes, d.size).size = +el.value; save(); render(true); }
  else if (d.fmt) {
    const box = $(`#page [data-note="${CSS.escape(d.id)}"]`), sel = getSelection();
    if (mode === 'view') return;
    if (!sel.rangeCount || sel.isCollapsed || !box.contains(sel.anchorNode)) { box.focus(); const r = document.createRange(); r.selectNodeContents(box); sel.removeAllRanges(); sel.addRange(r); }
    document.execCommand('styleWithCSS', false, true);
    document.execCommand(d.fmt, false, el.value);
    find(S.notes, d.id).html = box.innerHTML; save();
  }
  else if (el.id === 'import' && el.files[0]) importData(el.files[0]);
  else if (el.id === 'upSticker' && el.files[0]) {
    try { const id = await storeImage(el.files[0], '', 400, true); S.myStickers.push(id); save(); stickerPanel(); toast('Sticker added'); }
    catch (err) { toast('That image could not be read'); }
  }
});
document.addEventListener('toggle', e => { if (e.target.matches('#page [data-fold]')) openRef = e.target.open; }, true);
document.addEventListener('paste', e => {
  const t = e.target.closest ? e.target : e.target.parentElement;
  if (!t?.closest('[data-note]')) return;
  e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
});
document.addEventListener('drop', e => { if (e.target.closest?.('[data-note]')) e.preventDefault(); });
document.addEventListener('keydown', e => {
  const d = e.target.dataset || {};
  if (e.key === 'Escape') { closeModal(); $('#stickerPanel').hidden = true; }
  if (e.key === 'Enter' && d.add) { e.preventDefault(); ACT.ladd({key:d.add}); }
  if (e.key === 'Enter' && d.addday) { e.preventDefault(); ACT.addItem({date:d.addday}); }
  if (e.key === 'Enter' && d.addgoal) { e.preventDefault(); ACT.addWg({week:d.addgoal}); }
  if (e.key === 'Enter' && d.cloud) { e.preventDefault(); ACT.cloudLogin(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[role=button]')) { e.preventDefault(); ACT[d.a](d, e.target, e); }
});
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); const q = $('#q').value.trim(); if (q) go('search/' + encodeURIComponent(q)); else toast('Type a word to search'); });
addEventListener('hashchange', () => { if (timer) persist(); closeModal(); $('#stickerPanel').hidden = true; render(); });
addEventListener('pagehide', () => { if (timer) persist(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && timer) persist(); });
addEventListener('beforeprint', () => $$('textarea').forEach(t => { if (t.scrollHeight) t.style.height = t.scrollHeight + 'px'; }));
addEventListener('afterprint', () => { document.body.classList.remove('printing'); $('#printRoot').innerHTML = ''; });

(async () => {
  await DB.init();
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { console.warn('Saved data could not be read', e); }
  S = merge(saved);
  migrate();
  navigator.storage?.persist?.().catch(() => {});
  $('#nav').innerHTML = [['Index','index'],['Year','year'],['Goals','goals'],['Garden','garden'],['Letters','letters'],['Feelings','feelings/0'],['Weeks','week'],['Notes','notes']].map(([l, to]) => link(l, to)).join('');
  $('#months').innerHTML = MONTHS.map((m, i) => `<button data-a="go" data-to="month/${i}" style="background:${MCOL[i]}" title="${m}" aria-label="${m}">${m.slice(0, 3)}</button>`).join('');
  $('#quick').innerHTML = '<option value="">☰ Menu</option>' + PAGES.map(p => `<option value="${p}">${p === 'week/0' ? 'Weekly Planner' : label(p)}</option>`).join('');
  $('#swatches').innerHTML = PAL.map(c => `<button type="button" class="sw" style="--c:${c}" data-a="color" data-c="${c}" title="${c}" aria-label="Pen color ${c}"></button>`).join('');
  new ResizeObserver(() => document.documentElement.style.setProperty('--toph', $('#top').offsetHeight + 'px')).observe($('#top'));
  ACT.tool({t:'pen'});
  render();
  startSync();
  let lastSize = '';
  new ResizeObserver(() => {
    const p = $('#page'), size = p.offsetWidth + 'x' + p.offsetHeight;
    if (size !== lastSize && !cur) { lastSize = size; sizeCanvas(); drawStickers(); }
  }).observe($('#page'));
})();
})();
