/* Click a word: every word of a phrase can be opened, to see what it means, what it comes from and which form it is. The grammar terms in that panel
   lead to pages that explain them (content/terms.js). The same file in the Italian and the Polish app: what differs is in Explain and in the terms. */
const Words = (function () {
  const $ = id => document.getElementById(id), LANG = document.documentElement.dataset.learn || 'pl', wide = () => matchMedia('(min-width:62rem)').matches;
  let A = null, h = null, at = null, from = null;   // at: the open word { span, n }; from: where a grammar page was opened

  /* ---------- a phrase whose words can be clicked ---------- */
  /* {x} is a word to notice, [x|gloss] a word explained in the text. */
  function read(text) {
    let plain = ''; const marks = [], gloss = [];
    String(text).split(/(\{[^}]*\}|\[[^\]]*\])/).forEach(p => {
      if (!p) return; const m = p[0] === '{', g = p[0] === '[' && p.includes('|'), s = m || g ? p.slice(1, -1).split('|')[0] : p, a = plain.length; plain += s;
      if (m) marks.push([a, plain.length]); if (g) gloss.push([a, plain.length, p.slice(1, -1).split('|')[1]]);
    });
    return { plain, marks, gloss };
  }
  function line(text, cls) {
    const { plain, marks, gloss } = read(text), span = h('span', { class: (cls || LANG) + ' words', lang: LANG }), flat = plain.replace(/[\u2018\u2019]/g, "'"); let n = 0, pos = 0;
    const inside = (l, a) => l.find(x => a >= x[0] && a < x[1]), put = (to, a, b) => { for (let i = a; i < b;) { const m = inside(marks, i); let j = i + 1; while (j < b && !!inside(marks, j) === !!m) j++; to.append(m ? h('mark', { text: plain.slice(i, j) }) : plain.slice(i, j)); i = j; } };
    for (const m of flat.matchAll(/\S+/g)) for (const t of Explain.tokens(m[0])) {
      const a = flat.indexOf(t, Math.max(pos, m.index)); if (a < 0 || a >= m.index + m[0].length) continue; put(span, pos, a); pos = a + t.length;
      const g = inside(gloss, a), k = n++, b = h('button', { type: 'button', class: 'w' + (g ? ' gl' : ''), tabindex: k ? '-1' : '0', 'data-n': k, onclick: e => open(span, k, !e.detail) }); if (g) b.dataset.gloss = g[2]; put(b, a, pos); span.append(b);
    }
    put(span, pos, plain.length); span.addEventListener('keydown', move); span.phrase = plain; return span;
  }
  function move(e) {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], b = d && e.target.closest('.w'); if (!b) return; const l = [...e.currentTarget.querySelectorAll('.w')], x = l[l.indexOf(b) + d]; if (!x) return;
    e.preventDefault(); l.forEach(y => y.setAttribute('tabindex', y === x ? '0' : '-1')); x.focus();
  }
  /* The words as Explain reads them, each with the numbers of its buttons: "dzie\u0144 dobry" is one row for two. */
  function rows(span) {
    if (span.rows) return span.rows; let n = 0; return (span.rows = Explain.parse(span.phrase).map(r => { const c = Explain.tokens(r.it).length, x = Object.assign({ from: n, to: n + c }, r); n += c; return x; }));
  }

  /* ---------- grammar terms in an explanation ---------- */
  /* The page for a term, by any of its names. */
  let names = null;
  function find(t) { if (!names) { names = new Map(); Object.keys(TERMS).forEach(id => [TERMS[id].name].concat(TERMS[id].also || []).forEach(n => names.set(n.toLowerCase(), id))); } return names.get(String(t).toLowerCase()); }
  const link = (id, text) => h('button', { type: 'button', class: 'tlink', onclick: () => page(id) }, text);
  /* {word} is the language, [term] is grammar: a link if the term has a page. Plain words such as "feminine" are links too. */
  function explain(s) {
    const out = h('span'); Lesson.proper(s).split(/(\{[^}]*\}|\[[^\]]*\])/).forEach(p => {
      if (!p) return; const x = p.slice(1, -1); if (p[0] === '{') return out.append(h('i', { lang: LANG, text: x })); if (p[0] === '[') return out.append(find(x) ? link(find(x), x) : h('b', { class: 'gt', text: x }));
      p.split(/\b(masculine|feminine|neuter|plural)\b/).forEach(q => out.append(find(q) && /^[a-z]+$/.test(q) ? link(find(q), q) : q));
    });
    return Lesson.tint(out);
  }
  const upper = s => s.replace(/^([[{]?)([a-z])/, (m, a, b) => a === '{' ? m : a + b.toUpperCase());

  /* ---------- the panel ---------- */
  function open(span, n, keys) {
    if (A.locked(span)) { const g = span.querySelectorAll('.w')[n].dataset.gloss; return A.toast(g || 'You can look words up once you have answered.'); }
    const R = rows(span), i = R.findIndex(r => n >= r.from && n < r.to); if (i < 0) return; show(span, i); if (keys) $('word').focus();
  }
  function show(span, i) {
    clear(); const R = rows(span), r = R[i], box = $('word'), ws = [...span.querySelectorAll('.w')], mine = ws.slice(r.from, r.to), g = mine.map(b => b.dataset.gloss).find(Boolean); at = { span, i };
    mine.forEach(b => b.classList.add('on')); const d = Explain.detail(r), dt = (a, b) => b ? [h('dt', { text: a }), h('dd', {}, b)] : [];
    const step = d2 => { const x = R[i + d2]; return h('button', { type: 'button', class: 'btn ghost', disabled: x ? null : '', onclick: () => { show(span, i + d2); $('word').focus(); } }, d2 < 0 ? 'Previous word' : 'Next word'); };
    box.replaceChildren(h('button', { type: 'button', class: 'x', 'aria-label': 'Close', onclick: () => close(true) }, '\u00d7'),
      h('div', { class: 'whead' }, h('h2', { lang: LANG, text: r.it }), Speech.ready(r.it) ? A.hear(r.it) : null), h('p', { class: 'wen', text: r.en || g || 'No translation: see the whole sentence.' }),
      g && r.en && !r.en.includes(g) ? h('p', { class: 'meta', text: 'In this text: ' + g }) : '',
      h('dl', {}, r.lem && QE.norm(r.lem) !== QE.norm(r.it) ? dt('From', h('i', { lang: LANG, text: r.lem })) : [], dt('Type', d.type && explain(upper(d.type))), dt('Here', d.here && explain(upper(d.here)))),
      d.why ? h('p', { class: 'wwhy' }, explain(d.why)) : '',
      d.table && d.table.rows ? caseTable(d.table) : d.table ? h('div', { class: 'wtable' }, h('p', { class: 'lab', text: d.table.title }), h('ul', { class: 'wforms' }, d.table.forms.map(([l, f, id], k) => h('li', { class: k === d.table.at ? 'on' : null }, id ? link(id, l) : h('span', { text: l }), h('b', { lang: LANG, text: f }))))) : '',
      h('div', { class: 'acts two' }, step(-1), step(1)));
    box.hidden = false; box.scrollTop = 0; document.body.classList.add('wordopen');
    if (!wide()) { const y = mine[0].getBoundingClientRect(), top = box.getBoundingClientRect().top; if (y.bottom > top - 12 || y.top < 60) window.scrollBy({ top: y.bottom - top * 0.6, behavior: 'instant' }); }
  }
  /* The cases of a word one under another, the singular beside the plural (Polish). */
  const caseTable = t => h('div', { class: 'wtable' }, h('p', { class: 'lab', text: t.title }), h('table', { class: 'wcases' }, h('thead', {}, h('tr', {}, h('td'), t.cols.map(c => h('th', { scope: 'col', text: c })))),
    h('tbody', {}, t.rows.map(([l, f], i) => h('tr', {}, h('th', { scope: 'row' }, link(l, l)), f.map((x, k) => h('td', { class: i === t.at[0] && k === t.at[1] ? 'on' : null, lang: LANG, text: x })))))), t.note ? h('p', { class: 'meta', text: t.note }) : null);
  function clear() { if (at) at.span.querySelectorAll('.w.on').forEach(b => b.classList.remove('on')); at = null; }
  function close(focus) { const b = at && at.span.querySelector('.w.on'); clear(); const box = $('word'); if (box) { box.hidden = true; box.replaceChildren(); } document.body.classList.remove('wordopen'); if (focus && b) b.focus({ preventScroll: true }); }

  /* ---------- grammar pages ---------- */
  /* From a page the term opens as a page of its own; during practice it opens over the question, which stays as it was. */
  function page(id) {
    const session = document.body.classList.contains('insession'), on = /^#\/grammar/.test(location.hash);
    if (at && !at.span.closest('#over') && (session || !on)) {   // remember the way back, and the lines around the word
      const near = at.span.closest('.dlg, .plainlist'), around = near ? [...near.querySelectorAll('.words')] : [at.span], all = [...document.querySelectorAll('#main .words')];
      from = { session, hash: location.hash, y: window.scrollY, i: at.i, s: around.indexOf(at.span), around, nums: around.map(x => all.indexOf(x)), word: rows(at.span)[at.i].it };
    }
    close(); if (!session) return A.go('grammar/' + id);
    const over = $('over'), way = from && from.session; $('session').inert = true;
    over.replaceChildren(h('div', { class: 'overin' }, h('button', { type: 'button', class: 'back tback', onclick: back }, '\u2039 Back to\u00a0', way ? h('i', { lang: LANG, text: from.word }) : 'the question'), h('h1', { tabindex: '-1', text: TERMS[id].name }), ...body(id)));
    over.hidden = false; over.scrollTop = 0; over.querySelector('h1').focus({ preventScroll: true });
  }
  function shut() { const over = $('over'); if (over.hidden) return; close(); over.hidden = true; over.replaceChildren(); $('session').inert = false; }
  /* Back to the word that the term was opened from. */
  function back() {
    const f = from; from = null; shut(); if (!f) return;
    if (f.session) { const s = f.around[f.s]; if (s.isConnected) { show(s, f.i); $('word').focus({ preventScroll: true }); } return; }
    waiting = f; A.go(f.hash.replace(/^#\/?/, '') || 'today');
  }
  let waiting = null;
  /* Called when a page has been drawn: opens the word again if one is waiting. */
  function drawn() {
    const f = waiting; waiting = null; if (!/^#\/grammar/.test(location.hash)) from = null; if (!f) return;
    window.scrollTo(0, f.y); const s = document.querySelectorAll('#main .words')[f.nums[f.s]]; if (!s || s.phrase !== f.around[f.s].phrase) return; show(s, f.i); const b = s.querySelector('.w.on'); if (b) b.focus({ preventScroll: true });
  }
  /* An ending such as -a stays on one line. */
  const whole = s => String(s).replace(/(^|[\s(])-(?=\S)/g, '$1\u2011');
  /* Sentences of the course with this form, at most four, each from another topic. Not during practice, which may ask for them. */
  function examples(T) {
    const out = [], used = T.uses.map(u => QE.norm(u[1])); if (!T.has) return out;
    for (const t of TOPIC_ORDER) { for (const m of QE.topic(t).models) { const l = A.line(m[0].replace(/[{}]/g, ''), 'it'), hit = rows(l).filter(x => T.has(x) && !/ or /.test(Explain.detail(x).here || '')); if (!hit.length || (/question/i.test(T.name) && !l.phrase.includes('?')) || used.includes(QE.norm(l.phrase))) continue; const b = l.querySelectorAll('.w'); hit.forEach(x => { for (let i = x.from; i < x.to; i++) b[i].classList.add('hot'); }); out.push([l, m[1]]); break; } if (out.length === 4) break; }
    return out;
  }
  /* What a grammar page says. */
  function body(id) {
    const T = TERMS[id], cell = (t, ...c) => h('section', { class: 'card' }, h('h2', { text: t }), ...c), same = TERM_GROUPS.find(g => g[1].includes(id)), seen = [], table = T.rows && T.rows();
    if (from && T.has) from.around.forEach((p, s) => rows(p).forEach((r, i) => { if (T.has(r) && !seen.some(x => x.it === r.it)) seen.push({ it: r.it, en: r.en, s, i }); }));
    const session = document.body.classList.contains('insession'), local = c => T.local && T.local.toLowerCase() !== T.name.toLowerCase() ? h('p', { class: 'meta' + c, lang: LANG, text: T.local }) : null, job = c => h('p', { class: 'tjob' + c, text: whole(T.job) }), small = session ? '' : ' narrow', more = session ? [] : examples(T);
    return [local(small), h('nav', { class: 'chips', 'aria-label': same[0] }, same[1].map(x => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(x === id), onclick: () => { if (x !== id) page(x); } }, TERMS[x].name))), session ? null : A.top(local(''), job('')), job(small),
      h('div', { class: 'tgrid' }, cell('When it is used', h('ul', { class: 'plainlist' }, T.uses.map(u => h('li', { class: 'ex' }, h('span', { class: 'meta', text: u[0] }), h('div', { class: 'exl' }, line(u[1], 'it'), Speech.ready(u[1]) ? A.hear(u[1]) : null), h('span', { text: u[2] }))))),
        table ? cell('The forms', h('div', { class: 'nt' }, h('table', {}, h('thead', {}, h('tr', {}, table[0].map(x => h('th', { scope: 'col', text: x })))), h('tbody', {}, table.slice(1).map(r => h('tr', {}, r.map((x, k) => h('td', k ? { lang: LANG, class: k === r.length - 1 ? 'hot' : null } : {}, whole(x)))))))), T.note ? h('p', { text: whole(T.note) }) : null) : T.note ? cell('Good to know', h('p', { text: whole(T.note) })) : null,
        seen.length ? cell('In this text', h('div', { class: 'chips' }, seen.slice(0, 12).map(x => h('button', { type: 'button', class: 'chip', onclick: () => { from.s = x.s; from.i = x.i; back(); } }, h('b', { lang: LANG, text: x.it }), ' ' + x.en)))) : null,
        more.length ? cell('More examples', h('ul', { class: 'plainlist' }, more.map(m => h('li', { class: 'ex' }, h('div', { class: 'exl' }, m[0], Speech.ready(m[0].phrase) ? A.hear(m[0].phrase) : null), h('span', { text: m[1] }))))) : null,
        T.latin ? h('section', { class: 'card latincell' }, h('h2', { text: 'Latin comparison' }), h('p', { text: whole(T.latin) })) : null),
      T.step ? h('p', { class: 'meta' }, 'Taught in the course: ', session ? A.stepTitle(T.step) : h('a', { href: '#/step/' + T.step, text: A.stepTitle(T.step) }), '.') : T.later ? h('p', { class: 'meta', text: T.later }) : null].filter(Boolean);
  }
  const setup = a => { A = a; h = QE.h; document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('over').hidden) { e.preventDefault(); back(); } else if (!$('word').hidden) { e.preventDefault(); close(true); } }); };
  return { setup, line, rows, close, shut, page, body, drawn, back, explain, find, link, get from() { return from; } };
})();
