/* The app: session builder, session runner, and the five tabs. */
(function () {
const { h, shuffle, sample, norm, strip, judge, arrange } = QE;
const S = () => Store.S;
const $ = id => document.getElementById(id);
const svg = (paths, o) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const a = Object.assign({ fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o); for (const k in a) s.setAttribute(k, a[k]); paths.forEach(d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); s.append(p); }); return s; };
const I = {
  today: () => svg(['M4 11 12 4l8 7', 'M6 9.5V20h12V9.5', 'M10 20v-5h4v5']),
  learn: () => svg(['M6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11A2.5 2.5 0 0 1 6.5 4z', 'M4 9.5h16M4 14.5h16M10 4v16']),
  talk: () => svg(['M4 5.5h16v10.5h-9L7 19.5V16H4z', 'M8 9.5h8M8 12.5h5']),
  words: () => svg(['M4 5.5C6.5 4.3 9.5 4.3 12 6c2.5-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.5-1.2-8 .5-2.5-1.7-5.5-1.7-8-.5z', 'M12 6v13.5']),
  progress: () => svg(['M5 20V11M10 20V6M15 20v-6M20 20V9']),
  gear: () => svg(['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8']),
  play: () => svg(['M8 5.5v13l10.5-6.5z'], { fill: 'currentColor', stroke: 'none' }),
  arrow: () => svg(['M4 12h15m-6-6 6 6-6 6'], { 'stroke-width': 2 }),
  tick: () => svg(['M5 12.5l4.5 4.5L19 7.5'], { 'stroke-width': 2.4 }),
  sound: () => svg(['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z', 'M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11'])
};
const html = (tag, cls, s) => { const e = h(tag, { class: cls }); e.innerHTML = s; return e; };   // only for text from content/
const btn = (label, fn, cls) => h('button', { type: 'button', class: 'btn' + (cls ? ' ' + cls : ''), onclick: fn }, label);
const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3500); }
const NOVOICE = 'There is no recording of this one, and no Italian voice was found on this device. See Settings.';
function listen(text, v, slow) { Speech.say(text, { v, slow }).then(ok => { if (!ok && !Speech.ready(text)) toast(NOVOICE); else if (!ok) toast('That could not be played. Check your connection.'); }); }
/* "No listening today": kept on this device until midnight. Listening exercises (ear: true) are left out and stay due, and nothing is played unless it is asked for. */
const silent = () => S().set.silent === Store.today(), setSilent = on => { S().set.silent = on ? Store.today() : ''; Store.save(); };
const isEar = k => { if (k[0] === 'd') return true; if (k[0] !== 'c') return false; const q = Comp.question(k); return !!q && !q.close; };
const isQuick = k => k.startsWith('q:');   // quick questions come back in their own rounds, never in the daily reviews
const dueNow = () => Store.due().filter(k => !isQuick(k) && !(silent() && isEar(k)));
const auto = (text, o) => { if (!silent()) Speech.say(text, o); };
const hear = (text, v) => h('button', { type: 'button', class: 'hear', 'aria-label': 'Listen: ' + Speech.plain(text), onclick: () => listen(text, v) }, I.sound());

/* ---------- words ---------- */
let V = null;
function vocab() {
  if (V) return V;
  const x = QE.topic('vocab-tester').extra, by = {};
  x.ENTRIES.forEach(e => { e.key = 'v:' + e.it + '|' + e.code; if (by[e.key]) e.key += '|' + e.theme; by[e.key] = e; });
  /* Teaching order: common words before less common ones, taking one from each theme in turn. */
  const order = [];
  ['c', 'e'].forEach(l => { const q = x.THEMES.map((_, t) => x.ENTRIES.filter(e => e.theme === t && e.lvl === l)); while (q.some(a => a.length)) q.forEach(a => { if (a.length) order.push(a.shift()); }); });
  return (V = Object.assign({ by, order }, x));
}
/* ---------- the chapters (content/chapters.js) ---------- */
const spelt = e => e.it, bare = e => norm(spelt(e).split('/')[0]);
let CH = null;
function chapters() {
  if (CH) return CH; const by = new Map(); vocab().ENTRIES.forEach(e => { const k = spelt(e); by.set(k, (by.get(k) || []).concat(e)); });
  CH = TOPIC_ORDER.map(t => { const lists = CHAPTERS[t].l.map(([name, w]) => ({ t: name, words: w.split('|').flatMap(x => by.get(x) || []) })); return { topic: t, t: CHAPTERS[t].t, lists, all: lists.flatMap(l => l.words) }; });
  CH.at = new Map(); CH.forEach((c, i) => c.all.forEach(e => CH.at.set(e, i))); return CH;
}
const chapterOf = t => chapters().find(c => c.topic === t);
const fresh1 = e => !Store.card(e.key) && !today1.has(e.key); let today1 = new Set();   // today1: the words of the session that is being put together
/* The words of the list in a phrase, whatever their form. */
let INDEX = null;
function entriesIn(text) {
  if (!INDEX) { INDEX = new Map(); vocab().ENTRIES.forEach(e => { const k = bare(e); if (!INDEX.has(k)) INDEX.set(k, e); }); }
  const out = []; Explain.parse(text).forEach(r => { const e = INDEX.get(norm(r.it)) && !r.lem ? INDEX.get(norm(r.it)) : INDEX.get(norm(r.lem || r.it)) || INDEX.get(norm(r.it)); if (e && !out.includes(e)) out.push(e); }); return out;
}
const met = w => { const e = (INDEX || entriesIn('') && INDEX).get(norm(w)); return !!e && !fresh1(e); };
/* The words that a step uses, the most frequent first. */
const NEED = {};
function stepWords(key) {
  if (NEED[key]) return NEED[key]; const t = key.split('.')[0], T = QE.topic(t), n = new Map(), add = x => { if (x) entriesIn(String(x).replace(/_+/g, ' ')).forEach(e => n.set(e, (n.get(e) || 0) + 1)); }, i = STEPS[t].indexOf(stepOf(key)), per = STEPS[t].length;
  stepIds(key, 60).concat(stepChoiceIds(key, 20)).map(q => T.make(q)).filter(Boolean).forEach(it => { if (it.lang === 'en-GB') return; add(it.say || it.prompt.replace(/_+/, it.answers[0])); });
  (T.models || []).slice(Math.floor(i * 8 / per), Math.floor(i * 8 / per) + 3).forEach(m => add(m[0])); return (NEED[key] = [...n.keys()].sort((a, b) => n.get(b) - n.get(a)));
}
/* New words: first those that the next grammar step uses, then the rest of its chapter, then earlier chapters, then later ones. A theme chosen on the Words page goes before all. */
function newWords(n) {
  const v = vocab(), t = S().set.theme, free = v.ENTRIES.filter(e => !Store.card(e.key)), key = nextStep(), c = chapters(), now = key ? TOPIC_ORDER.indexOf(key.split('.')[0]) : c.length - 1, need = key ? stepWords(key) : [];
  const rank = new Map(); c.forEach((x, i) => x.all.forEach((e, k) => { const at = need.indexOf(e), hard = e.lvl === 'e' ? 1 : 0; rank.set(e, t !== 'auto' && e.theme === +t ? k : at >= 0 && i <= now ? 1e4 + at : at >= 0 && !hard ? 2e4 + at : i <= now ? 3e4 + hard * 1e4 + (now - i) * 200 + k : 5e4 + hard * 1e4 + i * 200 + k); }));
  return free.sort((a, b) => rank.get(a) - rank.get(b)).slice(0, n);
}
/* The words of a text that have not been met, shown before it. */
function needed(lines, ear) {
  const n = new Map(); lines.forEach(l => entriesIn(l[1]).forEach(e => { if (fresh1(e)) n.set(e, (n.get(e) || 0) + 1); })); const l = [...n.keys()].sort((a, b) => n.get(b) - n.get(a) || (a.lvl === 'e') - (b.lvl === 'e')).slice(0, 8);
  return l.length < 2 ? [] : [{ part: 'Conversation', ear, view: () => [h('p', { class: 'lab acc', text: 'Before you start' }), h('h2', { text: 'Words you will need' }), h('p', { text: 'These words are in what comes next, and you have not met them yet. Read them and hear them. Nothing here is tested now.' }), wordList(l)], next: 'Continue' }];
}
const wordList = l => h('ul', { class: 'plainlist wl' }, l.map(e => h('li', {}, h('span', { class: 'exl' }, h('span', { class: 'it', lang: 'it', text: vocab().display(e) }), hear(vocab().sayText(e))), h('span', { class: 'meta', text: e.en.join(', ') }))));
function wordQ(e, b) {
  const dir = b < 1 ? 'ie' : 'ei', it = vocab().makeItem(dir + ':' + e.i);
  if (dir === 'ie') it.lang = 'en-GB'; else if (/^(m|f)/.test(e.code)) it.bare = e.it;
  if (dir === 'ei' && b < 2 && it.gloss) it.gloss = it.gloss.replace(/\. Write .*$/, '');
  return { it, type: b >= 2, after: ok => Store.grade(e.key, ok), part: 'Words' };
}

/* ---------- grammar steps ---------- */
const topicTitle = t => TOPICS[t].title;
const stepName = key => stepOf(key).t;
const stepState = key => S().steps[key] || {};
const nextStep = () => STEP_ORDER.find(k => !stepState(k).done);
function stepIds(key, n, ext) {
  const t = key.split('.')[0], st = stepOf(key), level = ext || st.ext ? 'extended' : 'core', out = [];
  const foci = st.f.concat(ext && st.xf || []);
  foci.forEach(f => QE.draw(t, Math.ceil(n / foci.length) + 1, { focus: f, level, only: st.only }).forEach(q => out.push(q)));
  return shuffle([...new Set(out)]).slice(0, n);
}
const stepChoiceIds = (key, n) => { const st = stepOf(key); return st.id ? QE.draw(key.split('.')[0], n, { mode: 'identify', level: st.ext ? 'extended' : 'core', only: st.id }) : []; };
function grammarQ(t, qid, type, after, part) {
  const it = QE.topic(t).make(qid); if (!it) return null;
  return { it, type, qid, rule: { t }, part: part || 'Grammar', after: ok => { Store.mistake('e:' + t + ':' + qid, ok); if (after) after(ok); } };
}
function noteStep(key, ok, lesson) {
  const st = S().steps[key] || (S().steps[key] = { n: 0, h: '', done: '', seen: false }); if (!lesson) st.seen = true;   // a lesson that was stopped half way begins again
  st.n++; st.h = (st.h + (ok ? '1' : '0')).slice(-10);
  if (!st.done && st.n >= 12 && (st.h.slice(-8).match(/1/g) || []).length >= 6) { st.done = Store.today(); if (!Store.card('g:' + key)) Store.setCard('g:' + key, 1, 3); }
}
const withRule = (q, key) => q && Object.assign(q, { rule: { t: key.split('.')[0], s: stepOf(key).s, k: key } });
/* The words in a question that have not been met, apart from its answer. */
function unmet(it) {
  if (it.kind === 'understand' || it.kind === 'meaning' || it.kind === 'word' || it.letters || it.show || it.lang === 'en-GB') return [];
  const ans = it.answers.flatMap(a => entriesIn(a)); return entriesIn(it.prompt.replace(/_+/g, ' ').replace(/^[A-Z][a-z ]+(?=: | of )/, '')).filter(e => fresh1(e) && !ans.includes(e) && !e.en.some(x => String(it.gloss || '').toLowerCase().split(/[,;(] */).includes(x.toLowerCase())));
}
/* Questions for one step. The first time all are chosen from answers, and at the end a few of the same are typed. The next time half are typed, and later most.
   Questions whose words have all been met come first. */
function stepQs(key, n, first) {
  const t = key.split('.')[0], T = QE.topic(t), early = !first && !stepState(key).done && (stepState(key).n || 0) < 24, last = first && n > 5 ? 3 : 0, nc = first ? n : Math.ceil(n * (early ? 0.5 : 0.15));
  const cost = new Map(), easy = l => { l.forEach(q => { const it = T.make(q); cost.set(q, it ? unmet(it).length : 9); }); return l.sort((a, b) => cost.get(a) - cost.get(b)); }, ids = easy(stepIds(key, n * 3)), pick = [];
  easy(stepChoiceIds(key, n)).slice(0, Math.ceil(nc / 2)).forEach(q => pick.push([q, false]));
  while (pick.length < nc - last && ids.length) pick.push([ids.shift(), false]);
  if (last) pick.filter(([q]) => { const it = T.make(q); return it && !it.choices; }).slice(0, last).forEach(([q]) => pick.push([q, true]));
  while (pick.length < n && ids.length) pick.push([ids.shift(), !first]);
  if (pick.length < n) stepChoiceIds(key, n).forEach(q => { if (pick.length < n && !pick.some(x => x[0] === q)) pick.push([q, false]); });
  return pick.map(([q, type]) => withRule(grammarQ(t, q, type, ok => noteStep(key, ok)), key)).filter(Boolean);
}
function noteSections(t, idx) {
  const box = h('div', { class: 'notes' });
  idx.forEach(i => { const s = TOPICS[t].sections[i]; if (s) box.append(html('h3', '', s.h), html('div', '', s.html)); });
  return Lesson.tint(box);
}
const latinBox = t => Lesson.tint(html('div', 'latin', TOPICS[t].latin));
/* A phrase whose words can be clicked (js/words.js). */
const marked = (text, cls) => Words.line(text, cls);
function modelList(t, from, n) {
  const all = QE.topic(t).models || [], ul = h('ul', { class: 'plainlist' });
  const list = n ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => all[(from + i) % all.length]).slice(0, n) : all;
  list.forEach(m => ul.append(h('li', { class: 'ex' }, h('div', { class: 'exl' }, marked(m[0]), hear(m[0])), h('span', { class: 'meta', text: m[1] }), m[2] ? h('span', { class: 'why' }, Lesson.note(m[2])) : null)));
  return ul;
}
/* The lesson of a step (content/lessons.js): one page at a time, each with a question or two before the next. */
const pageAsks = (key, p) => Lesson.asks(p).map(it => withRule({ it, type: false, part: 'Grammar', after: ok => noteStep(key, ok, true) }, key));
function teach(key) {
  const [t] = key.split('.'), i = STEPS[t].findIndex(s => t + '.' + s.k === key), per = STEPS[t].length, pages = Lesson.of(key), n = pages.length;
  return pages.flatMap((p, k) => [{ part: 'Grammar', view: () => [h('p', { class: 'lab acc', text: stepName(key) + (n > 1 ? ' \u00b7 ' + (k + 1) + ' of ' + n : '') }), h('h2', { text: p.t }), h('div', { class: 'notes lesson' }, Lesson.body(p))], next: p.ask.length ? 'Try it' : 'Continue' }, ...pageAsks(key, p)])
    .concat({ part: 'Grammar', after: () => { (S().steps[key] || (S().steps[key] = { n: 0, h: '', done: '', seen: true })).seen = true; Store.save(); }, view: () => [h('p', { class: 'lab acc', text: stepName(key) }), h('h2', { text: 'See it in use' }), modelList(t, Math.floor(i * 8 / per), 3), i === 0 ? latinBox(t) : null], next: 'Practise' });
}
const lessonAnd = (key, n) => { const l = teach(key), asked = l.filter(s => s.it).length; return [...l, ...stepQs(key, Math.max(6, n - asked), true)]; };
/* The fuller reasoning behind an answer: the pages of its lesson, open at the one that fits best, and then the whole rule. */
function stepwise(s, found) {
  const r = s.rule, it = s.it, keys = found || (r.k ? [r.k] : STEPS[r.t].filter(x => !r.s || x.s.some(i => r.s.includes(i))).map(x => r.t + '.' + x.k)), text = s.sentence ? s.ans[0] + ' ' + (s.note || '') : it ? it.prompt + ' ' + (it.explain || '') : s.q ? s.q.note : '';
  const b = Lesson.best(keys, s.sentence ? '' : it ? (it.lang === 'en-GB' ? '' : it.answers[0]) : '', text); if (!b) return r ? [ruleNotes(r), latinBox(r.t)] : [];
  const t = b.key.split('.')[0], whole = h('details', { class: 'fold' }, h('summary', { text: 'The whole rule' }), noteSections(t, stepOf(b.key).s), latinBox(t));
  return [h('p', { class: 'lab acc', text: stepName(b.key) }), ...Lesson.folds(b.key, b.i), whole];
}

const canSay = t => t.split(' ').length > 2 && !!Speech.file(t) && Mic.can();
const ruleNotes = r => r.s ? noteSections(r.t, r.s) : h('div', { class: 'notes' }, TOPICS[r.t].sections.map(s => h('details', { class: 'fold' }, h('summary', {}, s.h), html('div', '', s.html))));

