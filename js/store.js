/* Saved progress (localStorage), the review schedule, and combining two sets of progress (a backup file, or a linked device). */
const Store = (function () {
  const KEY = 'italiano-v1';
  const blank = () => ({ v: 1, cards: {}, steps: {}, sits: {}, read: {}, days: {}, placed: {}, erased: 0, set: { len: 15, rate: 0.9, voice: '', theme: 'auto' }, backup: '' });
  let S = blank(), canSave = true, told = () => {}, ME = '';
  try { ME = localStorage.getItem('italiano-device') || ''; } catch (e) { /* no storage */ }
  if (!ME) { ME = Math.random().toString(36).slice(2, 10); try { localStorage.setItem('italiano-device', ME); } catch (e) { /* no storage */ } }   // a random name, so that days can be added up
  const total = d => { const v = Object.values(d.by); d.n = v.reduce((a, x) => a + x[0], 0); d.ok = v.reduce((a, x) => a + x[1], 0); };
  try { const raw = localStorage.getItem(KEY); if (raw) S = fill(JSON.parse(raw)); for (const k in S.days) { const d = S.days[k]; if (!d.by) d.by = d.n ? { [ME]: [d.n, d.ok || 0] } : {}; } } catch (e) { canSave = false; }
  function fill(o) { const b = blank(); for (const k in b) if (o && typeof o[k] === typeof b[k] && o[k] !== null) b[k] = k === 'set' ? Object.assign(b.set, o.set) : o[k]; return b; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } told(); }

  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => iso(new Date());
  const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return iso(new Date(y, m - 1, d + n, 12)); };
  const day = () => S.days[today()] || (S.days[today()] = { n: 0, ok: 0, parts: {}, by: {} });

  /* Boxes: a right answer moves a card up one box, a wrong one moves it down two. The box sets the wait in days. */
  const WAIT = [1, 3, 7, 16, 35, 80, 160, 300], LONG = /^[dpw]:/;   // dictation, phrases and own sentences are long to answer: once they are typed they go up two boxes at a time
  const KNOWN = 3;
  function card(key) { const c = S.cards[key]; return c && !c.x ? c : null; }
  function setCard(key, b, wait) { S.cards[key] = { b, due: addDays(today(), wait), t: Date.now() }; }
  /* helped: the words were given, so it does not count as known from memory. */
  function grade(key, ok, helped) {
    const c = card(key);
    if (ok === null) { if (!c) setCard(key, 0, 1); return; }   // said aloud but not heard: nothing is proved, so it stays due (a new one comes tomorrow)
    if (c && c.due > today() && c.t && iso(new Date(c.t)) === today()) { if (!ok) setCard(key, Math.max(0, c.b - 1), 1); return; }  // already answered today: extra practice cannot push it further away
    const up = LONG.test(key) && c && c.b > 1 ? 2 : 1; let b = c ? (ok ? Math.min(WAIT.length - 1, c.b + up) : Math.max(0, c.b - 2)) : (ok ? up : 0);
    if (helped) b = Math.min(b, 1); setCard(key, b, ok ? WAIT[b] : 1);
  }
  /* Mistakes: a missed question comes back until it has been right twice on different days. */
  function mistake(key, ok) {
    const c = card(key);
    if (!ok) setCard(key, 0, 1);
    else if (c && c.due <= today()) { if (c.b >= 1) S.cards[key] = { x: 1, t: Date.now() }; else setCard(key, 1, 4); }
  }
  function count(ok) { const d = day(), b = d.by[ME] || (d.by[ME] = [0, 0]); b[0]++; if (ok) b[1]++; total(d); }
  const keys = pre => Object.keys(S.cards).filter(k => k.startsWith(pre) && !S.cards[k].x);
  const due = () => { const t = today(); return Object.keys(S.cards).filter(k => !S.cards[k].x && S.cards[k].due <= t).sort((a, b) => S.cards[a].due < S.cards[b].due ? -1 : S.cards[a].due > S.cards[b].due ? 1 : S.cards[a].b - S.cards[b].b); };

  function streak() { let d = today(), n = 0; if (!(S.days[d] && S.days[d].n)) d = addDays(d, -1); while (S.days[d] && S.days[d].n) { n++; d = addDays(d, -1); } return n; }

  /* Merge a backup: for each item the most recent or most advanced record wins, so two devices can be combined either way round. */
  function merge(o, all) {
    if (!o || o.v !== 1 || typeof o.cards !== 'object') throw new Error('not a backup');
    o = fill(o);
    const day10 = /^\d{4}-\d\d-\d\d$/;
    /* Erasing: a linked device that erased later wins outright. A backup file, or the first link (all = true), is always added. */
    if (!all && o.erased < S.erased) return save();
    if (!all && o.erased > S.erased) wipe();
    S.erased = Math.max(S.erased, o.erased);
    const later = (a, b) => JSON.stringify(a) > JSON.stringify(b);   // an even match is settled the same way on every device
    for (const k in o.cards) {
      let c = o.cards[k]; const m = S.cards[k]; if (!c || typeof c.t !== 'number' || !(c.x || (Number.isInteger(c.b) && c.b >= 0 && c.b < WAIT.length && day10.test(c.due)))) continue;
      c = c.x ? { x: 1, t: c.t } : { b: c.b, due: c.due, t: c.t }; if (!m || c.t > m.t || (c.t === m.t && later(c, m))) S.cards[k] = c;
    }
    for (const k in o.steps) {
      let c = o.steps[k]; const m = S.steps[k]; if (!c || typeof c !== 'object') continue; c = { n: +c.n || 0, h: String(c.h || ''), done: c.done ? String(c.done) : '', seen: !!c.seen };
      if (!m) { S.steps[k] = c; continue; }
      const seen = !!(c.seen || m.seen), a = [c.done ? 1 : 0, c.n, c.h, c.done], b = [m.done ? 1 : 0, m.n || 0, m.h || '', m.done || ''], at = a.findIndex((x, i) => x !== b[i]);
      if (at >= 0 && a[at] > b[at]) S.steps[k] = c; S.steps[k].seen = seen;
    }
    const last = (a, b) => [String(a || ''), String(b || '')].sort().pop();
    for (const k in o.sits) { const c = o.sits[k] || {}, m = S.sits[k] || {}; S.sits[k] = { listen: last(c.listen, m.listen), phrases: Math.max(+c.phrases || 0, +m.phrases || 0), role: last(c.role, m.role), close: last(c.close, m.close) }; }
    /* Days: each device keeps its own count in `by`, so practice on two devices adds up and is never counted twice. */
    for (const k in o.days) {
      const c = o.days[k]; if (!day10.test(k) || !c) continue; const m = S.days[k] || (S.days[k] = { n: 0, ok: 0, parts: {}, by: {} });
      m.parts = Object.assign({}, m.parts); for (const p in c.parts || {}) m.parts[p] = m.parts[p] === 1 || c.parts[p] === 1 ? 1 : c.parts[p];   // done on one device beats left out on the other
      if (c.by && typeof c.by === 'object') { for (const d in c.by) { const x = c.by[d], y = m.by[d] || [0, 0]; if (Array.isArray(x)) m.by[d] = [Math.max(+x[0] || 0, y[0]), Math.max(+x[1] || 0, y[1])]; } }
      else if ((+c.n || 0) > m.n) { const y = m.by.old || [0, 0]; m.by.old = [y[0] + c.n - m.n, y[1] + Math.max(0, (+c.ok || 0) - m.ok)]; }   // a backup from before version 10: keep the larger count
      total(m);
    }
    ['read', 'placed'].forEach(f => { for (const k in o[f]) S[f][k] = last(o[f][k], S[f][k]); });
    save();
  }
  function wipe() { const { set, backup } = S; S = blank(); S.set = set; S.backup = backup; }
  function reset() { wipe(); S.backup = ''; S.erased = Date.now(); save(); }
  /* What linked devices share: everything but the settings of this one. Keys are sorted, so equal progress gives equal text. */
  const sorted = x => Array.isArray(x) ? x.map(sorted) : x && typeof x === 'object' ? Object.keys(x).sort().reduce((o, k) => { o[k] = sorted(x[k]); return o; }, {}) : x;
  const plain = o => { const { v, cards, steps, sits, read, days, placed, erased } = o; return JSON.stringify(sorted({ v, cards, steps, sits, read, days, placed, erased: erased || 0 })); };
  return { get S() { return S; }, get canSave() { return canSave; }, save, today, addDays, day, card, setCard, grade, mistake, count, keys, due, streak, merge, reset, KNOWN, plain, shared: () => plain(S), onsave: f => { told = f; } };
})();
