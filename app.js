/* ---------- helpers ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const todayStr = () => ymd(new Date());
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

/* ---------- icons ---------- */
const P = {
  sparkles:'<path class="f" d="M10.5 3.5l1.8 4.9 4.9 1.8-4.9 1.8-1.8 4.9-1.8-4.9-4.9-1.8 4.9-1.8z"/><path class="f" d="M18 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
  sun:'<circle class="f" cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l-1.4-1.4"/>',
  wind:'<path d="M3 8.5h10a3 3 0 1 0-3-3M3 12.5h15a3 3 0 1 1-3 3M3 16.5h7"/>',
  cards:'<path d="M7 4h10"/><rect class="f" x="4" y="7" width="16" height="13" rx="3"/><path class="k" d="M12 16.6s-3-1.8-3-3.8c0-1 .8-1.6 1.6-1.6.6 0 1.1.3 1.4.8.3-.5.8-.8 1.4-.8.8 0 1.6.6 1.6 1.6 0 2-3 3.8-3 3.8z"/>',
  sprout:'<path d="M12 20v-8M12 12c0-3.5-2.5-6-6.5-6 0 3.5 2.5 6 6.5 6zM12 14c0-3 2.2-5.5 6-5.5 0 3-2.2 5.5-6 5.5z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
  dollar:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.3c-.5-.9-1.5-1.5-2.8-1.5-1.6 0-2.8.9-2.8 2.1 0 2.9 5.6 1.5 5.6 4.3 0 1.2-1.2 2.1-2.8 2.1-1.4 0-2.5-.6-3-1.6M12 6.2v1.6M12 16.3v1.5"/>',
  heart:'<path d="M12 20s-7.5-4.6-7.5-10C4.5 7.4 6.4 5.5 8.6 5.5c1.5 0 2.7.8 3.4 2 .7-1.2 1.9-2 3.4-2 2.2 0 4.1 1.9 4.1 4.5 0 5.4-7.5 10-7.5 10z"/>',
  leaf:'<path d="M19.5 4.5C10.5 4.5 5 9 5 15.5V19h3.5c6.5 0 11-5.5 11-14.5z"/><path d="M5 19c2.5-4.5 5.5-7.5 9.5-9.5"/>',
  plane:'<path d="M12 2.8c.8 0 1.4.7 1.4 1.5v5.6l7.6 4.6v1.9l-7.6-2.3v4.3l2 1.5v1.5L12 20.5l-3.4.9v-1.5l2-1.5v-4.3L3 16.4v-1.9l7.6-4.6V4.3c0-.8.6-1.5 1.4-1.5z"/>',
  book:'<path d="M12 6.8C10 5.3 7 4.8 3.5 5.2v13.1c3.5-.4 6.5.1 8.5 1.6 2-1.5 5-2 8.5-1.6V5.2C17 4.8 14 5.3 12 6.8zM12 6.8v13.1"/>',
  house:'<path d="M3.8 10.6L12 4l8.2 6.6V19c0 .8-.7 1.5-1.5 1.5H15v-5.5H9v5.5H5.3c-.8 0-1.5-.7-1.5-1.5z"/>',
  moon:'<path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/>',
  star:'<path d="M12 3.6l2.6 5.2 5.8.9-4.2 4.1 1 5.7L12 16.8l-5.2 2.7 1-5.7-4.2-4.1 5.8-.9z"/>',
  flame:'<path d="M12 22a7 7 0 0 0 7-7c0-3.1-1.6-5.5-4.5-8-.1 2.3-.9 3.5-2.2 4.2C12.8 7.6 11.6 4.8 9 2c.2 4.4-4 7.3-4 13a7 7 0 0 0 7 7Z"/><path d="M12 22a3.5 3.5 0 0 0 3.5-3.5c0-1.5-.8-2.7-2.3-4-.1 1.2-.6 1.8-1.2 2.1-.1-1.8-.7-3-1.8-4.2.1 2.3-1.7 3.8-1.7 6.1A3.5 3.5 0 0 0 12 22Z"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17"/>',
  starf:'<path class="f" d="M12 3.6l2.6 5.2 5.8.9-4.2 4.1 1 5.7L12 16.8l-5.2 2.7 1-5.7-4.2-4.1 5.8-.9z"/>',
  play:'<path class="f" d="M8 5.5v13l11-6.5z"/>',
  pause:'<path d="M9 6v12M15 6v12" stroke-width="2.4"/>',
  volume:'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute:'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 10l4 4M20 10l-4 4"/>',
  plusc:'<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none"/><path d="M12 8v8M8 12h8" stroke="#fff" stroke-width="2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  xmark:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  chevl:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  chevr:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  check:'<path d="M6 12.5l4 4 8-8.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  person:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 19.5c1.2-3.3 4-5 7.2-5s6 1.7 7.2 5"/>',
  mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M3 3l18 18M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.8 3.6M6.3 6.9C3.9 8.6 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  pencil:'<path d="M15.5 4.5l4 4L8.5 19.5h-4v-4z"/><path d="M13 7l4 4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
function hydrate() { $$('[data-ic]').forEach(el => { if (!el.dataset.done) { el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)); el.dataset.done = 1; } }); }

/* ---------- constants ---------- */
const CATS = [
  { id:'career', name:'Career', icon:'briefcase', c:'#d9a35b' }, { id:'money',  name:'Abundance', icon:'dollar', c:'#7fae7a' },
  { id:'love',   name:'Love',   icon:'heart',     c:'#d98394' }, { id:'health', name:'Health', icon:'leaf',   c:'#5fae96' },
  { id:'travel', name:'Travel', icon:'plane',     c:'#6b9fcf' }, { id:'growth', name:'Growth', icon:'book',   c:'#9a86d1' },
  { id:'home',   name:'Home',   icon:'house',     c:'#bf9b76' }, { id:'spirit', name:'Spirit', icon:'moon',   c:'#7f8bd6' }
];
const catOf = id => CATS.find(c => c.id === id) || CATS[5];
const MOODS = ['😌','🥰','✨','🌿','☀️','🌧','🌙','🌸'];
const WEATHER = [['🌧','Stormy'],['☁️','Cloudy'],['⛅','Mixed'],['🌤','Bright'],['☀️','Sunny']];
const STYLES = ['Peach','Sage','Sky','Lilac','Sand','Night'];
const OLDC = ['#ffd6a5','#ffadc6','#c9bcff','#a8e6cf','#a7dcff','#fff1a8'];
const PROMPTS = ['What made you smile today?','What are you grateful for right now?','Describe one small, beautiful moment.','Who made your day a little lighter?',
  'What did you notice that you usually miss?','What felt like home today?','What would you like to remember about today?'];
const promptFor = date => { const d = parse(date); return PROMPTS[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % PROMPTS.length]; };

/* ---------- atmosphere ---------- */
const ATM = { dawn:['🌅','Soft dawn'], day:['🌿','Gentle day'], dusk:['🌸','Quiet dusk'], night:['🌙','Night calm'] };
const autoAtm = () => { const h = new Date().getHours(); return h < 5 ? 'night' : h < 11 ? 'dawn' : h < 17 ? 'day' : h < 20 ? 'dusk' : 'night'; };
function applyAtm() {
  const pref = LS.get('moonlit-atm', 'auto'), a = pref === 'auto' ? autoAtm() : pref;
  document.body.dataset.atm = a;
  $('#atmChip').textContent = ATM[a].join(' ');
  setTimeout(() => { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = getComputedStyle(document.body).getPropertyValue('--bg').trim(); }, 50);
}
setInterval(applyAtm, 10 * 60 * 1000);

/* ---------- state + Supabase data ---------- */
let user = null, S = null;
const dataKey = () => 'moonlit-data-' + (user?.email || '');
let saveQueue = Promise.resolve();
let saveTimer = null;
let activeUserId = null;

const DEFAULT_STATE = () => ({
  dreams: {}, themes: {}, tasks: {}, memories: {},
  intentions: {}, moods: {}, mindful: {}, activityDays: {}, dailyReminders: {}, bestStreak: 0
});

function cloneState(value) {
  return typeof structuredClone === 'function'
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value));
}

async function loadCloudData(authUser) {
  const { data, error } = await supabaseClient
    .from('user_app_data')
    .select('app_data')
    .eq('user_id', authUser.id)
    .maybeSingle();

  if (error) throw error;
  if (data?.app_data) return { state: data.app_data, migrated: false };

  // One-time import of this browser's old local data, if present.
  let legacy = LS.get('moonlit-data-' + authUser.email, null);
  if (!legacy) {
    const oldVersion = LS.get('moonlit-v1', null);
    if (oldVersion && !LS.get('moonlit-v1-claimed', false)) {
      legacy = migrate(oldVersion);
      LS.set('moonlit-v1-claimed', true);
    }
  }

  return { state: legacy || DEFAULT_STATE(), migrated: Boolean(legacy) };
}

async function saveCloudData(appState) {
  if (!user?.id) throw new Error('No signed-in user');

  const { error } = await supabaseClient
    .from('user_app_data')
    .upsert({
      user_id: user.id,
      app_data: appState,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });

  if (error) throw error;
}

// Debounce frequent input events so each keystroke does not make a database request.
function save() {
  if (!S || !user?.id) return;

  clearTimeout(saveTimer);
  const snapshot = cloneState(S);

  saveTimer = setTimeout(() => {
    saveQueue = saveQueue
      .catch(() => {})
      .then(() => saveCloudData(snapshot))
      .catch(error => {
        console.error('Moonlit save failed:', error);
        island('alert', 'Save failed', 'Your changes may not be synced. Check your connection.');
      });
  }, 650);
}

function recordDailyInput() {
  if (!S) return;
  const date = todayStr();
  const isFirstCheckInToday = !hasDailyInput(date);
  S.activityDays = S.activityDays || {};
  S.activityDays[date] = new Date().toISOString();
  const streak = currentDailyStreak();
  S.bestStreak = Math.max(Number(S.bestStreak) || 0, streak);
  renderStreakNote();

  if (isFirstCheckInToday) showStreakCelebration(streak);
}

