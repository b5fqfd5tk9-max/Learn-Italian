/* Imperative. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['imper'] = {
  title: 'Imperative',
  desc: `Imperatives to tu, Lei, noi and voi, negative imperatives, and imperatives with pronouns.`,
  latin: `<strong>Latin comparison.</strong> The tu imperative in <i lang="it">-are</i> verbs continues the Latin imperative: <i>amā</i> gives <i lang="it">ama</i>. The negative tu imperative with the infinitive matches Latin <i>noli amare</i> ("do not love"), where Latin also used an infinitive after a form of <i>nolle</i>. The Lei, noi and voi imperatives are borrowed from the present subjunctive and indicative, much as Latin used the subjunctive for commands to other persons (<i>amemus</i>, "let us love").`,
  sections: [
    { h: `Regular forms`, html: `
<ul>
<li><strong>Tu</strong>: <i lang="it">-are</i> verbs take <i lang="it">-a</i> (<i lang="it">parla!</i>); <i lang="it">-ere</i> and <i lang="it">-ire</i> verbs take <i lang="it">-i</i> (<i lang="it">vendi!, dormi!</i>); <i lang="it">-isc-</i> verbs keep <i lang="it">-isc-</i> (<i lang="it">finisci!</i>).</li>
<li><strong>Noi</strong> ("let us"): the same as the present, <i lang="it">parliamo!, vendiamo!, dormiamo!, finiamo!</i></li>
<li><strong>Voi</strong>: the same as the present, <i lang="it">parlate!, vendete!, dormite!, finite!</i></li>
<li><strong>Lei</strong> (formal, one person): the present subjunctive, which swaps the vowel: <i lang="it">parli!</i> for <i lang="it">-are</i>, and <i lang="it">venda!, dorma!, finisca!</i> for <i lang="it">-ere</i> and <i lang="it">-ire</i>.</li>
<li>The spelling rules still apply: <i lang="it">cerca, cerchi, cerchiamo; paga, paghi, paghiamo; mangia, mangi, mangiamo</i>.</li>
</ul>` },
    { h: `Negative imperatives`, html: `
<ul>
<li><strong>Tu</strong>: <i lang="it">non</i> and the <strong>infinitive</strong>: <i lang="it">non parlare! non dormire! non fare questo!</i></li>
<li><strong>Lei, noi, voi</strong>: <i lang="it">non</i> and the same form as the positive imperative: <i lang="it">non parli!, non parliamo!, non parlate!</i></li>
</ul>` },
    { h: `Irregular imperatives`, html: `
<ul>
<li><i lang="it">Essere</i>: <i lang="it">sii, sia, siamo, siate</i>. <i lang="it">Avere</i>: <i lang="it">abbi, abbia, abbiamo, abbiate</i>. <i lang="it">Sapere</i>: <i lang="it">sappi, sappia, sappiamo, sappiate</i>.</li>
<li>Five verbs have a short tu form: <i lang="it">andare, va'</i> (or <i lang="it">vai</i>); <i lang="it">fare, fa'</i> (or <i lang="it">fai</i>); <i lang="it">dare, da'</i> (or <i lang="it">dai</i>); <i lang="it">stare, sta'</i> (or <i lang="it">stai</i>); <i lang="it">dire, di'</i>. Both forms are accepted here.</li>
<li><i lang="it">Venire, vieni</i>; <i lang="it">uscire, esci</i>; <i lang="it">bere, bevi</i>; <i lang="it">tenere, tieni</i>. The Lei form of an irregular verb comes from the subjunctive: <i lang="it">vada, faccia, dica, venga, esca, dia, stia, beva, tenga</i>. Noi and voi are the same as the present.</li>
</ul>` },
    { h: `Pronouns with imperatives`, html: `
<ul>
<li>With tu, noi and voi the pronoun is joined to the end of the positive imperative: <i lang="it">compralo!, prendila!, ascoltami!, prendiamoli!, aspettateci!</i></li>
<li>After the short forms <i lang="it">da', di', fa', sta', va'</i> the apostrophe disappears and the first consonant of the pronoun is doubled: <i lang="it">dammi, dimmi, fallo, vacci, dimmelo</i>. The exception is <i lang="it">gli</i>: <i lang="it">digli</i>.</li>
<li>With Lei the pronoun goes before the verb: <i lang="it">lo compri!, la prenda!</i></li>
<li>In a negative tu imperative the pronoun may go before the infinitive or be joined to it: <i lang="it">non lo comprare!</i> or <i lang="it">non comprarlo!</i></li>
</ul>` },
    { h: `Pronunciation`, html: `
<ul>
<li>The stress does not move when pronouns are added, so <i lang="it">COM-pra</i> becomes <i lang="it">COM-pra-lo</i>, while the doubled consonant in <i lang="it">dammi</i> and <i lang="it">fallo</i> is held a little longer.</li>
</ul>` },
  ],
  run: function (QE, document) {
const { sample, shuffle } = QE;
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const PN = ['tu', 'Lei', 'noi', 'voi'];
const PK = ['t', 'l', 'n', 'v'];
const PNAME = { t: 'tu', l: 'Lei (formal)', n: 'noi', v: 'voi' };
function regForms(inf, cls) {
  const st = inf.slice(0, -3), i = /i$/.test(st), hard = /[cg]$/.test(st);
  if (cls === 'are') return [st + 'a', i ? st : st + (hard ? 'hi' : 'i'), i ? st + 'amo' : st + (hard ? 'hiamo' : 'iamo'), st + 'ate'];
  if (cls === 'ere') return [st + 'i', st + 'a', st + 'iamo', st + 'ete'];
  if (cls === 'ire') return [st + 'i', st + 'a', st + 'iamo', st + 'ite'];
  return [st + 'isci', st + 'isca', st + 'iamo', st + 'ite'];
}
// [infinitive, English, class, level]
const REG = [
  ['parlare', 'to speak', 'are', 'c'], ['mangiare', 'to eat', 'are', 'c'], ['cercare', 'to look for', 'are', 'c'], ['pagare', 'to pay', 'are', 'c'], ['comprare', 'to buy', 'are', 'c'],
  ['ascoltare', 'to listen to', 'are', 'c'], ['guardare', 'to watch, look at', 'are', 'c'], ['prendere', 'to take', 'ere', 'c'], ['scrivere', 'to write', 'ere', 'c'],
  ['leggere', 'to read', 'ere', 'c'], ['chiudere', 'to close', 'ere', 'c'], ['dormire', 'to sleep', 'ire', 'c'], ['partire', 'to leave', 'ire', 'c'], ['aprire', 'to open', 'ire', 'c'],
  ['finire', 'to finish', 'isc', 'c'], ['capire', 'to understand', 'isc', 'c'], ['preferire', 'to prefer', 'isc', 'c'],
  ['giocare', 'to play', 'are', 'e'], ['aspettare', 'to wait for', 'are', 'e'], ['vendere', 'to sell', 'ere', 'e'], ['ripetere', 'to repeat', 'ere', 'e'], ['sentire', 'to hear, feel', 'ire', 'e'],
  ['offrire', 'to offer', 'ire', 'e'], ['spedire', 'to send', 'isc', 'e'], ['pulire', 'to clean', 'isc', 'e']
].map(a => ({ inf: a[0], en: a[1], forms: regForms(a[0], a[2]).map(f => [f]), lvl: a[3], irr: false, cls: a[2] }));
const IRR = [
  ['essere', 'to be', [['sii'], ['sia'], ['siamo'], ['siate']], 'c'], ['avere', 'to have', [['abbi'], ['abbia'], ['abbiamo'], ['abbiate']], 'c'],
  ['andare', 'to go', [["va'", 'vai'], ['vada'], ['andiamo'], ['andate']], 'c'], ['fare', 'to do, make', [["fa'", 'fai'], ['faccia'], ['facciamo'], ['fate']], 'c'],
  ['dire', 'to say, tell', [["di'", 'dì'], ['dica'], ['diciamo'], ['dite']], 'c'], ['venire', 'to come', [['vieni'], ['venga'], ['veniamo'], ['venite']], 'c'],
  ['uscire', 'to go out', [['esci'], ['esca'], ['usciamo'], ['uscite']], 'c'], ['dare', 'to give', [["da'", 'dai'], ['dia'], ['diamo'], ['date']], 'e'],
  ['stare', 'to stay, to be (well)', [["sta'", 'stai'], ['stia'], ['stiamo'], ['state']], 'e'], ['sapere', 'to know', [['sappi'], ['sappia'], ['sappiamo'], ['sappiate']], 'e'],
  ['bere', 'to drink', [['bevi'], ['beva'], ['beviamo'], ['bevete']], 'e'], ['tenere', 'to hold, keep', [['tieni'], ['tenga'], ['teniamo'], ['tenete']], 'e']
].map(a => ({ inf: a[0], en: a[1], forms: a[2], lvl: a[3], irr: true }));
const V = REG.concat(IRR);
const NOTEIRR = { essere: 'Essere has the irregular imperatives sii, sia, siamo, siate.', avere: 'Avere has the irregular imperatives abbi, abbia, abbiamo, abbiate.', sapere: 'Sapere has the irregular imperatives sappi, sappia, sappiamo, sappiate.',
  andare: 'Andare has a short tu imperative, va\' (or vai); the Lei form vada comes from the subjunctive.', fare: 'Fare has a short tu imperative, fa\' (or fai); the Lei form faccia comes from the subjunctive.',
  dare: 'Dare has a short tu imperative, da\' (or dai); the Lei form dia comes from the subjunctive.', stare: 'Stare has a short tu imperative, sta\' (or stai); the Lei form stia comes from the subjunctive.',
  dire: 'Dire has a short tu imperative, di\'; the Lei form dica comes from the subjunctive.', venire: 'Venire has vieni for tu, and the Lei form venga comes from the subjunctive.',
  uscire: 'Uscire has the stem esc- when the stress falls on it: esci, esca. Noi and voi keep usc-.', bere: 'Bere uses the longer stem bev-: bevi, beva, beviamo, bevete.', tenere: 'Tenere has tieni for tu, and the Lei form tenga comes from the subjunctive.' };
function why(v, k) {
  if (v.irr) return NOTEIRR[v.inf];
  const p = PK[k];
  let s;
  if (p === 't') s = v.cls === 'are' ? 'The tu imperative of an -are verb ends in -a.' : v.cls === 'isc' ? 'The tu imperative of an -isc- verb is the present tu form: ' + v.forms[0][0] + '.' : 'The tu imperative of an -ere or -ire verb ends in -i.';
  else if (p === 'l') s = v.cls === 'are' ? 'The Lei imperative comes from the present subjunctive: an -are verb takes -i.' : 'The Lei imperative comes from the present subjunctive: an -ere or -ire verb takes -a' + (v.cls === 'isc' ? ' (with -isc-).' : '.');
  else s = 'The ' + PN[k] + ' imperative is the same as the ' + PN[k] + ' form of the present.';
  if (v.cls === 'are' && /[cg]are$/.test(v.inf) && (p === 'l' || p === 'n')) s += ' The h keeps the hard sound.';
  if (v.cls === 'are' && /iare$/.test(v.inf) && (p === 'l' || p === 'n')) s += ' The i of the stem and the ending merge into one i.';
  return s;
}
const items = [];
const ids = [];
V.forEach(v => PK.forEach((p, k) => {
  const fs = v.forms[k], f = fs[0], lv = v.lvl === 'c' ? 'c' : 'e';
  const others = V.filter(x => x !== v).map(x => x.forms[k][0]);
  // positive imperative: type or choose
  const wrongPos = uniq(v.forms.map(x => x[0]).filter((x, j) => j !== k).concat(v.irr ? [] : [v.inf]).concat(sample(others.filter(x => !fs.includes(x)), 1))).filter(x => !fs.includes(x));
  items.push({ id: 'im:' + v.inf + ':' + p, lvl: lv, type: 'mk', grp: 'pos', prompt: PNAME[p] + ' + ' + v.inf, gloss: v.en + ' (imperative)', answers: fs.concat(fs.map(x => x + '!')), wrong: wrongPos, explain: why(v, k), say: f });
  // negative imperative
  const neg = p === 't' ? 'non ' + v.inf : 'non ' + f;
  const wrongNeg = uniq(['non ' + v.inf].concat(v.forms.filter((x, j) => j !== k).map(x => 'non ' + x[0]))).filter(x => x !== neg && !fs.some(z => 'non ' + z === x));
  items.push({ id: 'in:' + v.inf + ':' + p, lvl: lv, type: 'mk', grp: 'neg', prompt: PNAME[p] + ' + ' + v.inf + ' (negative)', gloss: v.en + ' (do not ...)', answers: p === 't' ? [neg, neg + '!'] : fs.map(x => 'non ' + x).concat(fs.map(x => 'non ' + x + '!')),
    wrong: wrongNeg, explain: p === 't' ? 'The negative tu imperative is non and the infinitive: ' + neg + '.' : 'The negative ' + PN[k] + ' imperative is non and the positive imperative: ' + 'non ' + f + '.', say: neg });
  // identify the positive imperative form
  items.push({ id: 'ic:' + v.inf + ':' + p, lvl: lv, type: 'id', prompt: 'Which is the ' + PNAME[p] + ' imperative of "' + v.inf + '"?', gloss: v.en, answers: fs, choices: v.forms.map(x => x[0]), explain: why(v, k), say: f });
}));
V.forEach(v => items.push({ id: 'ng:' + v.inf, lvl: v.lvl === 'c' ? 'c' : 'e', type: 'id', prompt: 'Which is the negative tu imperative of "' + v.inf + '"?', gloss: v.en,
  answers: ['non ' + v.inf], choices: uniq(['non ' + v.inf, 'non ' + v.forms[0][0], 'non ' + v.forms[1][0], 'non ' + v.forms[3][0]]), explain: 'The negative tu imperative is non and the infinitive: non ' + v.inf + '.' }));
// imperatives with pronouns: id, level, prompt, answer, wrong, why
[
  ['a1', 'c', 'tu: compra + lo', 'Compralo', ['Comprala', 'Compra lo', 'Comprali'], 'With tu the pronoun is joined to the end of the imperative.'],
  ['a2', 'c', 'tu: prendi + la', 'Prendila', ['Prendilo', 'Prendi la', 'Prendile'], 'With tu the pronoun is joined to the end of the imperative.'],
  ['a3', 'c', 'tu: ascolta + mi', 'Ascoltami', ['Ascoltati', 'Ascolta mi', 'Ascoltalo'], 'With tu the pronoun is joined to the end of the imperative.'],
  ['a4', 'c', 'voi: aspettate + ci', 'Aspettateci', ['Aspettatevi', 'Aspettate ci', 'Aspettateli'], 'With voi the pronoun is joined to the end of the imperative.'],
  ['a5', 'c', 'noi: prendiamo + li', 'Prendiamoli', ['Prendiamole', 'Prendiamo li', 'Prendiamolo'], 'With noi the pronoun is joined to the end of the imperative.'],
  ['a6', 'c', "tu: di' + mi", 'Dimmi', ['Dimi', 'Di mi', 'Dammi'], "After the short form di' the apostrophe goes and the first consonant of mi is doubled: dimmi."],
  ['a7', 'e', "tu: fa' + lo", 'Fallo', ['Falo', 'Fa lo', 'Falla'], "After the short form fa' the apostrophe goes and the first consonant of lo is doubled: fallo."],
  ['a8', 'e', "tu: da' + mi", 'Dammi', ['Dami', 'Da mi', 'Dimmi'], "After the short form da' the apostrophe goes and the first consonant of mi is doubled: dammi."],
  ['a9', 'e', "tu: va' + ci", 'Vacci', ['Vaci', 'Va ci', 'Vanci'], "After the short form va' the apostrophe goes and the first consonant of ci is doubled: vacci."],
  ['a10', 'e', "tu: di' + gli", 'Digli', ['Diggli', 'Di gli', 'Dilgi'], 'Gli is the exception: the consonant is not doubled, so digli.'],
  ['a11', 'e', "tu: di' + me + lo", 'Dimmelo', ['Dimelo', 'Dillome', 'Di me lo'], "Mi becomes me before lo, and after di' the consonant is doubled: dimmelo."],
  ['a12', 'e', 'voi: comprate + lo', 'Compratelo', ['Compratela', 'Comprate lo', 'Comprateli'], 'With voi the pronoun is joined to the end of the imperative.'],
  ['a13', 'e', 'tu: scrivi + le (to her)', 'Scrivile', ['Scrivili', 'Scrivi le', 'Scrivigli'], 'With tu the pronoun is joined to the end of the imperative: scrivile.'],
  ['a14', 'e', 'Lei: compra + lo', 'Lo compri', ['Compri lo', 'Comprilo', 'Lo comprate'], 'With Lei the pronoun goes before the verb.'],
  ['a15', 'e', 'Lei: prendere + la', 'La prenda', ['Prenda la', 'Prendala', 'La prendi'], 'With Lei the pronoun goes before the verb, and the Lei imperative of prendere is prenda.']
].forEach(a => items.push({ id: 'at:' + a[0], lvl: a[1], type: 'mk', grp: 'pron', prompt: 'Imperative with a pronoun: ' + a[2], answers: [a[3], a[3] + '!'], wrong: a[4], explain: a[5], say: a[3] }));

const labels = ['tu', 'Lei', 'noi', 'voi'];
const tables = [
  { id: 'reg', label: 'Regular endings', rows: [['are', 'an -are verb', ['a', 'i', 'iamo', 'ate']], ['ere', 'an -ere verb', ['i', 'a', 'iamo', 'ete']], ['ire', 'an -ire verb', ['i', 'a', 'iamo', 'ite']], ['isc', 'an -ire verb with -isc-', ['isci', 'isca', 'iamo', 'ite']]].map(r => ({
    label: r[1], cells: r[2].map((e, k) => ({ id: 'tr:' + r[0] + ':' + k, label: labels[k], value: '-' + e, answers: ['-' + e, e], prompt: 'Imperative ending of ' + r[1] + ': ' + labels[k], explain: 'The ' + labels[k] + ' imperative ending of ' + r[1] + ' is -' + e + '.' })) })) },
  { id: 'irr', label: 'Irregular imperatives', rows: IRR.map(v => ({ label: v.inf + ' (' + v.en + ')', cells: v.forms.map((fs, k) => ({ id: 'ti:' + v.inf + ':' + k, label: labels[k], value: fs[0], answers: fs, lvl: v.lvl === 'c' ? 'c' : 'e', prompt: labels[k] + ' + ' + v.inf, gloss: v.en, explain: NOTEIRR[v.inf] })) })) }
];
QE.bank({ understand: [
 [
  "How is the tu imperative of an -are verb formed?",
  "The ending -a: parla!",
  [
   "The ending -i: parli!",
   "The ending -e: parle!",
   "The ending -ate: parlate!"
  ],
  "-are verbs take -a (parla!), and -ere and -ire verbs take -i (vendi!, dormi!). Parli is the Lei imperative."
 ],
 [
  "What is the Lei imperative of vendere?",
  "Venda!",
  [
   "Vendi!",
   "Vende!",
   "Vendete!"
  ],
  "The Lei imperative is the present subjunctive, which swaps the vowel: parli! for -are verbs and venda!, dorma!, finisca! for -ere and -ire verbs."
 ],
 [
  "How is a negative tu imperative formed?",
  "non + the infinitive: non parlare!",
  [
   "non + the tu imperative: non parla!",
   "non + the Lei form: non parli!",
   "non + the present subjunctive: non parli!"
  ],
  "The negative tu imperative uses the infinitive. For Lei, noi and voi the negative is non + the positive imperative: non parli!, non parliamo!, non parlate!"
 ],
 [
  "Which two imperatives have the same form as the present indicative?",
  "noi and voi: parliamo!, parlate!",
  [
   "tu and Lei",
   "Lei and noi",
   "Lei and voi"
  ],
  "The noi and voi imperatives are identical to the present: parliamo!, parlate!, vendiamo!, vendete! The Lei imperative comes from the subjunctive."
 ],
 [
  "Where does the pronoun go in an affirmative tu imperative, as in \"buy it!\"?",
  "Joined to the end: compralo!",
  [
   "Before the verb: lo compra!",
   "Separate, after the verb: compra lo!",
   "Before the verb with an apostrophe: l'compra!"
  ],
  "With tu, noi and voi the pronoun is joined to the end of the positive imperative: compralo!, prendila!, aspettateci! With Lei it goes before: lo compri!"
 ],
 [
  "What happens to a pronoun added to da', di', fa', sta' and va'?",
  "The apostrophe disappears and the first consonant of the pronoun is doubled: dammi, fallo",
  [
   "Nothing changes: da' mi, fa' lo",
   "The pronoun goes before the verb: mi da', lo fa'",
   "An h is added: dahmi, fahlo"
  ],
  "Dammi, dimmelo, fallo, vacci. The exception is gli: digli."
 ]
], items, tables, groups: [['pos', 'Positive'], ['neg', 'Negative'], ['pron', 'With pronouns']] });
QE.models(document.getElementById('models'), [
 [
  "{Parla} più lentamente, per favore!",
  "Speak more slowly, please! (to one person you call tu)",
  "The tu imperative of an -are verb ends in -a."
 ],
 [
  "{Scrivi} una lettera a tua nonna!",
  "Write a letter to your grandmother! (tu)",
  "The tu imperative of an -ere or -ire verb ends in -i."
 ],
 [
  "{Finisci} i compiti prima di uscire!",
  "Finish your homework before going out! (tu)",
  "An -isc- verb keeps -isc- in the tu imperative."
 ],
 [
  "{Parliamo} italiano!",
  "Let us speak Italian!",
  "The noi imperative is the same as the present."
 ],
 [
  "{Aspettate} qui, ragazzi!",
  "Wait here, boys!",
  "The voi imperative is the same as the present."
 ],
 [
  "Signora, {venga} con me, per favore.",
  "Madam, come with me, please.",
  "The Lei imperative is the present subjunctive, which comes from vengo."
 ],
 [
  "Non {parlare} così forte!",
  "Do not speak so loudly! (to one person you call tu)",
  "The negative tu imperative is non + the infinitive."
 ],
 [
  "{Dimmelo} subito!",
  "Tell it to me at once! (tu)",
  "The pronouns join the end, and the m is doubled after di': dimmelo."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: asking the way",
 "intro": "A short conversation using polite (Lei) and friendly (tu) imperatives.",
 "lines": [
  [
   "Turista",
   "[Scusi|excuse me (polite)], dov'è la stazione?",
   "Excuse me, where is the station?"
  ],
  [
   "Passante",
   "{Vada} [dritto|straight on] fino alla [piazza|square], poi {giri} a destra.",
   "Go straight on as far as the square, then turn right."
  ],
  [
   "Turista",
   "{Ripeta} più [lentamente|slowly], per favore. Parlo poco italiano.",
   "Please repeat it more slowly. I speak little Italian."
  ],
  [
   "Passante",
   "Certo. {Vada} dritto fino alla piazza e poi {giri} a destra. {Non si preoccupi}: la stazione è [vicina|near].",
   "Of course. Go straight on as far as the square and then turn right. Do not worry: the station is near."
  ],
  [
   "Turista",
   "Grazie mille! Molto gentile.",
   "Thank you very much! Very kind of you."
  ],
  [
   "Turista",
   "Anna, {vieni} con me e {non perdere} la borsa!",
   "Anna, come with me and do not lose your bag!"
  ],
  [
   "Anna",
   "{Aspetta}, {non correre}! Il treno [parte|leaves] tra un'ora.",
   "Wait, do not run! The train leaves in an hour."
  ]
 ],
 "questions": [
  [
   "What is the tourist looking for?",
   "The station",
   [
    "The square",
    "A restaurant",
    "A hotel"
   ],
   "Dov'è la stazione? means \"Where is the station?\""
  ],
  [
   "Why does the tourist ask for a repeat?",
   "The tourist speaks little Italian",
   [
    "The street was noisy",
    "The tourist was in a hurry",
    "The tourist wanted a different place"
   ],
   "Parlo poco italiano means \"I speak little Italian\"."
  ],
  [
   "What should the tourist do at the square?",
   "Turn right",
   [
    "Turn left",
    "Cross the bridge",
    "Go straight on"
   ],
   "Giri a destra means \"turn right\"."
  ],
  [
   "Which form of address does the passer-by use?",
   "The polite Lei form",
   [
    "The friendly tu form",
    "The plural voi form",
    "The we form (noi)"
   ],
   "Vada, giri and non si preoccupi are Lei imperatives, used with a stranger."
  ],
  [
   "What does Anna say?",
   "Wait, and do not run",
   [
    "Run to the station",
    "Go home",
    "Buy the tickets"
   ],
   "Aspetta, non correre! are tu imperatives. The negative tu imperative is non + infinitive."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Come here, Anna! (tu)",
  [
   "Vieni qui, Anna",
   "Anna, vieni qui",
   "Vieni qui"
  ],
  "Venire has the irregular tu imperative vieni."
 ],
 [
  "Wait a moment, please. (Lei)",
  [
   "Aspetti un momento, per favore",
   "Per favore, aspetti un momento"
  ],
  "The Lei imperative uses the subjunctive form: aspetti."
 ],
 [
  "Do not run! (tu)",
  [
   "Non correre"
  ],
  "The negative tu imperative is non + infinitive."
 ],
 [
  "Let us go to the cinema.",
  [
   "Andiamo al cinema"
  ],
  "The noi imperative is the same as the present: andiamo."
 ],
 [
  "Speak more slowly, please. (voi)",
  [
   "Parlate più lentamente, per favore",
   "Parlate più piano, per favore",
   "Per favore, parlate più lentamente",
   "Per favore, parlate più piano"
  ],
  "The voi imperative is the same as the present: parlate."
 ],
 [
  "Give it to me! (tu)",
  [
   "Dammelo"
  ],
  "Da' + mi + lo joins into one word, with the m doubled: dammelo."
 ]
]);
QE.ready();
return { V };   // for js/why.js
  }
};
