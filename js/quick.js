/* Quick questions: one small fact at a time, with answers to choose from. The sounds are written out in content/sounds.js; the questions on words are made from the word list
   and the tables of the topics, only for words that the learner has met. A question is a key in the saved progress, so never change what a key means:
   q:so:ch  the sound of a spelling        q:sp:ch  the spelling of a sound        q:ge:mare|m  the gender of a noun        q:qs:mare|m  questo, questa...
   q:ar:mare|m  il, lo, l', la        q:ai:mare|m  un, uno, una, un'        q:ap:mare|m  i, gli, le        q:pl:mare|m  the plural
   q:pe:parlare:0  which person a form is        q:vf:parlare:0  the form for a person        q:pt:fare  the past participle        q:ax:andare  avere or essere */
const Quick = (function () {
  const WHO = ['I', 'you (singular)', 'he or she', 'we', 'you (plural)', 'they'], ME = ['mi', 'ti', 'si', 'ci', 'vi', 'si'], uniq = l => [...new Set(l)], up = w => w[0].toUpperCase() + w.slice(1), pick = (l, n) => QE.shuffle(l).slice(0, n);
  /* The kinds of question. step: where each type is taught. */
  const KINDS = [
    { id: 'letters', t: 'Sounds and spelling', d: 'Which sound a spelling has, and how a sound is written' },
    { id: 'gender', t: 'Gender', d: 'Masculine or feminine; questo or questa', step: 'nouns.a' },
    { id: 'articles', t: 'Articles', d: 'Il, lo, la or l\'; un, uno, una or un\'; i, gli or le', step: 'articles.a' },
    { id: 'plurals', t: 'Plurals', d: 'The plural of a noun', step: 'nouns.a' },
    { id: 'verbs', t: 'Verb endings', d: 'Who a form is about, and the form for each person', step: 'present.a' },
    { id: 'past', t: 'Past participles', d: 'Fatto, detto, preso, and avere or essere', step: 'pp.a' }];
  const TYPE = { so: ['letters'], sp: ['letters'], ge: ['gender', 'nouns.a'], qs: ['gender', 'possdem.b'], ar: ['articles', 'articles.a'], ai: ['articles', 'articles.a'], ap: ['articles', 'nouns.a'], pl: ['plurals', 'nouns.a'], pe: ['verbs'], vf: ['verbs'], pt: ['past', 'pp.a'], ax: ['past', 'pp.c'] };
  const type = k => k.split(':')[1], kindOf = k => TYPE[type(k)][0];
  /* Left out: nouns for a man or a woman alike, names of months, nouns with two plurals, and nouns that are not usually counted. */
  const EITHER = 'dentista inglese francese'.split(' '), MONTH = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre Natale Pasqua'.split(' ');
  const TWO = 'dito braccio ginocchio orecchio osso muro arancia valigia stomaco'.split(' ');
  const MASS = ('autunno inverno estate primavera pane latte burro prosciutto riso caff\u00e8 t\u00e8 zucchero sale carne pasta frutta acqua calcio tennis nuoto pallacanestro pallavolo musica tempo sole vento neve pioggia inquinamento ambiente mondo raffreddore bagno piano futuro matematica storia geografia arte informatica natura energia aria terra salute febbre tosse medicina luce paura gioia erba luna sabbia ' +
    'fiducia fame sete nebbia pace povert\u00e0 plastica pelle influenza immigrazione disoccupazione olio turismo volontariato riciclaggio clima sangue riscaldamento bronzo marmo televisione sport cielo fuoco sciopero societ\u00e0 cioccolato posta').split(' ');
  let D = null;
  function data() {
    if (D) return D; const x = Explain.data(), N = Why.data().x('nouns').N, pl = new Map();
    x.word.forEach((l, f) => l.forEach(r => { if (r.k === 'n' && /^[mf]p$/.test(r.g) && r.b !== undefined && !pl.has(r.b)) pl.set(r.b, { pl: f, g: r.g[0] }); })); N.forEach(n => pl.set(n.sg, { pl: n.pl, g: n.pg })); pl.set('tempio', { pl: 'templi', g: 'm' }); pl.set('re', { pl: 're', g: 'm' });
    return (D = { pl, par: x.par, pp: new Map(Why.data().x('pp').V.map(v => [v.inf, v])), two: Why.data().x('pp').ALTP });
  }
  const noun = e => (e.code === 'm' || e.code === 'f') && !/ /.test(e.it) && !EITHER.includes(e.it);
  const present = v => { const f = data().par[v + ':pres'], r = /rsi$/.test(v); return f && f.filter(Boolean).length === 6 ? f.map((y, p) => (r && !/ /.test(y) ? ME[p] + ' ' : '') + y) : null; };
  const counted = e => noun(e) && !MASS.includes(e.it) && !MONTH.includes(e.it) && !TWO.includes(e.it) && data().pl.has(e.it);
  function wordKeys(e) {
    const id = e.it + '|' + e.code, d = data();
    if (e.code === 'v') {
      const f = present(e.it), k = f ? f.flatMap((x, p) => (f.indexOf(x) === f.lastIndexOf(x) ? ['q:pe:' + e.it + ':' + p] : []).concat('q:vf:' + e.it + ':' + p)) : [];
      return k.concat(d.pp.has(e.it) ? (/rsi$/.test(e.it) ? [] : ['q:pt:' + e.it]).concat('q:ax:' + e.it) : []);
    }
    if (!noun(e)) return []; const k = ['q:ge:' + id, 'q:qs:' + id]; if (!MONTH.includes(e.it)) k.push('q:ar:' + id);
    return counted(e) ? k.concat('q:ai:' + id, 'q:ap:' + id, 'q:pl:' + id) : k;
  }
  const keys = (kind, words) => (kind === 'letters' ? SOUNDS.flatMap(l => ['q:so:' + l.k].concat(l.back ? ['q:sp:' + l.k] : [])) : uniq(words.flatMap(wordKeys))).filter(k => kindOf(k) === kind);
  /* The step that teaches what a question asks, or '' for the sounds. */
  const irregular = 'essere avere andare fare stare potere volere dovere dare dire venire sapere uscire bere scegliere rimanere salire tenere sedersi'.split(' ');
  const step = k => { const [, t, w] = k.split(':'); return t === 'pe' || t === 'vf' ? (irregular.includes(w) ? 'present.b' : 'present.a') : TYPE[t][1] || ''; };

  const vowel = w => /^[aeiou\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9h]/i.test(w), special = w => /^(z|s[^aeiou]|gn|ps|pn|x|y)/i.test(w);
  const the = (w, g) => vowel(w) ? "l'" : g === 'f' ? 'la' : special(w) ? 'lo' : 'il', an = (w, g) => g === 'f' ? (vowel(w) ? "un'" : 'una') : special(w) ? 'uno' : 'un', thes = (w, g) => g === 'f' ? 'le' : vowel(w) || special(w) ? 'gli' : 'i';
  const join = (a, w) => a + (a.endsWith("'") ? '' : ' ') + w, sex = g => g === 'f' ? 'feminine' : 'masculine';
  const start = w => vowel(w) ? 'a vowel' : /^z/i.test(w) ? 'z' : /^s[^aeiou]/i.test(w) ? 's and another consonant' : /^(gn|ps|pn)/i.test(w) ? w.slice(0, 2) : 'an ordinary consonant';
  const SHORT = { foto: 'fotografia', auto: 'automobile', moto: 'motocicletta' };
  function whyGender(w, g) {
    const m = g === 'm', is = ', so it is ' + sex(g) + '.', U = up(w);
    if (w === 'mano') return 'Mano ends in -o, but it is feminine, as manus is in Latin: learn it with la.';
    if (SHORT[w]) return U + ' is short for ' + SHORT[w] + is;
    if (/(t\u00e0|t\u00f9)$/.test(w) && !m) return 'Nouns in -' + w.slice(-2) + ' are feminine.';
    if (/d\u00ec$/.test(w)) return 'The days of the week are masculine, apart from domenica.'; if (MONTH.includes(w) && m && w !== 'Natale') return 'The months are all masculine.';
    if (/[\u00e0\u00e8\u00ec\u00f2\u00f9]$/.test(w)) return w === 'pap\u00e0' ? 'It means a man, so it is masculine.' : U + ' is masculine: its ending does not show the gender, so learn it with il.';
    if (/^(padre|marito|re|ingegnere|infermiere|cameriere)$/.test(w)) return 'It is used of a man, so it is masculine.';
    if (/^(madre|moglie)$/.test(w)) return 'It means a woman, so it is feminine.';
    if (/ore$/.test(w) && m) return 'Nouns in -ore are nearly always masculine.';
    if (/ione$/.test(w) && !m) return 'Nouns in -ione are nearly always feminine.';
    if (/ma$/.test(w) && m) return w === 'cinema' ? 'Cinema is short for cinematografo, so it is masculine.' : 'Many nouns in -ma come from Greek, and these are masculine.';
    if (w === 'pianeta') return 'Pianeta comes from Greek and is masculine, though it ends in -a.';
    if (/o$/.test(w)) return 'It ends in -o, so it is masculine.'; if (/a$/.test(w)) return 'It ends in -a, so it is feminine.';
    if (/e$/.test(w)) return 'Nouns in -e can be either. ' + U + ' is ' + sex(g) + ': learn it with its article, ' + join(vowel(w) ? an(w, g) : the(w, g), w) + '.';
    return m ? 'Nouns that end in a consonant are nearly always masculine.' : U + ' is feminine: learn it with la.';
  }
  function whyPlural(w, p, g, pg) {
    if (w === 'uomo') return 'Uomo is irregular: uomini.'; if (w === 'uovo') return 'Uovo is masculine, but its plural is feminine and ends in -a: le uova.'; if (w === 'tempio') return 'Tempio has the plural templi, with an l from the Latin templum.'; if (w === 'mano') return 'Mano changes -o to -i, and stays feminine: le mani.';
    if (w === p) return /[\u00e0\u00e8\u00ec\u00f2\u00f9]$/.test(w) ? 'Nouns that end in a stressed vowel do not change.' : /[^aeiou]$/.test(w) ? 'Nouns that end in a consonant do not change.' : /^(foto|auto|moto|cinema|radio)$/.test(w) ? 'Shortened words do not change.' : up(w) + ' does not change.';
    if (/[cg]a$/.test(w)) return 'An h is added before -e, to keep the ' + w.slice(-2, -1) + ' hard.'; if (/[cg]hi$/.test(p) && /[cg]o$/.test(w)) return 'An h is added before -i, to keep the ' + w.slice(-2, -1) + ' hard.';
    if (w === 'amico') return 'Amico is an exception: it takes -ci, with a soft c.'; if (/co$/.test(w)) return 'The stress is on the third syllable from the end, so -co becomes -ci, with a soft c.';
    if (/[^aeiou][cg]ia$/.test(w)) return 'After a consonant, -cia and -gia lose the i.'; if (/ia$/.test(w)) return 'Nouns in -ia change it to -ie.';
    if (w === 'zio') return 'The i of zio is stressed, so both are kept: zii.'; if (/io$/.test(w)) return 'The i of -io is not stressed here, so the plural has only one.';
    if (/a$/.test(w) && g === 'm') return 'Masculine nouns in -a change it to -i.'; return 'Nouns in -' + w.slice(-1) + ' change it to -' + p.slice(-1) + '.';
  }
  /* Three wrong plurals: the word with other endings, never one that is also right. */
  function wrongPlurals(w, p) {
    const s = w.replace(/[aeiou]$/, ''), b = s.replace(/i$/, ''), l = w === p ? [w + (/[^aeiou]$/.test(w) ? 'i' : ''), s.replace(/[\u00e0\u00e8\u00ec\u00f2\u00f9]$/, '') + 'i', s.replace(/[\u00e0\u00e8\u00ec\u00f2\u00f9]$/, '') + 'e', w + 's', w + 'e'] : [w].concat(/[cg]$/.test(s) ? [s + 'hi', s + 'he', s + 'i', s + 'e'] : /i$/.test(s) ? [s + 'i', s + 'e', b + 'i', b + 'e'] : [s + 'i', s + 'e', s + 'a', s + 'o']);
    return pick(uniq(l).filter(x => x !== p), 3);
  }
  const ENDS = ['the first person singular ends in -o.', 'the second person singular ends in -i.', 'the third person singular ends in -a or -e.', 'the first person plural ends in -iamo.', 'the second person plural ends in -ate, -ete or -ite.', 'the third person plural ends in -no.'];
  const whyPerson = (v, p, f) => v === 'essere' ? 'Essere is irregular: sono, sei, \u00e8, siamo, siete, sono.' : p === 2 && !/[ae]$/.test(f) ? up(f) + ' is irregular: learn it with ' + v + '.' : p === 4 && !/(ate|ete|ite)$/.test(f) ? up(f) + ' is irregular: learn it with ' + v + '.' : f + ': ' + ENDS[p];

  function wrongParts(v) {
    const inf = v.inf, s = inf === 'bere' ? 'bev' : inf.slice(0, -3).replace(/i$/, ''), ok = [v.ptc].concat(data().two[inf] || []), l = uniq([v.reg, s + 'ato', s + 'ito', s + 'uto', s + 'eto']).filter(x => !ok.includes(x));
    return l.slice(0, 1).concat(pick(l.slice(1), 2));
  }
  const whyPart = v => v.irr ? up(v.ptc) + ' is irregular: learn it with ' + v.inf + '.' : v.inf === 'bere' ? 'Bere makes most of its forms from bev-, so it is bevuto.' : v.inf === 'conoscere' ? 'Verbs in -ere have -uto. The i keeps the sc soft.' : 'Verbs in -' + v.inf.slice(-3) + ' have -' + { are: 'ato', ere: 'uto', ire: 'ito' }[v.inf.slice(-3)] + '.';

  /* The question for a key: { it, rule, eg }, as js/app.js asks it. show: the word or spelling in large print. */
  function make(key) {
    const [, k, w, x] = key.split(':'), out = (rule, o, eg) => ({ rule, eg, it: Object.assign({ id: key }, o) }), E = Italiano.vocab().ENTRIES;
    if (k === 'so' || k === 'sp') {
      const l = SOUNDS.find(r => r.k === w); if (!l || (k === 'sp' && !l.back)) return null; const eg = [l.it, l.en];
      return k === 'so' ? out(l.rule, { show: l.show, prompt: 'Which sound is it?', answers: [l.sound], choices: [l.sound].concat(l.other), lang: 'en-GB', explain: l.why, say: l.it, letters: true }, eg)
        : out(l.rule, { show: l.back.sound, showEn: true, prompt: 'How is this sound written in Italian?', answers: [l.back.right], choices: [l.back.right].concat(l.back.other), explain: l.why, say: l.it, letters: true }, eg);
    }
    if (k === 'pe' || k === 'vf' || k === 'pt' || k === 'ax') {
      const e = E.find(y => y.it === w && y.code === 'v'); if (!e) return null; const gloss = e.en.join(', '), v = data().pp.get(w);
      if (k === 'pt') return v ? out({ t: 'pp', s: [v.irr ? 2 : 1] }, { show: w, gloss, prompt: 'Which is the past participle?', answers: [v.ptc], choices: [v.ptc].concat(wrongParts(v)), explain: whyPart(v), say: v.ptc }) : null;
      if (k === 'ax') return v ? out({ t: 'pp', s: [3] }, { show: w, gloss, prompt: 'Which verb does it take in the passato prossimo?', answers: [v.aux === 'a' ? 'avere' : 'essere'], choices: ['avere', 'essere'], fixed: true, explain: v.aux === 'r' ? 'Reflexive verbs all take essere.' : v.aux === 'e' ? up(w) + ' takes essere, as many verbs of movement, state and change do.' : up(w) + ' takes avere, as most verbs do.', say: v.aux === 'a' ? 'ho ' + v.ptc : v.aux === 'r' ? 'mi sono ' + v.ptc : 'sono ' + v.ptc }) : null;
      const f = present(w), p = +x; if (!f || !(p >= 0 && p < 6)) return null; const rule = { t: 'present', s: [irregular.includes(w) ? 3 : 0] };
      if (k === 'pe') return out(rule, { show: f[p], gloss: w + ': ' + gloss, prompt: 'Who is it about, in the present?', answers: [WHO[p]], choices: pick([0, 1, 2, 3, 4, 5].filter(q => q !== p), 3).concat(p).sort().map(q => WHO[q]), fixed: true, lang: 'en-GB', explain: whyPerson(w, p, f[p]), say: f[p] });
      return out(rule, { show: w, gloss, prompt: 'Which form of the present goes with "' + WHO[p] + '"?', answers: [f[p]], choices: [f[p]].concat(pick(uniq(f).filter(q => q !== f[p]), 3)), explain: whyPerson(w, p, f[p]), say: f[p] });
    }
    const [n, g] = w.split('|'), e = E.find(y => y.it === n && y.code === g); if (!e) return null; const gloss = e.en.join(', '), o = { show: n, gloss, say: join(the(n, g), n) }, m = data().pl.get(n);
    if (k === 'ge') return out({ t: 'nouns', s: [0] }, Object.assign(o, { prompt: 'Which gender is it?', answers: [sex(g)], choices: ['masculine', 'feminine'], fixed: true, lang: 'en-GB', explain: whyGender(n, g) }));
    if (k === 'qs') { const a = g === 'f' ? 'questa' : 'questo'; return out({ t: 'possdem', s: [2] }, Object.assign(o, { prompt: 'Which word for "this" goes with it?', answers: [a], choices: ['questo', 'questa', 'questi', 'queste'], fixed: true, explain: whyGender(n, g) + (vowel(n) ? ' Before a vowel, quest\' is also used.' : '') })); }
    if (k === 'ar') { const a = the(n, g); return out({ t: 'articles', s: [0] }, Object.assign(o, { prompt: 'Which word for "the" goes with it?', answers: [a], choices: ['il', 'lo', 'la', "l'"], fixed: true, explain: up(n) + ' is ' + sex(g) + ' and begins with ' + start(n) + ': ' + join(a, n) + '.' })); }
    if (!m) return null;
    if (k === 'ai') { const a = an(n, g); return out({ t: 'articles', s: [1] }, Object.assign(o, { prompt: 'Which word for "a" goes with it?', answers: [a], choices: ['un', 'uno', 'una', "un'"], fixed: true, explain: up(n) + ' is ' + sex(g) + ' and begins with ' + start(n) + ': ' + join(a, n) + '.' + (a === 'un' && vowel(n) ? ' Only a feminine noun has the apostrophe.' : ''), say: join(a, n) })); }
    const all = join(thes(m.pl, m.g), m.pl);
    if (k === 'ap') return out({ t: 'articles', s: [0] }, { show: m.pl, gloss: 'plural of ' + n + ': ' + gloss, prompt: 'Which word for "the" goes with it?', answers: [thes(m.pl, m.g)], choices: ['i', 'gli', 'le', 'lo'], fixed: true, explain: up(m.pl) + ' is ' + sex(m.g) + ' plural' + (m.g === 'f' ? '' : ' and begins with ' + start(m.pl)) + ': ' + all + '.', say: all });
    if (k === 'pl') return out({ t: 'nouns', s: [n === m.pl ? 3 : /^(uomo|uovo|mano|tempio)$/.test(n) ? 4 : /([cg][oa]|io|ia)$/.test(n) ? 2 : 1] }, Object.assign(o, { prompt: 'Which is the plural?', answers: [m.pl], choices: [m.pl].concat(wrongPlurals(n, m.pl)), explain: whyPlural(n, m.pl, g, m.g), say: all }));
    return null;
  }
  return { KINDS, keys, kindOf, make, step, present, counted };
})();