function hasDailyInput(date) {
  if (!S) return false;
  if (S.activityDays?.[date]) return true;
  return Boolean(
    String(S.intentions?.[date] || '').trim() ||
    Object.prototype.hasOwnProperty.call(S.moods || {}, date) ||
    (S.tasks?.[date] || []).length ||
    String(S.memories?.[date]?.text || '').trim() ||
    Number(S.mindful?.[date] || 0) > 0
  );
}

const STREAK_MILESTONES = [
  { days: 5, name: 'First spark', color: '#e08b52' },
  { days: 10, name: 'Steady rhythm', color: '#d9a35b' },
  { days: 20, name: 'Growing roots', color: '#7fae7a' },
  { days: 30, name: 'A month of care', color: '#6b9fcf' },
  { days: 50, name: 'Bright season', color: '#9a86d1' },
  { days: 100, name: 'Quiet strength', color: '#d98394' },
  { days: 365, name: 'One whole year', color: '#7f8bd6' }
];

function currentDailyStreak() {
  if (!S) return 0;

  let cursor = parse(todayStr());
  if (!hasDailyInput(ymd(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (streak < 3660 && hasDailyInput(ymd(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function bestDailyStreak() {
  return Math.max(Number(S?.bestStreak) || 0, currentDailyStreak());
}

function totalActiveDays() {
  if (!S) return 0;
  const dates = new Set(Object.keys(S.activityDays || {}));
  const addDatesWithValues = (entries, isActive) => {
    for (const [date, value] of Object.entries(entries || {})) {
      if (isActive(value)) dates.add(date);
    }
  };

  addDatesWithValues(S.intentions, value => String(value || '').trim().length > 0);
  addDatesWithValues(S.moods, () => true);
  addDatesWithValues(S.tasks, value => Array.isArray(value) && value.length > 0);
  addDatesWithValues(S.memories, value => String(value?.text || '').trim().length > 0);
  addDatesWithValues(S.mindful, value => Number(value || 0) > 0);
  return dates.size;
}

function showStreakCelebration(streak) {
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'friend';
  const daysThisWeek = ((streak - 1) % 7) + 1;
  const activeDays = totalActiveDays();
  const markers = Array.from({ length: 7 }, (_, index) => {
    const active = index < daysThisWeek;
    return `<span class="streak-pop-day ${active ? 'active' : ''}"><i>${active ? ic('check') : ''}</i><small>Day ${index + 1}</small></span>`;
  }).join('');
  const title = streak > 1 ? `${streak} days, gently kept` : 'Your first check-in';
  const message = streak > 1
    ? `You showed up for yourself, ${esc(firstName)}. Keep going at your own pace.`
    : `A lovely beginning, ${esc(firstName)}. One small moment is enough.`;
  calm({
    icon: 'flame',
    title,
    body: `<div class="streak-pop"><p class="streak-pop-count">${streak}</p><p class="streak-pop-label">${streak === 1 ? 'Day streak' : 'Days streak'}</p><p class="streak-pop-message">${message}</p><div class="streak-pop-days">${markers}</div><p class="streak-pop-total">${activeDays} total check-in day${activeDays === 1 ? '' : 's'}</p></div>`
  });
}

function renderStreakAchievements() {
  const best = bestDailyStreak();
  const next = STREAK_MILESTONES.find(milestone => milestone.days > best);
  $('#streakCaption').textContent = next
    ? `Best streak: ${best} day${best === 1 ? '' : 's'} · ${next.days - best} to your ${next.days}-day ${next.name.toLowerCase()} badge`
    : `Every milestone unlocked · Best streak: ${best} days`;
  $('#streakAchievements').innerHTML = STREAK_MILESTONES.map(milestone => {
    const earned = best >= milestone.days;
    const progress = Math.min(1, best / milestone.days);
    return `<div class="streak-ach ${earned ? 'earned' : 'locked'}" style="--c:${milestone.color}" aria-label="${milestone.days}-day ${milestone.name}${earned ? ', earned' : ', locked'}">
      <span class="streak-medal" style="--progress:${Math.round(progress * 100)}%"><span class="streak-medal-core">${ic('flame')}</span></span>
      <b>${milestone.days} days</b>
      <small>${earned ? '✓ ' : ''}${milestone.name}${earned ? ' · Earned' : ` · ${Math.round(progress * 100)}%`}</small>
    </div>`;
  }).join('');
}

function renderStreakNote() {
  const streak = currentDailyStreak();
  const note = $('#tStreak');
  if (note) {
    note.textContent = streak
      ? `🔥 ${streak}-day streak`
      : 'Your first check-in starts a streak';
  }
  const chip = $('#streakChip');
  const chipCount = $('#streakChipCount');
  if (chip && chipCount) {
    chip.hidden = !S;
    chipCount.textContent = `${streak}d`;
    chip.classList.toggle('on', streak > 0 && hasDailyInput(todayStr()));
    chip.setAttribute('aria-label', streak ? `${streak}-day streak. View streak achievements` : 'Start your daily streak');
  }
}

async function loadData(authUser) {
  const result = await loadCloudData(authUser);
  S = Object.assign(DEFAULT_STATE(), result.state || {});

  // Persist imported local data only after confirming that cloud data was absent.
  if (result.migrated) await saveCloudData(S);
}

function migrate(o) {
  const d = {
    dreams: {}, themes: o.themes || {}, tasks: o.tasks || {},
    memories: {}, intentions: o.intentions || {},
    moods: o.moods || {}, mindful: o.mindful || {}
  };
  for (const k in (o.dreams || {})) {
    d.dreams[k] = (o.dreams[k] || []).map(x => ({ ...x, cat: x.cat || 'growth' }));
  }
  for (const k in (o.memories || {})) {
    const m = o.memories[k];
    d.memories[k] = { mood: m.mood, text: m.text, ci: Math.max(0, OLDC.indexOf(m.color)) };
  }
  return d;
}
function setSeg(seg, btn) {
  const bs = [...seg.querySelectorAll('button')];
  bs.forEach(b => b.classList.toggle('on', b === btn));
  seg.querySelector('.thumb').style.transform = `translateX(${bs.indexOf(btn) * 100}%)`;
}

/* ================= GENTLE POPUPS ================= */
let lastX = innerWidth / 2, lastY = innerHeight / 2;
document.addEventListener('pointerdown', e => { lastX = e.clientX; lastY = e.clientY; }, true);
let islT;
function island(icon, title, sub = '') {
  const el = $('#island');
  el.querySelector('.isl-ic').innerHTML = ic(icon);
  el.querySelector('.isl-t').textContent = title;
  el.querySelector('.isl-s').textContent = sub;
  el.classList.add('show');
  clearTimeout(islT); islT = setTimeout(() => el.classList.remove('show'), 2400);
}
let calmT;
function calm({ icon = 'sparkles', title = '', body = '' }) {
  const c = $('#calm');
  c.style.setProperty('--x', lastX + 'px'); c.style.setProperty('--y', lastY + 'px');
  $('#cIc').innerHTML = ic(icon); $('#cTitle').textContent = title; $('#cBody').innerHTML = body;
  c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
  clearTimeout(calmT); calmT = setTimeout(closeCalm, 3400);
}
function closeCalm() { clearTimeout(calmT); $('#calm').classList.remove('show'); }
$('#calm').addEventListener('click', closeCalm);

/* ================= OCEAN SOUND ================= */
let actx = null, master = null, soundPref = LS.get('moonlit-sound', false);
function soundOn() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  if (!actx) {
    actx = new AC();
    const len = actx.sampleRate * 8, buf = actx.createBuffer(2, len, actx.sampleRate), fade = actx.sampleRate;
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch); let last = 0;
      for (let i = 0; i < len; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.2; }
      for (let i = 0; i < fade; i++) { const g = i / fade; d[i] *= g; d[len - 1 - i] *= g; }
    }
    const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
        const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const swell = actx.createGain(); swell.gain.value = .55;
    const lfo = actx.createOscillator(); lfo.frequency.value = .085;
    const depth = actx.createGain(); depth.gain.value = .45;
    lfo.connect(depth).connect(swell.gain); lfo.start();
    master = actx.createGain(); master.gain.value = 0;
    src.connect(lp).connect(swell).connect(master).connect(actx.destination); src.start();
  }
  actx.resume();
  const t = actx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(.4, t + 2.5);
}
function soundOff() { if (!actx) return; const t = actx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + 1.5); }
function paintSnd() { $$('.snd').forEach(b => b.innerHTML = ic(soundPref ? 'volume' : 'mute')); }
$$('.snd').forEach(b => b.addEventListener('click', () => { soundPref = !soundPref; LS.set('moonlit-sound', soundPref); paintSnd(); soundPref ? soundOn() : soundOff(); }));

/* ================= AUTH ================= */
let authMode = 'in', showPw = false;

function setAuthMode(m) {
  authMode = m;
  setSeg($('#authSeg'), $(`#authSeg [data-m="${m}"]`));
  $$('.su').forEach(el => el.hidden = m !== 'up');
  const flds = $$('#fields .fld');
  flds.forEach(f => f.classList.remove('first'));
  const firstVisible = flds.find(f => !f.hidden);
  if (firstVisible) firstVisible.classList.add('first');
  $('#authBtn').innerHTML = `<span>${m === 'up' ? 'Begin my journey' : 'Sign in'}</span>${ic('arrow')}`;
  $('#aPw').setAttribute('autocomplete', m === 'up' ? 'new-password' : 'current-password');
  $('#authErr').textContent = '';
  validateAuth();
}

function validateAuth() {
  let ok = $('#aEmail').value.trim() && $('#aPw').value;
  if (authMode === 'up') ok = ok && $('#aName').value.trim() && $('#aPw2').value;
  $('#authBtn').disabled = !ok;
}

$('#authSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) setAuthMode(b.dataset.m);
});
$('#authForm').addEventListener('input', validateAuth);
$('#eye').addEventListener('click', () => {
  showPw = !showPw;
  ['#aPw', '#aPw2'].forEach(sel => $(sel).type = showPw ? 'text' : 'password');
  $('#eye').innerHTML = ic(showPw ? 'eyeoff' : 'eye');
});

function showAuthError(message) {
  $('#authErr').innerHTML = ic('alert') + esc(message);
  const fields = $('#fields');
  fields.classList.remove('shake');
  void fields.offsetWidth;
  fields.classList.add('shake');
}

$('#authForm').addEventListener('submit', async e => {
  e.preventDefault();
  if ($('#authBtn').disabled) return;

  const name = $('#aName').value.trim();
  const email = $('#aEmail').value.trim().toLowerCase();
  const password = $('#aPw').value;
  const password2 = $('#aPw2').value;
  const fail = showAuthError;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please check your email address.');

  $('#authBtn').disabled = true;
  $('#authErr').textContent = '';

  try {
    if (authMode === 'up') {
      if (!name) throw new Error('What should we call you?');
      if (password.length < 6) throw new Error('Use at least 6 characters for your password.');
      if (password !== password2) throw new Error('The passwords don’t match yet.');

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${MOONLIT_APP_URL}/`,
          data: { display_name: name }
        }
      });
      if (error) throw error;

      if (data.session && data.user) {
        if (!await enterApp(data.user) || !user) return;
        const first = user.name.split(/\s+/)[0] || 'friend';
        calm({ icon: 'sparkles', title: `Welcome, ${first}`, body: '<p class="q">Take a slow breath.<br>This space is yours.</p>' });
      } else {
        $('#authErr').textContent = 'Please check your email to confirm your account, then sign in.';
      }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (!await enterApp(data.user) || !user) return;
      island('sun', 'Welcome back', user.name.split(/\s+/)[0] || 'friend');
    }
  } catch (error) {
    fail(error.message || 'Something went wrong. Please try again.');
  } finally {
    validateAuth();
  }
});

const initials = n => n.trim().split(/\s+/).map(w => w[0] || '').slice(0, 2).join('').toUpperCase() || '✦';
async function enterApp(authUser) {
  if (!authUser) return false;
  if (activeUserId === authUser.id && S) return true;
  activeUserId = authUser.id;

  const metadataName = authUser.user_metadata?.display_name || authUser.user_metadata?.full_name;
  const email = authUser.email || '';
  user = {
    id: authUser.id,
    email,
    name: (typeof metadataName === 'string' && metadataName.trim()) || email.split('@')[0] || 'Friend',
    created: authUser.created_at ? new Date(authUser.created_at).getTime() : null
  };

  try {
    await loadData(authUser);
  } catch (error) {
    console.error('Moonlit cloud load failed:', error);
    activeUserId = null;
    user = null;
    showAuthError(`Could not load your data: ${error.message || 'Check your connection and try again.'}`);
    return false;
  }

  ['#aName', '#aEmail', '#aPw', '#aPw2'].forEach(sel => { $(sel).value = ''; });
  $('#auth').hidden = true;
  $('#app').hidden = false;
  document.body.dataset.view = 'dreams';
  $('#miniAv').textContent = initials(user.name);
  tDate = todayStr();
  editDreams = false;
  editTasks = false;
  catFilter = 'all';
  memQuery = '';
  memMoodFilter = 'all';
  if ($('#memSearch')) $('#memSearch').value = '';
  renderAll();
  show(LS.get('moonlit-tab', 'dreams'));
  startDailyReminderMonitor();
  return true;
}

async function signOut() {
  closeSheets();
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    island('alert', 'Sign out failed', error.message || 'Please try again.');
  }
}

/* ================= NAV ================= */
const TITLES = { dreams:'What would you like to welcome?', today:'One gentle step at a time.', memories:'Little moments, softly kept.' };
const NAMES = { dreams:'Dreams', today:'Today', memories:'Memories' };
let curView = 'dreams';
function show(v) {
  if (!TITLES[v]) v = 'dreams';
  curView = v;
  document.body.dataset.view = v;
  $$('.view').forEach(x => x.classList.toggle('active', x.id === 'v-' + v));
  $$('.tab[data-v]').forEach(t => t.classList.toggle('on', t.dataset.v === v));
  $('#title').textContent = TITLES[v]; $('#tbTitle').textContent = NAMES[v];
  const h = new Date().getHours();
  $('#cap').textContent = `${h < 5 ? 'Still awake' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'}, ${user.name.split(/\s+/)[0]}`;
  LS.set('moonlit-tab', v);
  window.scrollTo(0, 0); onScroll();
}
$$('.tab[data-v]').forEach(t => t.addEventListener('click', () => show(t.dataset.v)));
$('#meBtn').addEventListener('click', openProfile);
$('#atmChip').addEventListener('click', openProfile);
$('#streakChip').addEventListener('click', () => {
  openProfile();
  requestAnimationFrame(() => $('#streakAchievements')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
});
function onScroll() { $('#topbar').classList.toggle('show', window.scrollY > 90); }
window.addEventListener('scroll', onScroll, { passive:true });

/* ================= SHEETS ================= */
function openSheet(sel) { $(sel).classList.add('open'); $('#scrim').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeSheets() {
  $$('.sheet.open').forEach(s => s.classList.remove('open'));
  $('#scrim').classList.remove('open'); document.body.style.overflow = '';
  if (document.activeElement) document.activeElement.blur();
}
$('#scrim').addEventListener('click', closeSheets);
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheets(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheets(); closeCalm(); closeBreathe(); closeAffirm(); } });
$$('.sheet').forEach(sh => {
  let y0 = null, dy = 0;
  sh.addEventListener('touchstart', e => {
    if (!e.target.closest('.grab,.snav') || e.target.closest('button')) return;
    y0 = e.touches[0].clientY; sh.style.transition = 'none';
  }, { passive:true });
  sh.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = `translateY(${dy}px)`; }, { passive:true });
  sh.addEventListener('touchend', () => { if (y0 == null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 110) closeSheets(); y0 = null; dy = 0; });
});

/* ================= DREAMS ================= */
let mType = 'year', catFilter = 'all', editDreams = false;
const mSel = { year:0, month:0, week:0 };
function scopes(type) {
  const now = new Date();
  if (type === 'year') { const Y = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear(); return [{ key:'y-' + Y, label:String(Y), title:String(Y) }]; }
  if (type === 'month') return Array.from({ length:12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1), y = d.getFullYear(), m = d.getMonth();
    return { key:`m-${y}-${pad(m+1)}`, label: MON[m] + (y !== now.getFullYear() ? ' ’' + String(y).slice(2) : ''), title: MONTHS[m] };
  });
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  return Array.from({ length: 8 }, (_, i) => {
    const s = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 7*i), e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
    return { key:'w-' + ymd(s), label: i === 0 ? 'This week' : i === 1 ? 'Next week' : `${s.getDate()} ${MON[s.getMonth()]}`, title: `${s.getDate()} ${MON[s.getMonth()]} – ${e.getDate()} ${MON[e.getMonth()]}` };
  });
}
const curScope = () => scopes(mType)[mSel[mType]];

function allDreams() {
  return Object.values(S?.dreams || {}).flatMap(list => Array.isArray(list) ? list : []);
}

function parseScopeMeta(key) {
  if (/^y-\d{4}$/.test(key)) return { label: key.slice(2), type: 'year' };
  const monthMatch = key.match(/^m-(\d{4})-(\d{2})$/);
  if (monthMatch) {
    const idx = Number(monthMatch[2]) - 1;
    return { label: `${MON[idx] || monthMatch[2]} ${monthMatch[1]}`, type: 'month' };
  }
  const weekMatch = key.match(/^w-(\d{4}-\d{2}-\d{2})$/);
  if (weekMatch) {
    const d = parse(weekMatch[1]);
    return { label: `${d.getDate()} ${MON[d.getMonth()]} week`, type: 'week' };
  }
  return { label: key, type: null };
}

function allDreamEntries() {
  const entries = [];
  for (const [scopeKey, list] of Object.entries(S?.dreams || {})) {
    if (!Array.isArray(list) || !list.length) continue;
    const meta = parseScopeMeta(scopeKey);
    for (const dream of list) {
      if (!dream || !dream.text) continue;
      entries.push({ dream, scopeKey, scopeLabel: meta.label, scopeType: meta.type });
    }
  }
  return entries;
}

function findScopeTarget(scopeKey) {
  for (const type of ['year', 'month', 'week']) {
    const index = scopes(type).findIndex(sc => sc.key === scopeKey);
    if (index !== -1) return { type, index };
  }
  return null;
}

function hashId(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function renderDreamGalaxy() {
  const entries = allDreamEntries();
  const total = entries.length;
  const received = entries.filter(entry => entry.dream.done).length;
  const seasons = new Set(entries.map(entry => entry.scopeKey)).size;
  $('#dreamTotal').textContent = total;
  $('#dreamGalaxyTitle').textContent = total
    ? `${total} dream${total === 1 ? '' : 's'} in your universe`
    : 'A universe of possibilities';
  $('#dreamGalaxyStats').textContent = total
    ? `${received} received · ${total - received} unfolding · ${seasons} season${seasons === 1 ? '' : 's'}`
    : 'Plant your first dream and let it grow.';
  $('#dreamGalaxy').setAttribute('aria-label', `Explore ${total} dream${total === 1 ? '' : 's'} across all seasons`);
  const dots = entries.slice(0, 14).map(({ dream }) => {
    const c = catOf(dream.cat);
    return `<i class="${dream.done ? 'done' : ''}" style="--c:${c.c}"></i>`;
  }).join('');
  $('#dreamGalaxyDots').innerHTML = total > 14 ? `${dots}<span>+${total - 14}</span>` : dots;
}

const galaxyState = { filter: 'all', season: 'all', query: '', selectedId: null };

function filteredGalaxyEntries(allEntries) {
  const q = galaxyState.query.trim().toLowerCase();
  return allEntries.filter(entry => {
    if (galaxyState.season !== 'all' && entry.scopeType !== galaxyState.season) return false;
    if (galaxyState.filter !== 'all' && (entry.dream.cat || 'growth') !== galaxyState.filter) return false;
    if (q) {
      const catName = catOf(entry.dream.cat).name.toLowerCase();
      const match = entry.dream.text.toLowerCase().includes(q)
        || entry.scopeLabel.toLowerCase().includes(q)
        || catName.includes(q);
      if (!match) return false;
    }
    return true;
  });
}

function constellationPoints(entries) {
  const total = entries.length;
  const goldenAngle = 2.39996323;
  return entries.map((entry, index) => {
    if (total === 1) return { ...entry, x: 210, y: 110 };
    const h = hashId(entry.dream.id || entry.dream.text || String(index));
    const radius = Math.sqrt((index + 0.55) / total);
    const angle = index * goldenAngle + ((h % 100) / 100 - 0.5) * 0.45;
    const x = 210 + Math.cos(angle) * radius * 162;
    const y = 110 + Math.sin(angle) * radius * 74;
    return { ...entry, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  });
}

function renderGalaxyDialog() {
  const allEntries = allDreamEntries();
  const total = allEntries.length;
  const totalReceived = allEntries.filter(entry => entry.dream.done).length;
  const seasonsCount = new Set(allEntries.map(entry => entry.scopeKey)).size;

  $('#galaxySub').textContent = total
    ? `${total} dream${total === 1 ? '' : 's'} across ${seasonsCount} season${seasonsCount === 1 ? '' : 's'}`
    : 'Your sky is waiting for its first star';

  $('#galaxyMeter').innerHTML = [
    [total, 'Total dreams'],
    [totalReceived, 'Received'],
    [total - totalReceived, 'Unfolding']
  ].map(([value, label]) => `<div class="meter-pill"><b>${value}</b><small>${label}</small></div>`).join('');

  $('#galaxySearchClear').hidden = !galaxyState.query;

  const seasonTypes = [
    ['all', 'All seasons'],
    ['year', 'Year'],
    ['month', 'Month'],
    ['week', 'Week']
  ].filter(([id]) => id === 'all' || allEntries.some(e => e.scopeType === id));
  if (galaxyState.season !== 'all' && !seasonTypes.some(([id]) => id === galaxyState.season)) {
    galaxyState.season = 'all';
  }
  $('#galaxySeasons').hidden = seasonTypes.length <= 2;
  $('#galaxySeasons').innerHTML = seasonTypes.map(([id, label]) => {
    const count = id === 'all' ? total : allEntries.filter(e => e.scopeType === id).length;
    return `<button type="button" class="mood-chip ${galaxyState.season === id ? 'on' : ''}" data-s="${id}">${label} <em>${count}</em></button>`;
  }).join('');

  const seasonEntries = galaxyState.season === 'all'
    ? allEntries
    : allEntries.filter(e => e.scopeType === galaxyState.season);

  if (galaxyState.filter !== 'all' && !seasonEntries.some(e => (e.dream.cat || 'growth') === galaxyState.filter)) {
    galaxyState.filter = 'all';
  }

  const filterCats = [{ id: 'all', name: 'All', c: 'var(--ac)', count: seasonEntries.length }].concat(
    CATS.map(c => ({
      ...c,
      count: seasonEntries.filter(e => (e.dream.cat || 'growth') === c.id).length
    })).filter(c => c.count > 0)
  );
  $('#galaxyFilters').innerHTML = filterCats.map(c =>
    `<button type="button" class="cat ${galaxyState.filter === c.id ? 'on' : ''}" data-c="${c.id}" style="--c:${c.c}"><i></i>${c.name}<em>${c.count}</em></button>`
  ).join('');

  const filtered = filteredGalaxyEntries(allEntries);

  if (!filtered.some(e => e.dream.id === galaxyState.selectedId)) {
    galaxyState.selectedId = filtered[0]?.dream.id || null;
  }

  const points = constellationPoints(filtered);
  const ambient = Array.from({ length: 26 }, (_, i) => {
    const ax = ((i * 73 + 29) % 396) + 12;
    const ay = ((i * 137 + 19) % 196) + 12;
    const r = (i % 3) * 0.45 + 0.6;
    const dur = (5.5 + (i % 5) * 1.1).toFixed(1);
    const delay = (-((i * 1.3) % 7)).toFixed(1);
    return `<circle class="ambient-star" cx="${ax}" cy="${ay}" r="${r}" fill="#eceeff" style="--dur:${dur}s;--d:${delay}s"/>`;
  }).join('');

  const linesByCat = {};
  for (const pt of points) {
    const catId = pt.dream.cat || 'growth';
    (linesByCat[catId] = linesByCat[catId] || []).push(pt);
  }
  const lines = Object.entries(linesByCat).flatMap(([catId, group]) => {
    const color = catOf(catId).c;
    return group.slice(1).map((pt, i) => {
      const prev = group[i];
      return `<line class="constellation-line" x1="${prev.x}" y1="${prev.y}" x2="${pt.x}" y2="${pt.y}" stroke="${color}" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="3 3" style="animation-delay:${Math.min(i * 60, 420)}ms"/>`;
    });
  }).join('');

  const starsHtml = points.map((pt, index) => {
    const c = catOf(pt.dream.cat);
    const active = pt.dream.id === galaxyState.selectedId;
    const left = (pt.x / 420 * 100).toFixed(2);
    const top = (pt.y / 220 * 100).toFixed(2);
    const delay = (-((index * 0.9) % 6)).toFixed(2);
    return `<button type="button" class="constellation-star ${pt.dream.done ? 'done' : ''} ${active ? 'active' : ''}" data-id="${esc(pt.dream.id)}" data-scope="${esc(pt.scopeKey)}" style="left:${left}%;top:${top}%;--c:${c.c};--d:${delay}s" aria-label="${esc(pt.dream.text)} (${esc(c.name)}, ${esc(pt.scopeLabel)})" aria-pressed="${active}"><span>${pt.dream.done ? '✦' : '✧'}</span></button>`;
  }).join('');

  const hasFilters = galaxyState.filter !== 'all' || galaxyState.season !== 'all' || galaxyState.query.trim().length > 0;
  $('#constellationMap').innerHTML = points.length
    ? `<svg class="constellation-svg" viewBox="0 0 420 220" preserveAspectRatio="none" aria-hidden="true">${ambient}${lines}</svg>${starsHtml}`
    : `<svg class="constellation-svg" viewBox="0 0 420 220" preserveAspectRatio="none" aria-hidden="true">${ambient}</svg><div class="constellation-empty"><b>${hasFilters && total ? 'No matching stars' : 'A quiet night sky'}</b><p>${hasFilters && total ? 'Try clearing a filter or searching another phrase.' : 'Plant your first dream and watch your constellation light up across seasons.'}</p></div>`;

  renderGalaxySpotlight(points);

  $('#galaxyAffirm').disabled = filtered.length === 0;
  $('#galaxyAffirm').textContent = !hasFilters
    ? 'Affirm all'
    : `Affirm (${filtered.length})`;

  $('#galaxyList').innerHTML = filtered.length
    ? filtered.map((entry, index) => {
      const c = catOf(entry.dream.cat);
      const active = entry.dream.id === galaxyState.selectedId;
      return `<div class="gitem ${entry.dream.done ? 'done' : ''} ${active ? 'active' : ''}" data-id="${esc(entry.dream.id)}" data-scope="${esc(entry.scopeKey)}" style="--c:${c.c};animation-delay:${Math.min(index * 45, 360)}ms">
        <span class="tile" style="--c:${c.c}">${ic(c.icon)}</span>
        <button type="button" class="gitem-body" data-galaxy-select="${esc(entry.dream.id)}">
          <strong>${esc(entry.dream.text)}</strong>
          <span class="gitem-meta"><span class="gitem-season">${esc(entry.scopeLabel)}</span><span>${entry.dream.done ? 'Received with gratitude' : c.name}</span></span>
        </button>
        <button type="button" class="starb" data-galaxy-star="${esc(entry.dream.id)}" data-scope="${esc(entry.scopeKey)}" aria-label="${entry.dream.done ? 'Mark as unfolding' : 'Mark as received'}">${ic(entry.dream.done ? 'starf' : 'star')}</button>
      </div>`;
    }).join('')
    : (hasFilters && total ? `<div class="card empty"><button type="button" class="btn soft sm" id="galaxyResetFilters">Show all ${total} dreams</button></div>` : '');
}

function renderGalaxySpotlight(points = null) {
  const entries = points || filteredGalaxyEntries(allDreamEntries());
  const selected = entries.find(p => p.dream.id === galaxyState.selectedId) || null;
  if (selected) {
    const c = catOf(selected.dream.cat);
    const target = findScopeTarget(selected.scopeKey);
    $('#constellationSpotlight').innerHTML = `
      <div class="spotlight-info">
        <div class="spotlight-meta"><span class="spotlight-dot" style="--c:${c.c}"></span><span>${esc(c.name)}</span><span>·</span><span>${esc(selected.scopeLabel)}</span>${selected.dream.done ? '<span>· Received</span>' : ''}</div>
        <div class="spotlight-text">“${esc(selected.dream.text)}”</div>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="btn soft sm" data-galaxy-star="${esc(selected.dream.id)}" data-scope="${esc(selected.scopeKey)}">${selected.dream.done ? 'Received' : 'Mark received'}</button>
        ${target ? `<button type="button" class="btn sm" data-galaxy-jump="${esc(selected.scopeKey)}">Open</button>` : ''}
      </div>`;
  } else {
    $('#constellationSpotlight').innerHTML = `<p class="spotlight-empty">Every dream you plant becomes a star in your sky.</p>`;
  }
}

function selectGalaxyStar(id) {
  galaxyState.selectedId = id;
  $$('#constellationMap .constellation-star').forEach(btn => {
    const on = btn.dataset.id === id;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  $$('#galaxyList .gitem').forEach(row => {
    row.classList.toggle('active', row.dataset.id === id);
  });
  renderGalaxySpotlight();
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

function openGalaxyDialog() {
  const entries = allDreamEntries();
  galaxyState.filter = 'all';
  galaxyState.season = 'all';
  galaxyState.query = '';
  if ($('#galaxySearch')) $('#galaxySearch').value = '';
  galaxyState.selectedId = entries[0]?.dream.id || null;
  renderGalaxyDialog();
  const dialog = $('#galaxyDialog');
  dialog.removeAttribute('data-closing');
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

async function closeGalaxyDialog() {
  const dialog = $('#galaxyDialog');
  if (!dialog.open || dialog.hasAttribute('data-closing')) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = typeof dialog.getAnimations === 'function' ? dialog.getAnimations({ subtree: true }) : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map(a => a.finished)),
        new Promise(r => setTimeout(r, 800))
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function renderDreams() {
  renderDreamGalaxy();
  const list = scopes(mType), sc = list[mSel[mType]];
  $('#chips').hidden = mType === 'year';
  $('#chips').innerHTML = list.map((s, i) => `<button class="per ${i === mSel[mType] ? 'on' : ''}" data-i="${i}">${esc(s.label)}${(S.dreams[s.key] || []).length ? '<i></i>' : ''}</button>`).join('');
  $('#heroKicker').textContent = { year:'The year ahead', month:'This month', week:'This week' }[mType];
  $('#heroTitle').textContent = sc.title;
  $('#heroTitle').className = { year:'', month:'md', week:'sm' }[mType];
    $('#wordIn').value = S.themes[sc.key] || '';
  $('#wordIn').placeholder = `Choose a word for the ${mType}…`;
  const all = S.dreams[sc.key] || [], done = all.filter(d => d.done).length;
  $('#heroBar').style.width = all.length ? (done / all.length * 100) + '%' : '0%';
  $('#hstats').textContent = all.length ? `${all.length} dream${all.length > 1 ? 's' : ''} planted · ${done} received` : 'Nothing planted yet — there’s no rush.';
  $('#cats').innerHTML = [{ id:'all', name:'All', c:'var(--ac)' }, ...CATS].map(c => {
    const n = c.id === 'all' ? all.length : all.filter(d => (d.cat || 'growth') === c.id).length;
    return `<button class="cat ${catFilter === c.id ? 'on' : ''}" data-c="${c.id}" style="--c:${c.c}"><i></i>${c.name}${n ? `<em>${n}</em>` : ''}</button>`;
  }).join('');
  const items = catFilter === 'all' ? all : all.filter(d => (d.cat || 'growth') === catFilter);
  if (!items.length) editDreams = false;
  $('#dreamHead').textContent = catFilter === 'all' ? 'Your dreams' : catOf(catFilter).name;
  $('#editDreams').textContent = editDreams ? 'Done' : 'Edit';
  $('#editDreams').style.visibility = items.length ? 'visible' : 'hidden';
  const g = $('#dreamGroup');
  g.classList.toggle('editing', editDreams);
  g.innerHTML = items.length ? items.map((d, i) => {
    const c = catOf(d.cat);
    return `<div class="card dcard ${d.done ? 'done' : ''}" data-id="${d.id}" style="animation-delay:${i * 60}ms">
      <button class="minus" aria-label="Remove"></button>
      <span class="tile" style="--c:${c.c}">${ic(c.icon)}</span>
      <div class="txt">${esc(d.text)}<small>${d.done ? 'Received with gratitude' : c.name}</small></div>
      <button class="starb" aria-label="Mark as received">${ic('star')}</button></div>`;
  }).join('') : `<div class="card empty"><b>A quiet beginning</b>Write your dream in the present tense,<br>as if it’s already here.</div>`;
}
$('#seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; mType = b.dataset.t; setSeg($('#seg'), b); editDreams = false; renderDreams(); });
$('#chips').addEventListener('click', e => { const b = e.target.closest('.per'); if (!b) return; mSel[mType] = +b.dataset.i; editDreams = false; renderDreams(); });
$('#cats').addEventListener('click', e => { const b = e.target.closest('.cat'); if (!b) return; catFilter = b.dataset.c; renderDreams(); });
$('#heroAdd').addEventListener('click', () => openDreamSheet(null));
$('#playAff').addEventListener('click', () => openAffirm());
$('#dreamGalaxy').addEventListener('click', openGalaxyDialog);
$('#galaxyClose').addEventListener('click', closeGalaxyDialog);
$('#galaxySearch').addEventListener('input', e => {
  galaxyState.query = e.target.value;
  renderGalaxyDialog();
});
$('#galaxySearch').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) e.target.blur();
});
$('#galaxySearchClear').addEventListener('click', () => {
  galaxyState.query = '';
  $('#galaxySearch').value = '';
  $('#galaxySearch').focus();
  renderGalaxyDialog();
});
$('#galaxyDialog').addEventListener('click', e => {
  const seasonBtn = e.target.closest('#galaxySeasons .mood-chip');
  if (seasonBtn) {
    galaxyState.season = seasonBtn.dataset.s;
    renderGalaxyDialog();
    return;
  }
  const resetBtn = e.target.closest('#galaxyResetFilters');
  if (resetBtn) {
    galaxyState.filter = 'all';
    galaxyState.season = 'all';
    galaxyState.query = '';
    $('#galaxySearch').value = '';
    renderGalaxyDialog();
    return;
  }
  const filterBtn = e.target.closest('#galaxyFilters .cat');
  if (filterBtn) {
    galaxyState.filter = filterBtn.dataset.c;
    renderGalaxyDialog();
    return;
  }
  const starBtn = e.target.closest('.constellation-star');
  if (starBtn) {
    selectGalaxyStar(starBtn.dataset.id);
    return;
  }
  const selectBtn = e.target.closest('[data-galaxy-select]');
  if (selectBtn) {
    selectGalaxyStar(selectBtn.dataset.galaxySelect);
    return;
  }
  const toggleBtn = e.target.closest('[data-galaxy-star]');
  if (toggleBtn) {
    const id = toggleBtn.dataset.galaxyStar;
    const scopeKey = toggleBtn.dataset.scope;
    const dream = (S.dreams[scopeKey] || []).find(item => item.id === id);
    if (!dream) return;
    dream.done = !dream.done;
    save();
    renderDreams();
    renderGalaxyDialog();
    return;
  }
  const jumpBtn = e.target.closest('[data-galaxy-jump]');
  if (jumpBtn) {
    const target = findScopeTarget(jumpBtn.dataset.galaxyJump);
    if (!target) return;
    mType = target.type;
    mSel[mType] = target.index;
    catFilter = 'all';
    setSeg($('#seg'), $(`#seg [data-t="${mType}"]`));
    renderDreams();
    closeGalaxyDialog().then(() => {
      $('#dreamHead').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});
$('#galaxyAffirm').addEventListener('click', async () => {
  const filtered = filteredGalaxyEntries(allDreamEntries());
  if (!filtered.length) return;
  const title = galaxyState.filter === 'all' && galaxyState.season === 'all' && !galaxyState.query.trim()
    ? 'Your dream constellation'
    : 'Filtered dreams';
  await closeGalaxyDialog();
  openAffirm(filtered.map(e => e.dream), title);
});
$('#galaxyPlant').addEventListener('click', async () => {
  await closeGalaxyDialog();
  openDreamSheet(null);
});
$('#galaxyDialog').addEventListener('cancel', e => {
  if (!supportsTopLayerExit()) {
    e.preventDefault();
    closeGalaxyDialog();
  }
});
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  const gd = $('#galaxyDialog');
  let pressedOutside = false;
  gd.addEventListener('pointerdown', e => { pressedOutside = gd.open && outside(e, gd); });
  gd.addEventListener('pointerup', e => { if (pressedOutside && gd.open && outside(e, gd)) closeGalaxyDialog(); });
}
$('#wordIn').addEventListener('input', e => { S.themes[curScope().key] = e.target.value; recordDailyInput(); save(); });
$('#wordIn').addEventListener('change', e => { if (e.target.value.trim()) island('sparkles', 'Your word', e.target.value.trim()); });
$('#editDreams').addEventListener('click', () => { editDreams = !editDreams; renderDreams(); });
$('#dreamGroup').addEventListener('click', e => {
  const row = e.target.closest('.dcard'); if (!row) return;
  const k = curScope().key, id = row.dataset.id, arr = S.dreams[k] || [];
  if (e.target.closest('.minus')) {
    row.classList.add('gone');
    setTimeout(() => { S.dreams[k] = arr.filter(x => x.id !== id); save(); renderDreams(); island('leaf', 'Released', 'Let it go gently'); }, 400);
    return;
  }
  if (e.target.closest('.starb')) {
    const d = arr.find(x => x.id === id); d.done = !d.done; save(); renderDreams();
    if (d.done) calm({ icon:'starf', title:'Received with gratitude', body:`<p class="q">“${esc(d.text)}”</p>` });
    return;
  }
  if (!editDreams) openDreamSheet(id);
});

let dEdit = null, dCat = 'growth';
function paintCatGrid() {
  $('#catGrid').innerHTML = CATS.map(c => `<button class="catopt ${c.id === dCat ? 'on' : ''}" data-c="${c.id}" style="--c:${c.c}"><span class="tile">${ic(c.icon)}</span>${c.name}</button>`).join('');
}
function openDreamSheet(id) {
  const sc = curScope(), d = id ? (S.dreams[sc.key] || []).find(x => x.id === id) : null;
  dEdit = d ? id : null;
  dCat = d ? (d.cat || 'growth') : (catFilter !== 'all' ? catFilter : 'growth');
  $('#dText').value = d ? d.text : '';
  $('#dTitle').textContent = d ? 'Edit dream' : 'New dream';
  $('#dSave').textContent = d ? 'Save' : 'Plant';
  $('#dSave').disabled = !$('#dText').value.trim();
  $('#dScope').textContent = sc.title;
  paintCatGrid(); openSheet('#dreamSheet');
}
$('#dText').addEventListener('input', () => $('#dSave').disabled = !$('#dText').value.trim());
$('#catGrid').addEventListener('click', e => { const b = e.target.closest('.catopt'); if (b) { dCat = b.dataset.c; paintCatGrid(); } });
$('#starters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const ta = $('#dText'); ta.value = b.textContent + ' ' + ta.value.trim();
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); $('#dSave').disabled = false;
});
$('#dSave').addEventListener('click', () => {
  const t = $('#dText').value.trim(); if (!t) return;
  const sc = curScope(), k = sc.key; S.dreams[k] = S.dreams[k] || [];
  const isNew = !dEdit;
  if (dEdit) { const d = S.dreams[k].find(x => x.id === dEdit); if (d) { d.text = t; d.cat = dCat; } }
  else S.dreams[k].push({ id: uid(), text: t, cat: dCat, done: false });
  recordDailyInput();
  save(); closeSheets();
  if (catFilter !== 'all' && catFilter !== dCat) catFilter = 'all';
  renderDreams();
  if (isNew) setTimeout(() => calm({ icon:'sprout', title:'Your dream is planted', body:`<p class="q">“${esc(t)}”<br><br>Water it with belief.</p>` }), 350);
  else island('check', 'Dream updated');
});

/* ---------- affirmation player ---------- */
let afList = [], afI = 0, afT = null, afSwapT = null, afRAF = null, afPlaying = false, afStart = 0, afElapsed = 0;
const AF_DURATION = 9000;
function openAffirm(customList = null, customTitle = null) {
  const sc = curScope();
  afList = Array.isArray(customList) ? customList : (S.dreams[sc.key] || []);
  if (!afList.length) return island('sprout', 'Plant a dream first', 'Then come back to affirm it');
  afI = 0; afElapsed = 0; afPlaying = true;
  $('#afKick').textContent = customTitle || sc.title;
  $('#affirm').classList.add('open'); document.body.style.overflow = 'hidden';
  if (soundPref) soundOn();
  afShow(true);
}
function afTick() {
  if (!afPlaying) return;
  const progress = Math.min(1, (afElapsed + (Date.now() - afStart)) / AF_DURATION);
  $('#afBar').style.transform = `scaleX(${progress})`;
  if (progress < 1) afRAF = requestAnimationFrame(afTick);
}
function afStep(delta) {
  if (!afList.length) return;
  afI = (afI + delta + afList.length) % afList.length;
  afShow(true);
}
function afShow(resetProgress = true) {
  clearTimeout(afT);
  cancelAnimationFrame(afRAF);
  if (resetProgress) {
    clearTimeout(afSwapT);
    afElapsed = 0;
    $('#afBar').style.transform = 'scaleX(0)';
    const t = $('#afText');
    t.classList.remove('in');
    afSwapT = setTimeout(() => {
      const d = afList[afI];
      if (!d) return;
      t.textContent = d.text;
      $('#afCat').textContent = catOf(d.cat).name;
      t.classList.add('in');
    }, 520);
  }
  $('#afDots').innerHTML = afList.map((_, i) => `<i class="${i === afI ? 'on' : ''}"></i>`).join('');
  $('#afPlay').innerHTML = ic(afPlaying ? 'pause' : 'play');
  if (afPlaying) {
    afStart = Date.now();
    const remaining = Math.max(0, AF_DURATION - afElapsed);
    afT = setTimeout(() => { afStep(1); }, remaining);
    afRAF = requestAnimationFrame(afTick);
  }
}
function closeAffirm() {
  if (!$('#affirm').classList.contains('open')) return;
  clearTimeout(afT); clearTimeout(afSwapT); cancelAnimationFrame(afRAF);
  afPlaying = false; afElapsed = 0;
  $('#afBar').style.transform = 'scaleX(0)';
  $('#affirm').classList.remove('open'); document.body.style.overflow = ''; soundOff();
}
$('#afClose').addEventListener('click', closeAffirm);
$('#afPlay').addEventListener('click', () => {
  if (afPlaying) afElapsed = Math.min(AF_DURATION, afElapsed + (Date.now() - afStart));
  afPlaying = !afPlaying;
  afShow(false);
});
$('#afNext').addEventListener('click', () => afStep(1));
$('#afPrev').addEventListener('click', () => afStep(-1));
(() => {
  const el = $('#affirm');
  let x0 = null, y0 = 0, dx = 0, dy = 0;
  el.addEventListener('touchstart', e => {
    if (e.target.closest('button') || e.touches.length !== 1) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; dy = 0;
  }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (x0 == null) return;
    dx = e.touches[0].clientX - x0;
    dy = e.touches[0].clientY - y0;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) {
      $('#afText').style.transform = `translateX(${Math.max(-64, Math.min(64, dx * 0.45))}px)`;
    }
  }, { passive: true });
  const endSwipe = () => {
    if (x0 == null) return;
    $('#afText').style.transform = '';
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.15) afStep(dx < 0 ? 1 : -1);
    x0 = null; dx = 0; dy = 0;
  };
  el.addEventListener('touchend', endSwipe);
  el.addEventListener('touchcancel', endSwipe);
})();
document.addEventListener('keydown', e => {
  if (!$('#affirm').classList.contains('open')) return;
  if (e.key === 'ArrowRight') afStep(1);
  else if (e.key === 'ArrowLeft') afStep(-1);
});

/* ================= TODAY ================= */
let tDate = todayStr(), editTasks = false;
const dayLabel = () => { const diff = Math.round((parse(tDate) - parse(todayStr())) / 864e5); return diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : diff === -1 ? 'Yesterday' : parse(tDate).toLocaleDateString('en', { weekday:'long' }); };
function renderWeek() {
  const d = parse(tDate), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  let h = '';
  for (let i = 0; i < 7; i++) {
    const day = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), k = ymd(day), it = S.tasks[k] || [];
    const r = it.length ? it.filter(x => x.done).length / it.length : 0;
    h += `<button class="wd ${k === tDate ? 'cur' : ''}" data-d="${k}"><span style="--h:${Math.round(r * 100)}%"><i></i></span><small>${'MTWTFSS'[i]}</small></button>`;
  }
  $('#wk').innerHTML = h;
}
function renderToday() {
  const d = parse(tDate);
  $('#tDay').textContent = dayLabel();
  $('#backToday').hidden = tDate === todayStr();
  $('#tDate').textContent = d.toLocaleDateString('en', { weekday:'long', day:'numeric', month:'long' });
  renderStreakNote();
  $('#intentIn').value = S.intentions[tDate] || '';
  const items = S.tasks[tDate] || [], done = items.filter(x => x.done).length, p = items.length ? done / items.length : 0;
  $('#water').style.transform = `translateY(${items.length ? 192 - p * 176 : 214}px)`;
  $('#tBig').textContent = items.length ? `${done}/${items.length}` : '—';
  $('#tSub').textContent = items.length ? 'done' : 'no tasks';
  $('#tMsg').textContent = !items.length ? 'A spacious day. Add something kind.' : p === 1 ? 'All done. Rest now.' : p >= .5 ? 'Flowing nicely.' : 'Slowly, steadily.';
  renderWeek();
  $$('#weather button').forEach((b, i) => b.classList.toggle('on', S.moods[tDate] === i));
  const mins = S.mindful[todayStr()] || 0;
  $('#mindNote').textContent = mins ? `${mins} mindful minute${mins > 1 ? 's' : ''} today` : 'A slow breath to soften the day';
  if (!items.length) editTasks = false;
  const sorted = [...items.filter(x => !x.done), ...items.filter(x => x.done)];
  $('#taskRows').innerHTML = sorted.map((t, i) => `<div class="row task ${t.done ? 'done' : ''}" data-id="${t.id}" style="animation-delay:${i * 40}ms"><button class="minus" aria-label="Remove"></button><span class="check">${ic('check')}</span><div class="txt">${esc(t.text)}</div></div>`).join('');
  $('#taskGroup').classList.toggle('editing', editTasks);
  $('#editTasks').textContent = editTasks ? 'Done' : 'Edit';
  $('#editTasks').style.visibility = items.length ? 'visible' : 'hidden';
  $('#clearDone').hidden = !done;
}
$('#weather').innerHTML = WEATHER.map(([e, n], i) => `<button type="button" data-i="${i}">${e}<small>${n}</small></button>`).join('');
$('#weather').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  S.moods[tDate] = +b.dataset.i; recordDailyInput(); save(); renderToday();
  island('sun', 'Noted, gently', WEATHER[+b.dataset.i][1] + ' is okay');
});
$('#intentIn').addEventListener('input', e => { S.intentions[tDate] = e.target.value; recordDailyInput(); save(); });
$('#intentIn').addEventListener('change', e => { if (e.target.value.trim()) island('leaf', 'Intention set'); });
const shiftDay = n => { const d = parse(tDate); d.setDate(d.getDate() + n); tDate = ymd(d); editTasks = false; renderToday(); };
$('#prevDay').addEventListener('click', () => shiftDay(-1));
$('#nextDay').addEventListener('click', () => shiftDay(1));
$('#backToday').addEventListener('click', () => { tDate = todayStr(); editTasks = false; renderToday(); });
$('#wk').addEventListener('click', e => { const c = e.target.closest('.wd'); if (c) { tDate = c.dataset.d; editTasks = false; renderToday(); } });
$('#editTasks').addEventListener('click', () => { editTasks = !editTasks; renderToday(); });
$('#taskForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#taskIn').value.trim(); if (!v) return;
  (S.tasks[tDate] = S.tasks[tDate] || []).push({ id: uid(), text: v, done: false });
  recordDailyInput(); save(); $('#taskIn').value = ''; renderToday();
  island('plus', 'Added', 'One step at a time');
});
$('#taskRows').addEventListener('click', e => {
  const row = e.target.closest('.task'); if (!row) return;
  const id = row.dataset.id;
  if (e.target.closest('.minus')) {
    recordDailyInput();
    row.classList.add('gone');
    setTimeout(() => { S.tasks[tDate] = S.tasks[tDate].filter(x => x.id !== id); save(); renderToday(); }, 400);
    return;
  }
  if (editTasks) return;
  const list = S.tasks[tDate], t = list.find(x => x.id === id); t.done = !t.done;
  recordDailyInput(); save(); renderToday();
  if (t.done && list.every(x => x.done)) calm({ icon:'sun', title:'A day well lived', body:`<p class="q">Everything is done.<br>You can rest now.</p>` });
});
$('#clearDone').addEventListener('click', () => { S.tasks[tDate] = (S.tasks[tDate] || []).filter(x => !x.done); recordDailyInput(); save(); renderToday(); });

