/* Explains a sentence word by word (what each word means) and its grammar (what each form is), from the app's own lists: the verb
   tables, the nouns and adjectives of the topics, the vocabulary, the glosses in the texts, and content/lexicon.js for the rest.
   Where a form could be more than one thing it says so. Notes use the two marks of js/why.js: {Italian} and [term]. */
const Explain = (function () {
  const norm = QE.norm, strip = QE.strip, P = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'], NAME = () => Why.NAME;
  const GN = { ms: 'masculine singular', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural', m: 'masculine', f: 'feminine' };
  const CLIT = '(?:(?:me|te|ce|ve|glie)(?:lo|la|li|le|ne)|mi|ti|si|ci|vi|lo|la|li|le|ne|gli)', END = ['o', 'a', 'i', 'e'], K4 = ['ms', 'fs', 'mp', 'fp'];
  const SUBJ = { io: [0], tu: [1], lui: [2], lei: [2], noi: [3], voi: [4], loro: [5] };
  const RULE = { pres: 'present.a', impf: 'impf.a', fut: 'impf.b', cond: 'impf.c', prem: 'irr.b', cj: 'subj.a', ci: 'subj.b', imp: 'imper.a', ptc: 'pp.a', ger: 'tenses.d' };
  let D = null;
  function data() {
    if (D) return D;
    const w = Why.data(), forms = new Map(), word = new Map(), nums = new Map(w.nums), par = {}, en = {};
    const put = (m, k, v) => { k = norm(k); const a = m.get(k) || []; if (!a.some(b => JSON.stringify(b) === JSON.stringify(v))) a.push(v); m.set(k, a); };
    const form = (f, r) => { put(forms, f, r); if (r.p != null) { const q = par[r.inf + ':' + r.T] || (par[r.inf + ':' + r.T] = []); if (!q[r.p]) q[r.p] = norm(f); } };
    w.verbs.forEach((l, f) => l.forEach(r => { form(f, r); if (r.T === 'ptc' && r.g === 'ms' && !par[r.inf + ':ptc']) par[r.inf + ':ptc'] = f; }));
    ['present', 'impf', 'subj', 'imper', 'pp', 'irr'].forEach(t => (w.x(t).V || []).forEach(v => { if (v.en && !en[v.inf]) en[v.inf] = v.en; }));
    const E = w.V.ENTRIES, table = new Set([...w.verbs.values()].flat().map(r => r.inf)), extra = Object.keys(LEXICON.verbs);
    E.forEach(e => { if (e.code === 'v' && !en[e.it]) en[e.it] = e.en.join(', '); }); extra.forEach(v => { if (!en[v]) en[v] = LEXICON.verbs[v]; });
    /* Verbs that are in no table: the forms that are regular. All of them for -are; for -ere and -ire only those that never vary. */
    Object.keys(en).forEach(inf => {
      form(inf, { inf, T: 'inf' }); if (table.has(inf) && par[inf + ':pres'] && par[inf + ':ptc'] && par[inf + ':fut'] || !/(are|ere|ire)(si)?$/.test(inf.replace(/rsi$/, 'resi'))) return;
      const base = inf.replace(/rsi$/, 're'), c = base.slice(-3), s = base.slice(0, -3), v = c[0], has = T => par[inf + ':' + T], six = (T, l) => { if (!has(T)) l.forEach((f, p) => form(f, { inf, T, p })); };
      if (c === 'are') {
        const h = /[cg]$/.test(s) ? s + 'h' : s, i = s.endsWith('i') ? s.slice(0, -1) : h, f = s.endsWith('ci') || s.endsWith('gi') ? s.slice(0, -1) + 'er' : h + 'er';
        six('pres', [s + 'o', i + 'i', s + 'a', i + 'iamo', s + 'ate', s + 'ano']); six('cj', [i + 'i', i + 'i', i + 'i', i + 'iamo', i + 'iate', i + 'ino']); if (!has('imp')) form(s + 'a', { inf, T: 'imp', p: 1 }), form(i + 'i', { inf, T: 'imp', p: 2 });
        six('fut', ['\u00f2', 'ai', '\u00e0', 'emo', 'ete', 'anno'].map(x => f + x)); six('cond', ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'].map(x => f + x)); six('prem', ['ai', 'asti', '\u00f2', 'ammo', 'aste', 'arono'].map(x => s + x));
        if (!has('ptc')) { END.forEach((e, k) => form(s + 'at' + e, { inf, T: 'ptc', g: K4[k] })); par[inf + ':ptc'] = s + 'ato'; }
      } else if (c === 'ire' && !has('prem')) six('prem', ['ii', 'isti', '\u00ec', 'immo', 'iste', 'irono'].map(x => s + x));
      six('impf', ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'].map(x => s + v + x)); six('ci', ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'].map(x => s + v + x)); form(s + (v === 'a' ? 'ando' : 'endo'), { inf, T: 'ger' });
    });
    /* Passato remoto of the regular verbs that the tables leave out. */
    Object.keys(en).forEach(inf => { if (par[inf + ':prem'] || !/ire$/.test(inf)) return; const s = inf.slice(0, -3); ['ii', 'isti', '\u00ec', 'immo', 'iste', 'irono'].forEach((x, p) => form(s + x, { inf, T: 'prem', p })); });
    LEXICON.forms.forEach(([f, inf, T, x]) => { if (typeof x === 'string') END.forEach((e, k) => form(f.slice(0, -1) + e, { inf, T, g: K4[k] })); else form(f, { inf, T, p: x }); if (T === 'ptc') par[inf + ':ptc'] = f; });
    const noun = (sg, pl, g, m) => { put(word, sg, { k: 'n', b: sg, g: g + 's', en: m }); if (pl) put(word, pl, { k: 'n', b: sg, g: (pl === LEXICON.swap[sg] ? 'f' : g) + 'p', en: m }); };
    const many = (s, g) => /[\u00e0\u00e8\u00ec\u00f2\u00f9]$|[^aeiou]$/.test(s) ? s : /[cg]a$/.test(s) ? s.slice(0, -1) + (g === 'm' ? 'hi' : 'he') : /[^aeiou][cg]ia$/.test(s) ? s.slice(0, -2) + 'e' : /io$/.test(s) ? s.slice(0, -1) : /a$/.test(s) ? s.slice(0, -1) + (g === 'm' ? 'i' : 'e') : /[cg]o$/.test(s) && !/ico$/.test(s) ? s.slice(0, -1) + 'hi' : /[oe]$/.test(s) ? s.slice(0, -1) + 'i' : '';
    w.x('nouns').N.forEach(n => noun(n.sg, n.pl, n.g, n.en));
    const adj = (b, m) => { put(word, b, { k: 'a', b, g: /o$/.test(b) ? 'ms' : 's', en: m }); if (/o$/.test(b)) { const h = /[cg]o$/.test(b) ? 'h' : '', s = b.slice(0, -1); put(word, s + 'a', { k: 'a', b, g: 'fs', en: m }); put(word, s.replace(/i$/, '') + (/ico$/.test(b) && b !== 'antico' ? '' : h) + 'i', { k: 'a', b, g: 'mp', en: m }); put(word, s + h + 'e', { k: 'a', b, g: 'fp', en: m }); } else if (/e$/.test(b)) put(word, b.slice(0, -1) + 'i', { k: 'a', b, g: 'p', en: m }); };
    w.x('nouns').A.forEach(a => a.forms.forEach((f, k) => put(word, f, { k: 'a', b: a.m, g: a.type === '2' ? (k < 2 ? 's' : 'p') : K4[k], en: a.en })));
    E.forEach(e => { const m = e.en.join(', '); if (/^[mf]/.test(e.code)) { if (/pl/.test(e.code)) put(word, e.it, { k: 'n', b: e.it, g: e.code[0] + 'p', en: m }); else if (!word.has(norm(e.it))) noun(e.it, many(e.it, e.code[0]), e.code[0], m); } else if (e.code === 'v') return; else if (/^adj|^a/.test(e.code) && !word.has(norm(e.it))) adj(e.it, m); else put(word, e.it, { k: 'x', en: m }); });
    for (let n = 1001; n <= 2100; n++) { try { nums.set(norm(w.x('numbers').words(n)), n); } catch (e) { break; } }
    LEXICON.nouns.forEach(([sg, g, m, pl]) => { if (!word.has(norm(sg)) || pl) noun(sg, pl === undefined ? many(sg, g) : pl, g, m); });
    LEXICON.adjectives.forEach(([b, m]) => { if (!word.has(norm(b)) || word.get(norm(b)).every(r => r.k !== 'a')) adj(b, m); });
    const gl = new Map(), scan = t => (t.match(/\[[^\]|]*\|[^\]]*\]/g) || []).forEach(m => { const [a, b] = m.slice(1, -1).split('|'); gl.set(norm(a), b); });
    SITUATIONS.concat(STORIES).forEach(s => s.lines.forEach(l => scan(l[1]))); TOPIC_ORDER.forEach(t => QE.topic(t).reading.lines.forEach(l => scan(l[1])));
    /* The adverbs and set words of the vocabulary list have no grammar of their own in the tables. */
    const kind = new Map(E.filter(e => /^[dx]$/.test(e.code)).map(e => [norm(e.it), e.code === 'd' ? '[adverb]' : /^\d+$/.test(String(nums.get(norm(e.it)))) ? 'number' : '']));
    E.forEach(e => { const s = !/ /.test(e.it) && small(norm(e.it)); if (s && s[1]) kind.set(norm(e.it), s[1]); });
    return (D = { w, kind, nums, forms, word, par, en, gl });
  }
  const tokens = t => Speech.plain(t).replace(/[\u2019\u2018]/g, "'").replace(/[.,;:!?"\u201c\u201d\u00ab\u00bb()]/g, ' ').replace(/([^\s'])'(?=[^\s'])/g, "$1' ").trim().split(/\s+/).filter(x => x && x !== '/');
  const small = w => Object.hasOwn(LEXICON.small, w) ? LEXICON.small[w] : null;
  /* An infinitive, a command or a gerund with pronouns joined to it: vederlo, dimmi, scrivendolo. */
  function joined(w) {
    const d = data(), m = w.match(new RegExp('^(.+?)(' + CLIT + ')$')); if (!m) return null;
    for (const [s, r] of [[m[1] + 'e', 'inf'], [/r$/.test(m[1]) ? m[1] + 're' : '', 'inf'], [/r$/.test(m[1]) ? m[1] + 'si' : '', 'inf'], [m[1], 'imp'], [m[1], 'ger'], [m[1] + "'", 'imp']]) { const l = (d.forms.get(s) || []).find(x => x.T === r); if (l) return { r: l, c: m[2] }; }
    const two = w.match(/^(d|f|v|st)(i|a)(mm|ll|cc|nn|tt|vv)(i|o|a|e)(l[oaie]|ne)?$/); if (two) return { r: { inf: { di: 'dire', da: 'dare', fa: 'fare', va: 'andare', sta: 'stare' }[two[1] + two[2]] || 'dire', T: 'imp', p: 1 }, c: two[3][0] + two[4] + (two[5] || '') };
    return null;
  }
  /* All the readings of the word at i, the likeliest first. */
  function look(T, i) {
    const d = data(), w = norm(T[i]), prev = norm(T[i - 1] || ''), next = norm(T[i + 1] || ''), v = (d.forms.get(w) || []).map(r => Object.assign({ k: 'v' }, r)), o = (d.word.get(w) || []).slice(), s = small(w);
    const det = /^(il|lo|la|i|gli|le|l'|un|uno|una|un'|questo|questa|questi|queste|quest'|quel|quello|quella|quei|quegli|quelle|quell'|mio|mia|miei|mie|tuo|tua|suo|sua|suoi|sue|nostro|nostra|vostro|vostra|di|d'|in|a|con|per|da|ogni|molto|molta|molti|molte|senza|buon|qualche|alcune|alcuni|\d+)$/.test(prev) || w === 'bisogno' || (w === 'parte' && /^altr[ao]$/.test(prev)) || (w === 'voglia' && /^(ho|hai|ha|abbiamo|avete|hanno)$/.test(prev)) || !!(LEXICON.small[prev] && / \+ /.test(LEXICON.small[prev][1] || '')) || ((d.word.get(prev) || []).some(r => r.k === 'a') && !d.forms.has(prev) && o.some(r => r.k === 'n'));
    if (/^(\u00e8|sono|era|erano|fu|sar\u00e0)$/.test(prev) && o.some(r => r.k === 'a') && !v.some(r => r.T === 'ptc')) return o.filter(r => r.k === 'a');
    if (/^(un|il)$/.test(prev) && w === 'dolce' && !next) return o.sort((a, b) => (a.k === 'n' ? 0 : 1) - (b.k === 'n' ? 0 : 1));
    if (/^(va|vanno|viene|vengono|vada|andrebbe|venne|vennero|verr\u00e0|verranno|veniva|venivano)$/.test(prev) && v.some(r => r.T === 'ptc')) return v.filter(r => r.T === 'ptc');
    if (!v.length && !o.length && !s) { const j = joined(w); if (j) return [{ k: 'j', r: j.r, c: j.c }]; const m = w.match(/^(.*)issim([oaie])$/); if (m) for (const e of ['o', 'e', 'io']) { const b = [m[1], m[1].replace(/h$/, '')].flatMap(z => d.word.get(z + e) || []).find(r => r.k === 'a'); if (b) return [{ k: 's', b: b.b, en: b.en, g: K4[END.indexOf(m[2])] }]; } if (d.nums.has(w)) return [{ k: 'x', en: String(d.nums.get(w)), gr: 'number' }]; }
    if (s) return (v.length && LEXICON.either.includes(w) ? (det ? [] : v) : []).concat([{ k: 'f', en: s[0], gr: s[1] || '' }], o);
    if (d.gl.has(w) && !v.length && !o.length) return [{ k: 'x', en: d.gl.get(w) }];
    return det && o.length ? o.concat(v) : v.length && o.length && (v.every(r => r.T === 'ptc') || SUBJ[next]) ? o.concat(v) : v.length ? v.concat(o) : o;
  }
  const isArt = (T, i) => { const w = norm(T[i]); if (w === 'il' || w === 'i' || norm(T[i + 1] || '') === 'una') return true; const r = look(T, i + 1)[0]; return (r ? r.k !== 'v' && r.k !== 'f' && r.k !== 'j' : /^[A-Z\u00c0-\u00dd]/.test(T[i + 1] || '')) || /^(mio|mia|miei|mie|tuo|tua|tuoi|tue|suo|sua|suoi|sue|nostr[oaie]|vostr[oaie]|loro|quale|cui|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|altr[oaie]|pi\u00f9|meno)$/.test(norm(T[i + 1] || '')); };
  /* One verb form: the readings that fit the words around it. */
  function fits(T, i, l, asked) {
    const v = l.filter(r => r.k === 'v'); if (asked) { const k = v.filter(r => asked.some(a => a.inf === r.inf && a.T === r.T && a.p === r.p && (!a.g || a.g === r.g))); if (k.length) return k; }
    let k = v; const keep = f => { const z = k.filter(f); if (z.length) k = z; };
    let j = i - 1; while (j >= 0 && /^(non|mi|ti|si|ci|vi|lo|la|li|le|ne|gli|me|te|ce|ve|glie(lo|la|li|le|ne)|l'|c'|m'|t'|s'|v')$/.test(norm(T[j]))) j--;
    const s = SUBJ[norm(T[j] || '')], excl = /!/.test(T.src || ''), that = T.slice(0, i).some(x => /^(che|se|prima|bench\u00e9|sebbene|purch\u00e9|affinch\u00e9)$/.test(norm(x)));
    if (s && norm(T[j - 1] || '') !== 'e') keep(r => s.includes(r.p)); if (/^si$/.test(norm(T[i - 1] || ''))) keep(r => r.p == null || r.p === 2 || r.p === 5); keep(r => r.T !== 'imp' || (!s && (excl || (r.p === 2 && !that)))); if (!that) keep(r => r.T !== 'cj' && r.T !== 'ci'); else if (!T.slice(0, i).some(x => /^(che|prima|bench\u00e9|sebbene|purch\u00e9|affinch\u00e9)$/.test(norm(x)))) keep(r => r.T !== 'cj');
    if (j < i - 1 && norm(T[i - 1]) !== 'non') keep(r => r.T !== 'imp' || r.p === 2);   // a command to tu, noi or voi takes its pronoun at the end
    keep(r => r.T !== 'imp' || !/^(essere|avere)$/.test(r.inf)); if (/\?/.test(T.src || '')) keep(r => r.T !== 'imp');
    if (excl && !s && !that && k.some(r => r.T === 'imp' && r.p !== 2)) keep(r => r.T === 'imp');
    const b = (data().word.get(norm(T[j] || '')) || []).find(r => r.k === 'n'); if (b && !s) keep(r => r.p === (b.g[1] === 'p' ? 5 : 2)); return k;
  }
  /* A participle with essere shows whether the subject is one or several: sono uscito, sono usciti. */
  const number = (l, pt) => { if (!pt) return l; const k = l.filter(r => r.p == null || (/[oa]$/.test(pt) ? r.p < 3 : r.p > 2)); return k.length ? k : l; };
  const verbName = l => { const T = [...new Set(l.map(r => r.T))]; return T.map(t => { const p = [...new Set(l.filter(r => r.T === t && r.p != null).map(r => t === 'imp' && r.p === 2 ? 'Lei' : P[r.p]))], g = l.find(r => r.T === t && r.g); return p.length ? '[' + p.join('] or [') + '] ' + (t === 'imp' ? '[command]' : 'form of the [' + NAME()[t] + ']') : '[' + NAME()[t] + ']' + (g && g.g !== 'ms' ? ', ' + GN[g.g] : ''); }).join(', or the '); };
  const mean = inf => data().en[inf] || data().en[inf.replace(/rsi$/, 're')] || '';
  const PRO = { mi: 'me, to me', ti: 'you, to you', si: 'himself, herself, themselves', ci: 'us, to us; there', vi: 'you (voi), to you', lo: 'him, it', la: 'her, it', li: 'them', le: 'them; to her', ne: 'of it, of them', gli: 'to him, to them' };
  const pro = c => c.replace(/^(me|te|ce|ve|glie)(..)$/, '$1 + $2').split(' + ').map(x => ({ me: 'to me', te: 'to you', ce: 'to us', ve: 'to you (voi)', glie: 'to him, to her' })[x] || PRO[x] || '').join(' + ');
  /* The words of a sentence: [{ it, en, gr, lem, k }]. A compound tense is one row. asked: the readings the question wants. */
  function parse(text, asked) {
    const parts = Speech.plain(text).match(/[^.!?]+[.!?]*/g); if (parts && parts.length > 1) return parts.flatMap(x => parse(x, asked));
    const T = tokens(text), out = [], d = data(); T.src = text;
    for (let i = 0; i < T.length; i++) {
      const w = norm(T[i]), l = look(T, i), r = l[0];
      if (w === 'fa' && /^(anni|anno|mesi|mese|giorni|giorno|settimane|settimana|ore|ora|minuti|tempo)$/.test(norm(T[i - 1] || ''))) { out.push({ it: T[i], en: 'ago', gr: 'after a length of time', k: 'f' }); continue; }
      if (r && r.k === 'v' && r.inf === 'venire' && r.T !== 'ptc' && !SUBJ[norm(T[i + 1] || '')]) {   // verranno spedite: the passive with venire
        const a = (d.forms.get(norm(T[i + 1] || '')) || []).find(x => x.T === 'ptc'); if (a && a.inf !== 'essere') { out.push({ it: T[i] + ' ' + T[i + 1], lem: a.inf, en: mean(a.inf), gr: '[passive]: {' + T[i] + '} + past participle of {' + a.inf + '}', k: 'v', T: 'pas' }); i++; continue; }
      }
      if (/^(essere|avere)$/.test(r && r.inf) && r.k === 'v' && r.T !== 'ptc') {   // ho gi\u00e0 preso, siamo stati visti
        let j = i + 1; while (/^(gi\u00e0|mai|appena|sempre|ancora|anche|pi\u00f9|sicuramente|probabilmente|non|tutti|tutto)$/.test(norm(T[j] || ''))) j++;
        const pt = (d.forms.get(norm(T[j] || '')) || []).filter(x => x.T === 'ptc'), a = pt[0];
        if (a) {
          const refl = /^(mi|ti|si|ci|vi)$/.test(norm(T[i - 1] || '')) ? norm(T[i - 1]) : '', se = a.inf.replace(/e$/, 'si'), inf = refl && (d.en[se] || d.w.aux[se]) ? se : a.inf, ax = LEXICON.essere.includes(a.inf) ? 'e' : d.w.aux[a.inf], v = number(fits(T, i, l), r.inf === 'essere' ? norm(T[j]) : ''), third = (d.forms.get(norm(T[j + 1] || '')) || []).find(x => x.T === 'ptc');
          const take = n => T.slice(i, n + 1).join(' ');
          if (a.inf === 'essere' && third) { out.push({ it: take(j + 1), lem: third.inf, en: mean(third.inf), gr: '[passive]: {' + T.slice(i, j + 1).join(' ') + '} + past participle of {' + third.inf + '}', k: 'v', T: 'pas' }); i = j + 1; continue; }
          const passive = r.inf === 'essere' && !refl && ax !== 'e' && a.inf !== 'essere', X = NAME()['x:' + v[0].T], pp = [...new Set(v.filter(z => z.T === v[0].T).map(z => P[z.p]))];
          if (X && !passive) { if (refl && out.length && inf === se) out.pop(); out.push({ it: (refl && inf === se ? T[i - 1] + ' ' : '') + take(j), lem: inf, en: mean(inf), gr: '[' + pp.join('] or [') + '] form of the [' + X + ']: {' + r.inf + '} + past participle {' + norm(T[j]) + '}', k: 'v', T: 'x', aux: r.inf, refl: !!refl, r: v[0], pt: norm(T[j]) }); i = j; continue; }
          if (passive) { out.push({ it: take(j), lem: a.inf, en: mean(a.inf), gr: '{' + r.inf + '} + past participle of {' + a.inf + '}: [passive], or a description', k: 'v', T: 'pas' }); i = j; continue; }
        }
      }
      if (/^(ci|c')$/.test(w) && /^(\u00e8|sono|era|erano|sar\u00e0|saranno|sia|siano|fu|furono)$/.test(norm(T[i + 1] || '')) && T[i + 2] && look(T, i + 2)[0] && !(d.forms.get(norm(T[i + 2])) || []).some(x => x.T === 'ptc')) {
        const v = look(T, i + 1).filter(x => x.k === 'v' && x.inf === 'essere' && [2, 5].includes(x.p)); if (v.length) { out.push({ it: T[i] + (w === 'ci' ? ' ' : '') + T[i + 1], lem: 'esserci', en: 'there is, there are', gr: verbName(v.filter(x => x.T === v[0].T)) + ' of {esserci}', k: 'v', T: v[0].T }); i++; continue; }
      }
      if (/^(il|lo|la|i|gli|le|l'|li)$/.test(w)) { const art = w !== 'li' && isArt(T, i), g = { il: 'ms', lo: 'ms', la: 'fs', i: 'mp', gli: 'mp', le: 'fp' }[w]; out.push(art ? { it: T[i], en: 'the', gr: '[definite article]' + (g ? ', ' + GN[g] : ', before a vowel'), k: 'art' } : { it: T[i], en: w === "l'" ? 'him, her, it' : PRO[w], gr: w === 'gli' ? '[indirect object] pronoun' : w === 'le' ? '[object] pronoun' : '[direct object] pronoun', k: 'pro' }); continue; }
      if (!r) { const cap = /^[A-Z\u00c0-\u00dd]/.test(T[i]); out.push({ it: T[i], en: /^\d/.test(w) ? '' : cap ? 'a name' : '', gr: '', k: '' }); continue; }
      if (r.k === 'v') { const v = fits(T, i, l, asked), infs = [...new Set(v.map(x => x.inf))], one = v.filter(x => x.inf === infs[0]); out.push({ it: T[i], lem: infs[0], en: mean(infs[0]), gr: one[0].T === 'inf' ? '[infinitive]' : verbName(one) + ' of {' + infs[0] + '}', k: 'v', T: one[0].T, r: one[0] }); }
      else if (r.k === 'j') out.push({ it: T[i], lem: r.r.inf, en: mean(r.r.inf) + ' + ' + pro(r.c), gr: verbName([r.r]) + (r.r.T === 'inf' ? '' : ' of {' + r.r.inf + '}') + ' + pronoun {' + r.c + '}', k: 'j', T: r.r.T });
      else if (r.k === 'n') out.push({ it: T[i], lem: r.b, en: r.en, gr: '[noun], ' + GN[r.g] + (norm(r.b) !== w ? ' (singular {' + r.b + '})' : ''), k: 'n' });
      else if (r.k === 'a' && /s$/.test(r.g || '') && /^(italiano|inglese|francese|spagnolo|tedesco|giapponese|russo|cinese|polacco|portoghese|arabo|greco|latino)$/.test(w) && /^(parl|studi|impar|insegn|cap|il$|l'$|lo$)/.test(norm(T[i - 1] || '')) && !((look(T, i + 1)[0] || {}).k === 'n')) out.push({ it: T[i], lem: r.b, en: r.en, gr: '[noun], masculine singular', k: 'n' });   // parlo italiano: the language
      else if (r.k === 'a') out.push({ it: T[i], lem: r.b, en: r.en, gr: '[adjective], ' + (GN[r.g] || (r.g === 'p' ? 'plural' : 'singular')) + (norm(r.b) !== w ? ' of {' + r.b + '}' : ''), k: 'a' });
      else if (r.k === 's') out.push({ it: T[i], lem: r.b, en: 'very ' + r.en, gr: '[absolute superlative] of {' + r.b + '}, ' + GN[r.g], k: 's' });
      else out.push({ it: T[i], en: r.en, gr: r.gr || d.kind.get(w) || '', k: r.k });
    }
    return out;
  }
  /* The whole set of forms that a verb form belongs to. */
  function table(row, asked) {
    const d = data(), r = row.r; if (!r || r.p == null || (r.T === 'imp')) return null; let f;
    const T = row.T === 'x' ? 'x' : r.T, inf = row.lem;
    if (T === 'x') { const a = d.par[r.inf + ':' + r.T], pt = d.par[inf + ':ptc'] || d.par[inf.replace(/rsi$/, 're') + ':ptc']; if (!a || a.length < 6 || !pt) return null; const cl = /rsi$/.test(inf) ? ['mi', 'ti', 'si', 'ci', 'vi', 'si'] : null; f = a.map((x, p) => (cl ? cl[p] + ' ' : '') + x + ' ' + (r.inf === 'essere' && p > 2 ? pt.slice(0, -1) + 'i' : pt)); }
    else f = d.par[inf + ':' + T];
    return f && [0, 1, 2, 3, 4, 5].every(p => f[p]) ? { title: inf + ', ' + NAME()[T === 'x' ? 'x:' + r.T : T], forms: f.slice(0, 6), at: r.p } : null;
  }
  /* For the panel of js/words.js: what kind of word it is, which form it is here, why, and all its forms with the grammar page of each. */
  const TYPE = { n: '[noun]', a: '[adjective]', v: '[verb]', j: '[verb] with a [pronoun] joined to it', s: '[adjective]' }, NUMB = [['singular', ''], ['plural', 'plural']];
  function detail(row) {
    const type = TYPE[row.k] || '', here = row.gr.replace(/^\[(noun|adjective)\],? ?/, '').replace(/^([^:+]*) of \{[^}]*\}$/, row.lem ? '$1' : '$&').replace(/ \((singular|plural) \{[^}]*\}\)/, ''), w = norm(row.it), d = data(); let why = '', t = table(row); if (t) t = { title: t.title, forms: t.forms.map((f, p) => [P[p], f]), at: t.at };
    if (row.T === 'x') why = row.refl ? 'Reflexive verbs go with {essere}, so the participle agrees with the subject.' : row.aux === 'essere' ? '{' + row.lem + '} goes with {essere}, so the participle agrees with the subject.' : '{' + row.lem + '} goes with {avere} here.';
    else if (row.r && row.r.p != null && row.r.T !== 'imp') why = /^(cj|ci)$/.test(row.r.T) ? '' : 'The ending shows the person, so the pronoun is often left out.';
    else if (row.k === 'art' && Why.ART[w]) why = '{' + w + '} is the form ' + (Why.ART[w][1].replace('singular, ', '') || 'for every feminine plural noun') + '.';
    if (!t && /^[na]$/.test(row.k) && row.lem) {   // the singular and plural, or the four forms of an adjective
      if (!d.set) { d.set = new Map(); d.word.forEach((l, f) => l.forEach(r => { if (!/^[na]$/.test(r.k)) return; const k = r.k + r.b, m = d.set.get(k) || {}; m[r.g] = f; d.set.set(k, m); })); }
      const m = d.set.get(row.k + row.lem) || {}, keys = Object.keys(m), four = K4.filter(g => m[g]), one = keys.find(g => /s$/.test(g)), two = keys.find(g => /p$/.test(g));
      const L = row.k === 'a' && four.length === 4 ? four.map(g => [GN[g], m[g], g[1] === 'p' ? 'plural' : 'gender']) : one && two ? [[NUMB[0][0], m[one]], [NUMB[1][0], m[two], 'plural']] : null;
      if (L) t = { title: row.lem, forms: L, at: L.findIndex(x => x[1] === w) };
    }
    return { type, here, why, table: t };
  }
  /* The steps of the course whose rule a sentence shows, the most telling first. */
  function rules(text) {
    const rows = parse(text), out = [], add = k => { if (k && !out.includes(k)) out.push(k); }, irr = data().w.x('present').V.filter(v => v.irr).map(v => v.inf);
    rows.forEach(r => { if (r.T === 'pas') add('passive.a'); else if (r.T === 'x') add(r.refl ? 'pp.d' : r.aux === 'essere' ? 'pp.c' : 'pp.b'); else if (r.T && RULE[r.T] && r.T !== 'pres' && r.T !== 'ptc') add(RULE[r.T]); if (r.k === 'j') add(r.T === 'imp' ? 'imper.c' : 'pronouns.b'); });
    rows.forEach(r => { if (r.k === 'pro') add('pronouns.b'); if (r.k === 's') add('comp.c'); if (/ \+ /.test(r.gr) && r.k === 'f') add('articles.b'); });
    rows.forEach(r => { if (r.T === 'pres') add(irr.includes(r.lem) ? 'present.b' : 'present.a'); }); rows.forEach(r => { if (r.k === 'art' || r.k === 'n') add('articles.a'); });
    return out.slice(0, 2);
  }
  /* A sentence from the course with this word in it, to see it in use. */
  let book = null;
  function example(word, not) {
    if (!book) { book = []; TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => book.push([Speech.plain(m[0]), m[1]])); T.reading.lines.forEach(l => book.push([Speech.plain(l[1]), l[2]])); T.writing.forEach(w => book.push([w[1][0], w[0]])); }); SITUATIONS.forEach(s => { s.phrases.forEach(p => book.push([p[0], p[1]])); s.lines.forEach(l => book.push([Speech.plain(l[1]), l[2]])); }); STORIES.forEach(s => s.lines.forEach(l => book.push([Speech.plain(l[1]), l[2]]))); book = book.filter(b => b[1]).sort((a, b) => a[0].length - b[0].length); }
    const w = ' ' + tokens(word).map(norm).join(' ') + ' ', me = norm(not || ''); const long = b => norm(b[0]) !== me && b[0].split(' ').length > 2, hit = book.find(b => long(b) && (' ' + tokens(b[0]).map(norm).join(' ') + ' ').includes(w)); if (hit) return hit;
    /* The form itself is nowhere in the course: another form of the same verb. */
    const F = data().forms, v = F.get(w.trim()); if (!v) return null; return book.find(b => long(b) && parse(b[0]).some(r => r.k === 'v' && r.lem === v[0].inf)) || null;
  }
  /* Wrong choices for a missing word (js/ladder.js): another form of the same word, then other words in the same form, those that have been met first. */
  function others(row, met) {   // tu, Lei and voi can all be "you", so none of them is a wrong choice for another
    const d = data(), k = norm(row.it), r = row.k === 'v' ? row.r : (d.word.get(k) || []).find(x => x.k === row.k), out = [], own = []; if (!r || (row.k === 'v' && (r.p == null || row.T === 'x' || row.T === 'pas' || r.T === 'imp'))) return [];
    const share = m => String(m).split(/[,;] */).some(x => String(row.en).split(/[,;] */).includes(x)), sort = l => QE.shuffle(l).sort((a, b) => !!met(b) - !!met(a)), add = (to, x) => { if (x && norm(x) !== k && !to.includes(x)) to.push(x); }, V = d.w.V.ENTRIES;
    if (row.k === 'v') {
      QE.shuffle([1, 2, 4].includes(r.p) ? [0, 3, 5] : [0, 1, 2, 3, 4, 5].filter(p => p !== r.p)).slice(0, 1).forEach(p => add(own, (d.par[r.inf + ':' + r.T] || [])[p]));
      sort(V.filter(e => e.code === 'v' && e.it !== r.inf && !/si$| /.test(e.it) && !share(mean(e.it))).map(e => e.it)).forEach(i => { if (out.length < 6) add(out, (d.par[i + ':' + r.T] || [])[r.p]); });
    } else {
      const form = b => { for (const [f, l] of d.word) if (l.some(x => x.k === row.k && x.b === b && x.g === r.g)) return f; return ''; }, vowel = x => /^[aeiou\u00e8h]/.test(x);
      if (row.k === 'a') { const f = []; for (const [w, l] of d.word) if (w !== k && l.some(x => x.k === 'a' && x.b === r.b)) f.push(w); add(own, QE.shuffle(f)[0]); }
      sort(V.filter(e => (row.k === 'n' ? /^[mf]/ : /^a/).test(e.code) && !/ /.test(e.it) && !(row.k === 'n' && /p$/.test(r.g) && !Quick.counted(e)) && !share(e.en.join(', '))).map(e => e.it.split('/')[0])).forEach(b => { if (out.length < 6 && b !== r.b) { const f = form(b); if (f && (row.k === 'a' || vowel(f) === vowel(k))) add(out, f); } });
    }
    return own.concat(out);
  }
  /* Is this a word of the language? For js/lesson.js. */
  const knows = w => { const k = norm(w); return data().forms.has(k) || data().word.has(k) || !!look([k], 0)[0] || !!(parse(k)[0] || {}).gr; };
  return { parse, detail, table, rules, example, tokens, look: w => look([w], 0), data, SUBJ, knows, others };
})();
