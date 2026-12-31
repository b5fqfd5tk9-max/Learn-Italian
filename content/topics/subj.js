/* Subjunctive. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['subj'] = {
  title: 'Subjunctive',
  desc: `The forms of the present and imperfect subjunctive (congiuntivo presente and imperfetto).`,
  latin: `<strong>Latin comparison.</strong> The vowel swap of the present subjunctive is the same as in Latin: the first conjugation changed <i>-a-</i> to <i>-e-</i> (<i>amet</i>), and the other conjugations used <i>-a-</i> (<i>legat, audiat</i>), which is why Italian has <i lang="it">parli</i> but <i lang="it">venda</i> and <i lang="it">dorma</i>. The imperfect subjunctive does not come from the Latin imperfect subjunctive (<i>amarem</i>) but from the pluperfect subjunctive: <i>amavissem</i> became <i lang="it">amassi</i>, and <i>fuissem</i> became <i lang="it">fossi</i>.`,
  sections: [
    { h: `Present subjunctive`, html: `
<ul>
<li><i lang="it">-are</i> verbs: <i lang="it">-i, -i, -i, -iamo, -iate, -ino</i> (<i lang="it">che io parli, che tu parli, che lui parli, che noi parliamo, che voi parliate, che loro parlino</i>).</li>
<li><i lang="it">-ere</i> and <i lang="it">-ire</i> verbs: <i lang="it">-a, -a, -a, -iamo, -iate, -ano</i> (<i lang="it">che io venda, ... che loro vendano; che io dorma, ... che loro dormano</i>).</li>
<li><i lang="it">-isc-</i> verbs keep <i lang="it">-isc-</i> in the singular and in loro: <i lang="it">finisca, finisca, finisca, finiamo, finiate, finiscano</i>.</li>
<li>The io, tu and lui forms are the same, so the subject pronoun is often needed: <i lang="it">penso che tu parli, spero che lei venga</i>. The noi form is the same as the present indicative.</li>
<li>Spelling: <i lang="it">-care</i> and <i lang="it">-gare</i> keep their <i lang="it">h</i> (<i lang="it">cerchi, cerchiamo, cerchino; paghi, paghiamo</i>), and <i lang="it">-iare</i> verbs keep a single <i lang="it">i</i> (<i lang="it">mangi, mangiamo</i>).</li>
</ul>` },
    { h: `Irregular present subjunctive`, html: `
<p>Many verbs build the subjunctive on the stem of the io form of the present: <i lang="it">vengo, venga; dico, dica; faccio, faccia; scelgo, scelga; rimango, rimanga; tengo, tenga; esco, esca; vado, vada; posso, possa; voglio, voglia; conosco, conosca</i>. In these verbs noi and voi often return to the ordinary stem (<i lang="it">veniamo, veniate; usciamo, usciate</i>). The completely irregular ones are <i lang="it">essere</i> (<i lang="it">sia, sia, sia, siamo, siate, siano</i>) and <i lang="it">avere</i> (<i lang="it">abbia, abbia, abbia, abbiamo, abbiate, abbiano</i>), and also <i lang="it">sapere</i> (<i lang="it">sappia</i>), <i lang="it">dare</i> (<i lang="it">dia</i>), <i lang="it">stare</i> (<i lang="it">stia</i>) and <i lang="it">dovere</i> (<i lang="it">debba</i>, or <i lang="it">deva</i>).</p>` },
    { h: `Imperfect subjunctive`, html: `
<ul>
<li>Add these endings to the stem: <i lang="it">-are</i>:<i lang="it">-assi, -assi, -asse, -assimo, -aste, -assero</i> (<i lang="it">parlassi</i>); <i lang="it">-ere</i>: <i lang="it">-essi, -essi, -esse, -essimo, -este, -essero</i> (<i lang="it">vendessi</i>); <i lang="it">-ire</i>: <i lang="it">-issi, -issi, -isse, -issimo, -iste, -issero</i> (<i lang="it">dormissi, finissi</i>). There is no <i lang="it">-isc-</i> in this tense.</li>
<li>Irregular: <i lang="it">essere, fossi, fossi, fosse, fossimo, foste, fossero</i>; <i lang="it">dare, dessi</i>; <i lang="it">stare, stessi</i>; and, using the longer stem, <i lang="it">fare, facessi</i>; <i lang="it">dire, dicessi</i>; <i lang="it">bere, bevessi</i>. All other verbs are regular, including <i lang="it">avere, andare, potere</i> and <i lang="it">venire</i> (<i lang="it">avessi, andassi, potessi, venissi</i>).</li>
<li>Io and tu are the same, as are lui and lei.</li>
</ul>` },
    { h: `When it is used`, html: `
<ul>
<li>After <i lang="it">che</i> following verbs of opinion, doubt, wish or feeling (<i lang="it">penso che, credo che, voglio che, spero che, è importante che</i>). The page on the subjunctive after opinion and desire practises this.</li>
<li>With the present of the main verb, the present subjunctive follows (<i lang="it">penso che venga</i>). With a past main verb or a conditional, the imperfect follows (<i lang="it">volevo che venisse, vorrei che tu venissi</i>).</li>
<li>The imperfect subjunctive is also used after <i lang="it">se</i> in unlikely or impossible conditions (<i lang="it">se avessi tempo, viaggerei</i>), practised on the page for conditional sentences.</li>
<li>The Lei imperative is the present subjunctive (<i lang="it">parli!, venga!</i>).</li>
</ul>` },
    { h: `Pronunciation`, html: `
<ul>
<li>The loro form of the present is stressed on the stem: <i lang="it">PAR-li-no, VEN-ga-no</i>. In the imperfect, the stress falls on the syllable at the start of the ending: <i lang="it">par-LAS-si, ven-DES-si</i>.</li>
</ul>` },
  ],
  run: function (QE, document) {
const { sample, shuffle } = QE;
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const PERS = ['che io', 'che tu', 'che lui / lei', 'che noi', 'che voi', 'che loro'];
const PL = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
function presReg(inf, cls) {
  const st = inf.slice(0, -3), i = /i$/.test(st), hard = /[cg]$/.test(st);
  if (cls === 'are') { const a = i ? st : st + (hard ? 'hi' : 'i'); return [a, a, a, i ? st + 'amo' : st + (hard ? 'hiamo' : 'iamo'), i ? st + 'ate' : st + (hard ? 'hiate' : 'iate'), i ? st + 'no' : st + (hard ? 'hino' : 'ino')]; }
  if (cls === 'isc') return [st + 'isca', st + 'isca', st + 'isca', st + 'iamo', st + 'iate', st + 'iscano'];
  return [st + 'a', st + 'a', st + 'a', st + 'iamo', st + 'iate', st + 'ano'];
}
const IMPE = { are: ['assi', 'assi', 'asse', 'assimo', 'aste', 'assero'], ere: ['essi', 'essi', 'esse', 'essimo', 'este', 'essero'], ire: ['issi', 'issi', 'isse', 'issimo', 'iste', 'issero'] };
const IMPSPECIAL = { essere: ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'], dare: ['dessi', 'dessi', 'desse', 'dessimo', 'deste', 'dessero'], stare: ['stessi', 'stessi', 'stesse', 'stessimo', 'steste', 'stessero'] };
const IMPSTEM = { fare: 'fac', dire: 'dic', bere: 'bev' };
function impForms(v) {
  if (IMPSPECIAL[v.inf]) return IMPSPECIAL[v.inf];
  const cls = v.cls === 'isc' ? 'ire' : v.cls, st = IMPSTEM[v.inf] ? IMPSTEM[v.inf] : v.inf.slice(0, -3);
  return IMPE[IMPSTEM[v.inf] ? 'ere' : cls].map(e => st + e);
}
// [infinitive, English, class, level, irregular present subjunctive forms (or null), alternative forms]
const R = [
  ['parlare', 'to speak', 'are', 'c'], ['mangiare', 'to eat', 'are', 'c'], ['cercare', 'to look for', 'are', 'c'], ['pagare', 'to pay', 'are', 'c'], ['comprare', 'to buy', 'are', 'c'],
  ['lavorare', 'to work', 'are', 'c'], ['abitare', 'to live (reside)', 'are', 'c'], ['credere', 'to believe', 'ere', 'c'], ['vendere', 'to sell', 'ere', 'c'], ['prendere', 'to take', 'ere', 'c'],
  ['scrivere', 'to write', 'ere', 'c'], ['leggere', 'to read', 'ere', 'c'], ['dormire', 'to sleep', 'ire', 'c'], ['partire', 'to leave', 'ire', 'c'], ['aprire', 'to open', 'ire', 'c'],
  ['finire', 'to finish', 'isc', 'c'], ['capire', 'to understand', 'isc', 'c'], ['preferire', 'to prefer', 'isc', 'c'],
  ['giocare', 'to play', 'are', 'e'], ['studiare', 'to study', 'are', 'e'], ['ripetere', 'to repeat', 'ere', 'e'], ['sentire', 'to hear, feel', 'ire', 'e'], ['pulire', 'to clean', 'isc', 'e']
].map(a => ({ inf: a[0], en: a[1], cls: a[2], lvl: a[3], pres: presReg(a[0], a[2]), irr: false }));
const I = [
  ['essere', 'to be', 'ere', 'c', ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano']], ['avere', 'to have', 'ere', 'c', ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano']],
  ['andare', 'to go', 'are', 'c', ['vada', 'vada', 'vada', 'andiamo', 'andiate', 'vadano']], ['fare', 'to do, make', 'are', 'c', ['faccia', 'faccia', 'faccia', 'facciamo', 'facciate', 'facciano']],
  ['stare', 'to stay, to be (well)', 'are', 'c', ['stia', 'stia', 'stia', 'stiamo', 'stiate', 'stiano']], ['dare', 'to give', 'are', 'c', ['dia', 'dia', 'dia', 'diamo', 'diate', 'diano']],
  ['dire', 'to say, tell', 'ire', 'c', ['dica', 'dica', 'dica', 'diciamo', 'diciate', 'dicano']], ['venire', 'to come', 'ire', 'c', ['venga', 'venga', 'venga', 'veniamo', 'veniate', 'vengano']],
  ['potere', 'to be able', 'ere', 'c', ['possa', 'possa', 'possa', 'possiamo', 'possiate', 'possano']], ['volere', 'to want', 'ere', 'c', ['voglia', 'voglia', 'voglia', 'vogliamo', 'vogliate', 'vogliano']],
  ['dovere', 'to have to, must', 'ere', 'c', ['debba', 'debba', 'debba', 'dobbiamo', 'dobbiate', 'debbano']], ['sapere', 'to know (a fact), to know how', 'ere', 'c', ['sappia', 'sappia', 'sappia', 'sappiamo', 'sappiate', 'sappiano']],
  ['uscire', 'to go out', 'ire', 'c', ['esca', 'esca', 'esca', 'usciamo', 'usciate', 'escano']],
  ['bere', 'to drink', 'ere', 'e', ['beva', 'beva', 'beva', 'beviamo', 'beviate', 'bevano']], ['rimanere', 'to remain', 'ere', 'e', ['rimanga', 'rimanga', 'rimanga', 'rimaniamo', 'rimaniate', 'rimangano']],
  ['tenere', 'to hold, keep', 'ere', 'e', ['tenga', 'tenga', 'tenga', 'teniamo', 'teniate', 'tengano']], ['scegliere', 'to choose', 'ere', 'e', ['scelga', 'scelga', 'scelga', 'scegliamo', 'scegliate', 'scelgano']],
  ['conoscere', 'to know (a person or place)', 'ere', 'e', ['conosca', 'conosca', 'conosca', 'conosciamo', 'conosciate', 'conoscano']], ['salire', 'to go up', 'ire', 'e', ['salga', 'salga', 'salga', 'saliamo', 'saliate', 'salgano']]
].map(a => ({ inf: a[0], en: a[1], cls: a[2], lvl: a[3], pres: a[4], irr: true }));
const ALTP = { dovere: { 0: ['deva'], 1: ['deva'], 2: ['deva'], 5: ['devano'] } };
const V = R.concat(I);
V.forEach(v => { v.imp = impForms(v); });
const NOTEP = {
  essere: 'Essere has the irregular present subjunctive sia, siano.', avere: 'Avere has the irregular present subjunctive abbia, abbiano.', sapere: 'Sapere has the irregular present subjunctive sappia.',
  dare: 'Dare has the irregular present subjunctive dia.', stare: 'Stare has the irregular present subjunctive stia.', dovere: 'Dovere has debba (also deva) in the singular and loro, and dobbiamo, dobbiate.'
};
function whyP(v, k) {
  if (v.irr) return NOTEP[v.inf] || v.inf + ' builds its present subjunctive on the stem of the io form (' + v.pres[0].replace(/a$/, 'o') + '), so ' + v.pres[k] + (k === 3 || k === 4 ? '; the noi form is the same as in the present indicative.' : '.');
  let s = v.cls === 'are' ? 'An -are verb takes -i, -i, -i, -iamo, -iate, -ino in the present subjunctive' : v.cls === 'isc' ? 'An -isc- verb takes -isca (and -iscano in loro) in the singular and loro, and -iamo, -iate in noi and voi' : 'An -ere or -ire verb takes -a, -a, -a, -iamo, -iate, -ano in the present subjunctive';
  s += ', giving ' + v.pres[k] + '.';
  if (v.cls === 'are' && /[cg]are$/.test(v.inf) && v.pres[k].includes('h')) s += ' The h keeps the hard sound.';
  if (v.cls === 'are' && /iare$/.test(v.inf)) s += ' The i of the stem and the ending merge into one i.';
  return s;
}
function whyI(v, k) {
  if (IMPSPECIAL[v.inf]) return v.inf + ' has the irregular imperfect subjunctive ' + v.imp.join(', ') + '.';
  if (IMPSTEM[v.inf]) return v.inf + ' uses the longer stem ' + IMPSTEM[v.inf] + '- with the -ere endings: ' + v.imp[k] + '.';
  const cls = v.cls === 'isc' ? 'ire' : v.cls;
  return 'The imperfect subjunctive of an -' + cls + ' verb is the stem plus -' + IMPE[cls][k] + ', giving ' + v.imp[k] + '.' + (v.cls === 'isc' ? ' There is no -isc- in this tense.' : '');
}
const items = [];
V.forEach(v => {
  const lv = v.lvl === 'c' ? 'c' : 'e';
  [0, 1, 2, 3, 4, 5].forEach(k => {
    const pa = [v.pres[k]].concat((ALTP[v.inf] && ALTP[v.inf][k]) || []), ia = [v.imp[k]];
    // present, make
    const ind = v.irr ? [] : [v.cls === 'are' ? v.inf.slice(0, -3) + 'a' : v.cls === 'isc' ? v.inf.slice(0, -3) + 'isce' : v.inf.slice(0, -3) + 'e'];
    const wp = uniq(v.pres.filter((x, j) => j !== k).concat([v.imp[k]], k === 2 ? ind : [])).filter(x => !pa.includes(x));
    items.push({ id: 'sp:' + v.inf + ':' + k, lvl: lv, type: 'mk', grp: 'pres', prompt: PERS[k] + ' + ' + v.inf, gloss: v.en + ' (present subjunctive)', answers: pa, wrong: wp, explain: whyP(v, k), say: PL[k] + ' ' + pa[0] });
    const wi = uniq(v.imp.filter((x, j) => j !== k).concat([v.pres[k]])).filter(x => !ia.includes(x));
    items.push({ id: 'si:' + v.inf + ':' + k, lvl: lv, type: 'mk', grp: 'imp', prompt: PERS[k] + ' + ' + v.inf, gloss: v.en + ' (imperfect subjunctive)', answers: ia, wrong: wi, explain: whyI(v, k), say: PL[k] + ' ' + ia[0] });
    // identify the tense of a subjunctive form
    items.push({ id: 'st:' + v.inf + ':' + k + ':p', lvl: lv, type: 'id', prompt: 'Which tense of the subjunctive is "' + pa[0] + '"?', gloss: PL[k] + ' form of ' + v.inf, answers: ['Present'], choices: ['Present', 'Imperfect'], explain: whyP(v, k) });
    items.push({ id: 'st:' + v.inf + ':' + k + ':i', lvl: lv, type: 'id', prompt: 'Which tense of the subjunctive is "' + ia[0] + '"?', gloss: PL[k] + ' form of ' + v.inf, answers: ['Imperfect'], choices: ['Present', 'Imperfect'], explain: whyI(v, k) });
  });
});
// identify the person of an imperfect subjunctive form where it is unambiguous (lui/lei, noi, voi, loro)
V.forEach(v => [2, 3, 4, 5].forEach(k => items.push({ id: 'ip:' + v.inf + ':' + k, lvl: v.lvl === 'c' ? 'c' : 'e', type: 'id', prompt: 'Which person is "' + v.imp[k] + '" (imperfect subjunctive of ' + v.inf + ')?', answers: [PL[k]],
  choices: [PL[0] + ' / ' + PL[1], PL[2], PL[3], PL[4], PL[5]].filter(x => x !== PL[k]).slice(0, 3).concat([PL[k]]).map(x => x), explain: whyI(v, k) + ' It is the ' + PL[k] + ' form.' })));
const tables = [
  { id: 'pe', label: 'Present: regular endings', rows: [['are', '-are verbs', ['i', 'i', 'i', 'iamo', 'iate', 'ino']], ['ere', '-ere and -ire verbs', ['a', 'a', 'a', 'iamo', 'iate', 'ano']], ['isc', '-ire verbs with -isc-', ['isca', 'isca', 'isca', 'iamo', 'iate', 'iscano']]].map(r => ({ label: r[1], cells: r[2].map((e, k) => ({ id: 'tp:' + r[0] + ':' + k, label: PL[k], value: '-' + e, answers: ['-' + e, e], prompt: 'Present subjunctive ending of ' + r[1] + ': ' + PL[k], explain: 'The ' + PL[k] + ' ending of ' + r[1] + ' is -' + e + '.' })) })) },
  { id: 'ie', label: 'Imperfect: regular endings', rows: [['are', '-are verbs'], ['ere', '-ere verbs'], ['ire', '-ire verbs']].map(r => ({ label: r[1], cells: IMPE[r[0]].map((e, k) => ({ id: 'ti:' + r[0] + ':' + k, label: PL[k], value: '-' + e, answers: ['-' + e, e], prompt: 'Imperfect subjunctive ending of ' + r[1] + ': ' + PL[k], explain: 'The ' + PL[k] + ' ending of ' + r[1] + ' is -' + e + '.' })) })) },
  { id: 'ir', label: 'Irregular present', rows: I.map(v => ({ label: v.inf + ' (' + v.en + ')', cells: v.pres.map((f, k) => ({ id: 'tv:' + v.inf + ':' + k, label: PL[k], value: f, answers: [f].concat((ALTP[v.inf] && ALTP[v.inf][k]) || []), lvl: v.lvl === 'c' ? 'c' : 'e', prompt: PERS[k] + ' + ' + v.inf + ' (present subjunctive)', explain: whyP(v, k) })) })) },
  { id: 'im', label: 'Irregular imperfect', rows: ['essere', 'dare', 'stare', 'fare', 'dire', 'bere'].map(n => V.find(v => v.inf === n)).map(v => ({ label: v.inf + ' (' + v.en + ')', cells: v.imp.map((f, k) => ({ id: 'tm:' + v.inf + ':' + k, label: PL[k], value: f, answers: [f], lvl: v.lvl === 'c' ? 'c' : 'e', prompt: PERS[k] + ' + ' + v.inf + ' (imperfect subjunctive)', explain: whyI(v, k) })) })) }
];
QE.bank({ understand: [
    ['Which endings does the present subjunctive of an -are verb take?', '-i, -i, -i, -iamo, -iate, -ino', ['-a, -a, -a, -iamo, -iate, -ano', '-o, -i, -a, -iamo, -ate, -ano', '-assi, -assi, -asse, -assimo, -aste, -assero'],
     'The -are verbs use -i: che io parli, che noi parliamo, che loro parlino. The -a, -a, -a set belongs to -ere and -ire verbs, the third set is the present indicative, and the last is the imperfect subjunctive.'],
    ['Why is the subject pronoun often needed in the present subjunctive?', 'The io, tu and lui forms are identical', ['The endings are the same as the present indicative', 'The subjunctive has no endings', 'The noi form is irregular'],
     'Che io parli, che tu parli and che lui parli all look the same, so the pronoun shows who is meant: penso che tu parli.'],
    ['Many irregular verbs build the present subjunctive on which stem?', 'The stem of the io form of the present (vengo, venga)', ['The stem of the infinitive (venire, venira)', 'The stem of the passato remoto', 'The stem of the noi form'],
     'Vengo gives venga, dico gives dica and faccio gives faccia. In noi and voi the ordinary stem often returns: veniamo, veniate.'],
    ['Which of these verbs has an irregular imperfect subjunctive?', 'essere (fossi)', ['avere (avessi)', 'andare (andassi)', 'venire (venissi)'],
     'Essere is irregular (fossi). Avere, andare and venire are regular. The other irregular ones are dare, stare, fare, dire and bere.'],
    ['Which tense of the subjunctive follows a past main verb, as in "volevo che ..."?', 'The imperfect subjunctive (venisse)', ['The present subjunctive (venga)', 'The present indicative (viene)', 'The future (verrà)'],
     'With a present main verb the present subjunctive follows (penso che venga). With a past main verb or a conditional, the imperfect subjunctive follows (volevo che venisse, vorrei che tu venissi).'],
    ['Which statement about -isc- in the subjunctive is true?', 'It appears in the present singular and in loro, but never in the imperfect', ['It appears in every form of both tenses', 'It appears only in the imperfect', 'It never appears in the subjunctive'],
     'Present: finisca (io, tu, lui) and finiscano (loro), but finiamo and finiate. Imperfect: finissi, with no -isc-.']
  ],
  items, tables, groups: [['pres', 'Present'], ['imp', 'Imperfect']] });
QE.models(document.getElementById('models'), [
 [
  "Penso che tu {parli} molto bene.",
  "I think that you speak very well.",
  "An -are verb takes -i in the present subjunctive: che io parli, che tu parli, che lui parli."
 ],
 [
  "Voglio che loro {vengano} alla festa.",
  "I want them to come to the party.",
  "The stem comes from the io form of the present (vengo): venga, vengano."
 ],
 [
  "È importante che noi {finiamo} presto.",
  "It is important that we finish early.",
  "The noi form is the same as in the present indicative."
 ],
 [
  "Credo che lei {finisca} domani.",
  "I believe that she finishes tomorrow.",
  "The -isc- stays in the singular and in loro, but not in noi or voi."
 ],
 [
  "Volevo che tu {venissi} con noi.",
  "I wanted you to come with us.",
  "A past main verb is followed by the imperfect subjunctive."
 ],
 [
  "Sarebbe meglio che io {restassi} a casa.",
  "It would be better if I stayed at home.",
  "After a conditional, the imperfect subjunctive is used."
 ],
 [
  "Pensavo che {fosse} malato.",
  "I thought he was ill.",
  "Essere is irregular in the imperfect subjunctive: fossi, fossi, fosse."
 ],
 [
  "Benché {faccia} freddo, usciamo.",
  "Although it is cold, we are going out.",
  "Faccia comes from faccio. Benché is always followed by the subjunctive."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: before the exam",
 "intro": "A short conversation between a mother and her son, full of subjunctives.",
 "lines": [
  [
   "Madre",
   "Penso che tu {studi} troppo poco, Luca.",
   "I think that you study too little, Luca."
  ],
  [
   "Luca",
   "Non è vero! Ma il professore vuole che noi {leggiamo} tre libri.",
   "It is not true! But the teacher wants us to read three books."
  ],
  [
   "Madre",
   "È importante che tu {dorma} bene e che {mangi} qualcosa.",
   "It is important that you sleep well and that you eat something."
  ],
  [
   "Luca",
   "Va bene. Spero che i miei amici {vengano} a studiare con me.",
   "All right. I hope that my friends come to study with me."
  ],
  [
   "Madre",
   "Voglio che {facciate} meno [rumore|noise].",
   "I want you to make less noise."
  ],
  [
   "Luca",
   "Va bene, mamma. Non voglio che tu {sia} [arrabbiata|angry].",
   "All right, Mum. I do not want you to be angry."
  ],
  [
   "Madre",
   "Bene. Credo che {tu possa} [riuscire|succeed].",
   "Good. I believe that you can succeed."
  ]
 ],
 "questions": [
  [
   "What does the mother think about Luca?",
   "He studies too little",
   [
    "He studies too much",
    "He sleeps too long",
    "He eats too much"
   ],
   "Penso che tu studi troppo poco."
  ],
  [
   "What does the teacher want?",
   "Luca and his classmates to read three books",
   [
    "Luca to write three essays",
    "Everyone to stay at home",
    "The parents to come to school"
   ],
   "Il professore vuole che noi leggiamo tre libri."
  ],
  [
   "What does the mother say is important?",
   "That Luca sleeps well and eats something",
   [
    "That Luca goes out with friends",
    "That Luca watches less television",
    "That Luca finishes early"
   ],
   "È importante che tu dorma bene e che mangi qualcosa."
  ],
  [
   "Who does Luca hope will come?",
   "His friends",
   [
    "His cousins",
    "The teacher",
    "His grandparents"
   ],
   "Spero che i miei amici vengano a studiare con me."
  ],
  [
   "What does the mother want from them?",
   "Less noise",
   [
    "More food",
    "A quiet walk",
    "A telephone call"
   ],
   "Voglio che facciate meno rumore."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I think that you (tu) study too much.",
  [
   "Penso che tu studi troppo",
   "Penso che studi troppo"
  ],
  "Present subjunctive of studiare: studi."
 ],
 [
  "I want you (tu) to come with us.",
  [
   "Voglio che tu venga con noi"
  ],
  "Venire has an irregular subjunctive: venga."
 ],
 [
  "It is important that everybody understands.",
  [
   "È importante che tutti capiscano",
   "È importante che ognuno capisca"
  ],
  "Capire keeps -isc- in the subjunctive: capisca, capiscano."
 ],
 [
  "I hope that Marco has the keys.",
  [
   "Spero che Marco abbia le chiavi"
  ],
  "Avere has the subjunctive abbia."
 ],
 [
  "I thought that she was at home.",
  [
   "Pensavo che fosse a casa",
   "Pensavo che lei fosse a casa",
   "Credevo che fosse a casa",
   "Credevo che lei fosse a casa"
  ],
  "After a past main verb: imperfect subjunctive of essere, fosse."
 ],
 [
  "It is better that we leave now.",
  [
   "È meglio che partiamo adesso",
   "È meglio che partiamo ora"
  ],
  "The noi form of the present subjunctive is the same as the indicative: partiamo."
 ]
]);
QE.ready();
return { V, ALTP, impForms };   // for js/why.js
  }
};