/* ---------- breathing ---------- */
const PH = [['Breathe in', 4000, 1.55, 'slowly, through your nose'], ['Hold', 4000, 1.55, 'soft and still'], ['Breathe out', 6000, 1, 'let everything go']];
let brOn = false, brT = null, brStart = 0, brTotal = 60000, brMin = 1, brRAF = null;
function openBreathe() {
  brStop(); $('#brPhase').textContent = 'Ready when you are'; $('#brSub').textContent = 'Find a comfortable position';
  $('#brGo').textContent = 'Begin'; $('#brGo').hidden = false; $('#brLen').hidden = false; $('#brBar').style.width = '0';
  $('#breathe').classList.add('open'); document.body.style.overflow = 'hidden';
  if (soundPref) soundOn();
}
function brStep(i) {
  if (!brOn) return;
  const [label, ms, sc, sub] = PH[i], orb = $('#brOrb');
  $('#brPhase').textContent = label; $('#brSub').textContent = sub;
  orb.style.transition = `transform ${ms}ms cubic-bezier(.45,0,.55,1)`; orb.style.transform = `scale(${sc})`;
  brT = setTimeout(() => { if (i === 2 && Date.now() - brStart >= brTotal) return brFinish(); brStep((i + 1) % 3); }, ms);
}
function brTick() { if (!brOn) return; $('#brBar').style.width = Math.min(100, (Date.now() - brStart) / brTotal * 100) + '%'; brRAF = requestAnimationFrame(brTick); }
function brStop() { brOn = false; clearTimeout(brT); cancelAnimationFrame(brRAF); const o = $('#brOrb'); o.style.transition = 'transform 2s ease'; o.style.transform = 'scale(1)'; }
function brFinish() {
  brStop();
  S.mindful[todayStr()] = (S.mindful[todayStr()] || 0) + brMin; recordDailyInput(); save(); renderToday();
  $('#brPhase').textContent = 'Beautifully done'; $('#brSub').textContent = 'Notice how you feel right now.';
  $('#brBar').style.width = '100%'; $('#brGo').textContent = 'Again'; $('#brGo').hidden = false; $('#brLen').hidden = false;
}
function closeBreathe() { if (!$('#breathe').classList.contains('open')) return; brStop(); $('#breathe').classList.remove('open'); document.body.style.overflow = ''; soundOff(); }
$('#brLen').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; brMin = +b.dataset.m; $$('#brLen button').forEach(x => x.classList.toggle('on', x === b)); });
$('#brGo').addEventListener('click', () => {
  brTotal = brMin * 60000; brStart = Date.now(); brOn = true;
  $('#brGo').hidden = true; $('#brLen').hidden = true; brStep(0); brTick();
});
$('#brClose').addEventListener('click', closeBreathe);
$('#breathBtn').addEventListener('click', openBreathe);
$('#breathCard').addEventListener('click', openBreathe);

