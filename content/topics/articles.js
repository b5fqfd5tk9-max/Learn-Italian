/* Articles and prepositions. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['articles'] = {
  title: 'Articles and prepositions',
  desc: `Definite and indefinite articles, and the contracted prepositions (<i lang="it">del, nello, sulla</i> and so on).`,
  latin: `<strong>Latin comparison.</strong> Latin has no articles. The Italian definite article descends from the demonstrative <i>ille, illa</i>, and the indefinite article from <i>unus, una</i>. The contracted prepositions do work that Latin case endings once did: <i lang="it">di</i> often corresponds to a genitive, <i lang="it">a</i> to a dative, and <i lang="it">da</i> to an ablative of origin or agent.`,
  sections: [
    { h: `Definite article (the)`, html: `
<ul>
<li><i lang="it">il</i> (plural <i lang="it">i</i>): masculine, before an ordinary consonant: <i lang="it">il libro, i libri</i>.</li>
<li><i lang="it">lo</i> (plural <i lang="it">gli</i>): masculine, before <i lang="it">z</i>, <i lang="it">gn</i>, <i lang="it">ps</i>, <i lang="it">pn</i>, <i lang="it">x</i> or <i lang="it">s</i> + consonant: <i lang="it">lo zaino, gli zaini, lo studente, gli studenti</i>.</li>
<li><i lang="it">l'</i>: masculine or feminine singular before a vowel: <i lang="it">l'amico, l'amica</i>. The plural is <i lang="it">gli</i> (masculine) or <i lang="it">le</i> (feminine).</li>
<li><i lang="it">la</i> (plural <i lang="it">le</i>): feminine, before a consonant: <i lang="it">la casa, le case</i>.</li>
</ul>` },
    { h: `Indefinite article (a, an)`, html: `
<ul>
<li><i lang="it">un</i>: masculine before a vowel or an ordinary consonant: <i lang="it">un libro, un amico</i>.</li>
<li><i lang="it">uno</i>: masculine before the same sounds as <i lang="it">lo</i>: <i lang="it">uno zaino, uno studente</i>.</li>
<li><i lang="it">una</i>: feminine before a consonant. <i lang="it">un'</i>: feminine before a vowel: <i lang="it">un'amica</i>. The apostrophe is used only with feminine nouns.</li>
<li>There is no plural indefinite article. "Some" is expressed with <i lang="it">di</i> + the definite article: <i lang="it">dei libri, degli amici, delle case</i>.</li>
</ul>` },
    { h: `Contracted prepositions`, html: `
<p><i lang="it">di, a, da, in, su</i> combine with the definite article into one word: <i lang="it">di + il = del</i>, <i lang="it">a + lo = allo</i>, <i lang="it">in + la = nella</i>, <i lang="it">su + l' = sull'</i>. The forms of <i lang="it">in</i> begin with <i lang="it">ne-</i> and those of <i lang="it">di</i> with <i lang="it">de-</i>. In modern Italian <i lang="it">con</i>, <i lang="it">per</i>, <i lang="it">tra</i> and <i lang="it">fra</i> are normally written separately from the article. Use the Tables mode to see every form.</p>` },
    { h: `Choosing the preposition`, html: `
<ul>
<li><i lang="it">a</i> with towns: <i lang="it">vado a Roma, abito a Milano</i>. <i lang="it">in</i> with countries: <i lang="it">vivo in Italia</i>.</li>
<li><i lang="it">da</i> means "from", and also "to the house or office of" a person: <i lang="it">vado dal dottore</i>.</li>
<li><i lang="it">di</i> shows possession, origin and contents: <i lang="it">il libro del professore, sono di Londra, una tazza di caffè</i>.</li>
<li>Means of transport take <i lang="it">in</i> without an article: <i lang="it">in macchina, in treno</i>. The exception is <i lang="it">a piedi</i> (on foot).</li>
</ul>` },
    { h: `Pronunciation`, html: `
<ul>
<li><i lang="it">gli</i> sounds like the "lli" of English "million". <i lang="it">gn</i> sounds like the "ny" of "canyon".</li>
<li><i lang="it">z</i> is pronounced "ts" or "dz", never like an English "z".</li>
</ul>
<p class="muted">Core uses everyday nouns and the prepositions <i lang="it">di, a, da, in</i>. Extended adds <i lang="it">su</i>, rarer initial sounds (<i lang="it">pn, ps, x, gn</i>) and irregular plurals.</p>` },
  ],
  run: function (QE, document) {
const { h, sample, shuffle } = QE;
const ARTS = ['il', 'lo', "l'", 'la', 'i', 'gli', 'le'];
const SING = ['il', 'lo', "l'", 'la'], PLUR = ['i', 'gli', 'le'];
const PREPS = ['di', 'a', 'da', 'in', 'su'];
const CONTR = {
  di: ['del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle'],
  a:  ['al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle'],
  da: ['dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle'],
  in: ['nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle'],
  su: ['sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle']
};
const STEM = { di: 'de-', a: 'a-', da: 'da-', in: 'ne-', su: 'su-' };
const PMEAN = { di: 'of', a: 'to', da: 'from', in: 'in', su: 'on' };
const preps = lvl => lvl === 'extended' ? PREPS : PREPS.slice(0, 4);

// [Italian, English, gender, plural, plural gender, level]
const NOUNS = [
  ['libro','book','m','libri','m','c'], ['casa','house','f','case','f','c'], ['amico','friend (m)','m','amici','m','c'],
  ['amica','friend (f)','f','amiche','f','c'], ['studente','student (m)','m','studenti','m','c'], ['studentessa','student (f)','f','studentesse','f','c'],
  ['zaino','rucksack','m','zaini','m','c'], ['zia','aunt','f','zie','f','c'], ['zio','uncle','m','zii','m','c'],
  ['ragazzo','boy','m','ragazzi','m','c'], ['ragazza','girl','f','ragazze','f','c'], ['scuola','school','f','scuole','f','c'],
  ['albero','tree','m','alberi','m','c'], ['isola','island','f','isole','f','c'], ['orologio','watch','m','orologi','m','c'],
  ['stazione','station','f','stazioni','f','c'], ['città','city','f','città','f','c'], ['specchio','mirror','m','specchi','m','c'],
  ['sport','sport','m','sport','m','c'], ['treno','train','m','treni','m','c'], ['cane','dog','m','cani','m','c'],
  ['finestra','window','f','finestre','f','c'], ['aeroporto','airport','m','aeroporti','m','c'], ['ospedale','hospital','m','ospedali','m','c'],
  ['strada','road','f','strade','f','c'], ['aula','classroom','f','aule','f','c'], ['inverno','winter','m','inverni','m','c'],
  ['studio','study','m','studi','m','e'], ['straniero','foreigner (m)','m','stranieri','m','e'], ['scaffale','shelf','m','scaffali','m','e'],
  ['spettacolo','show','m','spettacoli','m','e'], ['scarpa','shoe','f','scarpe','f','e'], ['zucchero','sugar','m','zuccheri','m','e'],
  ['gnomo','gnome','m','gnomi','m','e'], ['psicologo','psychologist (m)','m','psicologi','m','e'], ['pneumatico','tyre','m','pneumatici','m','e'],
  ['xilofono','xylophone','m','xilofoni','m','e'], ['uomo','man','m','uomini','m','e'], ['ape','bee','f','api','f','e'],
  ['ora','hour','f','ore','f','e'], ['uovo','egg','m','uova','f','e']
].map(a => ({ it: a[0], en: a[1], g: a[2], pl: a[3], pg: a[4], lvl: a[5] }));
const noun = it => NOUNS.find(n => n.it === it);
const nounsAt = lvl => NOUNS.filter(n => lvl === 'extended' || n.lvl === 'c');

function onset(w) {
  if (/^[aeiouàèéìòù]/.test(w)) return 'vowel';
  if (/^(z|gn|ps|pn|x)/.test(w)) return w.match(/^(z|gn|ps|pn|x)/)[1];
  if (/^s[^aeiouàèéìòù]/.test(w)) return 's+' + w.slice(0, 2);
  return 'cons';
}
const special = o => o !== 'vowel' && o !== 'cons';
function defArt(n, pl) {
  const g = pl ? n.pg : n.g, o = onset(pl ? n.pl : n.it);
  if (!pl) return g === 'f' ? (o === 'vowel' ? "l'" : 'la') : (o === 'vowel' ? "l'" : o === 'cons' ? 'il' : 'lo');
  return g === 'f' ? 'le' : (o === 'cons' ? 'i' : 'gli');
}
function indefArt(n) {
  const o = onset(n.it);
  return n.g === 'f' ? (o === 'vowel' ? "un'" : 'una') : (special(o) ? 'uno' : 'un');
}
const phrase = (a, w) => a.endsWith("'") ? a + w : a + ' ' + w;
const sound = o => o === 'vowel' ? 'a vowel' : o.startsWith('s+') ? 's + consonant ("' + o.slice(2) + '")' : '"' + o + '"';
function why(n, kind) {
  if (kind === 'def-pl') {
    if (n.pg === 'f') return n.pl + ' is a feminine plural, so the article is le' + (n.it === 'uovo' ? ' (uovo has a feminine plural, le uova).' : '.');
    const o = onset(n.pl);
    return o === 'cons' ? n.pl + ' is masculine and begins with an ordinary consonant, so the plural article is i (plural of il).'
      : n.pl + ' is masculine and begins with ' + sound(o) + ', so the plural article is gli (plural of lo and l\').';
  }
  const o = onset(n.it);
  if (kind === 'indef') {
    if (n.g === 'f') return n.it + ' is feminine' + (o === 'vowel' ? ' and begins with a vowel, so un\' (the only case where un takes an apostrophe).' : ', so una.');
    return special(o) ? n.it + ' is masculine and begins with ' + sound(o) + ', so uno.' : n.it + ' is masculine and begins with ' + (o === 'vowel' ? 'a vowel' : 'an ordinary consonant') + ', so un.';
  }
  if (o === 'vowel') return n.it + ' begins with a vowel, so the article is elided to l\'.';
  if (n.g === 'f') return n.it + ' is feminine and begins with a consonant, so la.';
  return o === 'cons' ? n.it + ' is masculine and begins with an ordinary consonant, so il.' : n.it + ' is masculine and begins with ' + sound(o) + ', so lo.';
}

const SENT = [
  ['Vivo ___ Italia.', 'in', 'I live in Italy.', 'For a country, both "to" and "in" are {in}, without an article: in Italia, in Francia.', 'c'],
  ['Vado ___ Roma domani.', 'a', 'I am going to Rome tomorrow.', 'Towns take a for both "to" and "in": a Roma, a Milano.', 'c'],
  ['Il libro ___ professore è sul tavolo.', 'del', "The professor's book is on the table.", 'Possession is shown with di; di + il = del.', 'c'],
  ['Sono ___ Londra.', 'di', 'I am from London.', 'Origin from a town is shown with di: sono di Londra.', 'c'],
  ['Vado ___ dottore.', 'dal', "I am going to the doctor's.", 'With a person, da means "to the house or office of". da + il = dal.', 'c'],
  ['Il gatto è ___ tavolo.', 'sul', 'The cat is on the table.', 'su + il = sul.', 'c'],
  ['Il treno parte ___ stazione alle otto.', 'dalla', 'The train leaves from the station at eight.', 'da means "from"; da + la = dalla.', 'c'],
  ['I libri sono ___ zaino.', 'nello', 'The books are in the rucksack.', 'zaino takes lo, and in + lo = nello.', 'c'],
  ['Mangiamo ___ ristorante.', 'al', 'We are eating at the restaurant.', 'a shows being at a place; a + il = al.', 'c'],
  ['Una tazza ___ caffè, per favore.', 'di', 'A cup of coffee, please.', 'Contents are shown with di, with no article here: una tazza di caffè.', 'c'],
  ['Telefono ___ amica.', "all'", 'I am phoning my friend (f).', "In Italian you telephone {a} (\"to\") someone. Amica begins with a vowel, so {a} + l' = all'.", 'c'],
  ['Questa è la casa ___ miei genitori.', 'dei', "This is my parents' house.", 'Possession is shown with di; di + i = dei (i miei genitori).', 'c'],
  ['Gli studenti sono ___ aula.', "nell'", 'The pupils are in the classroom.', "aula is feminine but begins with a vowel, so in + l' = nell'.", 'c'],
  ['Scrivo una lettera ___ professoressa.', 'alla', 'I am writing a letter to the (female) teacher.', 'The person written to takes a; a + la = alla.', 'c'],
  ['Il quadro è ___ parete.', 'sulla', 'The picture is on the wall.', 'su + la = sulla.', 'c'],
  ['Vengo ___ Francia.', 'dalla', 'I come from France.', "After da (from) a country normally keeps its article: dalla Francia, dall'Italia.", 'c'],
  ['Vado ___ macchina.', 'in', 'I am going by car.', '"By" with a means of transport is {in}, without an article: in macchina, in treno. The exception is {a piedi}, on foot.', 'c'],
  ['Ho bisogno ___ aiuto.', 'di', 'I need help.', '"To need" is avere bisogno di, literally "to have need of".', 'c'],
  ['Il libro è ___ scaffale.', 'sullo', 'The book is on the shelf.', 'scaffale begins with s + consonant, so lo; su + lo = sullo.', 'e'],
  ["Quest'estate andiamo ___ mare.", 'al', 'We are going to the seaside this summer.', 'andare al mare is a fixed expression: a + il = al.', 'e'],
  ['La lezione inizia ___ nove.', 'alle', 'The lesson starts at nine.', "Clock times use a + le (the hours are feminine plural): alle nove. One o'clock is all'una.", 'e'],
  ['Siamo ___ Stati Uniti.', 'negli', 'We are in the United States.', 'Stati begins with s + consonant and is plural, so gli; in + gli = negli.', 'e'],
  ['Il dolce ___ nonna è buonissimo.', 'della', "Grandmother's cake is delicious.", 'Possession is shown with di; di + la = della.', 'e'],
  ['Torno ___ lavoro alle sei.', 'dal', 'I come back from work at six.', 'da means "from"; da + il = dal.', 'e'],
  ['Il professore parla ___ studenti.', 'agli', 'The teacher is speaking to the pupils.', 'You speak {a} ("to") someone, and studenti takes gli: {a} + gli = agli.', 'e'],
  ['Il rumore viene ___ aeroporto.', "dall'", 'The noise comes from the airport.', "aeroporto begins with a vowel, so da + l' = dall'.", 'e'],
  ['Metto il formaggio ___ frigorifero.', 'nel', 'I put the cheese in the fridge.', 'in + il = nel.', 'e']
];

function lookup(form) { for (const p of PREPS) { const i = CONTR[p].indexOf(form); if (i >= 0) return [p, ARTS[i], i]; } }
function formExplain(p, a, f) { return p + ' + ' + a + ' = ' + f + '. The ' + p + ' forms begin with ' + STEM[p] + ' and the ending shows the article ' + a + '.'; }
let cur = { level: 'core', style: 'type' };

function contrOpts(p, a) {
  const i = ARTS.indexOf(a), row = CONTR[p];
  const same = sample(row.filter((x, k) => k !== i), 2);
  const other = CONTR[sample(preps(cur.level).filter(q => q !== p), 1)[0]][i];
  return [row[i], ...same, other];
}

const UND = QE.understand(document.getElementById('understand'), [
 [
  "Which definite article goes before zaino (rucksack)?",
  "lo",
  [
   "il",
   "la",
   "l'"
  ],
  "Lo is used before z, gn, ps, pn, x and s + consonant: lo zaino, gli zaini, lo studente. Il is for an ordinary consonant: il libro."
 ],
 [
  "Which statement about l' is correct?",
  "It is used before a vowel, with masculine and feminine nouns: l'amico, l'amica",
  [
   "It is used only with masculine nouns",
   "It is used only with feminine nouns",
   "It is used only before plural nouns"
  ],
  "L' stands in for lo and la before a vowel. The plural is gli for masculine and le for feminine nouns."
 ],
 [
  "How do you say \"a (female) friend\" in Italian?",
  "un'amica",
  [
   "un amica",
   "uno amica",
   "una'amica"
  ],
  "Una becomes un' before a vowel, and the apostrophe is used only with feminine nouns: un'amica. The masculine is un amico, with no apostrophe."
 ],
 [
  "Italian has no plural indefinite article. How is \"some books\" expressed?",
  "di + the definite article: dei libri",
  [
   "The definite article alone: i libri",
   "The singular article: un libri",
   "da + the definite article: dai libri"
  ],
  "Di combines with the plural definite article: dei libri, degli amici, delle case. I libri means \"the books\", and dai libri means \"from the books\"."
 ],
 [
  "Which statement about contracted prepositions is correct?",
  "Di, a, da, in and su merge with the definite article into one word (a + lo = allo)",
  [
   "Every preposition merges with the article in modern Italian, including con and per",
   "Only di and a merge with the article",
   "They merge only before a vowel"
  ],
  "Di, a, da, in and su combine with the definite article: del, allo, nella, sull'. In modern Italian con, per, tra and fra are normally written separately."
 ],
 [
  "Which preposition is normally used with a town, and which with a country?",
  "a with towns (a Roma), in with countries (in Italia)",
  [
   "in with towns, a with countries",
   "di with both",
   "da with towns, in with countries"
  ],
  "Vado a Roma, abito a Milano, but vivo in Italia."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const k = id.split(':')[0], parts = id.split(':').slice(1);
  if (k === 'art') {
    const [kind, w] = parts, n = noun(w); if (!n) return null;
    const pl = kind === 'def-pl', a = kind === 'indef' ? indefArt(n) : defArt(n, pl);
    return { id, kind: 'article', prompt: '___ ' + (pl ? n.pl : n.it), gloss: (kind === 'indef' ? 'a / an ' : 'the ') + n.en + (pl ? ' (plural)' : ''),
      answers: [a], opts: () => kind === 'indef' ? ['un', 'uno', 'una', "un'"] : ARTS, explain: why(n, kind), say: phrase(a, pl ? n.pl : n.it) };
  }
  if (k === 'con') {
    const [p, a] = parts, pl = PLUR.includes(a);
    const pool = nounsAt(cur.level).filter(n => defArt(n, pl) === a); if (!pool.length) return null;
    const n = sample(pool, 1)[0], w = pl ? n.pl : n.it, f = CONTR[p][ARTS.indexOf(a)];
    return { id, kind: 'contraction', prompt: p + ' + ' + phrase(a, w), gloss: 'Write the contracted form.', answers: [f],
      opts: () => contrOpts(p, a), explain: formExplain(p, a, f), say: phrase(f, w) };
  }
  if (k === 'bld') {
    const [p, w] = parts, n = noun(w); if (!n) return null;
    const a = defArt(n, false), f = CONTR[p][ARTS.indexOf(a)], ans = phrase(f, n.it);
    return { id, kind: 'phrase', prompt: p + ' + ' + n.it, gloss: 'Write the whole phrase: "' + PMEAN[p] + ' the ' + n.en + '".', answers: [ans],
      opts: () => [ans, ...sample(CONTR[p].filter(x => x !== f), 3).map(x => phrase(x, n.it))], explain: why(n, 'def-sg') + ' ' + p + ' + ' + a + ' = ' + f + '.', say: ans };
  }
  if (k === 'sen') {
    const s = SENT[+parts[0]]; if (!s) return null;
    const hit = lookup(s[1]);
    const opts = () => hit ? [s[1], ...sample(CONTR[hit[0]].filter(x => x !== s[1]), 2), CONTR[sample(PREPS.filter(q => q !== hit[0]), 1)[0]][hit[2]]]
      : [s[1], ...sample(['di', 'a', 'da', 'in', 'su', 'con', 'per', 'tra'].filter(x => x !== s[1]), 3)];
    return { id, kind: 'sentence', prompt: s[0], gloss: s[2], answers: [s[1]], opts, explain: s[3],
      say: s[0].replace(s[1].endsWith("'") ? '___ ' : '___', s[1]) };
  }
  if (k === 'dec') {
    const f = parts.join(':'), hit = lookup(f); if (!hit) return null;
    const [p, a, i] = hit, ans = p + ' + ' + a;
    const wrong = [...sample(ARTS.filter(x => x !== a), 2).map(x => p + ' + ' + x), sample(preps(cur.level).filter(q => q !== p), 1)[0] + ' + ' + a];
    return { id, kind: 'decompose', prompt: 'Which preposition and article make "' + f + '"?', answers: [ans], choices: [ans, ...wrong], explain: formExplain(p, a, f) };
  }
  if (k === 'sel') {
    const [num, w] = parts, n = noun(w); if (!n) return null; const pl = num === 'pl';
    const a = defArt(n, pl), word = pl ? n.pl : n.it, ans = phrase(a, word);
    const pool = (pl ? PLUR : SING).filter(x => x !== a);
    return { id, kind: 'select', prompt: 'Which is correct: "the ' + n.en + '"' + (pl ? ' (plural)' : '') + '?', answers: [ans],
      choices: [ans, ...pool.map(x => phrase(x, word))], explain: why(n, pl ? 'def-pl' : 'def-sg'), say: ans };
  }
  if (k === 'tb') return tableItem(id);
  return null;
}

const TB_DEF = [
  ['mc', 'masculine, ordinary consonant (il libro)', 'il', 'i'], ['ms', 'masculine, z / gn / ps / pn / x / s + consonant (lo zaino)', 'lo', 'gli'],
  ['mv', "masculine, vowel (l'amico)", "l'", 'gli'], ['fc', 'feminine, consonant (la casa)', 'la', 'le'], ['fv', "feminine, vowel (l'amica)", "l'", 'le']];
const TB_IND = [
  ['mc', 'masculine, consonant or vowel (un libro, un amico)', 'un'], ['ms', 'masculine, z / gn / ps / pn / x / s + consonant (uno zaino)', 'uno'],
  ['fc', 'feminine, consonant (una casa)', 'una'], ['fv', "feminine, vowel (un'amica)", "un'"]];

function tableRows(which, lvl) {
  if (which === 'def') return TB_DEF.map(r => ({ label: r[1], cells: [{ id: 'tb:def:' + r[0] + ':sg', label: 'singular', value: r[2] }, { id: 'tb:def:' + r[0] + ':pl', label: 'plural', value: r[3] }] }));
  if (which === 'ind') return TB_IND.map(r => ({ label: r[1], cells: [{ id: 'tb:ind:' + r[0], label: 'article', value: r[2] }] }));
  return preps(lvl).map(p => ({ label: p + ' + article', cells: ARTS.map((a, i) => ({ id: 'tb:con:' + p + ':' + a, label: a, value: CONTR[p][i] })) }));
}
function tableItem(id) {
  const [, which] = id.split(':');
  for (const r of tableRows(which, 'extended')) for (const c of r.cells) if (c.id === id) {
    const prompt = which === 'con' ? r.label.replace('article', c.label) : (which === 'def' ? 'Definite article, ' : 'Indefinite article, ') + r.label.split(' (')[0] + (which === 'def' ? ', ' + c.label : '');
    return { id, kind: 'table', prompt, answers: [c.value], explain: which === 'con' ? r.label.split(' ')[0] + ' + ' + c.label + ' = ' + c.value + '.' : r.label + ': ' + c.value + '.' };
  }
  return null;
}

let focus = 'all', tbl = 'con';
function poolMake(lvl, f) {
  const ids = [], ns = nounsAt(lvl);
  if (f === 'all' || f === 'articles') ns.forEach(n => ids.push('art:def-sg:' + n.it, 'art:def-pl:' + n.it, 'art:indef:' + n.it));
  if (f === 'all' || f === 'contractions') preps(lvl).forEach(p => ARTS.forEach(a => ids.push('con:' + p + ':' + a)));
  if (f === 'all' || f === 'phrases') preps(lvl).forEach(p => sample(ns, 6).forEach(n => ids.push('bld:' + p + ':' + n.it)));
  if (f === 'all' || f === 'sentences') SENT.forEach((s, i) => { if (lvl === 'extended' || s[4] === 'c') ids.push('sen:' + i); });
  return ids;
}
function poolIdentify(lvl) {
  const ids = [];
  preps(lvl).forEach(p => CONTR[p].forEach(f => ids.push('dec:' + f)));
  nounsAt(lvl).forEach(n => ids.push('sel:sg:' + n.it, 'sel:pl:' + n.it));
  return ids;
}

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
        cur = ctx; const start = () => QE.quiz(stage, { ids: sample(poolIdentify(ctx.level), 10), make: makeItem, mode: 'choice', onNew: () => sh.redraw() }); start(); } },
    { id: 'make', label: 'Make the form', style: true, render(stage, ctx) {
        cur = ctx; const q = h('div');
        const start = () => QE.quiz(q, { ids: sample(poolMake(ctx.level, focus), 10), make: makeItem, mode: ctx.style, onNew: start });
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['all', 'Mixed'], ['articles', 'Articles'], ['contractions', 'Contractions'], ['phrases', 'Whole phrases'], ['sentences', 'Sentences']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        cur = ctx; const g = h('div');
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tableRows(tbl, ctx.level), itemFor: tableItem }); };
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Table', 'tbl', [['con', 'Contracted prepositions'], ['def', 'Definite articles'], ['ind', 'Indefinite articles']], tbl, v => { tbl = v; draw(); })), g);
        draw(); } }
  ]
});
QE.connect(sh); cur = sh.ctx;
QE.models(document.getElementById('models'), [
 [
  "{Il} libro è sul tavolo.",
  "The book is on the table.",
  "Il goes with masculine nouns before an ordinary consonant. Sul is su + il."
 ],
 [
  "{Lo} zaino di Marco è nuovo.",
  "Marco's rucksack is new.",
  "Lo is used before z (and before gn, ps, pn, x and s + consonant)."
 ],
 [
  "{Gli} studenti arrivano alle otto.",
  "The pupils arrive at eight.",
  "Gli is the plural of lo (and of l' for masculine nouns)."
 ],
 [
  "{L'}amica di Anna è simpatica.",
  "Anna's friend is nice.",
  "L' is used before a vowel, for masculine and feminine singular nouns."
 ],
 [
  "Ho {un'}amica a Roma.",
  "I have a friend in Rome.",
  "Un' is used only with feminine nouns. The masculine is un amico."
 ],
 [
  "Vorrei {dei} libri e {delle} penne.",
  "I would like some books and some pens.",
  "There is no plural indefinite article, so \"some\" is di + the definite article."
 ],
 [
  "Abito {a} Londra, ma i miei nonni vivono {in} Italia.",
  "I live in London, but my grandparents live in Italy.",
  "A goes with towns, and in with countries."
 ],
 [
  "Vado {dal} dottore in macchina e torno {a piedi}.",
  "I go to the doctor's by car and walk back.",
  "Dal is da + il, and da means \"to the house of\". Means of transport take in without an article, but a piedi is the exception."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: a flat and a party",
 "intro": "A short description with many articles.",
 "lines": [
  [
   "",
   "Nella mia camera ci sono {un} letto, {una} [scrivania|desk] e {uno} [specchio|mirror].",
   "In my bedroom there are a bed, a desk and a mirror."
  ],
  [
   "",
   "{Lo} zio di Marco abita in {un} appartamento vicino {all'}università.",
   "Marco's uncle lives in a flat near the university."
  ],
  [
   "",
   "{Gli} amici di Marco [arrivano|arrive] alle otto.",
   "Marco's friends arrive at eight."
  ],
  [
   "",
   "{Le} ragazze portano {la} pizza e {i} [dolci|sweets].",
   "The girls bring the pizza and the sweets."
  ],
  [
   "",
   "In Italia {gli} spaghetti sono famosi, e {lo} sport più popolare è {il} [calcio|football].",
   "In Italy spaghetti are famous, and the most popular sport is football."
  ],
  [
   "",
   "Non mi piace {l'}[estate|summer]: preferisco {l'}[inverno|winter].",
   "I do not like summer: I prefer winter."
  ],
  [
   "",
   "Ho {un} problema: ho [perso|lost] {lo} [zaino|rucksack]!",
   "I have a problem: I have lost the rucksack!"
  ]
 ],
 "questions": [
  [
   "What is in the bedroom?",
   "A bed, a desk and a mirror",
   [
    "A table, a chair and a lamp",
    "A sofa and a television",
    "Only a bed"
   ],
   "Ci sono un letto, una scrivania e uno specchio."
  ],
  [
   "Where does Marco's uncle live?",
   "In a flat near the university",
   [
    "In a house by the sea",
    "In a village in the hills",
    "Near the station"
   ],
   "Abita in un appartamento vicino all'università."
  ],
  [
   "When do Marco's friends arrive?",
   "At eight",
   [
    "At seven",
    "At nine",
    "At midnight"
   ],
   "Gli amici di Marco arrivano alle otto."
  ],
  [
   "What do the girls bring?",
   "The pizza and the sweets",
   [
    "The wine and the bread",
    "The music",
    "The football"
   ],
   "Le ragazze portano la pizza e i dolci."
  ],
  [
   "Which season does the speaker prefer?",
   "Winter",
   [
    "Summer",
    "Spring",
    "Autumn"
   ],
   "Non mi piace l'estate: preferisco l'inverno."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "She has an Italian friend. (a woman)",
  [
   "Ha un'amica italiana",
   "Lei ha un'amica italiana"
  ],
  "Una becomes un' before a vowel: un'amica."
 ],
 [
  "The pupils are in the classroom.",
  [
   "Gli studenti sono in classe",
   "Gli studenti sono nell'aula",
   "Gli studenti sono nella classe",
   "Gli studenti sono in aula",
   "Gli alunni sono in classe",
   "Gli alunni sono nell'aula",
   "Gli alunni sono nella classe",
   "Gli alunni sono in aula"
  ],
  "Gli before a masculine plural beginning with a vowel or s + consonant."
 ],
 [
  "I like summer but I prefer winter.",
  [
   "Mi piace l'estate ma preferisco l'inverno"
  ],
  "Italian uses the article with seasons and general nouns: l'estate, l'inverno."
 ],
 [
  "I am going to the cinema with the girls.",
  [
   "Vado al cinema con le ragazze",
   "Io vado al cinema con le ragazze"
  ],
  "A + il joins into al."
 ],
 [
  "The book is on the table, next to the pens.",
  [
   "Il libro è sul tavolo, accanto alle penne",
   "Il libro è sul tavolo, vicino alle penne"
  ],
  "Su + il is sul; a + le is alle."
 ],
 [
  "He has a problem with the rucksack.",
  [
   "Ha un problema con lo zaino",
   "Lui ha un problema con lo zaino"
  ],
  "Lo before a masculine noun beginning with z."
 ]
]);
QE.ready();
return { CONTR, ARTS };   // for js/why.js
  }
};
