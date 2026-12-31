/* Says what a wrong answer was: another form of the same verb, the wrong agreement, article or auxiliary, another word, or a slip.
   It only names forms the topics themselves hold, and says nothing when it is not sure. Notes are written with two marks:
   {word} for Italian and [term] for grammar and meanings; both are shown in the app's colour (.term). */
const Why = (function () {
  const norm = QE.norm, strip = QE.strip, P = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
  const NAME = { pres: 'present', impf: 'imperfect', fut: 'future', cond: 'conditional', prem: 'passato remoto', cj: 'present subjunctive', ci: 'imperfect subjunctive', imp: 'command', ptc: 'past participle', inf: 'infinitive', ger: 'gerund',
    'x:pres': 'passato prossimo', 'x:impf': 'pluperfect', 'x:fut': 'future perfect', 'x:cond': 'past conditional', 'x:cj': 'perfect subjunctive', 'x:ci': 'pluperfect subjunctive' };
  const GN = { ms: 'masculine singular', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural' }, K4 = ['ms', 'fs', 'mp', 'fp'];
  const SPECIAL = 'z, gn, ps or s + consonant';
  const ART = { il: ['ms', 'before most consonants'], lo: ['ms', 'before ' + SPECIAL], "l'": ['', 'singular, before a vowel'], la: ['fs', 'before a consonant'], i: ['mp', 'before most consonants'], gli: ['mp', 'before a vowel, ' + SPECIAL], le: ['fp', ''] };
  const IND = { un: 'masculine, before a vowel or most consonants', uno: 'masculine, before ' + SPECIAL, una: 'feminine, before a consonant', "un'": 'feminine, before a vowel' };
  const EITHER = ['correre', 'salire', 'scendere', 'cambiare', 'finire', 'cominciare', 'iniziare', 'passare', 'vivere', 'saltare', 'crescere', 'aumentare'];   // take either auxiliary
  const REFL = { mi: 'io', ti: 'tu', si: 'lui / lei or loro', ci: 'noi', vi: 'voi' };
  let D = null;
  function data() {
    if (D) return D;
    const x = t => QE.topic(t).extra, verbs = new Map(), agr = new Map(), bad = new Map(), aux = {}, nouns = new Map(), nums = new Map();
    const add = (m, k, v) => { k = norm(k); const a = m.get(k) || []; if (!a.some(b => JSON.stringify(b) === JSON.stringify(v))) a.push(v); m.set(k, a); };
    const six = (inf, T, forms, alt) => forms.forEach((f, p) => { [f].concat(alt && alt[p] || []).forEach(g => add(verbs, g, { inf, T, p })); });
    const infs = new Set(), four = f => [f, f.replace(/o$/, 'a'), f.replace(/o$/, 'i'), f.replace(/o$/, 'e')];
    x('present').V.forEach(v => { infs.add(v.inf); six(v.inf, 'pres', v.forms, x('present').ALT[v.inf]); });
    x('impf').V.forEach(v => { infs.add(v.inf); [['i', 'impf'], ['f', 'fut'], ['c', 'cond']].forEach(([k, T]) => six(v.inf, T, x('impf').forms(v, k))); });
    x('subj').V.forEach(v => { infs.add(v.inf); six(v.inf, 'cj', v.pres, x('subj').ALTP[v.inf]); six(v.inf, 'ci', x('subj').impForms(v)); });
    x('imper').V.forEach(v => { infs.add(v.inf); v.forms.forEach((f, k) => f.forEach(g => add(verbs, g, { inf: v.inf, T: 'imp', p: k + 1 }))); });
    x('irr').FULL.forEach(([inf, forms]) => forms.forEach((f, p) => f.forEach(g => add(verbs, g, { inf, T: 'prem', p }))));
    x('irr').V.forEach(v => { infs.add(v.inf); [0, 2, 5].forEach((p, k) => v.r[k].forEach(g => add(verbs, g, { inf: v.inf, T: 'prem', p }))); });
    const ptc = (inf, f) => four(f).forEach((g, k) => add(verbs, g, { inf, T: 'ptc', g: K4[k] }));
    x('pp').V.forEach(v => { infs.add(v.inf); aux[v.inf] = v.aux === 'a' ? 'a' : 'e'; [v.ptc].concat(x('pp').ALTP[v.inf] || []).forEach(f => ptc(v.inf, f)); if (v.irr) four(v.reg).forEach(f => bad.set(norm(f), { inf: v.inf, ptc: v.ptc })); });
    x('irr').V.forEach(v => v.pp.forEach(f => ptc(v.inf, f)));
    x('irr').V.forEach(v => v.pres.forEach(g => add(verbs, g, { inf: v.inf, T: 'pres', p: 0 })));
    infs.forEach(i => {   // the infinitive, and the two sets of forms that are regular for every verb here
      add(verbs, i, { inf: i, T: 'inf' }); if (!/(are|ere|ire)$/.test(i)) return;
      const cls = i.slice(-3), im = x('impf').forms({ inf: i, cls }, 'i'); six(i, 'impf', im);
      add(verbs, i === 'essere' ? 'essendo' : im[0].slice(0, -3) + (im[0].endsWith('avo') ? 'ando' : 'endo'), { inf: i, T: 'ger' });
    });
    [...bad.keys()].forEach(k => { if (verbs.has(k)) bad.delete(k); });
    x('nouns').A.forEach(a => a.forms.forEach((f, k) => add(agr, f, { w: a.m, g: K4[k] })));
    [x('possdem').QZ, x('possdem').QP].forEach(r => r.forEach((f, k) => add(agr, f, { w: r[0], g: K4[k] })));
    const V = QE.topic('vocab-tester').extra;
    x('nouns').N.forEach(n => add(nouns, n.sg, n.g + 's'));
    V.ENTRIES.forEach(e => { if (e.code === 'm' || e.code === 'f') add(nouns, e.it, e.code + 's'); });
    for (let n = 0; n <= 1000; n++) nums.set(norm(x('numbers').words(n)), n);
    return (D = { x, verbs, agr, bad, aux, nouns, nums, V, contr: x('articles').CONTR, arts: x('articles').ARTS });
  }
  const read = f => data().verbs.get(norm(f)) || [];

  /* "ho preso", "ci siamo fermate": pronoun, auxiliary, participle. */
  function compound(s) {
    const w = norm(s).replace(/[.!?]+$/, '').split(' '), refl = /^(mi|ti|si|ci|vi)$/.test(w[0]) ? w.shift() : ''; if (w.length !== 2) return null;
    const who = { mi: [0], ti: [1], si: [2, 5], ci: [3], vi: [4] }[refl], mine = read(w[0]).filter(r => (r.inf === 'essere' || r.inf === 'avere') && NAME['x:' + r.T]), sure = who ? mine.filter(r => who.includes(r.p)) : [], a = sure.length ? sure : mine, b = data().bad.get(w[1]), c = read(w[1]).filter(r => r.T === 'ptc');
    return a.length && (b || c.length) ? { refl, aux: a[0].inf, a, word: w[0], part: w[1], bad: b, c } : null;
  }
  function readings(s) {
    const out = read(s).slice(), c = compound(s);
    if (c && !c.bad) c.a.forEach(a => c.c.forEach(r => out.push({ inf: (c.refl && data().aux[r.inf.slice(0, -1) + 'si'] ? r.inf.slice(0, -1) + 'si' : r.inf), T: 'x:' + a.T, p: a.p })));
    return out;
  }
  const person = r => r.T === 'imp' && r.p === 2 ? 'Lei' : P[r.p];
  function name(r, o) {   // what differs from o, or everything
    const T = !o || r.T !== o.T, p = r.p != null && (!o || r.p !== o.p || r.T === 'ptc');
    if (r.T === 'imp') return p ? '[' + person(r) + ' command]' : '[command]';
    return p && T ? '[' + person(r) + '] form of the [' + NAME[r.T] + ']' : p ? '[' + person(r) + '] form' : '[' + NAME[r.T] + ']';
  }
  /* The tense a question asks for, where its id says so; otherwise only what the answer itself could be. */
  const command = (t, it) => t === 'imper' || (t === 'neg' && /command|imperative/i.test(it.explain || ''));
  function wanted(t, it, A) {
    const p = String(it.id || '').split(':'), T = t === 'present' ? 'pres' : t === 'impf' ? { i: 'impf', f: 'fut', c: 'cond' }[p[1]] : t === 'subj' ? { sp: 'cj', si: 'ci' }[p[0]] : command(t, it) ? 'imp' : t === 'irr' ? { pr: 'pres', rm: 'prem', tf: 'prem', pp: 'ptc' }[p[0]] : '';
    const cue = (it.prompt || '').match(/(?:\(|^|che )(io|tu|lui|lei|noi|voi|loro)\b/i), n = cue ? { io: 0, tu: 1, lui: 2, lei: 2, noi: 3, voi: 4, loro: 5 }[cue[1].toLowerCase()] : -1;
    const keep = (l, f) => { const k = l.filter(f); return k.length ? k : l; };
    if (T) A = keep(A, r => r.T === T);
    if (t === 'subjuse') A = keep(A, r => /cj|ci/.test(r.T));
    if (!T) { const said = [...new Set(A.map(r => r.T))].filter(k => new RegExp('\\b' + NAME[k].replace('imperfect', 'imperf(?:ect|etto)') + '\\b', 'i').test(it.explain || '')); if (said.length === 1) A = keep(A, r => r.T === said[0]); }
    if (n >= 0) A = keep(A, r => r.p === n);
    const inf = [...new Set(A.map(r => r.inf))].filter(i => new RegExp('\\b' + i + '\\b', 'i').test(it.prompt || '')); if (inf.length === 1) A = A.filter(r => r.inf === inf[0]);
    return A;
  }
  function verb(given, A, model, cmd, cue) {
    const G = readings(given), g = norm(given); if (!G.length || !A.length) return '';
    const pairs = []; G.forEach(r => A.forEach(a => { if (r.inf === a.inf) pairs.push({ r, a, d: (r.T !== a.T) + ((r.p != null && a.p != null && r.p !== a.p) ? 1 : 0) + (r.g && a.g && r.g !== a.g ? 1 : 0) }); }));
    if (!pairs.length) {
      const from = [...new Set(G.map(r => r.inf))], to = [...new Set(A.map(r => r.inf))];
      if (!model && from.length === 1 && to.length === 1 && /^(avere|essere) (avere|essere)$/.test(from[0] + ' ' + to[0]) && !/\b(avere|essere)\b/.test(cue || '')) return 'You used [' + from[0] + '], but this needs [' + to[0] + '].';
      return !model && from.length < 3 && to.length === 1 ? '{' + g + '} is from {' + from.join('} or {') + '}, not {' + to[0] + '}.' : '';
    }
    const least = Math.min(...pairs.map(p => p.d)); if (!least) return '';
    let best = pairs.filter(p => p.d === least);
    [p => p.r.T === p.a.T, p => cmd ? p.r.T === 'imp' : p.r.T !== 'imp', p => p.r.T !== 'ptc'].forEach(f => { const k = best.filter(f); if (k.length) best = k; });
    if (best[0].r.T === 'ptc' && best[0].a.T === 'ptc') return agree(g, best.map(p => p.r.g), best.map(p => p.a.g));
    const say = best.map(({ r, a }) => { const n = name(r, a), m = name(a, r); return model ? '{' + g + '} is the ' + n + '; the model has the ' + m + '.' : '{' + g + '} is the ' + n + ', not the ' + m + '.'; }), all = [...new Set(say)];
    if (all.length === 1) return all[0];
    /* One form for several persons ("abbia"), or an answer that could be more than one form. */
    const one = f => { const l = [...new Set(best.map(f))]; return l.length === 1 ? l[0] : null; }, T = one(p => p.r.T), T2 = one(p => p.a.T), p2 = one(p => p.a.p), ps = [...new Set(best.map(p => p.r.p))].filter(n => n != null).sort();
    if (T && T !== 'imp' && ps.length) {
      const who = '[' + ps.map(n => P[n]).join(', ').replace(/, ([^,]*)$/, ' or $1') + '] form', same = T2 === T;
      return '{' + g + '} is the ' + who + (same ? '' : ' of the [' + NAME[T] + ']') + (same && p2 != null ? ', not the [' + P[p2] + '] form' : '') + '.';
    }
    const own = [...new Set(best.map(p => name(p.r)))];
    return own.length < 3 ? '{' + g + '} is the ' + own.join(' or the ') + '.' : '';
  }
  function agree(g, has, needs) {
    const set = (l, i) => [...new Set(l.map(k => k[i]))], word = { m: 'masculine', f: 'feminine', s: 'singular', p: 'plural' }, a = [], b = [];
    [0, 1].forEach(i => { const x = set(has, i), y = set(needs, i); if (x.length === 1 && y.length === 1 && x[0] !== y[0]) { a.push(word[x[0]]); b.push(word[y[0]]); } });
    return a.length ? '{' + g + '} is [' + a.join(' ') + '], not [' + b.join(' ') + '].' : '';
  }
  function perfect(given, answer, A) {
    const g = compound(given), a = compound(answer); if (!a) return '';
    if (!g) return '';
    const inf = a.c[0] && a.c[0].inf, same = g.bad ? g.bad.inf === inf : g.c.some(r => a.c.some(q => q.inf === r.inf)); if (!same) return '';
    const out = [], shown = a.refl ? inf.slice(0, -1) + 'si' : inf;
    if (g.aux !== a.aux) out.push('You used [' + g.aux + '], but {' + shown + '} takes [' + a.aux + '] here.');
    if (a.refl && !g.refl) out.push('The reflexive pronoun {' + a.refl + '} is missing.');
    if (g.bad) out.push('The past participle is irregular: {' + g.bad.ptc + '}, not {' + g.part + '}.');
    const T = r => r.map(z => z.T), ps = A.filter(r => r.p != null).map(r => r.p), gp = g.a.filter(z => T(a.a).includes(z.T));
    if (!gp.length) { const n = [...new Set(T(g.a))], m = [...new Set(T(a.a))]; if (n.length === 1 && m.length === 1) out.push('{' + norm(given) + '} is the [' + NAME['x:' + n[0]] + '], not the [' + NAME['x:' + m[0]] + '].'); }
    else if (ps.length && !gp.some(z => ps.includes(z.p))) out.push('{' + g.word + '} is the [' + [...new Set(gp.map(z => P[z.p]))].join(' or ') + '] form, not the [' + [...new Set(ps)].map(n => P[n]).join(' or ') + '] form.');
    if (!g.bad && g.aux === a.aux && g.part !== a.part) { const w = agree(g.part, g.c.map(r => r.g), a.c.map(r => r.g)); if (w) out.push(w); }
    return out.slice(0, 2).join(' ');
  }

  /* Articles and the words that behave like them. Split "l'amico" and "il libro" into the article and the rest. */
  const split = s => { const m = norm(s).match(/^([^\s']+'|\S+)(?:\s*(.*))$/); return m ? [m[1], m[2]] : [norm(s), '']; };
  function article(given, answer, plain) {
    const [g, gr] = split(given), [a, ar] = split(answer), d = data(); if (g === a || (gr !== ar && gr)) return '';
    const what = k => { const [n, w] = ART[k]; return n ? '[' + GN[n] + ']' + (w && !plain ? ', ' + w : '') : w; };
    if (Object.hasOwn(ART, g) && Object.hasOwn(ART, a)) return '{' + g + '} is ' + what(g) + '.';
    if (Object.hasOwn(IND, g) && Object.hasOwn(IND, a)) return '{' + g + '} is ' + IND[g].replace(/^\w+/, '[$&]') + '.';
    if ((Object.hasOwn(IND, g) && Object.hasOwn(ART, a)) || (Object.hasOwn(ART, g) && Object.hasOwn(IND, a))) return '{' + g + '} is the [' + (Object.hasOwn(IND, g) ? 'indefinite' : 'definite') + '] article, not the [' + (Object.hasOwn(IND, g) ? 'definite' : 'indefinite') + '].';
    const find = f => { for (const p in d.contr) { const i = d.contr[p].indexOf(f); if (i >= 0) return [p, d.arts[i]]; } return null; }, x = find(g), y = find(a);
    if (x && y) return '{' + g + '} is {' + x[0] + '} + {' + x[1] + '}, not {' + y[0] + '} + {' + y[1] + '}.';
    for (const M of [d.x('possdem').QM, d.x('possdem').BM]) { const h = f => Object.keys(M).find(k => M[k] === f); if (h(g) && h(a)) return '{' + g + '} follows {' + h(g) + '}: ' + what(h(g)) + '.'; }
    return '';
  }
  function owner(given, answer) {   // il nostro cane
    const { PF, P: L } = data().x('possdem'), cut = s => { let w = norm(s).split(' '), art = ''; if (/^(il|la|i|le|lo|gli)$/.test(w[0])) art = w.shift(); return { art, w: w[0], rest: w.slice(1).join(' ') }; };
    const g = cut(given), a = cut(answer), find = f => { for (const k in PF) { const n = PF[k].map((x, i) => x === f ? K4[i] : '').filter(Boolean); if (n.length) return { k, n }; } return null; }, x = find(g.w), y = find(a.w); if (!x || !y) return '';
    const mean = k => L.find(r => r[0] === k)[1], out = [];
    if (x.k !== y.k) out.push('{' + g.w + '} means [' + mean(x.k) + '], not [' + mean(y.k) + '].'); else { const w = agree(g.w, x.n, y.n); if (w) out.push(w); }
    if (a.rest || g.rest) { if (a.art && !g.art) out.push('The article {' + a.art + '} is missing.'); else if (!a.art && g.art) out.push('There is no article here.'); }
    return out.join(' ');
  }
  function adjective(given, answer) {
    const [g, gr] = split(given), [a, ar] = split(answer), d = data(); if (gr !== ar) return '';
    const G = d.agr.get(g) || [], A = d.agr.get(a) || [], w = G.map(r => r.w).find(k => A.some(r => r.w === k)); if (!w) return '';
    return agree(g, G.filter(r => r.w === w).map(r => r.g), A.filter(r => r.w === w).map(r => r.g));
  }
  function pronoun(t, it, given, answer) {
    const { OB } = data().x('pronouns'), p = it.id.split(':');
    if (p[0] === 'ob') {
      const mine = k => OB[k].forms.map((f, i) => f === norm(given) ? OB[k].labels[i] : '').filter(Boolean), here = mine(p[1]); if (here.length) return '{' + norm(given) + '} means [' + here.join('] or [') + '].';
      const k = Object.keys(OB).filter(z => mine(z).length); return k.length ? '{' + norm(given) + '} is a [' + k.map(z => OB[z].name.toLowerCase().replace(/ pronoun.*/, '')).join('] or [') + '] pronoun.' : '';
    }
    const g = norm(given).replace(/[.!?]+$/, '').split(' '), a = norm(answer).replace(/[.!?]+$/, '').split(' ');
    if (p[0] === 'cb' && g.length === 2 && a.length === 2 && g[0] === a[1]) return 'The other way round: the [indirect] pronoun comes first.';
    const END = { lo: 'ms', la: 'fs', li: 'mp', le: 'fp' }, at = g.length === a.length ? g.map((w, i) => i).filter(i => g[i] !== a[i]) : [];
    if (at.length === 1) { const m = g[at[0]].match(/^(glie|)(lo|la|li|le)$/), n = a[at[0]].match(/^(glie|)(lo|la|li|le)$/); if (m && n && m[1] === n[1] && !(it.kind === 'i')) return agree(m[2], [END[m[2]]], [END[n[2]]]).replace(/\.$/, '') + (m[1] ? ', in {' + g[at[0]] + '}.' : '.'); }
    return '';
  }
  function vocab(it, given) {
    const { ENTRIES: E, display } = data().V, [k, n] = it.id.split(':'), e = E[+n], g = norm(given), two = l => [...new Set(l)].slice(0, 2);
    if (k === 'ie') { const hit = two(E.filter(x => x !== e && norm(x.en[0]) === g).map(display)); return hit.length ? '[' + given + '] is {' + hit.join('} or {') + '}.' : ''; }
    const noun = /^(m|f)/.test(e.code), [art, rest] = split(given);
    if (noun && rest === norm(e.it) && (Object.hasOwn(ART, art) || Object.hasOwn(IND, art))) return Object.hasOwn(IND, art) ? 'Right word, but it needs the [definite] article.' : article(given, display(e)) + ' {' + e.it + '} is [' + (e.code[0] === 'f' ? 'feminine' : 'masculine') + (/pl/.test(e.code) ? ' plural' : '') + '].';
    const bare = noun && rest ? rest : g, hit = E.filter(x => x !== e && (norm(display(x)) === g || norm(x.it) === bare)); if (hit.length) return '{' + g + '} means [' + two(hit.map(x => x.en[0])).join('] or [') + '].';
    if (e.code === 'v') { const r = read(g).filter(z => z.inf === e.it && z.T !== 'inf'); if (r.length) return '{' + g + '} is the ' + (r[0].T === 'ptc' ? '[past participle]' : name(r[0])) + ': give the [infinitive].'; }
    const N = data().x('nouns').N.find(x => x.sg === e.it); if (noun && N && N.pl !== N.sg && norm(N.pl) === bare) return '{' + bare + '} is the [plural]: give the [singular].';
    return '';
  }
  function oneOff(a, b) { a = norm(a); b = norm(b); if (a === b || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); }
  function slip(given, answers) {
    if (answers.some(a => strip(norm(a)) === strip(norm(given)))) return 'The letters are right: check the [accent].';
    return norm(given).length > 3 && !read(given).length && answers.some(a => oneOff(given, a)) ? 'Nearly: one letter is different.' : '';
  }

  /* The note for a question from topic t (or a vocabulary question), or ''. */
  function note(t, it, given, typed) {
    given = String(given || '').replace(/[.!?]+$/, '').trim(); if (!given || it.kind === 'understand') return '';
    const id = String(it.id || ''), ans = it.answers.map(a => a.replace(/[.!?]+$/, '')), a = ans[0]; if (ans.some(x => norm(x) === norm(given))) return '';
    let s = '';
    if (/^(ie|ei):/.test(id)) s = vocab(it, given);
    else if (it.lang === 'en-GB') return '';
    else if (t === 'numbers' && /^nm:/.test(id)) { const n = data().nums.get(norm(given)); s = n == null ? '' : '{' + norm(given) + '} is [' + n + '].'; }
    else if (t === 'numbers' && /^or:/.test(id)) { const n = data().nums.get(norm(given)); s = n == null ? '' : '{' + norm(given) + '} is the [cardinal] number ' + n + ', not the [ordinal].'; }
    else if (t === 'nouns' && /^pl:/.test(id)) { if (norm(given) === norm(id.split(':')[1])) s = '{' + norm(given) + '} is still the [singular].'; }
    else if (t === 'si' && REFL[norm(given)] && REFL[norm(a)]) s = '{' + norm(given) + '} goes with [' + REFL[norm(given)] + '], not [' + REFL[norm(a)] + '].';
    else if (t === 'pronouns') s = pronoun(t, it, given, a);
    else if (t === 'possdem' && /^(ph|mk|ps|qs|qb)/.test(id) && owner(given, a)) s = owner(given, a);
    else {
      const cmd = command(t, it), bare = x => cmd ? x.replace(/^non /i, '') : x, A = wanted(t, it, ans.map(bare).flatMap(readings)), b = data().bad.get(norm(given));
      s = b && ans.some(x => readings(x).some(q => q.T === 'ptc' && q.inf === b.inf)) ? '{' + norm(given) + '} would be the regular form, but {' + b.inf + '} is irregular.' : ans.map(x => perfect(given, x, A)).find(Boolean) || ((t === 'articles' || t === 'possdem') && (article(given, a) || adjective(given, a))) || (cmd && /^non /i.test(a) !== /^non /i.test(given) ? '' : verb(bare(given), A, false, cmd, it.prompt)) || article(given, a, t === 'rel') || adjective(given, a);
      if (!s && /^[mc]\d+$/.test(id)) { const E = data().V.ENTRIES, h = E.filter(e => norm(e.it) === norm(given)), y = E.filter(e => norm(e.it) === norm(a)); if (h.length === 1 && y.length && h[0].code === y[0].code) s = '{' + norm(given) + '} means [' + h[0].en[0] + '].'; }
    }
    return s || (typed ? slip(given, ans) : '');
  }

  /* A whole sentence against a model. sure: an error whatever was meant (il casa, ho andato, ho prenduto, a word misspelt in the middle).
     Anything that could be another way of saying it is only described, and the learner decides. */
  const INVAR = ['foto', 'moto', 'auto', 'radio', 'cinema', 'serie', 'specie', 'fine', 'capitale', 'fronte'], CAN_BE_PRONOUN = ['lo', 'la', "l'", 'le', 'gli'];
  const family = w => Object.hasOwn(ART, w) ? 'd' : Object.hasOwn(IND, w) ? 'i' : Object.keys(data().contr).find(p => data().contr[p].includes(w)) || '';
  const genderOf = w => { const c = data().contr, f = family(w), k = f === 'd' ? w : f === 'i' ? '' : f ? data().arts[c[f].indexOf(w)] : ''; return f === 'i' ? (w === 'un' || w === 'uno' ? 'ms' : 'fs') : k ? ART[k][0] : ''; };
  let known = null;
  function lexicon() {
    if (known) return known; const d = data(); known = new Set([...d.verbs.keys(), ...d.agr.keys()]); const add = x => words(x).forEach(w => known.add(w));
    d.V.ENTRIES.forEach(e => add(e.it)); Object.keys(STEPS).forEach(t => { const T = QE.topic(t); T.models.forEach(m => add(m[0])); T.reading.lines.forEach(l => add(l[1])); T.writing.forEach(w => w[1].forEach(add)); });
    SITUATIONS.forEach(x => { x.lines.forEach(l => { add(l[1]); (l[4] || []).forEach(add); }); x.phrases.forEach(f => { add(f[0]); (f[2] || []).forEach(add); }); });
    return known;
  }
  const words = s => norm(s).replace(/<[^>]*>|[.,;:!?"“”*_[\]()]/g, ' ').replace(/'/g, "' ").trim().split(/\s+/);
  function sentence(given, answers) {
    const d = data(), g = words(given), soft = [];
    for (const x of answers) {
      const a = words(x); if (a.length !== g.length) continue;
      const at = g.map((w, i) => i).filter(i => g[i] !== a[i]); if (!at.length || at.length > 3) continue;
      for (const i of at) {
        const next = g[i + 1] === a[i + 1] ? g[i + 1] : '', b = d.bad.get(g[i]), kin = read(a[i]);
        if (b && kin.some(r => r.T === 'ptc' && r.inf === b.inf)) return { sure: true, note: 'The past participle of {' + b.inf + '} is irregular: {' + b.ptc + '}, not {' + g[i] + '}.' };
        const n = next && d.nouns.get(next), one = n && n.length === 1 && /[aeiou]$/.test(next) && !/(ista|ante|ente)$/.test(next) && !INVAR.includes(next);
        const fam = one && family(g[i]), slot = !(CAN_BE_PRONOUN.includes(g[i]) && CAN_BE_PRONOUN.includes(a[i])), right = genderOf(a[i]);
        if (fam && fam === family(a[i]) && slot && (right === n[0] || !right)) return { sure: true, note: '{' + next + '} is [' + GN[n[0]] + '], so {' + a[i] + '}, not {' + g[i] + '}.' };
        const p = next && read(next).filter(r => r.T === 'ptc' && d.aux[r.inf] === 'e' && !EITHER.includes(r.inf)), own = p && (/^(mi|ti|si|ci|vi)$/.test(g[i - 1] || '') || !read(next).some(r => r.T === 'ptc' && d.aux[r.inf] === 'a')), of = w => read(w).filter(r => r.inf === 'essere' || r.inf === 'avere');
        if (p && p.length && own && of(g[i]).some(r => r.inf === 'avere' && of(a[i]).some(q => q.inf === 'essere' && q.T === r.T && q.p === r.p))) return { sure: true, note: 'You used [avere], but {' + p[0].inf + '} takes [essere].' };
        const w = g[i], m = a[i], k = [...w].findIndex((c, j) => c !== m[j]);
        if (at.length === 1 && w.length > 4 && m.length > 4 && k >= 0 && (k < Math.min(w.length, m.length) - 3 || (d.nouns.has(m) && k < m.length - 2)) && oneOff(w, m) && !lexicon().has(w)) return { sure: true, note: 'Nearly: one letter is different in {' + w + '}.' };
      }
      if (!soft.length) at.forEach(i => { const w = verb(g[i], read(a[i]), true); if (w) soft.push(w); });
    }
    return { sure: false, note: soft.slice(0, 2).join(' ') };
  }
  function show(s) {
    if (!s) return ''; const p = QE.h('p', { class: 'why-note' });
    Lesson.proper(s).split(/(\{[^}]*\}|\[[^\]]*\])/).forEach(x => { if (x) p.append(/^[{[]/.test(x) ? QE.h(x[0] === '{' ? 'i' : 'b', { class: x[0] === '{' ? 'fw' : 'term', lang: x[0] === '{' ? 'it' : null, text: x.slice(1, -1) }) : x); });
    return Lesson.tint(p);
  }
  return { note, sentence, show, data, NAME, ART, asked: (t, it) => wanted(t, it, it.answers.flatMap(a => readings(a.replace(/[.!?]+$/, "")))), readings };
})();