/* ---------- whole sentences ---------- */
const clean = t => norm(t).replace(/[.,;:!?¿¡"“”]/g, ' ').replace(/wi fi|wi-fi/g, 'wifi').replace(/\s+/g, ' ').trim();
function sentence(o) { return Object.assign({ sentence: true }, o); }
/* A phrase or a sentence is asked in stages (js/ladder.js): its missing word, then its words in order, and only then typed. */
function staged(key, o, at) {
  const how = at === undefined ? Ladder.stage(Store.card(key)) : at, gap = how === 0 && Ladder.gap(o.ans, o.en, met), q = gap ? { part: o.part, rule: o.rule, it: Object.assign(gap, { explain: o.note }) } : sentence(Object.assign(o, how < 2 ? { how: 'tiles' } : {}));
  q.after = ok => Store.grade(key, ok, q.helped); return q;
}
function writeQ(t, n, at) {
  const w = QE.topic(t).writing[n]; if (!w) return null;
  return staged('w:' + t + ':' + n, { part: 'Your own sentences', rule: { t }, en: w[0], ans: w[1], note: w[2] }, at);
}
/* A new sentence: first its missing word, then the whole of it from its words. */
const writeNew = (t, n) => { const a = writeQ(t, n, 0), b = writeQ(t, n, 1); if (!a || a.sentence) return [b]; a.after = () => {}; return [a, b]; };
function phraseQ(sid, n, at) {
  const s = SITUATIONS.find(x => x.id === sid), p = s && s.phrases[n]; if (!p) return null; const key = 'p:' + sid + ':' + n;
  if ((at === undefined ? Ladder.stage(Store.card(key)) : at) < 2 && p[0].split(' ').length < 3) return { part: 'Conversation', it: Object.assign(Ladder.choose([Speech.plain(p[0]), p[1]], s.phrases.map(x => [Speech.plain(x[0]), x[1]])), { explain: p[3] }), after: ok => Store.grade(key, ok) };
  return staged(key, { part: 'Conversation', en: p[1], ans: [p[0]].concat(p[2]), note: p[3] }, at);
}
/* ---------- explanations: the Italian that a question is about, as [Italian, English] ---------- */
function texts(s) {
  if (s.dictation) return [[s.l.text, s.l.en]]; if (s.sentence) return [[s.ans[0], s.en]];
  const q = s.q; /* while a conversation is still being heard, its text would give away the next questions */ if (q) return q.at[1] - q.at[0] > 4 && !q.close && s.part !== 'Review' ? [] : q.p.lines.slice(q.at[0], q.at[1] + 1).map(l => [Speech.plain(l[1]), l[2]]);
  const it = s.it; if (!it || it.kind === 'understand' || it.letters) return [];
  if (it.kind === 'meaning') return [[it.prompt, it.answers[0]]]; if (it.kind === 'word') return [[s.full || it.answers[0], it.prompt]];
  const full = /___/.test(it.prompt); return [[full ? it.prompt.replace(/\s+\([^)]*\)\s*$/, '').replace(/_+/, it.answers[0]).replace(/' (?=\S)/, "'") : it.say || it.answers[0], full || it.kind === 'phrase' ? String(it.gloss || '').replace(/^Write the whole phrase: /, '') : '']];
}
const wordRows = (rows, f) => h('dl', { class: 'glossed' }, rows.flatMap(r => { const d = f(r); return d ? [h('dt', { lang: 'it', text: r.it }), h('dd', {}, d)] : []; }));
function meaningOf(s, txt) {
  if (txt.length > 2) return perLine(txt, it => wordRows(Explain.parse(it), r => r.en));
  const out = txt.flatMap(([it, en]) => [h('div', { class: 'exl' }, h('span', { class: 'it', lang: 'it', text: it }), Speech.ready(it) ? hear(it) : null), en ? h('p', { class: 'meta', text: en }) : null, wordRows(Explain.parse(it, asked(s)), r => r.en ? (r.lem && QE.norm(r.lem) !== QE.norm(r.it) ? [h('i', { lang: 'it', text: r.lem }), ': ' + r.en] : r.en) : '')]);
  if (txt.length === 1 && txt[0][0].split(' ').length < 4) {   // a single form or word: show it at work
    const it = s.it, w = it && it.kind !== 'meaning' ? it.answers[0] : txt[0][0], x = Explain.example(w, txt[0][0]) || Explain.example(w.replace(/^(il|lo|la|i|gli|le) |^l'/, ''), txt[0][0]);
    if (x) out.push(h('p', { class: 'lab acc', text: 'In a sentence' }), h('div', { class: 'exl' }, h('span', { class: 'it', lang: 'it', text: x[0] }), Speech.ready(x[0]) ? hear(x[0]) : null), h('p', { class: 'meta', text: x[1] }));
  }
  return out;
}
const perLine = (txt, f) => txt.map(([it, en]) => { const d = h('details', { class: 'fold' }, h('summary', { lang: 'it', text: it })); d.addEventListener('toggle', () => { if (d.open && d.children.length === 1) d.append(...[en ? h('p', { class: 'meta', text: en }) : null, f(it)].filter(Boolean)); }); return d; });
const asked = s => s.it && s.rule && s.it.kind !== 'understand' && s.it.lang !== 'en-GB' ? Why.asked(s.rule.t, s.it) : null;
function grammarOf(s, txt) {
  const A = asked(s), out = [], ans = s.it ? Explain.tokens(s.it.answers[0]).map(QE.norm) : [];
  if (txt.length > 2) return perLine(txt, it => wordRows(Explain.parse(it), r => r.gr ? Why.show(r.gr) : ''));
  txt.forEach(([it]) => {
    const rows = Explain.parse(it, A); if (txt.length > 1) out.push(h('p', { class: 'it', lang: 'it', text: it }));
    out.push(wordRows(rows, r => r.gr ? Why.show(r.gr.replace(/^([[{]?)([a-z])/, (m, a, b) => a + (a === '{' ? b : b.toUpperCase()))) : ''));
    const main = txt.length === 1 && s.it && rows.find(r => r.k === 'v' && ans.includes(QE.norm(r.it.split(' ').pop()))), t = main && Explain.table(main);
    if (t) out.push(h('p', { class: 'lab acc', text: t.title }), h('ol', { class: 'six' }, t.forms.map((f, i) => h('li', { class: i === t.at ? 'on' : null }, h('span', { text: ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'][i] }), h('b', { lang: 'it', text: f })))));
  });
  return out;
}

/* Mark the words of an attempt that are not in the closest accepted answer. */
function compare(given, answers) {
  const A = clean(given).split(' ');
  let best = null;
  answers.forEach(a => {
    const B = clean(a).split(' '), L = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
    for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const score = L[0][0] / Math.max(A.length, B.length);
    if (!best || score > best.score) {
      const good = []; let i = 0, j = 0;
      while (i < A.length && j < B.length) { if (A[i] === B[j]) { good[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
      best = { score, good, a };
    }
  });
  const out = h('span', { class: 'it', lang: 'it' });
  A.forEach((w, i) => out.append(best.good[i] ? w : h('span', { class: 'off', text: w }), ' '));
  return { node: out, best: best.a };
}

/* ---------- say it: record yourself and compare. Nothing is kept or sent anywhere. ---------- */
const Mic = (function () {
  let rec = null, stream = null;
  const can = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const free = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; rec = null; };
  async function start(onDone) {
    Speech.stop(); stop(); const mine = await navigator.mediaDevices.getUserMedia({ audio: true }); stream = mine;
    const bits = [], r = new MediaRecorder(mine); rec = r;
    r.ondataavailable = e => { if (e.data.size) bits.push(e.data); };
    r.onstop = () => { clearTimeout(t); mine.getTracks().forEach(x => x.stop()); if (rec === r) { rec = null; stream = null; } onDone(new Blob(bits, { type: r.mimeType || 'audio/mp4' })); };
    const t = setTimeout(() => { if (r.state === 'recording') r.stop(); }, 20000);
    r.start();
  }
  function stop() { if (rec && rec.state === 'recording') rec.stop(); else free(); }
  return { can, start, stop };
})();
function sayIt(text, v) {
  let mine = null, on = false, busy = false;
  const note = h('p', { class: 'meta', role: 'status' }), row = h('div', { class: 'acts' });
  const both = async () => { Speech.stop(); await Speech.say(text, { v }); if (!row.isConnected || on || !mine) return; await new Promise(r => setTimeout(r, 300)); if (row.isConnected && !on) Speech.sound(mine); };
  const recB = btn('Record yourself', async () => {
    if (busy) return; if (on) { Mic.stop(); return; }
    busy = true;
    try { await Mic.start(b => { on = false; recB.textContent = 'Record again'; recB.classList.remove('live'); if (!row.isConnected) return; if (b.size < 200) { note.textContent = 'Nothing was recorded. Try again.'; return; } mine = b; note.textContent = 'Listen to the model, then to yourself.'; if (!row.contains(cmpB)) row.append(cmpB, meB); both(); }); if (!row.isConnected) { Mic.stop(); return; } on = true; recB.textContent = 'Stop'; recB.classList.add('live'); note.textContent = 'Recording. Say it, then press Stop.'; }
    catch (e) { note.textContent = e && e.name === 'NotAllowedError' ? 'The microphone is not allowed. You can allow it in the settings of your browser or phone.' : 'The microphone could not be used.'; }
    finally { busy = false; }
  }, 'ghost'), cmpB = btn('Compare', both, 'ghost'), meB = btn('Only me', () => Speech.sound(mine), 'ghost');
  row.append(recB);
  return h('div', { class: 'sayit' }, row, note);
}
/* A sentence to repeat: hear it, say it, compare. */
function speakScreen(part, text, en, v) {
  return { part, view: () => { setTimeout(() => auto(text, { v }), 200); return [h('p', { class: 'lab acc', text: 'Say it' }), h('div', { class: 'exl say' }, marked(text), hear(text, v)), h('p', { class: 'meta', text: en }), h('p', { text: 'Listen, say it with the same rhythm, then compare the two.' }), Mic.can() ? sayIt(text, v) : h('p', { class: 'meta', text: 'This browser cannot record, so say it aloud and listen again.' })]; }, next: 'Continue' };
}

/* ---------- dictation: d:<topic>:m<n> a model sentence, d:<topic>:r<n> a line of its text, d:@<situation>:<n> a line of a conversation ---------- */
function dictLine(key) {
  const [, t, n] = key.split(':'); let l = null;
  if (t[0] === '@') { const s = SITUATIONS.find(x => x.id === t.slice(1)), x = s && s.lines[+n]; if (x) l = { text: x[1], en: x[2], v: Speech.voiceOf(x[0]) }; }
  else if (STEPS[t]) { const T = QE.topic(t), x = n[0] === 'm' ? T.models[+n.slice(1)] : T.reading.lines[+n.slice(1)]; if (x) l = n[0] === 'm' ? { text: x[0], en: x[1] } : { text: x[1], en: x[2], v: Speech.voiceOf(x[0], t) }; }
  if (l) l.text = Speech.plain(l.text); return l;
}
/* Everything met so far that can be dictated, newest topics first. */
function dictKeys() {
  const out = [];
  TOPIC_ORDER.filter(t => STEPS[t].some(s => stepState(t + '.' + s.k).n)).reverse().forEach(t => { QE.topic(t).models.forEach((_, i) => out.push('d:' + t + ':m' + i)); if (S().read[t]) QE.topic(t).reading.lines.forEach((_, i) => out.push('d:' + t + ':r' + i)); });
  SITUATIONS.filter(s => (S().sits[s.id] || {}).listen).reverse().forEach(s => s.lines.forEach((_, i) => out.push('d:@' + s.id + ':' + i)));
  return out.filter(k => { const l = dictLine(k), n = l.text.split(' ').length; return n >= 3 && n <= 14 && !/\d/.test(l.text) && Speech.ready(l.text); });
}
function dictQ(key, part) { const l = dictLine(key), c = Store.card(key); if (!l) return null; const q = { dictation: true, ear: true, part: part || 'Dictation', l, how: c && c.b > 0 ? '' : 'tiles' }; q.after = ok => Store.grade(key, ok, q.helped); return q; }
/* New sentences: half from the latest topic, half from anything earlier. */
function newDicts(n) {
  const free = dictKeys().filter(k => !Store.card(k)), t = free[0] && free[0].split(':')[1], a = sample(free.filter(k => k.split(':')[1] === t), Math.ceil(n / 2)), b = sample(free.filter(k => !a.includes(k)), n - a.length);
  return a.concat(b).map(k => dictQ(k));
}

/* ---------- quick questions (js/quick.js) ---------- */
const quickWords = () => vocab().ENTRIES.filter(e => Store.card(e.key));   // only words that have been met
const quickKind = id => Quick.KINDS.find(k => k.id === id);
/* What has been taught: a mixed round asks nothing else. */
const quickTaught = k => { const x = Quick.step(k); return !x || !!(stepState(x).seen || stepState(x).done); };
function quickQ(key) {
  const q = Quick.make(key); if (!q) return null;
  return { it: q.it, rule: q.rule, part: 'Quick questions', from: quickKind(Quick.kindOf(key)).t, after: ok => Store.grade(key, ok), below: q.eg ? () => h('p', { class: 'meta eg' }, 'As in ', h('i', { lang: 'it', text: q.eg[0] }), ', ' + q.eg[1] + '.') : null };
}
/* Ten keys. First what is due, then what is new, then the least well known; from every kind in turn, and no word or sound twice while there are others. */
function quickKeys(kind, n) {
  const w = quickWords(), t = Store.today(), out = [], used = new Set(), what = k => k.split(':')[2];
  const rank = k => { const c = Store.card(k); return !c ? 1 : c.due <= t ? 0 : 2 + c.b; };
  const pools = (kind ? [kind] : Quick.KINDS.map(k => k.id)).map(id => shuffle(Quick.keys(id, w).filter(k => kind || quickTaught(k))).sort((a, b) => rank(a) - rank(b))).filter(p => p.length);
  for (const fussy of [true, false]) while (out.length < n && pools.some(p => p.length)) {
    let got = false; pools.forEach(p => { if (out.length >= n) return; const i = p.findIndex(k => !fussy || !used.has(what(k))); if (i < 0) return; const k = p.splice(i, 1)[0]; got = true; used.add(what(k)); out.push(k); }); if (!got) break;
  }
  return kind ? shuffle(out) : out;
}
const quickMissed = () => Store.keys('q:').filter(k => Store.card(k).b === 0 && Quick.make(k));
const quickRun = ks => run(ks.map(quickQ).filter(Boolean), { end: summary });

/* ---------- reviews ---------- */
function reviewQ(key) {
  const p = key.split(':'), c = Store.card(key);
  if (p[0] === 'v') { const e = vocab().by[key]; return e ? [Object.assign(wordQ(e, c.b), { part: 'Review' })] : []; }
  if (p[0] === 'e') { const q = TOPICS[p[1]] && grammarQ(p[1], p.slice(2).join(':'), c.b > 0, null, 'Review'); return q ? [q] : []; }
  if (p[0] === 'w') { const q = TOPICS[p[1]] && writeQ(p[1], +p[2]); return q ? [Object.assign(q, { part: 'Review' })] : []; }
  if (p[0] === 'p') { const q = phraseQ(p[1], +p[2]); return q ? [Object.assign(q, { part: 'Review' })] : []; }
  if (p[0] === 'd') { const l = dictLine(key), q = l && Speech.ready(l.text) && dictQ(key, 'Review'); return q ? [q] : []; }
  if (p[0] === 'c') { const q = compScreen(key, 'Review'); return q ? [q] : []; }
  if (p[0] === 'q') { const q = quickQ(key); return q ? [q] : []; }
  if (p[0] === 'g' && STEP_ORDER.includes(p[1])) {
    const t = p[1].split('.')[0], write = c.b > 1, typed = stepIds(p[1], 2, c.b >= 4), ids = typed.length ? typed : stepChoiceIds(p[1], 2); let left = ids.length, good = 0;   // a few steps have only questions to choose from at first
    const qs = ids.map(q => grammarQ(t, q, write && !!typed.length, ok => { left--; if (ok) good++; if (!left) Store.grade(key, good === ids.length || (good > 0 && c.b < 3)); }, 'Review')).filter(Boolean).map(q => withRule(q, p[1]));
    return qs;
  }
  return [];
}

/* ---------- today's session ---------- */
const SIZE = { 10: { rev: 10, gram: 8, words: 4, dict: 2, write: 1 }, 15: { rev: 16, gram: 10, words: 6, dict: 3, write: 2 }, 20: { rev: 24, gram: 13, words: 8, dict: 4, write: 3 } };
const size = () => SIZE[S().set.len] || SIZE[15];
const sitState = id => S().sits[id] || (S().sits[id] = { listen: '', phrases: 0, role: '', close: '' });
const sitDone = s => { const st = S().sits[s.id] || {}; return !!(st.listen && st.phrases >= s.phrases.length && st.role && st.close); };
const storyState = id => S().sits['st-' + id] || {}, storyDone = s => { const st = storyState(s.id); return !!(st.listen && st.close); };
function nextTalk() {
  const n = talkNext(); if (!silent() || n.stage !== 'listen') return n;   // otherwise the first part of a conversation that needs no listening
  for (const s of SITUATIONS) { const st = S().sits[s.id] || {}, stage = (st.phrases || 0) < s.phrases.length ? 'phrases' : !st.role ? 'role' : !st.close ? 'close' : ''; if (stage) return { sit: s, stage, title: s.title + ': ' + STAGE[stage].toLowerCase() }; }
  return { sit: SITUATIONS[0], stage: 'role', title: SITUATIONS[0].title + ': play your part again' };
}
function talkNext() {
  const key = nextStep(), t = key && key.split('.')[0];
  if (t && key === t + '.' + STEPS[t][STEPS[t].length - 1].k && stepState(key).seen && !S().read[t]) return { read: t, title: 'A short text: ' + topicTitle(t).toLowerCase() };
  const s = SITUATIONS.find(x => !sitDone(x)), y = STORIES.find(x => !storyDone(x)), met = SITUATIONS.filter(sitDone).length;
  if (y && (!s || 2 * STORIES.filter(storyDone).length < met - 1 || (storyState(y.id).listen && !storyState(y.id).close))) { const stage = storyState(y.id).listen ? 'close' : 'listen'; return { story: y, stage, title: y.title + ': ' + STAGE[stage].toLowerCase() }; }   // one longer text after every two conversations
  if (s) { const st = S().sits[s.id] || {}; const stage = !st.listen ? 'listen' : (st.phrases || 0) < s.phrases.length ? 'phrases' : !st.role ? 'role' : 'close'; return { sit: s, stage, title: s.title + ': ' + STAGE[stage].toLowerCase() }; }
  const r = SITUATIONS.slice().sort((a, b) => sitState(a.id).role < sitState(b.id).role ? -1 : 1)[0];
  return { sit: r, stage: 'role', title: r.title + ': play your part again' };
}
const STAGE = { listen: 'Listen', phrases: 'Useful phrases', role: 'Play your part', close: 'Look closer' };
const PARTS = [['review', 'Review'], ['words', 'Words'], ['grammar', 'Grammar'], ['talk', 'Conversation'], ['dict', 'Dictation'], ['write', 'Your own sentences']];

/* Pace: what is waiting decides how much is new. 0 an ordinary day; 1 half the new words and no dictation or sentences; 2 reviews and a conversation only. */
const PACE = [{ rev: 1, words: 1, rest: [] }, { rev: 1.5, words: .5, rest: ['dict', 'write'] }, { rev: 2.25, words: 0, rest: ['grammar', 'words', 'dict', 'write'] }];
const pace = () => { const n = dueNow().length / size().rev; return n > 2.5 ? 2 : n > 1.25 ? 1 : 0; };
function build(parts) {
  const pc = PACE[parts.includes('review') ? pace() : 0], z = Object.assign({}, size()), out = []; z.rev = Math.round(z.rev * pc.rev); z.words = Math.max(2, Math.round(z.words * pc.words));
  const news = parts.includes('words') ? newWords(z.words) : []; today1 = new Set(news.map(e => e.key));   // the new words come before the grammar that uses them
  const end = p => { const last = out[out.length - 1]; if (last && last.pid === undefined) last.pid = p; };
  const add = (p, list) => { list = list.filter(Boolean); if (!list.length) { Store.day().parts[p] = 1; return; } out.push(...list); end(p); };
  parts.forEach(p => {
    if (p === 'review') { const qs = []; for (const k of dueNow()) { if (qs.length >= z.rev) break; qs.push(...reviewQ(k)); } add(p, shuffle(qs)); }
    if (p === 'grammar') {
      const key = nextStep(); if (!key) { add(p, sample(STEP_ORDER, 5).flatMap(k => stepQs(k, 2))); return; }
      const st = stepState(key);
      add(p, st.seen ? recallQs(key, z.gram) : lessonAnd(key, z.gram));
    }
    if (p === 'words') add(p, wordScreens(news));
    if (p === 'talk') { const n = nextTalk(); add(p, n.read ? readScreens(n.read) : n.story ? storyScreens(n.story, n.stage) : sitScreens(n.sit, n.stage)); }
    if (p === 'dict' && !silent()) add(p, [{ part: 'Dictation', ear: true, later: () => newDicts(z.dict) }]);   // chosen when it is reached, so today's lesson counts
    if (p === 'write') {
      const key = nextStep() || sample(STEP_ORDER, 1)[0], topics = TOPIC_ORDER.slice(0, TOPIC_ORDER.indexOf(key.split('.')[0]) + 1).reverse(), qs = [];
      for (const t of topics) for (let n = 0; n < QE.topic(t).writing.length && qs.length < z.write; n++) if (!Store.card('w:' + t + ':' + n)) qs.push([t, n]);
      add(p, qs.flatMap(([t, n]) => writeNew(t, n)));
    }
  });
  today1 = new Set(); return out;
}
/* Coming back to a step: nothing to read first. One question on the rule itself (RULE_QS) and others that use it, answered from memory.
   If any was missed, a page puts the right answers beside the rule; if none was, practice goes straight on. */
function recallQs(key, n) {
  const [t] = key.split('.'), from = 'What do you remember? ' + stepName(key), missed = [], u = sample(RULE_QS[key] || [], 1).map(i => withRule(grammarQ(t, 'u:' + i, false, ok => noteStep(key, ok)), key)).filter(Boolean);
  const qs = stepQs(key, n - u.length), easy = (stepState(key).n || 0) < 24, first = u.concat(qs.filter(q => !!q.type !== easy), qs.filter(q => !!q.type === easy)).slice(0, 3), rest = qs.filter(q => !first.includes(q));
  first.forEach(q => { const count = q.after; q.from = from; q.after = ok => { count(ok); if (ok === false) missed.push(q.it); }; });
  return [...first, { part: 'Grammar', later: () => missed.length ? [recap(key, missed, first.length)] : [] }, ...rest];
}
function recap(key, missed, n) {
  const [t] = key.split('.');
  const row = it => {
    const a = h('b', { lang: it.lang || 'it', text: it.answers[0] }), p = it.prompt.split('___');
    const line = it.say && it.say.includes(' ') ? h('div', { class: 'exl' }, marked(it.say), hear(it.say)) : p.length === 2 ? h('div', {}, p[0], a, p[1]) : h('div', {}, it.prompt, ' ', a);
    return h('li', { class: 'ex' }, line, it.gloss ? h('span', { class: 'meta', text: it.gloss }) : null, it.explain ? h('span', { class: 'why' }, Lesson.note(it.explain)) : null);
  };
  return { part: 'Grammar', view: () => [h('p', { class: 'lab acc', text: topicTitle(t) }), h('h2', { text: stepName(key) }), h('p', { text: 'You remembered ' + (n - missed.length) + ' of ' + n + '. ' + (missed.length > 1 ? 'These are' : 'This is') + ' worth another look before you practise.' }),
    h('ul', { class: 'plainlist' }, missed.map(row)), h('h3', { text: 'The rule, step by step' }), ...stepwise({ rule: { t, k: key }, it: missed[0] }).slice(1)], next: 'Practise' };
}
/* A new word is met before it is asked: its sound, its meaning and a sentence, one word at a time (content/examples.js). After every three or four
   come their meanings, from four choices, and at the end the word is chosen for its meaning. Typing it comes in the reviews. That is only a first meeting, so the word is seen again tomorrow:
   it counts as known once reviews on later days have gone well. */
const KIND = { m: 'Masculine noun', f: 'Feminine noun', mpl: 'Masculine noun, plural', fpl: 'Feminine noun, plural', v: 'Verb', a: 'Adjective', d: 'Adverb' };
const meet = e => ({ part: 'New words', view: () => {
  const v = vocab(), x = EXAMPLES[e.it], say = v.sayText(e), en = e.en.join(', '), all = v.makeItem('ie:' + e.i).explain, note = /noun|adjective/.test(v.pos(e)) ? all.slice(all.indexOf(en + '.') + en.length + 1).trim() : ''; auto(say);
  return [h('p', { class: 'lab acc', text: 'A new word' }), h('div', { class: 'exl meet' }, h('h2', { lang: 'it', text: v.display(e) }), hear(say)), h('p', { class: 'meetmean', text: en }), KIND[e.code] ? h('p', { class: 'meta', text: KIND[e.code] + (note ? '. ' + note : '') }) : null,
    h('div', { class: 'meetex' }, h('p', { class: 'lab', text: 'In a sentence' }), h('div', { class: 'exl' }, marked(x.it), hear(x.it)), h('p', { class: 'meta', text: x.en }))];
} });
function wordScreens(list) {
  const out = [], size = Math.ceil(list.length / Math.ceil(list.length / 4)), part = 'New words';
  for (let i = 0; i < list.length; i += size) {
    const some = list.slice(i, i + size), missed = [], cards = some.map(meet), ask = e => Object.assign(wordQ(e, 0), { part, met: true, noRetry: true, full: e.en.join(', ') });
    cards[cards.length - 1].next = 'Now from memory';
    out.push(...cards, ...shuffle(some).map(e => Object.assign(ask(e), { after: ok => { Store.grade(e.key, ok); if (!ok) missed.push(e); } })), { part, later: () => missed.map(e => Object.assign(ask(e), { again: true })) });
  }
  return out.concat(shuffle(list).map(e => Object.assign(wordQ(e, 1), { part, after: ok => { if (!ok) Store.setCard(e.key, 0, 1); } })));
}

/* ---------- conversations and readings ---------- */
function dialogue(lines, o) {
  const v = o.voice || (l => Speech.voiceOf(l[0], o.topic));
  const box = h('div', { class: 'dlg' + (o.hideIt ? ' noit' : '') + (o.showEn ? ' en' : '') });
  const rows = lines.map(l => h('div', { class: 'line' + (l[0] === 'Tu' ? ' me' : '') }, l[0] ? h('span', { class: 'who', text: l[0] }) : null, h('div', { class: 'exl' }, marked(l[1]), hear(l[1], v(l))), h('span', { class: 'meta', text: l[2] })));
  box.append(...rows);
  const playB = btn('Play it all', () => {
    if (playB.dataset.on) { Speech.stop(); mark(-1); return; }
    if (!Speech.ready(lines[0][1])) { toast(NOVOICE); return; }
    playB.dataset.on = '1'; playB.textContent = 'Stop';
    Speech.play(lines.map(l => ({ text: l[1], v: v(l) })), mark);
  });
  function mark(i) { rows.forEach((r, n) => r.classList.toggle('now', n === i)); if (i < 0) { delete playB.dataset.on; playB.textContent = 'Play it all'; } }
  const tog = (label, cls, on) => { const b = h('button', { type: 'button', class: 'chip soft', 'aria-pressed': String(on), onclick: () => { const v = box.classList.toggle(cls); b.setAttribute('aria-pressed', String(cls === 'noit' ? !v : v)); } }, label); return b; };
  return [h('div', { class: 'acts' }, playB, o.hideIt ? tog('Show the Italian', 'noit', false) : null, tog('Show the English', 'en', !!o.showEn)), box];
}
const compQ = (part, r) => ({ part, it: { prompt: r[0], answers: [r[1]], choices: [r[1]].concat(r[2]), explain: r[3], lang: 'en-GB' }, after: () => {}, noRetry: true });
function readScreens(t) {
  const r = QE.topic(t).reading, title = r.title.replace(/^Read it: /, '');
  return [...needed(r.lines), { part: 'Conversation', view: () => [h('p', { class: 'lab acc', text: topicTitle(t) }), h('h2', { text: title[0].toUpperCase() + title.slice(1) }), h('p', { text: 'Follow the Italian before you look at the English. Click any word for its meaning and its grammar.' }), ...dialogue(r.lines, { topic: t })], next: 'Questions' },
    ...r.questions.map((q, i) => { const x = compQ('Conversation', q); if (i === r.questions.length - 1) x.after = () => { S().read[t] = Store.today(); }; return x; })];
}
/* Comprehension (js/comp.js). The part that holds the answer can be heard again; with the text open it is shown. A missed question comes back in reviews. */
function playB(label, p, from, to) {
  const b = btn(label, () => { if (b.dataset.on) return Speech.stop(), rest(); if (!Speech.ready(p.lines[from][1])) return toast(NOVOICE); document.querySelectorAll('#session [data-on]').forEach(x => x.reset && x.reset()); b.dataset.on = '1'; b.textContent = 'Stop'; const me = b.turn = {}; Speech.play(p.lines.slice(from, to + 1).map(l => ({ text: l[1], v: p.voice(l) })), i => { if (i < 0 && b.turn === me) rest(); }); }, 'ghost');
  const rest = b.reset = () => { delete b.dataset.on; b.textContent = label; }; return b;
}
const lineBox = (p, from, to, en) => h('div', { class: 'dlg' + (en ? ' en' : '') }, p.lines.slice(from, to + 1).map(l => h('div', { class: 'line' + (l[0] === 'Tu' ? ' me' : '') }, l[0] ? h('span', { class: 'who', text: l[0] }) : null, h('div', { class: 'exl' }, marked(l[1]), hear(l[1], p.voice(l))), h('span', { class: 'meta', text: l[2] }))));
function compScreen(key, part) {
  const q = Comp.question(key); if (!q) return null; const [a, b] = q.at, n = q.p.lines.length, whole = b - a > 4;
  const above = () => q.close ? [whole ? h('details', { class: 'fold' }, h('summary', { text: 'The text' }), lineBox(q.p, a, b)) : lineBox(q.p, a, b)]
    : [h('p', { class: 'meta', text: q.p.title }), h('div', { class: 'acts' }, playB('Hear it all', q.p, 0, n - 1), b - a < n - 1 ? playB('Hear this part', q.p, a, b) : null), q.kind === 'tf' ? h('p', { class: 'lab', text: 'True, false or not mentioned?' }) : null].filter(Boolean);
  const below = () => whole ? null : q.close ? h('details', { class: 'tiny' }, h('summary', { text: 'The lines in English' }), h('p', { class: 'meta', text: q.p.lines.slice(a, b + 1).map(l => l[2]).join(' ') })) : lineBox(q.p, a, b, true);
  const s = { q, part, above, below, noRetry: true, after: ok => Store.mistake(key, ok) }; if (q.topic) s.rule = { t: q.topic }; if (!q.close) s.ear = true;
  if (q.choices) s.it = { prompt: q.prompt, answers: q.ans, choices: q.choices, fixed: q.fixed, explain: q.note, lang: q.lang, plang: q.itq ? 'it' : null }; else s.open = q;
  if (q.gap && !Store.card(key)) { const l = Speech.plain(q.p.lines[a][1]), row = Explain.parse(l).find(r => norm(r.it) === norm(q.ans[0])), wrong = row ? Explain.others(row, met).filter(w => !q.ans.map(norm).includes(norm(w))).slice(0, 3) : []; if (wrong.length === 3) { delete s.open; s.missing = true; s.it = { prompt: q.gap, answers: q.ans, choices: [q.ans[0]].concat(wrong), explain: q.note }; } }   // chosen the first time, typed when it comes back
  return s;
}
const compScreens = (id, close, part, done) => { const qs = Comp.keys(id, close).map(k => compScreen(k, part)), last = qs[qs.length - 1], was = last.after; last.after = ok => { was(ok); done(); }; return qs; };
function storyScreens(s, stage) {
  const head = sub => [h('p', { class: 'lab acc', text: s.title }), h('h2', { text: sub })], st = sitState('st-' + s.id), p = 'Conversation', o = { voice: l => l[0] ? Speech.voiceOf(l[0]) : s.v }, look = { part: p, ear: stage === 'listen', view: () => [...head('Read it through'), ...dialogue(s.lines, Object.assign({ showEn: true }, o)), h('h3', { text: 'Worth noticing' }), h('ul', { class: 'notice' }, s.notice.map(n => html('li', '', n)))], next: 'Done' };
  if (stage === 'listen') return [...needed(s.lines, true), { part: p, ear: true, view: () => [...head(s.it), h('p', { text: s.goal + ' Listen first without the text, as many times as you like.' }), ...dialogue(s.lines, Object.assign({ hideIt: true }, o))], next: 'Questions' }, ...compScreens(s.id, false, p, () => { st.listen = Store.today(); }), look];
  return [{ part: p, view: () => [...head('Look closer'), h('p', { text: 'Read the text again. The next questions show the lines that they are about. Click any word for its meaning and its grammar.' }), ...dialogue(s.lines, o)], next: 'Questions' }, ...compScreens(s.id, true, p, () => { st.close = Store.today(); })];
}
function sitScreens(s, stage) {
  if (stage === 'close') return [{ part: 'Conversation', view: () => [h('p', { class: 'lab acc', text: s.title }), h('h2', { text: 'Look closer' }), h('p', { text: 'Read the conversation again. The next questions show the lines that they are about.' }), ...dialogue(s.lines, {})], next: 'Questions' }, ...compScreens(s.id, true, 'Conversation', () => { sitState(s.id).close = Store.today(); })];
  const head = sub => [h('p', { class: 'lab acc', text: s.title }), h('h2', { text: sub })];
  if (stage === 'listen') return [...needed(s.lines, true),
    { part: 'Conversation', ear: true, view: () => [...head(s.it), h('p', { text: s.goal + ' Listen first without the text, as many times as you like.' }), ...dialogue(s.lines, { hideIt: true })], next: 'Questions' },
    ...compScreens(s.id, false, 'Conversation', () => { sitState(s.id).listen = Store.today(); }),
    { part: 'Conversation', ear: true, view: () => [...head('Read it through'), ...dialogue(s.lines, { showEn: true }), h('h3', { text: 'Worth noticing' }), h('ul', { class: 'notice' }, s.notice.map(n => html('li', '', n)))], next: 'Done' }];
  if (stage === 'phrases') {
    const from = sitState(s.id).phrases >= s.phrases.length ? 0 : sitState(s.id).phrases, idx = s.phrases.map((_, i) => i).slice(from, from + 5);
    const pair = i => [Speech.plain(s.phrases[i][0]), s.phrases[i][1]], pool = s.phrases.map((_, i) => pair(i)), key = i => 'p:' + s.id + ':' + i;
    const mean = shuffle(idx).map(i => ({ part: 'Conversation', it: Object.assign(Ladder.choose(pair(i), pool, true), { explain: s.phrases[i][3] }), after: () => {} })), gaps = shuffle(idx).map(i => phraseQ(s.id, i, 0));
    const build = shuffle(idx.filter(i => pair(i)[0].split(' ').length > 2)).slice(0, 3).map(i => { const q = phraseQ(s.id, i, 1); q.after = ok => { if (!ok) Store.setCard(key(i), 0, 1); }; return q; }), qs = gaps.concat(build), last = qs[qs.length - 1], prev = last.after;
    last.after = ok => { prev(ok); sitState(s.id).phrases = Math.max(sitState(s.id).phrases, from + idx.length); };
    return [{ part: 'Conversation', view: () => [...head('Useful phrases'), h('p', { text: 'Read these and say them aloud. Then you will choose their meanings, choose a missing word, and put a few of them together. Typing them comes later, in the reviews.' }), h('ul', { class: 'plainlist' }, idx.map(i => { const p = s.phrases[i]; return h('li', { class: 'ex' }, h('div', { class: 'exl' }, marked(p[0]), hear(p[0])), h('span', { class: 'meta', text: p[1] }), p[3] ? h('span', { class: 'why' }, Lesson.note(p[3])) : null); }))], next: 'What do they mean?' }, ...mean, ...qs];
  }
  const turns = []; let lead = [];
  s.lines.forEach(l => { if (l[0] === 'Tu') { turns.push({ l, lead }); lead = []; } else lead.push(l); });
  const said = [], first = !sitState(s.id).role;
  const qs = turns.map((t, i) => sentence({ part: 'Conversation', cue: true, v: 'g', en: t.l[3], ans: [t.l[1]].concat(t.l[4] || []), lead: t.lead, how: first ? 'tiles' : '', noRetry: true, after: ok => { said.push(ok); if (i === turns.length - 1) sitState(s.id).role = Store.today(); } }));
  return [{ part: 'Conversation', view: () => [...head('Play your part'), h('p', { text: 'You will hear the other speaker, and an English prompt tells you what to say. ' + (first ? 'This first time you are given the words, to put in order.' : 'Speak your answer or type it. Your wording can differ from the model.') })], next: 'Start' }, ...qs,
    { part: 'Conversation', view: () => [...head('The whole conversation'), h('p', { text: 'You got ' + said.filter(Boolean).length + ' of your ' + turns.length + ' turns right.' + (said.includes(null) ? ' ' + said.filter(x => x === null).length + ' said aloud, not checked.' : '') }), ...dialogue(s.lines, {})], next: 'Done' }];
}

/* ---------- session runner ---------- */
let KEYS = {}, asking = false;
const setAsking = x => { asking = x; document.body.classList.toggle('asking', x); };   // a question is open, so its words cannot be looked up yet
document.addEventListener('keydown', ev => {
  if (ev.isComposing || ev.ctrlKey || ev.metaKey || ev.altKey || !document.body.classList.contains('insession') || ev.target.closest && ev.target.closest('#word, #over')) return;
  const inText = ev.target.closest && ev.target.closest('input,textarea,select'), onBtn = ev.target.closest && ev.target.closest('button,a,summary');
  if (ev.key === 'Enter' && !inText && !onBtn && !ev.repeat && KEYS.enter) { ev.preventDefault(); KEYS.enter(); }
  else if (!inText && !ev.repeat && /^[lrn]$/i.test(ev.key)) {
    const k = ev.key.toLowerCase(), seen = q => [...document.querySelectorAll('#session ' + q)].filter(b => b.offsetParent).pop(), b = k === 'l' ? seen('.foot .hear') || seen('.sbody .hear') : k === 'r' ? [...document.querySelectorAll('#session .sayit .acts .btn:first-child')].find(x => x.offsetParent) : null;
    if (k === 'n') document.body.classList.toggle('norule'); else if (b) b.click();
  }
  else if (/^[1-9]$/.test(ev.key) && !inText && KEYS.pick) KEYS.pick(+ev.key - 1);
});
function run(list, o) {
  o = o || {}; let i = 0; const total0 = list.length, tally = { n: 0, ok: 0, missed: [] };
  const root = $('session'), body = h('div', { class: 'sbody' }), rail = h('nav', { class: 'rail', 'aria-label': 'This session' }), side = h('aside', { class: 'rulebox', 'aria-label': 'The rule' }), bar = h('i'), label = h('span', { class: 'lab' });
  root.replaceChildren(h('div', { class: 'shead' }, h('button', { type: 'button', class: 'x', 'aria-label': 'Stop and go back', onclick: () => finish(true) }, '\u00d7'), h('div', { class: 'bar', role: 'progressbar', 'aria-label': 'Progress' }, bar), label), rail, body, side);
  document.body.classList.toggle('plainrun', !!o.quiet);
  $('toast').classList.remove('on'); document.body.classList.add('insession'); root.hidden = false; $('app').hidden = true;
  if (silent() && list.some(s => s.ear)) { setSilent(false); toast('Listening is on again.'); }   // chosen on purpose: a daily session has none while it is off
  /* Leave the listening out from here on. What is left out stays due, and its part of the day is not marked as done. */
  function noListening() {
    flush(); Speech.stop(); setSilent(true);
    const left = list.slice(i), keep = left.filter(s => !s.ear), was = left.find(s => s.ear && s.pid === 'review');
    if (was) { const last = keep.filter(s => s.part === was.part).pop(); if (last) last.pid = 'review'; else Store.day().parts.review = 1; }
    list.splice(i, list.length, ...keep); Store.save();
    if (keep.length) show(); else finish(true);
    toast('No listening until tomorrow. You can turn it on again on Today.');
  }
  const earOff = () => body.querySelector('.acts').append(btn('I cannot listen now', noListening, 'ghost earoff'));   // beside the buttons that play
  function finish(early) {
    flush(); Speech.stop(); Mic.stop(); Words.shut(); Words.close(); setAsking(false); KEYS = {}; Store.save(); document.body.classList.remove('insession'); root.hidden = true; $('app').hidden = false;
    if (o.end) o.end(tally, early); render(); window.scrollTo(0, 0);
  }
  /* On a computer: the parts of the session on the left, the rule on the right. The rule appears once the question has been answered. */
  function drawRail() {
    const groups = []; list.forEach((s, n) => { const g = groups.find(x => x.p === s.part); if (g) g.at.push(n); else groups.push({ p: s.part, at: [n] }); });
    rail.replaceChildren(h('p', { class: 'rt', text: o.quiet ? 'Test' : 'Your session' }), ring(100 * i / Math.max(1, list.length)), h('ol', {}, groups.map(g => { const d = g.at.filter(n => n < i).length, now = g.at.includes(i), fin = d === g.at.length, all = g.at.filter(n => !list[n].later).length; return h('li', { class: fin ? 'fin' : now ? 'on' : '', 'aria-current': now ? 'step' : null }, h('span', { class: 'pip' }), g.p, h('span', { class: 'cnt', text: fin ? 'Done' : now && all > 1 ? (d + 1) + ' of ' + all : '' })); })), btn('Stop for now', () => finish(true), 'ghost'));
  }
  function drawRule(s, shown) {
    side.classList.toggle('empty', !(s.rule && shown));
    if (shown) setAsking(false);
    if (s.rule && shown) side.replaceChildren(h('h2', { text: 'The rule, step by step' }), ...stepwise(s));
    else side.replaceChildren(s.rule ? h('p', { class: 'meta', text: 'The rule appears here once you have answered.' }) : '', h('div', { class: 'pic' }, photo(dayPic())));
    side.scrollTop = 0;
  }
  /* An answer is counted when the next screen is asked for, so that Mark as correct can still change it. */
  let held = null;
  function hold(s, ok) { const b = body.querySelector('.earoff'); if (b) b.remove(); if (o.quiet) return done(s, ok); drawRule(s, true); held = { s, ok: !!ok }; }
  function flush() { const x = held; held = null; if (x) done(x.s, x.ok); }
  /* Under an answer: explain the rule, the sentence or the grammar, and mark as correct. box: the verdict, given when the mark may be changed. */
  function helps(s, box) {
    const txt = texts(s), panel = h('div', { class: 'helpbox', hidden: true }), row = h('div', { class: 'helps', role: 'group', 'aria-label': 'Help with this one' }), bs = []; let on = null;
    const tab = (label, make, cls) => { const b = h('button', { type: 'button', class: 'help' + (cls || ''), 'aria-expanded': 'false', onclick: () => {
      bs.forEach(x => x.setAttribute('aria-expanded', 'false')); if (on === b) { on = null; panel.hidden = true; return; }
      on = b; b.setAttribute('aria-expanded', 'true'); panel.replaceChildren(...make().filter(Boolean)); panel.hidden = false; panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, label); bs.push(b); row.append(b); };
    const found = s.rule || !txt.length ? [] : Explain.rules(txt.map(x => x[0]).join(' '));
    if (s.rule || found.length) tab('Step by step', () => stepwise(s, s.rule ? null : found), s.rule ? ' narrow' : '');
    if (txt.length) { tab('Explain sentence', () => meaningOf(s, txt)); if (txt.some(x => Explain.parse(x[0]).some(r => r.gr))) tab('Explain grammar', () => grammarOf(s, txt)); }
    if (box && !s.again && !s.it?.show) {   // a quick question has nothing to argue about
      const st = box.querySelector('strong'), was = [box.className, st.textContent], b = h('button', { type: 'button', class: 'help markit', onclick: () => { if (!held) return; held.ok = !held.ok; box.className = held.ok ? 'verdict good' : was[0]; st.textContent = held.ok ? 'Marked as correct.' : was[1]; b.textContent = held.ok ? 'Undo' : 'Mark as correct'; } }, 'Mark as correct'); row.append(b);
    }
    return row.childNodes.length ? h('div', { class: 'helpwrap' }, row, panel) : '';
  }
  const keysLine = (s, say) => h('p', { class: 'keys', 'aria-hidden': 'true' }, [['Enter', 'continue'], say && ['L', 'listen'], say && canSay(say) && ['R', 'record'], s.rule && ['N', 'hide or show the rule']].filter(Boolean).map(([k, t]) => h('span', {}, h('kbd', { text: k }), t)));
  function advance() {
    flush(); const s = list[i]; if (s.pid) { const d = Store.day(); d.parts[s.pid] = 1; }
    i++; Store.save(); show();
  }
  function done(s, ok) {
    if (ok === null) { if (s.after && !s.again) s.after(null); Store.save(); return; }   // not tested: neither right nor wrong
    if (!o.quiet) Store.count(ok);
    if (s.after && !s.again) s.after(ok);
    if (!s.again) { tally.n++; if (ok) tally.ok++; else tally.missed.push(s); }
    if (!ok && !s.again && !o.quiet && !s.noRetry) {   // ask once more before this part ends
      let j = i + 1; while (j < list.length && list[j].part === s.part) j++;
      const copy = Object.assign({}, s, { again: true, pid: undefined });
      if (list[j - 1].pid) { copy.pid = list[j - 1].pid; list[j - 1].pid = undefined; }
      list.splice(j, 0, copy);
    }
    Store.save();
  }
  function show() {
    KEYS = {}; Speech.stop(); Mic.stop(); Words.close(); setAsking(false);
    if (i >= list.length) return finish(false);
    let s = list[i];
    if (s.later) { const more = s.later(); if (more.length) { if (s.pid) more[more.length - 1].pid = s.pid; list.splice(i, 1, ...more); return show(); } return advance(); }
    bar.style.width = Math.round(100 * i / list.length) + '%'; label.textContent = s.part + (s.again ? ', again' : '');
    body.replaceChildren(); window.scrollTo(0, 0); drawRail(); drawRule(s, false);
    if (s.view) {
      const next = () => { if (s.after) s.after(); advance(); };
      body.append(...s.view(next).filter(Boolean));
      if (!s.bare) { const b = btn(s.next || 'Continue', next); body.append(h('div', { class: 'acts foot' }, b)); KEYS.enter = next; }
      if (s.ear) earOff();
      return;
    }
    setAsking(true);
    if (s.dictation) askDictation(s); else if (s.sentence) askSentence(s); else if (s.open) askOpen(s); else ask(s);
    if (s.ear) earOff();
  }
  const accents = inp => h('div', { class: 'accents', 'aria-label': 'Accented letters' }, ['à', 'è', 'é', 'ì', 'ò', 'ù', 'È', "'"].map(c => h('button', { type: 'button', tabindex: '-1', 'aria-label': 'Insert ' + c, onmousedown: e => e.preventDefault(), onclick: () => { const a = inp.selectionStart, b = inp.selectionEnd; inp.setRangeText(c, a, b, 'end'); inp.focus(); } }, c)));
  const field = lab => h('input', { class: 'in', type: 'text', lang: 'it', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': lab });
  const enter = (inp, fn) => inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) fn(); } });

  /* What kind of answer is wanted: one word, several, or a whole sentence. */
  function want(it, choice) {
    const p = it.prompt, n = [...new Set(it.answers.map(a => a.trim().split(/\s+/).length))], many = n.length > 1 || n[0] > 1;
    if (it.kind === 'meaning') return choice ? 'Choose the meaning' : 'Type the meaning in English'; if (it.kind === 'word') return choice ? 'Choose the Italian' : many ? 'Type the Italian, all of it' : 'Type the Italian word';
    if (/[A-Za-z\u00c0-\u017e]_|_[A-Za-z\u00c0-\u017e]/.test(p)) return choice ? 'Choose the missing letters' : 'Type only the missing letters';
    if (/___/.test(p)) return choice ? (many ? 'Choose the missing words' : 'Choose the missing word') : n.length > 1 ? 'Type the missing word or words' : many ? 'Type the ' + (n[0] === 2 ? 'two' : n[0]) + ' missing words' : 'Type the missing word';
    if (it.rich && !/\?$/.test(p) && it.lang !== 'en-GB') return 'Choose the Italian';
    if (choice) return /\?$/.test(p) || it.kind === 'understand' ? '' : 'Choose the right answer'; if (/^Write |^Which |^What /.test(p) || /^(Write|Say) /.test(it.gloss || '')) return '';
    return it.kind === 'sentence' ? 'Type the whole sentence' : n.length > 1 ? 'Type the answer, one word or more' : many ? 'Type ' + (n[0] === 2 ? 'two' : n[0] === 3 ? 'three' : n[0]) + ' words' : 'Type one word';
  }
  const newHere = it => { const l = unmet(it).slice(0, 4); return l.length ? h('p', { class: 'meta newhere' }, l.length > 1 ? 'New words: ' : 'New word: ', ...l.flatMap((e, i) => [i ? '; ' : '', h('i', { lang: 'it', text: vocab().display(e) }), ', ' + e.en.join(', ')])) : ''; };
  function ask(s) {
    const it = s.it, choice = !s.type, fb = h('div', { role: 'status', 'aria-live': 'polite' }), card = h('div', { class: 'q' });
    const useChoice = !!it.choices || (choice && typeof it.opts === 'function');
    if (s.from && !s.again) card.append(h('p', { class: 'lab acc', text: s.from }));
    if (s.above) card.append(...s.above());
    const w = want(it, useChoice); if (w && (!s.above || s.missing)) card.append(h('p', { class: 'lab want', text: w }));
    card.append(h('p', { class: 'prompt', lang: it.plang }, it.rich ? Lesson.rich(it.rich) : it.kind === 'understand' ? Lesson.note(it.prompt, true) : it.prompt), it.show ? h('p', { class: 'show' + (it.showEn ? ' en' : ''), lang: it.showEn ? null : 'it', text: it.show }) : '', it.gloss ? h('p', { class: 'meta', text: it.gloss }) : '', newHere(it));
    let over = false;
    function result(given, ok) {
      over = true; hold(s, ok);
      if (o.quiet) return advance();
      const box = h('div', { class: 'verdict ' + (ok ? 'good' : 'bad') }, h('strong', { text: ok ? 'Right.' : given ? 'Not quite.' : 'The answer is:' }));
      if (!ok) box.append(h('p', {}, it.lang ? h('span', { class: 'it', lang: it.lang, text: s.full || it.answers[0] }) : marked(s.full || it.answers[0], 'it')), Why.show(given && !s.above && (() => { const c = useChoice ? { word: given } : Allow.core(it, given); return c.wrong && Allow.fits(it, c.word) ? '{' + c.word + '} is right, but {' + c.wrong + '} is the wrong person: the question asks for [' + c.who.join(' / ') + '].' : Why.note(s.rule ? s.rule.t : '', it, c.word, !useChoice); })()));
      const nx = btn('Continue', advance);
      fb.replaceChildren(box, it.explain ? h('p', { class: 'explain' }, it.stars ? Lesson.tint(Lesson.rich(it.explain), true) : Lesson.note(it.explain)) : '', s.below && s.below() || '', it.say && canSay(it.say) ? h('div', { class: 'wide' }, sayIt(it.say)) : '', h('div', { class: 'acts foot' }, nx, it.say ? hear(it.say) : null), helps(s, !ok && given ? box : null), keysLine(s, it.say));
      KEYS = { enter: advance }; if (it.say && (ok || s.met)) auto(it.say); nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: 'nearest' });
    }
    if (useChoice) {
      const good = it.answers.map(norm), opts = it.fixed ? it.choices : arrange([...new Set(it.choices || it.opts())]);
      const bs = opts.map(x => h('button', { type: 'button', class: 'opt', lang: it.lang || 'it', onclick: e => {
        if (over) return; const ok = good.includes(norm(x));
        bs.forEach(b => { b.disabled = true; if (!o.quiet && good.includes(norm(b.textContent))) b.classList.add('good'); }); if (!ok && !o.quiet) e.currentTarget.classList.add('bad');
        const dk = card.querySelector('.dk'); if (dk) dk.remove(); result(x, ok); } }, x));
      card.append(h('div', { class: 'opts', role: 'group', 'aria-label': 'Choices' }, bs));
      if (s.met) { const dk = btn('Show me', () => { if (over) return; dk.parentNode.remove(); bs.forEach(b => { b.disabled = true; if (good.includes(norm(b.textContent))) b.classList.add('good'); }); result('', false); }, 'ghost'); card.append(h('div', { class: 'acts dk' }, dk)); }
      KEYS.pick = n => { if (bs[n]) bs[n].click(); };
      body.append(card, fb);
    } else {
      const inp = field('Your answer'), hint = h('p', { class: 'hint', role: 'status' }); let warned = false;
      const check = () => {
        if (over) return; if (!inp.value.trim()) { inp.focus(); return; }
        const j = Allow.fits(it, inp.value) ? { ok: true } : Allow.fits(it, inp.value, Allow.strip) ? { ok: false, accent: true } : { ok: false };
        const art = it.bare && norm(inp.value) === norm(it.bare);
        if (!j.ok && (j.accent || art) && !warned && !o.quiet) { warned = true; hint.textContent = j.accent ? 'Almost. Check the accents.' : 'Right word. Now add the article.'; inp.focus(); return; }
        inp.disabled = true; row.remove(); hint.textContent = ''; result(inp.value.trim(), j.ok || (o.quiet && !!j.accent));
      };
      const row = h('div', { class: 'acts keep' }, btn('Check', check), btn(o.quiet ? 'Skip' : 'Show me', () => { if (over) return; inp.disabled = true; row.remove(); result('', false); }, 'ghost'));
      enter(inp, check); card.append(inp, accents(inp), hint, row); body.append(card, fb); inp.focus();
    }
  }

  const speakB = (inp, hint, go) => btn('Speak your answer', () => { Speech.stop(); go(); inp.value = ''; inp.focus(); hint.textContent = Remind.phone() ? 'Tap the microphone on your keyboard and speak. Choose the Italian keyboard first, so that it listens for Italian.' : 'Start dictation on your computer, with Italian as its language, and speak.'; }, 'ghost');
  /* A comprehension answer that is typed: a missing word, a short answer in Italian, or a form. One second try, then the app marks it. */
  function askOpen(s) {
    const q = s.open, gap = !!q.gap, fb = h('div', { role: 'status', 'aria-live': 'polite' }), card = h('div', { class: 'q' }); let over = false, tried = false, spoken = false;
    card.append(...s.above(), gap ? h('p', { class: 'lab want', text: 'Type the missing word' }) : '', h('p', { class: 'prompt', text: q.prompt, lang: q.itq ? 'it' : null }), gap ? h('p', { class: 'gapline', lang: 'it', text: q.gap }) : '', q.keys ? h('p', { class: 'meta', text: 'Answer in Italian. A few words are enough.' }) : '');
    const inp = gap ? field('The missing word') : h('textarea', { class: 'in', rows: '2', lang: 'it', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Your answer in Italian' }), hint = h('p', { class: 'hint', role: 'status' });
    function end(given, ok) {
      over = true; Speech.stop(); inp.disabled = true; row.remove(); accs.remove(); hint.textContent = ''; hold(s, ok);
      const it = t => marked(t, 'it'), same = clean(given) === clean(q.ans[0]), box = h('div', { class: 'verdict ' + (ok ? 'good' : 'bad') }, h('strong', { text: ok ? 'Right.' : given ? 'Not quite.' : 'The answer is:' }));
      if (!ok && given && !gap && !q.keys) { const c = compare(given, q.ans); box.append(h('p', {}, h('span', { class: 'who', text: 'You' }), c.node), h('p', {}, h('span', { class: 'who', text: 'Answer' }), it(c.best))); }
      else if (!ok || (q.keys && !same)) box.append(h('p', {}, q.keys ? h('span', { class: 'who', text: 'Model answer' }) : null, it(q.ans[0])));
      const others = q.keys ? [] : q.ans.filter(a => clean(a) !== clean(ok ? given : q.ans[0])), nx = btn('Continue', advance);
      fb.replaceChildren(box, !gap && others.length ? h('p', { class: 'meta' }, 'Also right: ', h('span', { lang: 'it', text: others.join(' ') })) : '', h('p', { class: 'explain' }, Lesson.note(q.note)), s.below() || '', h('div', { class: 'acts foot' }, nx), helps(s, !ok && given ? box : null), keysLine(s));
      KEYS = { enter: advance }; nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: 'nearest' });
    }
    function check() {
      if (over) return; const given = inp.value.trim(); if (!given) { inp.focus(); return; }
      const m = gap && Allow.gap(q.gap, q.ans, given) ? 'ok' : Comp.mark(q, given, spoken); if (m === 'ok') return end(given, true);
      if (!tried) { tried = true; hint.textContent = m === 'near' ? 'Almost. Check the accents.' : q.keys ? 'The key point is not there yet. Look again, or check your spelling.' : 'Not yet. Try once more.'; inp.focus(); return; }
      end(given, false);
    }
    const accs = accents(inp), row = h('div', { class: 'acts keep' }, btn('Check', check), gap ? null : speakB(inp, hint, () => { spoken = true; }), btn('Show me', () => { if (!over) end('', false); }, 'ghost'));
    enter(inp, check); card.append(inp, accs, hint, row); body.append(card, fb); inp.focus({ preventScroll: true });
    if (gap) { const l = q.p.lines[q.at[0]]; auto(l[1], { v: q.p.voice(l) }); }
  }
  function askSentence(s) {
    const fb = h('div', { role: 'status', 'aria-live': 'polite' }), card = h('div', { class: 'q' });
    if (s.lead && s.lead.length) { card.append(h('div', { class: 'dlg en free' }, s.lead.map(l => h('div', { class: 'line' }, h('span', { class: 'who', text: l[0] }), h('div', { class: 'exl' }, marked(l[1]), hear(l[1], 's')), h('details', { class: 'tiny' }, h('summary', { text: 'English' }), l[2]))))); if (!silent()) Speech.play(s.lead.map(l => ({ text: l[1], v: 's' })), () => {}); }
    const T = s.how === 'tiles' ? Ladder.tiles(s.ans[0], met) : null, wants = T ? 'Put the words in order' + (T.extra.length ? '. ' + (T.extra.length > 1 ? 'Two do' : 'One does') + ' not belong' : '') : 'the whole of it in Italian';
    card.append(h('p', { class: 'lab want', text: s.cue ? 'Your turn: ' + (T ? wants[0].toLowerCase() + wants.slice(1) : 'say or type ' + wants) : T ? wants : 'Type ' + wants }), h('p', { class: 'prompt', text: s.en }));
    const inp = h('textarea', { class: 'in', rows: '2', lang: 'it', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Your Italian' }), hint = h('p', { class: 'hint', role: 'status' }), tiles = T && Ladder.board(inp, T); let over = false, warned = false, spoken = false, heard = '';
    function settle(ok) { done(s, ok); advance(); }
    function reveal(aloud) {
      if (over) return; over = true;
      let given = inp.value.trim(); const acc = s.ans.map(clean), fit = !aloud && spoken && given ? Heard.fits(given, s.ans) : '';
      if (spoken && given && !fit && !aloud) { given = Heard.words(given)[0]; const first = !heard; heard = given; if (first) { over = false; hint.textContent = 'That does not match yet. If your device misheard you, change it or say it again. If it is what you meant, press Check.'; return; } }
      if (T && given && !warned && !s.ans.map(clean).includes(clean(given)) && clean(given).split(' ').sort().join(' ') === T.words.map(clean).sort().join(' ')) { over = false; warned = true; hint.textContent = 'These are the right words. Try them in another order.'; return; }
      const g = clean(given), ok = !aloud && (acc.includes(g) || !!fit || (!!given && Allow.sentence(given, s.ans))), near = !aloud && !ok && given && acc.some(a => strip(a) === strip(g));
      if (near && !warned) { over = false; warned = true; hint.textContent = 'Almost. Check the accents.'; inp.focus(); return; }
      const w = given && !ok && !near ? Why.sentence(given, s.ans) : null, wrong = near || !!(w && w.sure) || !!(T && given && !ok && T.extra.some(x => (' ' + g + ' ').includes(' ' + clean(x) + ' ')));   // the app marks what it can be sure of
      hint.textContent = ''; inp.disabled = true; row.remove(); accs.remove(); if (tiles) tiles.stop(); if (aloud) inp.remove();
      const box = h('div', { class: 'verdict ' + (ok ? 'good' : wrong ? 'bad' : 'plain') }, h('strong', { text: ok ? (acc.includes(g) ? 'Exactly right.' : 'Right.') : aloud ? 'A model answer:' : wrong ? 'Not quite.' : given ? 'Compare it with a model answer.' : 'A model answer:' }));
      if (given && !ok && !aloud) { const c = compare(given, s.ans); box.append(h('p', {}, h('span', { class: 'who', text: 'You' }), c.node), h('p', {}, h('span', { class: 'who', text: 'Model' }), marked(c.best, 'it')), Why.show(near ? 'The letters are right: check the [accents].' : w.note)); }
      else if (ok && fit && !acc.includes(g)) box.append(h('p', {}, h('span', { class: 'who', text: 'Written' }), h('span', { class: 'it', lang: 'it', text: fit })));
      else if (!ok) box.append(h('p', {}, marked(s.ans[0], 'it')));
      const others = s.ans.filter(a => a !== s.ans[0]);
      fb.replaceChildren(box, others.length ? h('details', { class: 'tiny' }, h('summary', { text: 'Other ways to say it' }), h('ul', {}, others.map(a => h('li', { lang: 'it', text: a })))) : '', s.note ? h('p', { class: 'explain' }, Lesson.note(s.note)) : '');
      auto(s.ans[0], { v: s.v });
      if (Mic.can() && Speech.ready(s.ans[0])) fb.append(sayIt(s.ans[0], s.v));
      let main;
      if (ok) { hold(s, true); main = btn('Continue', advance); fb.append(h('div', { class: 'acts foot' }, main, hear(s.ans[0], s.v))); KEYS = { enter: advance }; }
      else if (wrong || (!given && !aloud)) { hold(s, false); main = btn('Continue', advance); fb.append(h('div', { class: 'acts foot' }, main, hear(s.ans[0], s.v))); KEYS = { enter: advance }; }
      else if (aloud) { main = btn('Continue', () => settle(null)); fb.append(h('p', { class: 'meta', text: 'This one is not counted, because the app did not hear it. ' + (s.cue ? '' : 'You will be asked again another day.') }), h('div', { class: 'acts foot' }, main, hear(s.ans[0], s.v))); KEYS = { enter: () => settle(null) }; }
      else { main = btn('Mark as correct', () => settle(true)); fb.append(h('p', { class: 'meta', text: 'Different wording can still be correct. The app cannot tell with this one, so you decide.' }), h('div', { class: 'acts foot' }, main, btn('Mark as wrong', () => settle(false), 'ghost'), hear(s.ans[0], s.v))); }
      drawRule(s, true); fb.append(helps(s, wrong && given ? box : null) || '', keysLine(s, s.ans[0])); main.focus({ preventScroll: true }); main.scrollIntoView({ block: 'nearest' });
    }
    const accs = accents(inp), row = h('div', { class: 'acts keep' }, btn('Check', () => { if (inp.value.trim()) reveal(false); else inp.focus(); }), T ? null : speakB(inp, hint, () => { spoken = true; heard = ''; }), T ? null : btn('Give me the words', () => { s.how = 'tiles'; s.helped = true; body.replaceChildren(); askSentence(Object.assign(s, { lead: null })); }, 'ghost'), T ? null : btn('I said it aloud', () => { inp.value = ''; reveal(true); }, 'ghost'), btn('Show me', () => { inp.value = ''; reveal(false); }, 'ghost'));
    enter(inp, () => { if (inp.value.trim()) reveal(false); });
    card.append(...(T ? [tiles] : [inp, accs]), hint, row); body.append(card, fb); if (T) KEYS.enter = () => { if (inp.value.trim()) reveal(false); }; else if (!s.lead) inp.focus();
  }
  function askDictation(s) {
    const l = s.l, fb = h('div', { role: 'status', 'aria-live': 'polite' }), card = h('div', { class: 'q' }); let over = false;
    const inp = h('textarea', { class: 'in', rows: '2', lang: 'it', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'What you hear' }), T = s.how === 'tiles' ? Ladder.tiles(l.text, met) : null, tiles = T && Ladder.board(inp, T);
    const listenB = btn('Listen', () => { listen(l.text, l.v); if (!over && !T) inp.focus({ preventScroll: true }); }), slowB = btn('Slowly', () => { listen(l.text, l.v, true); if (!over && !T) inp.focus({ preventScroll: true }); }, 'ghost'); listenB.prepend(I.sound());
    function reveal() {
      if (over) return; over = true; Speech.stop();
      const given = inp.value.trim(), g = clean(given), a = clean(l.text), ok = g === a, near = !ok && given && strip(g) === strip(a);
      inp.disabled = true; row.remove(); accs.remove(); if (tiles) tiles.stop();
      const box = h('div', { class: 'verdict ' + (ok ? 'good' : given ? 'plain' : 'bad') }, h('strong', { text: ok ? 'Exactly right.' : near ? 'Right, apart from the accents.' : given ? 'Not quite.' : 'It was:' }));
      if (given && !ok) box.append(h('p', {}, h('span', { class: 'who', text: 'You' }), compare(given, [l.text]).node));
      box.append(h('p', {}, marked(l.text, 'it')), h('p', { class: 'meta', text: l.en }));
      fb.replaceChildren(box);
      if (Mic.can()) fb.append(sayIt(l.text, l.v));
      hold(s, ok); const main = btn('Continue', advance); fb.append(h('div', { class: 'acts foot' }, main), helps(s, !ok && given ? box : null) || ''); KEYS = { enter: advance };
      main.focus({ preventScroll: true }); main.scrollIntoView({ block: 'nearest' });
    }
    const accs = accents(inp), row = h('div', { class: 'acts keep' }, btn('Check', () => { if (inp.value.trim()) reveal(); else inp.focus(); }), T ? null : btn('Give me the words', () => { s.how = 'tiles'; s.helped = true; body.replaceChildren(); askDictation(s); }, 'ghost'), btn('Show me', () => { inp.value = ''; reveal(); }, 'ghost'));
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat && inp.value.trim()) reveal(); } });
    card.append(h('p', { class: 'lab', text: 'Dictation' }), h('p', { class: 'prompt', text: T ? 'Put together what you hear.' + (T.extra.length ? ' ' + (T.extra.length > 1 ? 'Two words do' : 'One word does') + ' not belong.' : '') : 'Type the whole sentence that you hear.' }), h('div', { class: 'acts' }, listenB, slowB), ...(T ? [tiles] : [inp, accs]), row);
    body.append(card, fb); if (T) KEYS.enter = () => { if (inp.value.trim()) reveal(); }; else inp.focus({ preventScroll: true }); Speech.say(l.text, { v: l.v });
  }
  window.onpagehide = flush;
  if (!list.length) { finish(true); toast('Nothing to practise here just now.'); return; }
  show();
}

/* ---------- placement ---------- */
function placement(stage) {
  const lvl = COURSE[stage - 1], res = {}, qs = [];
  lvl.topics.forEach(t => {
    res[t] = { ok: 0, n: 0 };
    const T = QE.topic(t), steps = shuffle(STEPS[t]), note = ok => { res[t].n++; if (ok) res[t].ok++; };
    const ids = steps.flatMap(s => stepIds(t + '.' + s.k, 2).slice(0, 1)).concat(stepIds(t + '.' + steps[0].k, 4));
    const typed = [...new Set(ids)].slice(0, 3), group = [];
    const u = sample(T.understand, 1)[0]; group.push({ it: T.make(u.id), type: false });
    typed.forEach((q, i) => group.push({ it: T.make(q), type: i > 0 }));
    group.forEach(g => { if (g.it) qs.push(Object.assign(g, { part: 'Stage ' + stage, after: note, topic: t })); });
  });
  run(qs, { quiet: true, end: (tally, early) => {
    if (early) return;
    const passed = lvl.topics.filter(t => res[t].ok >= 3);
    passed.forEach((t, i) => STEPS[t].forEach((s, j) => { const k = t + '.' + s.k; if (stepState(k).done) return; S().steps[k] = { n: stepState(k).n || 0, h: '', done: Store.today(), seen: true }; if (!Store.card('g:' + k)) Store.setCard('g:' + k, 2, 2 + (i * 3 + j * 2) % 13); }));
    S().placed[stage] = Store.today(); Store.day(); Store.save();
    result = { stage, res, passed, missed: tally.missed }; go('placed');
  } });
}
let result = null;

/* ---------- pages ---------- */
const view = () => $('main');
function head(eyebrow, title, back) {
  $('head').className = 'page-head';
  $('head').replaceChildren(back ? h('a', { class: 'back', href: '#/' + back[0] }, '\u2039 ' + back[1]) : h('span', { class: 'eyebrow', text: eyebrow }), h('h1', { text: title }), h('a', { class: 'gear', href: '#/settings', 'aria-label': 'Settings' }, I.gear()));
}
/* A picture with its caption (js/pictures.js): in the corner of a card, or across the top of a page. */
const photo = n => [h('img', { src: 'img/' + n + '.jpg', alt: '', style: 'object-position:' + PICTURES[n].at }), h('span', { class: 'cap', text: PICTURES[n].cap })];
const pic = n => h('div', { class: 'cpic' }, photo(n)), banner = n => h('div', { class: 'banner narrow' }, photo(n));
/* On a computer: the picture card at the top of a page. */
const topCard = (n, ...c) => h('section', { class: 'card csum wide' }, pic(n), h('div', { class: 'ctx' }, ...c)), parts = (n, of) => h('div', { class: 'lrow' }, ring(100 * n / of), h('span', { class: 'meta', text: n + ' of ' + of + ' parts done' }));
const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }, dayPic = () => DAY_PIC[dayNo() % DAY_PIC.length];
const talkPic = id => TALK_PIC[id] || STORY_PIC[id] || COURSE_PIC;
/* The first of these that is not on the page yet. */
const fresh = (n, ...used) => used.includes(n) ? Object.keys(PICTURES).find(x => !used.includes(x)) : n;
const num = t => h('span', { class: 'mono', text: t });
const ring = pc => { const c = 2 * Math.PI * 17, r = Math.round(pc), a = { cx: 21, cy: 21, r: 17, fill: 'none', 'stroke-width': 4 }, el = html('span', 'ring', `<svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="17" fill="none" stroke="var(--rule)" stroke-width="4"/><circle cx="21" cy="21" r="17" fill="none" stroke="var(--acc)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c * r / 100} ${c}" transform="rotate(-90 21 21)" opacity="${r ? 1 : 0}"/></svg><b>${r}%</b>`); return el; };
const steprow = (o) => h('li', { class: 'step' + (o.done ? ' done' : o.cur ? ' cur' : '') }, h('button', { type: 'button', class: 'steprow', onclick: o.go }, h('span', { class: 'dot' }, o.done ? I.tick() : null), h('span', { class: 'stx' }, o.cur ? h('span', { class: 'nowchip' }, I.play(), 'Up next') : null, h('b', { text: o.t }), o.note ? h('span', { class: 'note', text: o.note }) : null, h('span', { class: 'meta' + (o.mono ? ' mono' : ''), text: o.meta }), o.pc != null ? h('span', { class: 'mini' }, h('i', { style: 'width:' + Math.round(o.pc) + '%' })) : null), h('span', { class: 'chev', 'aria-hidden': 'true' }, '\u203a')));

/* The second row of Today on a wide screen: a sentence to take apart, the course, and words or grammar to look up. A phone does not show it. */
const sentenceOfDay = () => {
  const seen = TOPIC_ORDER.filter(t => STEPS[t].some(s => stepState(t + '.' + s.k).done)), l = (seen.length ? seen : TOPIC_ORDER.slice(0, 1)).flatMap(t => QE.topic(t).models.map(m => [m, t])), [m, t] = l[dayNo() * 5 % l.length];
  return h('section', { class: 'card col wide' }, h('p', { class: 'lab acc', text: 'Sentence of the day' }), h('div', { class: 'exl daysay' }, marked(m[0]), hear(m[0])), h('p', { text: m[1] }), m[2] ? h('p', { class: 'meta', text: m[2] }) : null, h('p', { class: 'meta low' }, 'Click any word for its meaning. From ', h('a', { href: '#/learn/' + t, text: topicTitle(t) }), '.'));
};
const courseCard = () => {
  const one = COURSE.length === 1, all = l => l.flatMap(x => STEPS[x].map(s => x + '.' + s.k)), L = one ? COURSE[0].topics.map(x => [topicTitle(x), all([x]), 'learn/' + x]) : COURSE.map(l => [l.t, all(l.topics), 'learn']);
  return h('section', { class: 'card col wide' }, h('p', { class: 'lab acc', text: one ? 'Stage 1: ' + COURSE[0].t : 'Your course' }), h('div', { class: 'rings' }, L.map(([t, ks, to]) => { const n = ks.filter(k => stepState(k).done).length; return h('a', { href: '#/' + to }, ring(100 * n / ks.length), h('span', {}, h('b', { text: t }), h('span', { class: 'meta', text: n + ' of ' + plural(ks.length, 'step') }))); })));
};
/* Only words that are not asked today: seeing them here would give those away. */
const lookAgain = () => {
  const t = Store.today(), E = vocab().ENTRIES.filter(e => { const c = Store.card(e.key); return c && c.due > t && c.b < Store.KNOWN; }).sort((a, b) => Store.card(a.key).b - Store.card(b.key).b || (Store.card(b.key).t || 0) - (Store.card(a.key).t || 0)).slice(0, 8);
  if (E.length > 3) return h('section', { class: 'card col wide' }, h('p', { class: 'lab acc', text: 'Words to look at again' }), h('ul', { class: 'again' }, E.map(e => h('li', {}, marked(e.it), hear(e.it)))), h('p', { class: 'meta low', text: 'Try to remember each one, then click it to check.' }));
  return h('section', { class: 'card col wide' }, h('p', { class: 'lab acc', text: 'Grammar to look up' }), h('div', { class: 'chips' }, TERM_GROUPS.slice(0, 2).flatMap(g => g[1]).slice(0, 12).map(id => h('button', { type: 'button', class: 'chip', onclick: () => go('grammar/' + id) }, TERMS[id].name))), h('p', { class: 'meta low', text: 'What each term means, with examples and forms.' }));
};
/* The name of the app: across the top of the menu, and on the picture of Today on a phone. The same design in both apps. */
const nameplate = cls => h('span', { class: 'brand ' + cls, 'aria-hidden': 'true' }, h('span', { class: 'plate' }, h('b', { text: 'Sì', style: '--n:' + Math.max(3, [...'Sì'].length) }), h('span', { text: 'Italian' })), h('span', { class: 'stripe' }, h('i'), h('i'), h('i')));
const termCard = () => h('section', { class: 'card' }, h('h2', { text: 'Grammar terms' }), h('p', { class: 'meta', text: 'What each word for grammar means, with examples and forms.' }), TERM_GROUPS.map(([t, l]) => [h('h3', { text: t }), h('div', { class: 'chips' }, l.map(id => h('button', { type: 'button', class: 'chip', onclick: () => go('grammar/' + id) }, TERMS[id].name)))]).flat());
const quickCard = () => h('section', { class: 'card' }, h('h2', { text: 'Quick questions' }), h('p', { class: 'meta', text: 'One small fact at a time: the sound of a spelling, the gender of a noun, an article, a plural, a verb ending.' }), h('div', { class: 'acts' }, btn('Open', () => go('quick'), 'ghost')));
/* How well a set of questions is known, 0 to 100: three right answers, on different days, make one known. */
const quickPc = ks => ks.length ? 100 * ks.reduce((a, k) => { const c = Store.card(k); return a + Math.min(Store.KNOWN, c ? c.b : 0); }, 0) / (Store.KNOWN * ks.length) : 0;
const pages = {
  today() {
    const now = new Date(), hr = now.getHours(), pc = pace(), d = S().days[Store.today()] || { n: 0, parts: {} };
    const m = view(), left = PARTS.filter(p => !(silent() && p[0] === 'dict') && !(d.parts || {})[p[0]] && (Object.keys(d.parts || {}).length || !PACE[pc].rest.includes(p[0]))), rested = PARTS.filter(p => (d.parts || {})[p[0]] === 2), started = Object.keys(d.parts || {}).length > 0, all = !left.length;
    const isNew = !Object.keys(S().steps).length && !Object.keys(S().placed).length, dueN = Math.min(Math.round(size().rev * PACE[pc].rev), dueNow().length), key = nextStep(), talk = nextTalk();
    const mins = Math.max(3, Math.round(S().set.len * left.length / (PARTS.length - (started ? rested : PACE[pc].rest).length)));
    const H = $('head'); H.className = 'scene hero';
    H.replaceChildren(h('div', { class: 'day' }, photo(dayPic())), h('div', { class: 'flag', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), h('div', { class: 'sea' }, h('h1', { text: (hr < 13 ? 'Buongiorno' : hr < 18 ? 'Buon pomeriggio' : 'Buonasera') + '.' }),
      h('p', { text: all ? 'Today is done. Anything more is extra.' : (dueN ? plural(dueN, 'review') + ', then ' : started ? 'Still to come: ' : 'Today: ') + (started ? left.filter(p => !dueN || p[0] !== 'review').map(p => p[1].toLowerCase()).join(', ') || 'you are done' : pc === 2 ? 'a conversation' : 'a grammar step, ' + (pc ? 'a few ' : '') + 'new words and a conversation') + '. About ' + mins + ' minutes.' }),
      h('div', { class: 'acts' }, h('button', { type: 'button', class: 'btn go', onclick: startDay }, all ? 'A little more' : started ? 'Carry on' : 'Start practice'), dueN && !all && left.length > 1 ? btn('Only reviews', () => startDay(['review']), 'ghost') : null, btn(silent() ? 'Turn listening on' : 'No listening today', () => { setSilent(!silent()); toast(silent() ? 'No listening until tomorrow. Nothing will play by itself.' : 'Listening is on again.'); render(); }, 'ghost earbtn'), btn('Quick questions', () => go('quick'), 'ghost')), PICTURES[dayPic()].note ? h('p', { class: 'pnote wide', text: PICTURES[dayPic()].note }) : null),
      nameplate('narrow'), h('a', { class: 'gear narrow', href: '#/settings', 'aria-label': 'Settings' }, I.gear()));
    if (started ? rested.length : pc) m.append(h('p', { class: 'meta span', text: (rested.length > 2 || (!started && pc === 2) ? 'A catch-up day: many reviews are waiting, so nothing new is added.' : 'Several reviews are waiting, so there is less that is new today.') + ' Every topic is still open in Learn.' }));
    if (!Store.canSave) m.append(h('p', { class: 'verdict bad', text: 'This browser is not letting the app save, so progress will be lost when you close it. Private browsing is the usual cause.' }));
    if (isNew) m.append(h('section', { class: 'card span' }, h('h2', { text: 'Find your starting point' }), h('p', { text: 'A short test for each of the four stages. You skip the topics you pass, and they come back in reviews so nothing slips. Each test takes about five minutes.' }), h('div', { class: 'acts' }, btn('Take the first test', () => placement(1)), btn('Start from the beginning', () => startDay(), 'ghost'))));
    if (started) m.append(h('ul', { class: 'ticks span' }, PARTS.filter(p => d.parts[p[0]] !== 2).map(p => h('li', { class: d.parts[p[0]] ? 'on' : '' }, h('span', { class: 'dot' }, d.parts[p[0]] ? I.tick() : null), p[1]))));
    let shown = '';
    if (key) {
      const t = key.split('.')[0], ks = STEPS[t].map(s => t + '.' + s.k), n = ks.indexOf(key);
      m.append(h('section', { class: 'card col feat' }, h('span', { class: 'ctab' }, I.play(), 'Up next'), pic(shown = fresh(STAGE_PIC[COURSE.find(l => l.topics.includes(t)).n], dayPic())), h('p', { class: 'lab acc', text: 'Stage ' + COURSE.find(l => l.topics.includes(t)).n }), h('h2', { text: stepName(key) }), h('p', { class: 'meta', text: topicTitle(t) + ', step ' + (n + 1) + ' of ' + ks.length }), h('span', { class: 'mini' }, h('i', { style: 'width:' + Math.round(100 * ks.filter(k => stepState(k).done).length / ks.length) + '%' })), h('ul', { class: 'stats wide' }, ks.map(k => h('li', {}, h('span', { text: stepName(k) }), h('span', { class: stepState(k).done ? 'ok' : '', text: stepState(k).done ? 'Done' : k === key ? 'Next' : 'To do' })))), h('div', { class: 'acts' }, btn('Look at this step', () => go('step/' + key), 'ghost'))));
    }
    if (talk.sit) {
      const x = talk.sit, st = S().sits[x.id] || {}, N = x.phrases.length, row = (a, ok, b) => h('li', {}, h('span', { text: a }), h('span', { class: ok ? 'ok' : '', text: ok ? 'Done' : b }));
      m.append(h('section', { class: 'card col has' }, pic(fresh(talkPic(x.id), dayPic(), shown)), h('p', { class: 'lab acc', text: 'Conversation' }), h('h2', { text: x.title }), h('p', { class: 'meta', text: x.goal }), h('ul', { class: 'stats' }, row('Listen', st.listen, 'To do'), row('Useful phrases', st.phrases >= N, (st.phrases || 0) + ' of ' + N), row('Play your part', st.role, 'To do'), row('Look closer', st.close, 'To do')), h('div', { class: 'acts' }, btn('Open it', () => go('talk/' + x.id), 'ghost'))));
    } else if (talk.story) {
      const x = talk.story, st = storyState(x.id), row = (a, ok) => h('li', {}, h('span', { text: a }), h('span', { class: ok ? 'ok' : '', text: ok ? 'Done' : 'To do' }));
      m.append(h('section', { class: 'card col has' }, pic(fresh(talkPic(x.id), dayPic(), shown)), h('p', { class: 'lab acc', text: 'A longer text' }), h('h2', { text: x.title }), h('p', { class: 'meta', text: x.goal }), h('ul', { class: 'stats' }, row('Listen', st.listen), row('Look closer', st.close)), h('div', { class: 'acts' }, btn('Open it', () => go('story/' + x.id), 'ghost'))));
    } else m.append(h('section', { class: 'card col' }, h('p', { class: 'lab acc', text: 'Reading' }), h('h2', { text: talk.title.replace(/^A short text: /, '').replace(/^./, c => c.toUpperCase()) }), h('p', { class: 'meta', text: 'A short text with questions, to round off the topic.' }), h('div', { class: 'acts' }, btn('Read it now', () => run(readScreens(talk.read), { end: summary }), 'ghost'))));
    const w = week(), days = Object.keys(S().days).sort().slice(-14).map(k => S().days[k]), N = days.reduce((a, x) => a + x.n, 0), ok = days.reduce((a, x) => a + (x.ok || 0), 0), byT = {}; Store.keys('e:').forEach(k => { const t = k.split(':')[1]; byT[t] = (byT[t] || 0) + 1; });
    const weak = Object.keys(byT).filter(t => TOPICS[t]).sort((a, b) => byT[b] - byT[a])[0], li = (a, b) => h('li', {}, h('span', { text: a }), h('span', { text: b }));
    w.append(h('ul', { class: 'stats wide' }, li('Words known', Store.keys('v:').filter(k => S().cards[k].b >= Store.KNOWN).length), li('Right lately', N ? Math.round(100 * ok / N) + '%' : 'None yet'), li('Weak spot', weak ? topicTitle(weak) : 'None yet')));
    m.append(w, sentenceOfDay(), courseCard(), lookAgain());
  },
  learn(t) {
    if (t && STEPS[t]) return topicPage(t);
    head('Grammatica', 'Learn.'); const m = view(), cur = nextStep();
    const every = COURSE.flatMap(l => l.topics.flatMap(x => STEPS[x].map(s => x + '.' + s.k))), got = every.filter(k => stepState(k).done).length;
    m.append(h('section', { class: 'card csum' }, pic(COURSE_PIC), h('div', { class: 'ctx' }, h('h2', { text: 'Your course' }), h('p', { class: 'meta', text: 'Four stages, from the present tense to the subjunctive, with conversations alongside.' }), h('div', { class: 'lrow' }, ring(100 * got / every.length), h('span', {}, 'Course progress', h('br'), num(got + ' of ' + every.length + ' steps'))), cur ? h('div', { class: 'acts' }, btn('Next: ' + stepName(cur), () => go('step/' + cur))) : null)));
    COURSE.forEach(l => {
      const all = l.topics.flatMap(x => STEPS[x].map(s => x + '.' + s.k)), n = all.filter(k => stepState(k).done).length;
      m.append(h('section', { class: 'level' }, h('div', { class: 'lnum', text: l.n }), h('div', { class: 'lbody' }, h('div', { class: 'lhead' }, pic(STAGE_PIC[l.n]), h('span', { class: 'lab', text: 'Stage ' + l.n }), h('h3', { text: l.t }), h('div', { class: 'lrow' }, ring(100 * n / all.length), num(n + ' of ' + all.length + ' steps'))), h('p', { class: 'meta', text: l.d }),
        n < all.length ? h('div', { class: 'acts' }, btn(S().placed[l.n] ? 'Take the test again' : 'Test me on this stage', () => placement(l.n), 'ghost')) : null,
        h('ol', { class: 'steps' }, l.topics.map(x => { const ks = STEPS[x].map(s => x + '.' + s.k), dn = ks.filter(k => stepState(k).done).length; return steprow({ t: topicTitle(x), mono: 1, note: STEPS[x].map(s => s.t).join('; '), meta: dn + ' of ' + plural(ks.length, 'step'), pc: 100 * dn / ks.length, done: dn === ks.length, cur: cur && ks.includes(cur), go: () => go('learn/' + x) }); })))));
    });    m.append(h('div', { class: 'lside' }, quickCard(), termCard()));
  },
  quick() {
    head('', 'Quick questions.', ['learn', 'Learn']); const m = view(), w = quickWords(), missed = quickMissed(), t = Store.today(), all = Store.keys('q:'), due = all.filter(k => Store.card(k).due <= t).length, known = all.filter(k => Store.card(k).b >= Store.KNOWN).length;
    const go10 = (id) => { const ks = quickKeys(id, 10); if (ks.length < 4) toast('These questions use words that you have met. Learn a few words first.'); else quickRun(ks); };
    const lead = 'Ten questions at a time, each on one small fact. What you miss comes round again.', acts = () => h('div', { class: 'acts' }, btn('Start ten questions', () => go10('')), missed.length ? btn('The ones I missed (' + missed.length + ')', () => quickRun(shuffle(missed).slice(0, 10)), 'ghost') : null);
    const state = all.length ? plural(known, 'fact') + ' known, ' + (all.length - known) + ' still being learnt' + (due ? ', ' + due + ' to ask again' : '') + '.' : 'Nothing answered yet.';
    m.append(topCard(PAGE_PIC.quick, h('h2', { text: 'One small fact at a time' }), h('p', { class: 'meta', text: lead }), h('p', { text: state }), acts()), banner(PAGE_PIC.quick), h('div', { class: 'narrow' }, h('p', { text: lead }), h('p', { class: 'meta', text: state }), acts()));
    const detail = h('p', { class: 'ldetail', role: 'status', text: 'Press a spelling to see its sound.' }), tiles = SOUNDS.map(l => {
      const pc = quickPc(['q:so:' + l.k].concat(l.back ? ['q:sp:' + l.k] : [])), b = h('button', { type: 'button', class: 'ltile' + (pc >= 100 ? ' known' : ''), 'aria-pressed': 'false', 'aria-label': l.show + ', ' + Math.round(pc) + '% known', onclick: () => {
        tiles.forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); detail.replaceChildren(h('b', { lang: 'it', text: l.show }), ': ' + l.sound + '. ', h('i', { lang: 'it', text: l.it }), ', ' + l.en + '. ', hear(l.it), h('span', { class: 'meta', text: l.why })); } }, h('span', { lang: 'it' }, l.show), h('span', { class: 'mini' }, h('i', { style: 'width:' + Math.round(pc) + '%' }))); return b; });
    const row = k => { const ks = Quick.keys(k.id, w), met = ks.filter(x => Store.card(x)).length, words = k.id !== 'letters'; return steprow({ t: k.t, note: k.d, meta: words && ks.length < 4 ? 'Uses words that you have met: learn a few first' : met + ' of ' + ks.length + ' asked' + (words ? ', from the words you have met' : '') + (k.id !== 'letters' && !stepState(k.step).seen && !stepState(k.step).done ? '. Explained in ' + stepName(k.step) : ''), pc: quickPc(ks), go: () => go10(k.id) }); };
    m.append(h('div', { class: 'cols' }, h('div', {}, h('h2', { class: 'sect', text: 'Choose a kind' }), h('ol', { class: 'steps card' }, Quick.KINDS.map(row))), h('div', {}, h('h2', { class: 'sect', text: 'The sounds' }), h('section', { class: 'card' }, h('p', { class: 'meta', text: 'The bar under each spelling fills as you get it right on different days.' }), detail, h('div', { class: 'ltiles' }, tiles)))));
  },
  step(key) {
    if (!STEP_ORDER.includes(key)) return go('learn');
    const [t] = key.split('.'); head('', stepName(key) + '.', ['learn/' + t, topicTitle(t)]);
    const st = stepState(key), m = view();
    m.append(h('div', { class: 'acts top' }, btn(st.seen ? 'Practise this step' : 'Start the lesson', () => run(st.seen ? stepQs(key, 10) : lessonAnd(key, 10), { end: summary })), st.seen ? btn('Go through the lesson again', () => run(teach(key), { end: summary }), 'ghost') : null, h('span', { class: 'meta', text: st.done ? 'Done. It comes back in reviews.' : st.n ? plural(st.n, 'answer') + ' so far' : 'New' })));
    m.append(h('div', { class: 'cols' }, h('div', {}, h('h3', { text: 'Step by step' }), Lesson.folds(key, 0), h('details', { class: 'fold' }, h('summary', { text: 'The whole rule on one page' }), noteSections(t, stepOf(key).s))), h('div', {}, h('h3', { text: 'See it in use' }), h('div', { class: 'models' }, modelList(t, 0)))));
  },
  /* The page of one grammar term (content/terms.js). */
  grammar(id) {
    if (!Object.hasOwn(TERMS, id || '')) return go('learn'); head('', TERMS[id].name + '.', ['learn', 'Learn']);
    if (Words.from) $('head').querySelector('.back').replaceWith(h('button', { type: 'button', class: 'back tback', onclick: Words.back }, '\u2039 Back to\u00a0', h('i', { lang: 'it', text: Words.from.word })));
    view().append(...Words.body(id));
  },
  notes(t) { if (!TOPICS[t]) return go('learn'); head('', 'Notes.', ['learn/' + t, topicTitle(t)]); view().append(noteSections(t, TOPICS[t].sections.map((_, i) => i)), latinBox(t)); },
  tables(t) {
    if (!STEPS[t]) return go('learn'); head('', 'Tables.', ['learn/' + t, topicTitle(t)]);
    const host = h('div'); let lv = 'core';
    const draw = () => { host.replaceChildren(); if (!QE.tables(t, host, lv)) host.append(h('p', { text: 'This topic has no tables.' })); };
    const chips = ['core', 'extended'].map(x => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(x === lv), onclick: () => { lv = x; chips.forEach((c, i) => c.setAttribute('aria-pressed', String(['core', 'extended'][i] === lv))); draw(); } }, x === 'core' ? 'Core' : 'Extended'));
    view().append(h('div', { class: 'chips' }, chips), host); draw();
  },
  talk(id) {
    const s = SITUATIONS.find(x => x.id === id);
    if (s) {
      head('', s.title + '.', ['talk', 'Conversations']); const st = sitState(s.id), n = s.phrases.length;
      view().append(topCard(talkPic(s.id), h('p', { class: 'lab acc', text: 'Conversation' }), h('p', { class: 'goal', text: s.goal }), parts((st.listen ? 1 : 0) + (st.phrases >= n ? 1 : 0) + (st.role ? 1 : 0) + (st.close ? 1 : 0), 4)), banner(talkPic(s.id)), h('p', { class: 'narrow', text: s.goal }), h('div', { class: 'cols' }, h('div', {}, h('h2', { class: 'sect', text: 'The parts' }), h('ol', { class: 'steps card' }, steprow({ t: 'Listen', meta: 'Hear the conversation, then ' + plural(Comp.keys(s.id).length, 'exam question'), done: !!st.listen, go: () => run(sitScreens(s, 'listen'), { end: summary }) }), steprow({ t: 'Useful phrases', meta: Math.min(st.phrases, n) + ' of ' + n + ' met', pc: 100 * st.phrases / n, done: st.phrases >= n, go: () => run(sitScreens(s, 'phrases'), { end: summary }) }), steprow({ t: 'Say it like this', meta: 'Repeat each phrase, record yourself and compare', go: () => run(s.phrases.map(p => speakScreen('Speaking', p[0], p[1]))) }), steprow({ t: 'Play your part', meta: 'Speak or type your side of it', done: !!st.role, go: () => run(sitScreens(s, 'role')) }), steprow({ t: 'Look closer', meta: plural(Comp.keys(s.id, true).length, 'question') + ' on meaning and grammar, with the text open', done: !!st.close, go: () => run(sitScreens(s, 'close'), { end: summary }) }))), nextTexts('More conversations', SITUATIONS, s)),
        h('p', { class: 'meta' }, 'Goes well with ', h('a', { href: '#/learn/' + s.pair }, topicTitle(s.pair)), '.'));
      return;
    }
    head('Conversazione', 'Talk.'); const m = view(), cur = SITUATIONS.find(x => !sitDone(x));
    m.append(topCard(PAGE_PIC.talk, h('h2', { text: 'Speak and listen' }), h('p', { class: 'meta', text: 'Real situations, each in four parts: listen, learn the phrases, play your part, then look closer.' }), h('div', { class: 'lrow' }, ring(100 * SITUATIONS.filter(sitDone).length / SITUATIONS.length), h('span', { class: 'meta', text: SITUATIONS.filter(sitDone).length + ' of ' + SITUATIONS.length + ' conversations done' })), cur ? h('div', { class: 'acts' }, btn('Next: ' + cur.title, () => go('talk/' + cur.id))) : null), h('p', { class: 'narrow', text: 'Real situations, each in four parts: listen, learn the phrases, play your part, then look closer.' }), h('ol', { class: 'steps card' }, SITUATIONS.map(x => { const st = S().sits[x.id] || {}, n = (st.listen ? 1 : 0) + (st.phrases >= x.phrases.length ? 1 : 0) + (st.role ? 1 : 0) + (st.close ? 1 : 0); return steprow({ t: x.title, meta: x.goal, pc: 25 * n, done: n === 4, cur: x === cur, go: () => go('talk/' + x.id) }); })));
    m.append(h('h2', { class: 'sect', text: 'Longer texts' }), h('p', { class: 'meta', text: 'Stories, messages and an interview, from easier to harder. All of them are open.' }), h('ol', { class: 'steps card' }, STORIES.map(x => { const st = storyState(x.id), n = (st.listen ? 1 : 0) + (st.close ? 1 : 0); return steprow({ t: x.title, note: x.level + ' style', meta: x.goal, pc: 50 * n, done: n === 2, go: () => go('story/' + x.id) }); })));
    m.append(h('h2', { class: 'sect', text: 'Listening and speaking' }), h('ol', { class: 'steps card' },
      steprow({ t: 'Dictation', meta: 'Eight sentences from what you have met so far', go: () => { const q = newDicts(8); run(q.length < 8 ? q.concat(shuffle(Store.keys('d:')).slice(0, 8 - q.length).map(k => dictQ(k)).filter(Boolean)) : q, { end: summary }); } }),
      steprow({ t: 'Say it', meta: 'Eight sentences to repeat, record and compare', go: () => run(sample(dictKeys(), 8).map(k => { const l = dictLine(k); return speakScreen('Speaking', l.text, l.en, l.v); })) })));
    m.append(h('h2', { class: 'sect', text: 'Short texts' }), h('p', { class: 'meta', text: 'One for each grammar topic, with questions.' }), h('ol', { class: 'steps card' }, TOPIC_ORDER.map(t => { const x = QE.topic(t).reading.title.replace(/^Read it: /, ''); return steprow({ t: x[0].toUpperCase() + x.slice(1), meta: topicTitle(t), done: !!S().read[t], go: () => run(readScreens(t), { end: summary }) }); })));
  },
  story(id) {
    const s = STORIES.find(x => x.id === id); if (!s) return go('talk'); head('', s.title + '.', ['talk', 'Conversations']); const st = storyState(s.id);
    view().append(topCard(talkPic(s.id), h('p', { class: 'lab acc', text: 'A longer text' }), h('p', { class: 'goal', text: s.goal }), parts((st.listen ? 1 : 0) + (st.close ? 1 : 0), 2)), banner(talkPic(s.id)), h('p', { class: 'narrow', text: s.goal }), h('div', { class: 'cols' }, h('div', {}, h('h2', { class: 'sect', text: 'The parts' }), h('ol', { class: 'steps card' }, steprow({ t: 'Listen', meta: 'Hear it without the text, then ' + plural(Comp.keys(s.id).length, 'exam question'), done: !!st.listen, go: () => run(storyScreens(s, 'listen'), { end: summary }) }), steprow({ t: 'Look closer', meta: plural(Comp.keys(s.id, true).length, 'question') + ' on meaning and grammar, with the text open', done: !!st.close, go: () => run(storyScreens(s, 'close'), { end: summary }) }))), nextTexts('More longer texts', STORIES, s)),
      h('p', { class: 'meta', text: 'Read by the same two recorded voices as the conversations.' }));
  },
  words(t) {
    if (/^c-/.test(t || '') && chapterOf(t.slice(2))) return chapterPage(chapterOf(t.slice(2)));
    const v = vocab(), state = e => { const c = Store.card(e.key); return !c ? 'New' : c.b >= Store.KNOWN ? 'Known' : 'Learning'; };
    if (t != null && v.THEMES[+t]) {
      const list = v.ENTRIES.filter(e => e.theme === +t); head('', v.THEMES[+t] + '.', ['words', 'Words']);
      const on = S().set.theme === String(t);
      view().append(h('div', { class: 'acts top' }, btn('Learn new words', () => run(wordScreens(list.filter(e => !Store.card(e.key)).slice(0, 8)), { end: summary })), btn('Practise', () => run(shuffle(list.filter(e => Store.card(e.key))).slice(0, 12).map(e => wordQ(e, Math.max(1, Store.card(e.key).b))), { end: summary }), 'ghost')),
        h('label', { class: 'row' }, (() => { const c = h('input', { type: 'checkbox', onchange: e => { S().set.theme = e.target.checked ? String(t) : 'auto'; Store.save(); } }); c.checked = on; return c; })(), 'Take my daily new words from this theme'),
        h('p', { class: 'meta', text: 'Each new word is shown with its meaning and a sentence before you are asked for it. It is known once you have kept getting it right in reviews.' }),
        h('ul', { class: 'plainlist wl' }, list.map(e => { const b = h('span', { class: 'chip ' + state(e).toLowerCase() }, state(e)); return h('li', {}, h('span', { class: 'exl' }, h('span', { class: 'it', lang: 'it', text: v.display(e) }), hear(v.sayText(e))), h('span', { class: 'meta', text: e.en.join(', ') }), b); })));
      return;
    }
    head('Parole', 'Words.'); const m = view(), known = v.ENTRIES.filter(e => state(e) === 'Known').length, lr = v.ENTRIES.filter(e => state(e) === 'Learning').length;
    m.append(h('section', { class: 'card pcard' }, h('div', { class: 'cpic wide' }, photo(PAGE_PIC.words)), h('div', { class: 'whead' }, stat('Known', known), stat('Learning', lr), stat('In the list', v.ENTRIES.length)), h('div', { class: 'acts' }, btn('Learn new words', () => run(wordScreens(newWords(8)), { end: summary })))),
      h('h2', { class: 'sect', text: 'Chapters' }), h('p', { class: 'meta', text: 'Each grammar topic has a chapter of words with a theme of its own. Its words are taught just before the grammar uses them.' }), h('ol', { class: 'steps card' }, chapters().map(c => chapterRow(c, true))),
      h('h2', { class: 'sect', text: 'The same words by subject' }), h('ol', { class: 'steps card' }, v.THEMES.map((x, i) => { const l = v.ENTRIES.filter(e => e.theme === i), k = l.filter(e => state(e) === 'Known').length; return steprow({ t: x, meta: k + ' of ' + l.length + ' known' + (S().set.theme === String(i) ? ' \u00b7 your daily theme' : ''), pc: 100 * k / l.length, done: k === l.length, go: () => go('words/' + i) }); })));
  },
  progress() {
    head('Progressi', 'Progress.'); const m = view(), errs = Store.keys('e:');
    const days = Object.keys(S().days).sort().slice(-14).map(k => S().days[k]), n = days.reduce((a, d) => a + d.n, 0), ok = days.reduce((a, d) => a + d.ok, 0);
    const doneN = STEP_ORDER.filter(k => stepState(k).done).length;
    m.append(week(), h('section', { class: 'card pcard' }, h('div', { class: 'cpic wide' }, photo(PAGE_PIC.progress)), h('div', { class: 'whead' }, stat('Grammar steps', doneN + ' of ' + STEP_ORDER.length), stat('Words known', Store.keys('v:').filter(k => S().cards[k].b >= Store.KNOWN).length), stat('Right lately', n ? Math.round(100 * ok / n) + '%' : 'None yet'))));
    const byT = {}; errs.forEach(k => { const t = k.split(':')[1]; byT[t] = (byT[t] || 0) + 1; });
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Weak spots' }), errs.length ? h('p', { text: plural(errs.length, 'grammar question') + ' you missed and have not yet put right twice, mostly in ' + Object.keys(byT).filter(t => TOPICS[t]).sort((a, b) => byT[b] - byT[a]).slice(0, 3).map(t => topicTitle(t).toLowerCase()).join(', ') + '.' }) : h('p', { text: 'Nothing here yet. Questions you miss are kept here and come back in reviews.' }),
      errs.length ? h('div', { class: 'acts' }, btn('Practise weak spots', () => run(sample(errs, 12).flatMap(reviewQ), { end: summary }))) : null));
    m.append(h('h2', { class: 'sect', text: 'Topics' }), h('section', { class: 'card' }, TOPIC_ORDER.map(t => {
      const ks = STEPS[t].map(s => t + '.' + s.k), sec = ks.filter(k => { const c = Store.card('g:' + k); return c && c.b >= Store.KNOWN; }).length, dn = ks.filter(k => stepState(k).done).length;
      const word = sec === ks.length ? 'Secure' : dn === ks.length ? 'Settling' : dn || ks.some(k => stepState(k).n) ? 'In progress' : 'Not started';
      return h('a', { class: 'trow', href: '#/learn/' + t }, h('span', { text: topicTitle(t) }), h('span', { class: 'meta', text: word }));
    })), h('p', { class: 'meta', text: 'A topic is secure when you have got it right in reviews about a week apart.' }));
  },
  settings() {
    head('', 'Settings.', ['today', 'Today']); const m = view(), set = S().set;
    const radios = (name, opts, val, fn) => opts.map(([v, t]) => { const i = h('input', { type: 'radio', name, value: v, onchange: () => { fn(v); Store.save(); } }); i.checked = String(v) === String(val); return h('label', { class: 'row' }, i, t); });
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Daily session' }), radios('len', [[10, 'About 10 minutes'], [15, 'About 15 minutes'], [20, 'About 20 minutes']], set.len, v => { set.len = v; })));
    const vbox = h('div'), vs = Speech.voices();
    if (vs.length) { const sel = h('select', { 'aria-label': 'Voice', onchange: e => { set.voice = e.target.value; Store.save(); } }, vs.map(v => h('option', { value: v.voiceURI, text: v.name }))); if (set.voice) sel.value = set.voice; vbox.append(h('label', { class: 'row' }, 'Device voice', sel)); }
    else vbox.append(h('p', { text: 'No Italian voice was found on this device.' }));
    const total = Speech.files().length, off = h('p', { class: 'meta', role: 'status' }), offB = btn('Save them all for offline use', async () => { offB.disabled = true; const bad = await Speech.saveAll((n, of) => { if (n % 10 === 0 || n === of) off.textContent = n + ' of ' + of + ' checked'; }); offB.disabled = false; if (bad) off.textContent = plural(bad, 'recording') + ' could not be saved. Try again with a connection.'; else count(); }, 'ghost');
    const count = () => Speech.saved().then(n => { off.textContent = n + ' of ' + total + ' saved on this device.'; offB.hidden = n >= total; }).catch(() => {}); count();
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Sound' }), h('p', { text: 'Words, conversations and full sentences are recordings, in two voices made with ElevenLabs. Each is saved on this device once you have heard it. Short grammar forms use the voice on your device.' }), off, h('div', { class: 'acts' }, offB), h('h3', { text: 'Listening exercises' }), radios('silent', [['', 'On'], [Store.today(), 'Left out until tomorrow']], silent() ? set.silent : '', v => { set.silent = v; }), h('h3', { text: 'Speed' }), radios('rate', [[0.7, 'Slow'], [0.9, 'Clear'], [1, 'Natural speed']], set.rate, v => { set.rate = v; }), h('div', { class: 'acts' }, btn('Hear it', () => listen('Buongiorno. Vorrei un cappuccino e un cornetto, per favore.', 'g'), 'ghost')), h('h3', { text: 'Voice for short forms' }), vbox, h('p', { class: 'meta', text: 'On iPhone, better voices can be downloaded in the Settings app: Accessibility, then Read & Speak (Spoken Content on older versions), then Voices, then Italian. An app like this may not be offered every voice.' })));
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Appearance' }), radios('look', [['auto', 'Follow the device'], ['light', 'Light'], ['dark', 'Dark']], AppTheme.get(), v => AppTheme.set(v))));
    m.append(...[linkCard(), remindCard(), othersCard()].filter(Boolean));
    const file = h('input', { type: 'file', accept: '.json,application/json', class: 'sr', 'aria-label': 'Backup file', onchange: async e => { const f = e.target.files[0]; if (!f) return; try { Store.merge(JSON.parse(await f.text()), true); toast('Backup added to the progress on this device.'); } catch (x) { toast('That file is not a backup from this app.'); } file.value = ''; } });
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Backup file' }), h('p', { text: 'Save your progress as a file, to keep or to open on another device. Opening one adds it to the progress here, so nothing is lost.' }), h('p', { class: 'meta', text: S().backup ? 'Last backup: ' + nice(S().backup) : 'No backup saved yet.' }), h('div', { class: 'acts' }, btn('Save a backup', backup), btn('Open a backup', () => file.click(), 'ghost')), file));
    let sure = false; const rb = btn('Erase my progress', () => { if (!sure) { sure = true; rb.textContent = Sync.linked ? 'Tap again to erase it on every linked device' : 'Tap again to erase everything'; setTimeout(() => { sure = false; rb.textContent = 'Erase my progress'; }, 5000); return; } Store.reset(); toast('Progress erased.'); go('today'); }, 'ghost');
    m.append(h('section', { class: 'card' }, h('h2', { text: 'Start again' }), h('div', { class: 'acts' }, rb)), h('p', { class: 'meta', text: 'The Italian in this app was written with Claude and has not been checked by a native speaker. Headings are set in Josefin Sans (SIL Open Font License).' }), credits());
  },
  placed() {
    if (!result) return go('learn'); const { stage, res, passed, missed } = result, l = COURSE[stage - 1], m = view();
    head('Stage ' + stage + ' test', 'Your result.');
    m.append(h('section', { class: 'card' }, h('h2', { text: passed.length + ' of ' + l.topics.length + ' topics passed' }), l.topics.map(t => h('div', { class: 'trow' }, h('span', { text: topicTitle(t) }), h('span', { class: 'meta', text: res[t].ok + ' of ' + res[t].n + (passed.includes(t) ? ' \u00b7 passed' : ' \u00b7 to study') }))), h('p', { class: 'meta', text: 'Topics you passed are skipped and will come back in reviews.' }),
      h('div', { class: 'acts' }, stage < 4 && passed.length >= l.topics.length / 2 ? btn('Take the stage ' + (stage + 1) + ' test', () => placement(stage + 1)) : null, btn('Start practising', () => { go('today'); startDay(); }, stage < 4 && passed.length >= l.topics.length / 2 ? 'ghost' : ''))));
    if (missed.length) m.append(h('section', { class: 'card' }, h('h2', { text: 'The ones you missed' }), h('ul', { class: 'plainlist' }, missed.map(s => h('li', { class: 'ex' }, h('span', { text: s.it.prompt }), h('span', { class: 'it', text: s.it.answers[0] }), s.it.explain ? h('span', { class: 'why' }, Lesson.note(s.it.explain)) : null)))));
  }
};
const credits = () => h('details', { class: 'fold' }, h('summary', { text: 'Pictures' }), h('p', { class: 'meta', text: 'All from Wikimedia Commons. The paintings are in the public domain, and the photographs were given to the public domain (CC0) unless a licence is named.' }), h('ul', { class: 'plainlist' }, Object.values(PICTURES).map(x => h('li', { class: 'ex' }, h('a', { href: 'https://commons.wikimedia.org/wiki/' + encodeURI(x.page).replace(/\?/g, '%3F'), target: '_blank', rel: 'noopener', text: x.by }), x.licence ? h('span', { class: 'meta' }, 'Licence: ', h('a', { href: x.licence[1], target: '_blank', rel: 'noopener', text: x.licence[0] })) : null))));
const when = t => { const d = new Date(t), hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? 'today at ' + hm : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) + ' at ' + hm; };
let linkLine = () => {};
function linkCard() {
  const box = h('section', { class: 'card', id: 'link' }), draw = () => {
    const say = h('p', { class: 'meta', role: 'status' }); linkLine = () => {};
    if (Sync.linked) {
      const nowB = btn('Update now', () => Sync.now());
      linkLine = () => { say.textContent = Sync.state === 'busy' ? 'Updating...' : (Sync.error ? Sync.error + ' ' : '') + (Sync.last ? 'Last updated ' + when(Sync.last) + '.' : ''); };
      box.replaceChildren(h('h2', { text: 'Linked devices' }), h('p', {}, 'This device shares its progress through ', h('b', { text: Sync.repo }), '. It updates when you open the app and after you practise.'), say, h('div', { class: 'acts' }, nowB, btn('Unlink this device', async () => { if (Remind.isOn) { try { await Remind.off(); } catch (e) { toast('Reminders could not be switched off, so this device is still linked. Try again when you are online.'); return; } } Sync.unlink(); draw(); drawRemind(); toast('Unlinked. Your progress is still on this device.'); }, 'ghost')));
      return linkLine();
    }
    const field = (label, o) => { const i = h('input', Object.assign({ class: 'in', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false' }, o)); return [i, h('label', { class: 'fld' }, h('span', { text: label }), i)]; };
    const [repo, a] = field('Private repository', { type: 'text', placeholder: 'yourname/si-progress' }), [key, b] = field('Access key', { type: 'password' });
    const go1 = h('button', { type: 'submit', class: 'btn', text: 'Link this device' });
    const form = h('form', { onsubmit: async e => { e.preventDefault(); go1.disabled = true; say.textContent = 'Linking...'; try { await Sync.link(repo.value, key.value); key.value = ''; draw(); drawRemind(); toast('Linked. Your progress is up to date.'); } catch (x) { say.textContent = x.message; go1.disabled = false; } } }, a, b, say, h('div', { class: 'acts' }, go1));
    box.replaceChildren(h('h2', { text: 'Link your devices' }), h('p', { text: 'Share your progress between devices through a private GitHub repository of your own. Do this once on each device. The key is kept on this device only.' }), form);
  };
  draw(); return box;
}
let drawRemind = () => {};
function remindCard() {
  const box = h('section', { class: 'card', id: 'remind' }); drawRemind = () => {
    const say = h('p', { class: 'meta', role: 'status' }), more = h('div'), top = [h('h2', { text: 'Morning reminder' }), h('p', { text: 'A notification at about 6 in the morning, UK time. It stays quiet if you have already practised that day.' })];
    if (!Sync.linked) return box.replaceChildren(...top, h('p', { class: 'meta', text: 'Link this device first, in the box above. The reminder is sent from the same private repository.' }));
    if (!Remind.can()) return box.replaceChildren(...top, h('p', { class: 'meta', text: Remind.phone() ? 'On an iPhone or iPad this only works when S\u00ec is on the Home Screen and opened from there.' : 'This browser cannot show notifications.' }));
    const on = Remind.isOn, b = btn(on ? 'Switch reminders off' : 'Remind me on this device', async () => { b.disabled = true; say.textContent = 'One moment...'; try { await (on ? Remind.off() : Remind.on()); drawRemind(); } catch (e) { say.textContent = e.message; b.disabled = false; } }, on ? 'ghost' : undefined);
    box.replaceChildren(...top, say, more, h('div', { class: 'acts' }, b)); if (!on) return;
    say.textContent = 'Checking...';
    Remind.status().then(s => {
      say.textContent = !s.timer ? 'One step left: the timer.' : s.failed ? 'The last reminder could not be delivered. Switch reminders off and on again.' : s.last ? 'On. Last sent ' + (s.last === Store.today() ? 'today' : s.last.split('-').reverse().join('/')) + '.' : 'On. The first one comes tomorrow morning.';
      if (!s.timer) more.replaceChildren(h('p', { text: 'GitHub opens with the timer already written. Press Commit changes there, and again in the box that opens. Then come back and check.' }), h('div', { class: 'acts' }, h('a', { class: 'btn', href: s.add, target: '_blank', rel: 'noopener', text: 'Add the timer on GitHub' }), btn('Check again', () => drawRemind(), 'ghost')));
    }).catch(e => { say.textContent = 'On. ' + (e.kind ? e.message : 'The timer could not be checked just now.'); });
  };
  drawRemind(); return box;
}
/* Reminders for the owner's other apps go through the same timer. */
function othersCard() {
  if (!Sync.linked) return null; const list = h('div'), say = h('p', { class: 'meta', role: 'status' }), inp = h('textarea', { class: 'in', rows: '2', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', id: 'remcode' }), day = d => d === Store.today() ? 'today' : d.split('-').reverse().join('/');
  const draw = () => Remind.others().then(all => list.replaceChildren(...all.map(x => { const b = btn('Remove', async () => { b.disabled = true; try { await Remind.drop(x.key); await draw(); say.textContent = x.title + ' removed.'; } catch (e) { b.disabled = false; say.textContent = e.message; } }, 'ghost'); b.setAttribute('aria-label', 'Remove ' + x.title); return h('div', { class: 'remrow' }, h('p', {}, h('b', { text: x.title }), h('span', { class: 'meta', text: x.failed ? 'Could not be delivered. Copy a new code in that app and add it here.' : x.last ? 'On. Last sent ' + day(x.last) + '.' : 'On. The first one comes at the next 6 in the morning.' })), b); }))).catch(e => { say.textContent = e.kind ? e.message : 'The list could not be fetched just now.'; });
  const add = btn('Add it', async () => { if (!inp.value.trim()) return inp.focus(); add.disabled = true; say.textContent = 'One moment...'; try { const t = await Remind.add(inp.value); inp.value = ''; await draw(); say.textContent = t + ' is added.'; } catch (e) { say.textContent = e.message; } add.disabled = false; });
  draw(); return h('section', { class: 'card', id: 'others' }, h('h2', { text: 'Reminders for my other apps' }), h('p', { text: 'In Da Capo, open Settings, switch on Morning reminder and copy the code. Paste it here. The Greek app needs no code: switch it on in its own Settings.' }), list, h('label', { class: 'fld' }, h('span', { text: 'Reminder code' }), inp), h('div', { class: 'acts' }, add), say);
}
/* Beside a conversation or a text on a computer: the ones that follow it. */
const nextTexts = (title, list, s) => { const i = list.indexOf(s), l = list.slice(i + 1).concat(list.slice(0, i), list === STORIES ? SITUATIONS : STORIES).slice(0, 5); return h('div', { class: 'wide' }, h('h2', { class: 'sect', text: title }), h('ol', { class: 'steps card' }, l.map(x => steprow({ t: x.title, meta: x.goal, go: () => go((STORIES.includes(x) ? 'story/' : 'talk/') + x.id) })))); };
function topicPage(t) {
  head('', topicTitle(t) + '.', ['learn', 'The course']); const m = view(), cur = nextStep(), T = QE.topic(t);
  const ks = STEPS[t].map(s => t + '.' + s.k), got = ks.filter(k => stepState(k).done).length, nx = ks.find(k => !stepState(k).done);
  m.append(h('section', { class: 'card csum wide' }, pic(STAGE_PIC[COURSE.find(l => l.topics.includes(t)).n]), h('div', { class: 'ctx' }, h('p', { class: 'lab acc', text: 'Stage ' + COURSE.find(l => l.topics.includes(t)).n }), html('p', '', TOPICS[t].desc), h('div', { class: 'lrow' }, ring(100 * got / ks.length), h('span', { class: 'meta', text: got + ' of ' + plural(ks.length, 'step') })), nx ? h('div', { class: 'acts' }, btn('Next: ' + stepName(nx), () => go('step/' + nx))) : null)),
    html('p', 'narrow', TOPICS[t].desc), h('div', { class: 'cols' }, h('div', {}, h('h2', { class: 'sect', text: 'Steps' }), h('ol', { class: 'steps card' }, STEPS[t].map(s => { const k = t + '.' + s.k, st = stepState(k); return steprow({ t: s.t, meta: st.done ? 'Done' : st.n ? plural(st.n, 'answer') + ' so far' : 'New', done: !!st.done, cur: k === cur, go: () => go('step/' + k) }); }))), h('div', {},
    h('h2', { class: 'sect', text: 'More on this topic' }), h('ol', { class: 'steps card' },
      chapterRow(chapterOf(t)),
      steprow({ t: 'Mixed practice', meta: 'Everything in the topic, with the less common forms', go: () => run(shuffle(STEPS[t].flatMap(s => stepIds(t + '.' + s.k, 5, true).map(q => [t + '.' + s.k, q]))).slice(0, 12).map(([k, q]) => grammarQ(t, q, true)), { end: summary }) }),
      T.cfg.modes.some(x => x.id === 'tables') ? steprow({ t: 'Tables', meta: 'See the forms, then hide them and fill them in', go: () => go('tables/' + t) }) : null,
      steprow({ t: 'Check the ideas', meta: plural(T.understand.length, 'question') + ' on the rules', go: () => run(shuffle(T.understand).map(u => ({ part: 'Grammar', it: T.make(u.id), after: () => {} })), { end: summary }) }),
      steprow({ t: 'Write it yourself', meta: plural(T.writing.length, 'sentence') + ' to put into Italian', go: () => run(T.writing.flatMap((_, n) => Store.card('w:' + t + ':' + n) ? [writeQ(t, n)] : writeNew(t, n)), { end: summary }) }),
      steprow({ t: 'Dictation', meta: 'The example sentences, by ear', go: () => run(shuffle(QE.topic(t).models.map((_, i) => 'd:' + t + ':m' + i)).filter(k => Speech.ready(dictLine(k).text)).map(k => dictQ(k)), { end: summary }) }),
      steprow({ t: 'Read a short text', meta: T.reading.title.replace(/^Read it: /, ''), go: () => run(readScreens(t), { end: summary }) }),
      steprow({ t: 'All the notes', meta: 'Every rule on one page, with the Latin comparison', go: () => go('notes/' + t) }))), h('div', { class: 'wide' }, h('h2', { class: 'sect', text: 'See it in use' }), h('div', { class: 'models' }, modelList(t, 0, 5)))));
}
/* A chapter: its theme and its lists of words. */
const wordState = e => { const c = Store.card(e.key); return !c ? 'New' : c.b >= Store.KNOWN ? 'Known' : 'Learning'; };
const chapterRow = (c, long) => { const n = c.all.filter(e => Store.card(e.key)).length, key = nextStep(); return steprow({ t: long ? c.t : 'Words: ' + c.t, note: long ? 'With ' + topicTitle(c.topic).replace(/^[A-Z](?=[a-z ])/, x => x.toLowerCase()) : null, meta: n + ' of ' + c.all.length + ' met', pc: long ? 100 * n / c.all.length : undefined, done: n === c.all.length, cur: long && !!key && key.split('.')[0] === c.topic, go: () => go('words/c-' + c.topic) }); };
function chapterPage(c) {
  head('', c.t + '.', ['words', 'Words']); const v = vocab(), seen = c.all.filter(e => Store.card(e.key));
  view().append(h('div', { class: 'acts top' }, seen.length < c.all.length ? btn('Learn new words', () => run(wordScreens(c.all.filter(e => !Store.card(e.key)).slice(0, 8)), { end: summary })) : null, seen.length ? btn('Practise', () => run(shuffle(seen).slice(0, 12).map(e => wordQ(e, Store.card(e.key).b)), { end: summary }), 'ghost') : null),
    h('p', { class: 'meta' }, seen.length + ' of ' + c.all.length + ' words met. This chapter goes with ', h('a', { href: '#/learn/' + c.topic }, topicTitle(c.topic)), '.'),
    h('div', { class: 'cols' }, c.lists.map(l => h('div', {}, h('h2', { class: 'sect', text: l.t }), h('ul', { class: 'plainlist wl' }, l.words.map(e => h('li', {}, h('span', { class: 'exl' }, h('span', { class: 'it', lang: 'it', text: v.display(e) }), hear(v.sayText(e))), h('span', { class: 'meta', text: e.en.join(', ') }), h('span', { class: 'chip ' + wordState(e).toLowerCase() }, wordState(e)))))))));
}
const stat = (l, n) => h('div', {}, h('span', { class: 'lab', text: l }), h('b', { class: 'wnum', text: n }));
const nice = d => { const [y, m, x] = d.split('-').map(Number); return new Date(y, m - 1, x).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };
function week() {
  const t = Store.today(), dow = (new Date().getDay() + 6) % 7, st = Store.streak(); let n = 0;
  const lis = ['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'].map((x, i) => { const d = S().days[Store.addDays(t, i - dow)], on = !!(d && d.n); if (on) n++; return h('li', { class: (on ? 'on' : '') + (i === dow ? ' now' : ''), 'aria-label': x + (on ? ', practised' : '') }, h('i'), h('span', { text: x })); });
  return h('section', { class: 'card' }, h('div', { class: 'whead' }, h('div', {}, h('span', { class: 'lab', text: 'This week' }), h('b', { class: 'wnum', text: n }), h('span', { class: 'meta', text: n === 1 ? 'day practised' : 'days practised' })), h('ol', { class: 'days' }, lis)), st > 1 ? h('p', { class: 'streak', text: st + ' days in a row.' }) : null);
}
function summary(t) { if (t.n) toast(t.ok + ' of ' + t.n + ' right first time.'); }
function startDay(only) {
  const d = Store.day(); if (!Array.isArray(only) && !Object.keys(d.parts).length) PACE[pace()].rest.forEach(p => { d.parts[p] = 2; });
  let left = Array.isArray(only) ? only : PARTS.map(p => p[0]).filter(p => !d.parts[p] && !(silent() && p === 'dict')); if (!left.length) left = pace() ? ['review'] : ['review', 'grammar', 'words'];
  run(build(left), { end: (t, early) => { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); if (!early) toast('Fatto! ' + t.ok + ' of ' + t.n + ' right first time.'); } });
}
async function backup() {
  const S0 = S(); S0.backup = Store.today(); Store.save();
  const name = 'italiano-backup-' + Store.today() + '.json', blob = new Blob([JSON.stringify(S0)], { type: 'application/json' });
  try { const f = new File([blob], name, { type: 'application/json' }); if (matchMedia('(hover: none)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  const a = h('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/* ---------- routing ---------- */
const TABS = [['today', 'Today'], ['learn', 'Learn'], ['talk', 'Talk'], ['words', 'Words'], ['progress', 'Progress']];
const OWNER = { quick: 'learn', step: 'learn', grammar: 'learn', notes: 'learn', tables: 'learn', story: 'talk', placed: 'learn', settings: '' };
function go(p) { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; }
function render() {
  if (document.body.classList.contains('insession')) return;
  let [p, arg] = (location.hash.replace(/^#\/?/, '') || 'today').split('/'); if (!Object.hasOwn(pages, p)) p = 'today';
  const tab = p in OWNER ? OWNER[p] : p;
  $('tabs').replaceChildren(...TABS.map(([id, t]) => h('button', { type: 'button', 'aria-current': id === tab ? 'page' : null, onclick: () => go(id) }, I[id](), t)));
  $('tabs').prepend(nameplate('wide'));
  $('tabs').append(h('button', { type: 'button', class: 'wide', 'aria-current': p === 'settings' ? 'page' : null, onclick: () => go('settings') }, I.gear(), 'Settings'));
  document.body.dataset.page = arg != null && p !== 'today' ? p + '-one' : p;
  Words.close(); view().replaceChildren(); pages[p](arg); document.title = (p === 'today' ? 'Today' : $('head').querySelector('h1').textContent.replace(/\.$/, '')) + ' | Sì';
}
window.addEventListener('hashchange', () => { if (document.body.classList.contains('insession')) { const x = document.querySelector('#session .x'); if (x) x.click(); } render(); window.scrollTo(0, 0); Words.drawn(); });
Words.setup({ top: (...c) => topCard(PAGE_PIC.grammar, ...c), go, toast, hear, line: marked, stepTitle: k => topicTitle(k.split('.')[0]) + ': ' + stepName(k), locked: el => !!el.closest('#session') && asking && !el.closest('.free, #over') });
render();
Sync.listen(changed => {   // progress from another device: show it, but never pull a page from under someone who is typing
  linkLine(); if (!changed) return; const a = document.activeElement;
  if (document.body.dataset.page === 'settings' || document.body.classList.contains('insession') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  const y = window.scrollY; render(); window.scrollTo(0, y);
});
/* Until version 11 a word could be called known without a test. Those words are asked again: once per device. */
try {
  if (!localStorage.getItem('italiano-words-tested')) {
    localStorage.setItem('italiano-words-tested', '1');
    const old = Object.keys(S().cards).filter(k => k.startsWith('v:') && S().cards[k].b === 4 && S().cards[k].t < Date.UTC(2026, 11, 24));
    old.forEach(k => Store.setCard(k, 2, 0)); if (old.length) { Store.save(); render(); }
  }
} catch (e) { /* no storage */ }
Sync.now(); Remind.refresh();
window.Italiano = { PACE, pace, build, run, stepIds, stepChoiceIds, stepQs, recallQs, placement, vocab, reviewQ, sitScreens, storyScreens, compScreen, readScreens, wordScreens, newWords, dictKeys, dictQ, speakScreen, quickQ, quickKeys, teach, phraseQ };   // for the tests
/* New versions: an "Update ready" button (shared/update.js). Never during practice, or while a word is being looked up. */
if (location.protocol === 'https:' || location.search === '?sw') UpdateReady({ busy: () => /\b(insession|wordopen)\b/.test(document.body.className) || !$('over').hidden });
})();