/* ================= MEMORIES ================= */
let memQuery = '', memMoodFilter = 'all';
function memCard(date, m, big) {
  const d = parse(date);
  return `<article class="mem s${m.ci || 0} ${big ? 'big' : ''}" data-date="${date}" tabindex="0">
    <div class="mem-top"><div class="mem-d">${d.getDate()}<small>${MON[d.getMonth()]} ${d.getFullYear()}</small></div><span class="mem-mood">${m.mood || ''}</span></div>
    <p>${esc(m.text)}</p><span class="foot">${big ? 'Today' : d.toLocaleDateString('en', { weekday:'long' })}</span></article>`;
}
function renderMem() {
  const T = todayStr(), m = S.memories[T];
  const allDates = Object.keys(S.memories).sort().reverse();
  const total = allDates.length;
  const q = memQuery.trim().toLowerCase();
  const moodsUsed = [...new Set(allDates.map(k => S.memories[k]?.mood).filter(Boolean))];
  if (memMoodFilter !== 'all' && !moodsUsed.includes(memMoodFilter)) memMoodFilter = 'all';

  $('#memTools').hidden = total === 0;
  $('#memSearchClear').hidden = !memQuery;
  $('#memMoodFilter').hidden = moodsUsed.length <= 1;
  $('#memMoodFilter').innerHTML = moodsUsed.length > 1
    ? [`<button type="button" class="mood-chip ${memMoodFilter === 'all' ? 'on' : ''}" data-m="all">All moods</button>`]
      .concat(moodsUsed.map(mood => {
        const count = allDates.filter(k => S.memories[k]?.mood === mood).length;
        return `<button type="button" class="mood-chip ${memMoodFilter === mood ? 'on' : ''}" data-m="${esc(mood)}">${mood} <em>${count}</em></button>`;
      })).join('')
    : '';

  const isFiltering = Boolean(q || memMoodFilter !== 'all');
  $('#memToday').hidden = isFiltering;
  $('#memToday').innerHTML = !isFiltering
    ? (m ? memCard(T, m, true)
      : `<button class="card mprompt"><div class="glow"></div><p class="lbl">Today’s gentle question</p><h3>${esc(promptFor(T))}</h3><span class="btn sm">${ic('pencil')}<span>Write a memory</span></span></button>`)
    : '';

  const listDates = isFiltering
    ? allDates.filter(k => {
      const entry = S.memories[k];
      if (!entry) return false;
      if (memMoodFilter !== 'all' && entry.mood !== memMoodFilter) return false;
      if (q) {
        const dateLabel = parse(k).toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toLowerCase();
        if (!entry.text.toLowerCase().includes(q) && !dateLabel.includes(q)) return false;
      }
      return true;
    })
    : allDates.filter(k => k !== T);

  $('#memHead').textContent = isFiltering
    ? `Memory garden · ${listDates.length} found`
    : (total ? `Memory garden · ${total}` : 'Memory garden');

  $('#memGrid').innerHTML = listDates.length
    ? listDates.map((k, i) => memCard(k, S.memories[k], false).replace('tabindex', `style="animation-delay:${Math.min(i * 45, 360)}ms" tabindex`)).join('')
    : isFiltering
      ? `<div class="card empty"><b>No matching memories</b>Try another word or mood.<br><br><button type="button" class="btn soft sm" id="memResetFilter">Clear filters</button></div>`
      : `<div class="card empty"><b>Your garden is waiting</b>One small memory a day.<br>Watch it bloom over time.</div>`;
}
$('#memSearch').addEventListener('input', e => {
  memQuery = e.target.value;
  renderMem();
});
$('#memSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) e.target.blur();
});
$('#memSearchClear').addEventListener('click', () => {
  memQuery = '';
  $('#memSearch').value = '';
  $('#memSearch').focus();
  renderMem();
});
$('#memMoodFilter').addEventListener('click', e => {
  const b = e.target.closest('.mood-chip');
  if (!b) return;
  memMoodFilter = b.dataset.m;
  renderMem();
});
$('#memToday').addEventListener('click', () => openMem(todayStr()));
$('#memGrid').addEventListener('click', e => {
  if (e.target.closest('#memResetFilter')) {
    memQuery = '';
    memMoodFilter = 'all';
    $('#memSearch').value = '';
    renderMem();
    return;
  }
  const c = e.target.closest('.mem');
  if (c) openMem(c.dataset.date);
});
$('#addPast').addEventListener('click', () => { const y = new Date(); y.setDate(y.getDate() - 1); openMem(ymd(y)); });

