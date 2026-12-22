/* Saved progress (localStorage, this device only), the review schedule, and backup merging. */
const Store = (function () {
  const KEY = 'italiano-v1';
  const blank = () => ({ v: 1, cards: {}, steps: {}, sits: {}, read: {}, days: {}, placed: {}, set: { len: 15, rate: 0.9, voice: '', theme: 'auto' }, backup: '' });
  let S = blank(), canSave = true;
  try { const raw = localStorage.getItem(KEY); if (raw) S = fill(JSON.parse(raw)); } catch (e) { canSave = false; }
  function fill(o) { const b = blank(); for (const k in b) if (o && typeof o[k] === typeof b[k] && o[k] !== null) b[k] = k === 'set' ? Object.assign(b.set, o.set) : o[k]; return b; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }

  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => iso(new Date());
  const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return iso(new Date(y, m - 1, d + n, 12)); };
  const day = () => S.days[today()] || (S.days[today()] = { n: 0, ok: 0, parts: {} });

  /* Boxes: a right answer moves a card up one box, a wrong one moves it down two. The box sets the wait in days. */
  const WAIT = [1, 2, 4, 8, 18, 40, 90, 180];
  const KNOWN = 3;
  function card(key) { const c = S.cards[key]; return c && !c.x ? c : null; }
  function setCard(key, b, wait) { S.cards[key] = { b, due: addDays(today(), wait), t: Date.now() }; }
  function grade(key, ok) {
    const c = card(key);
    if (c && c.due > today() && c.t && iso(new Date(c.t)) === today()) { if (!ok) setCard(key, Math.max(0, c.b - 1), 1); return; }  // already answered today: extra practice cannot push it further away
    const b = c ? (ok ? Math.min(WAIT.length - 1, c.b + 1) : Math.max(0, c.b - 2)) : (ok ? 1 : 0);
    setCard(key, b, ok ? WAIT[b] : 1);
  }
  /* Mistakes: a missed question comes back until it has been right twice on different days. */
  function mistake(key, ok) {
    const c = card(key);
    if (!ok) setCard(key, 0, 1);
    else if (c && c.due <= today()) { if (c.b >= 1) S.cards[key] = { x: 1, t: Date.now() }; else setCard(key, 1, 4); }
  }
  function count(ok) { const d = day(); d.n++; if (ok) d.ok++; }
  const keys = pre => Object.keys(S.cards).filter(k => k.startsWith(pre) && !S.cards[k].x);
  const due = () => { const t = today(); return Object.keys(S.cards).filter(k => !S.cards[k].x && S.cards[k].due <= t).sort((a, b) => S.cards[a].due < S.cards[b].due ? -1 : S.cards[a].due > S.cards[b].due ? 1 : S.cards[a].b - S.cards[b].b); };

  function streak() { let d = today(), n = 0; if (!(S.days[d] && S.days[d].n)) d = addDays(d, -1); while (S.days[d] && S.days[d].n) { n++; d = addDays(d, -1); } return n; }

  /* Merge a backup: for each item the most recent or most advanced record wins, so two devices can be combined either way round. */
  function merge(o) {
    if (!o || o.v !== 1 || typeof o.cards !== 'object') throw new Error('not a backup');
    o = fill(o);
    const day10 = /^\d{4}-\d\d-\d\d$/;
    for (const k in o.cards) { const c = o.cards[k], m = S.cards[k]; if (!c || typeof c.t !== 'number' || !(c.x || (Number.isInteger(c.b) && c.b >= 0 && c.b < WAIT.length && day10.test(c.due)))) continue; if (!m || c.t > m.t) S.cards[k] = c; }
    for (const k in o.steps) { const c = o.steps[k], m = S.steps[k]; if (!c || typeof c !== 'object') continue; if (!m || (c.done && !m.done) || (!!c.done === !!m.done && (c.n || 0) > (m.n || 0))) S.steps[k] = { n: +c.n || 0, h: String(c.h || ''), done: c.done ? String(c.done) : '', seen: !!c.seen }; }
    for (const k in o.sits) { const c = o.sits[k] || {}, m = S.sits[k] || {}; S.sits[k] = { listen: c.listen || m.listen || '', phrases: Math.max(+c.phrases || 0, +m.phrases || 0), role: [c.role || '', m.role || ''].sort().pop() }; }
    for (const k in o.days) { const c = o.days[k], m = S.days[k]; if (!day10.test(k) || !c) continue; if (!m || (+c.n || 0) > m.n) S.days[k] = { n: +c.n || 0, ok: +c.ok || 0, parts: Object.assign({}, m && m.parts, c.parts) }; }
    Object.assign(S.read, o.read); Object.assign(S.placed, o.placed);
    save();
  }
  function reset() { const set = S.set; S = blank(); S.set = set; save(); }
  return { get S() { return S; }, get canSave() { return canSave; }, save, today, addDays, day, card, setCard, grade, mistake, count, keys, due, streak, merge, reset, KNOWN };
})();