let mEdit = null, mMood = MOODS[0], mCi = 1;
$('#moods').innerHTML = MOODS.map(m => `<button type="button" data-m="${m}">${m}</button>`).join('');
$('#styles').innerHTML = STYLES.map((n, i) => `<button type="button" data-i="${i}"><i class="s${i}"></i>${n}</button>`).join('');
function paintMem() {
  $$('#moods button').forEach(b => b.classList.toggle('on', b.dataset.m === mMood));
  $$('#styles button').forEach(b => b.classList.toggle('on', +b.dataset.i === mCi));
  $('#mText').className = `memtext s${mCi}`;
}
function openMem(date) {
  mEdit = date;
  const m = S.memories[date];
  mMood = m ? m.mood : MOODS[0];
  mCi = m ? (m.ci || 0) : 1;
  $('#mTitle').textContent = m ? 'Edit memory' : 'New memory';
  $('#mDate').value = date; $('#mDate').max = todayStr();
  $('#mText').value = m ? m.text : '';
  $('#mText').placeholder = promptFor(date);
  $('#mDelWrap').hidden = !m;
  paintMem(); openSheet('#memSheet');
}
$('#moods').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mMood = b.dataset.m; paintMem(); } });
$('#styles').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mCi = +b.dataset.i; paintMem(); } });
$('#mSave').addEventListener('click', () => {
  const text = $('#mText').value.trim(), ta = $('#mText');
  if (!text) { ta.classList.remove('shake'); void ta.offsetWidth; ta.classList.add('shake'); return; }
  const nd = $('#mDate').value || todayStr();
  if (nd > todayStr()) return island('moon', 'Not yet', 'Memories are for days already lived');
  if (nd !== mEdit && S.memories[nd] && !confirm('There’s already a memory for that day. Replace it?')) return;
  const isNew = !S.memories[mEdit];
  if (nd !== mEdit) delete S.memories[mEdit];
  S.memories[nd] = { mood: mMood, ci: mCi, text };
  recordDailyInput();
  save(); closeSheets(); renderMem();
  if (isNew) setTimeout(() => calm({ icon:'heart', title:'Kept, softly', body:`<div class="c-card">${memCard(nd, S.memories[nd], false)}</div>` }), 350);
  else island('check', 'Memory updated');
});
$('#mDel').addEventListener('click', () => {
  if (!confirm('Let this memory go?')) return;
  delete S.memories[mEdit]; recordDailyInput(); save(); closeSheets(); renderMem(); island('leaf', 'Let go');
});

/* ================= PROFILE ================= */
function openProfile() {
  $('#pAv').textContent = initials(user.name);
  $('#pName').textContent = user.name; $('#pEmail').textContent = user.email;
  const dreams = Object.values(S.dreams).flat(), tasks = Object.values(S.tasks).flat();
  const mins = Object.values(S.mindful).reduce((a, b) => a + b, 0);
  const streak = currentDailyStreak();
  const totalDays = totalActiveDays();
  const rows = [
    ['flame', '#e08b52', 'Current streak', `${streak} day${streak === 1 ? '' : 's'}`],
    ['calendar', '#c88597', 'Total check-in days', totalDays],
    ['sprout', '#7fae7a', 'Dreams planted', dreams.length],
    ['star', '#d9a35b', 'Received', dreams.filter(d => d.done).length],
    ['check', '#6b9fcf', 'Tasks completed', tasks.filter(t => t.done).length],
    ['wind', '#9a86d1', 'Mindful minutes', mins],
    ['heart', '#d98394', 'Memories kept', Object.keys(S.memories).length]
  ];
  $('#pStats').innerHTML = rows.map(([i, c, l, v]) => `<div class="statrow"><span class="tile" style="--c:${c}">${ic(i)}</span><div class="txt">${l}</div><b>${v}</b></div>`).join('');
  renderStreakAchievements();
  const pref = LS.get('moonlit-atm', 'auto');
  $('#atms').innerHTML = [['auto','✨ Follow the sky'], ...Object.entries(ATM).map(([k, v]) => [k, v.join(' ')])]
    .map(([k, n]) => `<button class="${pref === k ? 'on' : ''}" data-a="${k}">${n}</button>`).join('');
  $('#pSince').textContent = user.created ? 'Here since ' + new Date(user.created).toLocaleDateString('en', { month:'long', year:'numeric' }) : '';
  openSheet('#profSheet');
}
$('#atms').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  LS.set('moonlit-atm', b.dataset.a); applyAtm();
  $$('#atms button').forEach(x => x.classList.toggle('on', x === b));
});
$('#signOut').addEventListener('click', signOut);

/* ================= INIT ================= */
function renderAll() { renderDreams(); renderToday(); renderMem(); }
hydrate(); paintSnd(); applyAtm();
$$('.seg').forEach(s => s.style.setProperty('--n', s.querySelectorAll('button').length));
$('#eye').innerHTML = ic('eye');

// Restore the Supabase session when the page is opened or refreshed.
(async function initialiseAuth() {
  $('#auth').hidden = false;
  $('#app').hidden = true;
  setAuthMode('in');

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      stopDailyReminderMonitor();
      activeUserId = null;
      user = null;
      S = null;
      clearTimeout(saveTimer);
      $('#app').hidden = true;
      $('#auth').hidden = false;
      document.body.dataset.view = 'auth';
      setAuthMode('in');
      window.scrollTo(0, 0);
    } else if (event === 'SIGNED_IN' && session?.user && activeUserId !== session.user.id) {
      // Defer work outside the auth callback to avoid blocking Supabase's auth lock.
      setTimeout(() => enterApp(session.user), 0);
    }
  });

  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session?.user) await enterApp(data.session.user);
    else setAuthMode('up');
  } catch (error) {
    console.error('Moonlit session restore failed:', error);
    setAuthMode('in');
    showAuthError('Unable to restore your session. Please sign in.');
  }
})();

/* ================= PROJECTS API ================= */
// These functions use the signed-in user's Supabase session.
// Row Level Security on the projects table must be enabled.

const QUIET_DAY_MESSAGES = {
  morning: [
    name => `A fresh page is waiting, ${name}. Add one gentle intention for today, if it feels right.`,
    name => `No plans needed, ${name}. A single word about how you want today to feel is enough.`,
    name => `Start softly, ${name}: leave a small note for yourself and let the rest of the day unfold.`,
    name => `Your morning check-in can be tiny, ${name}. What would make today feel a little kinder?`,
    name => `Good things can begin with one small thought, ${name}. Your journal is here whenever you're ready.`,
    name => `Take today at your own pace, ${name}. A mood or intention is plenty for a morning check-in.`
  ],
  evening: [
    name => `The day is winding down, ${name}. If you haven't checked in, one small memory is plenty.`,
    name => `Good evening, ${name}. Leave today a word or a feeling if you'd like—there's nothing to catch up on.`,
    name => `Before you rest, ${name}, you can save one little detail from today. Blank pages are okay too.`,
    name => `A soft close to the day, ${name}. How did today feel? One word is enough.`
  ]
};

function quietDayMessage(date, period) {
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'friend';
  const [year, month, dayOfMonth] = date.split('-').map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, dayOfMonth) / 864e5);
  const userOffset = [...(user?.id || '')].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const messages = QUIET_DAY_MESSAGES[period];
  const index = ((dayNumber + userOffset) % messages.length + messages.length) % messages.length;
  return messages[index](firstName);
}

function deliverQuietDayReminder(title, message, date) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body: message, tag: `moonlit-quiet-day-${date}` });
      return;
    } catch (error) {
      console.warn('Could not show a system notification:', error);
    }
  }
  island('moon', title, message);
}

let dailyReminderTimer = null;
let dailyReminderBusy = false;

async function createQuietDayReminder(date, period) {
  if (!user?.id || !S || hasDailyInput(date)) return false;
  S.dailyReminders = S.dailyReminders || {};
  const reminderKey = `${date}:${period}`;
  if (S.dailyReminders[reminderKey]) return false;

  const firstName = user.name.split(/\s+/)[0] || 'friend';
  const title = period === 'morning' ? `Good morning, ${firstName}` : `Good evening, ${firstName}`;

  const notifications = window.MoonlitNotifications;
  if (!notifications) throw new Error('Notification module is not loaded.');
  const recent = await notifications.getNotifications({ limit: 50 });
  const existing = recent.find(item =>
    item.metadata?.category === 'quiet_day_reminder' &&
    item.metadata?.date === date && item.metadata?.period === period
  );

  if (!existing) {
    const message = quietDayMessage(date, period);
    await notifications.createNotification({
      title,
      message,
      type: 'reminder',
      metadata: { category: 'quiet_day_reminder', date, period }
    });
    deliverQuietDayReminder(title, message, `${date}-${period}`);
  }

  S.dailyReminders[reminderKey] = true;
  save();
  return true;
}

async function checkQuietDayReminder() {
  if (dailyReminderBusy || !user?.id || !S) return;
  dailyReminderBusy = true;
  try {
    const now = new Date();
    const hour = now.getHours(), minute = now.getMinutes();
    const period = hour === 9 && minute <= 1
      ? 'morning'
      : hour === 18 && minute <= 1
        ? 'evening'
        : null;
    if (period) await createQuietDayReminder(todayStr(), period);
  } catch (error) {
    console.error('Moonlit daily reminder failed:', error);
  } finally {
    dailyReminderBusy = false;
  }
}

function startDailyReminderMonitor() {
  clearInterval(dailyReminderTimer);
  checkQuietDayReminder();
  dailyReminderTimer = setInterval(checkQuietDayReminder, 30 * 1000);
}

function stopDailyReminderMonitor() {
  clearInterval(dailyReminderTimer);
  dailyReminderTimer = null;
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkQuietDayReminder();
});

async function createProject(title, description = '', dueDate = null) {
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) throw new Error('Project title is required.');
  if (!user?.id) throw new Error('Please sign in first.');

  const { data, error } = await supabaseClient
    .from('projects')
    .insert({
      user_id: user.id,
      title: cleanTitle,
      description: String(description || '').trim() || null,
      due_date: dueDate || null
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

async function getProjects() {
  if (!user?.id) throw new Error('Please sign in first.');

  const { data, error } = await supabaseClient
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

async function updateProject(projectId, updates) {
  if (!user?.id) throw new Error('Please sign in first.');

  const allowed = ['title', 'description', 'status', 'start_date', 'due_date'];
  const safeUpdates = {};
  for (const key of allowed) {
    if (Object.prototype.hasOwnProperty.call(updates, key)) safeUpdates[key] = updates[key];
  }
  if (safeUpdates.title !== undefined) {
    safeUpdates.title = String(safeUpdates.title).trim();
    if (!safeUpdates.title) throw new Error('Project title cannot be empty.');
  }
  safeUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabaseClient
    .from('projects')
    .update(safeUpdates)
    .eq('id', projectId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

async function deleteProject(projectId) {
  if (!user?.id) throw new Error('Please sign in first.');

  const { error } = await supabaseClient
    .from('projects')
    .delete()
    .eq('id', projectId);

  if (error) throw error;
}