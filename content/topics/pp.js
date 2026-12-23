/* Passato prossimo. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['pp'] = {
  title: 'Passato prossimo',
  desc: `The everyday past tense: choosing avere or essere, forming the past participle, and agreement.`,
  latin: `<strong>Latin comparison.</strong> The construction began in late Latin as <i>habeo</i> with a perfect participle (<i>habeo litteras scriptas</i>, "I have the letters written"), which is why the participle of an <i>avere</i> verb once agreed with its object and still does with a preceding pronoun. The agreement with <i>essere</i> is the same as in the Latin perfect of deponent verbs: <i>profecta est</i> becomes <i lang="it">è partita</i>. Italian also has a passato remoto (<i lang="it">parlai, andò</i>), the descendant of the Latin perfect (<i>amavi</i>). It appears in literary narrative and in some regions, and is not practised on this page.`,
  sections: [
    { h: `Formation`, html: `
<p>The passato prossimo is made of the present tense of an auxiliary verb (<i lang="it">avere</i> or <i lang="it">essere</i>) and the past participle: <i lang="it">ho parlato</i> (I spoke, I have spoken), <i lang="it">sono andata</i> (I went, I have gone). It translates both the English simple past and the English perfect.</p>` },
    { h: `Regular past participles`, html: `
<ul>
<li><i lang="it">-are</i> verbs: <i lang="it">-ato</i> (<i lang="it">parlare, parlato</i>)</li>
<li><i lang="it">-ere</i> verbs: <i lang="it">-uto</i> (<i lang="it">vendere, venduto</i>)</li>
<li><i lang="it">-ire</i> verbs: <i lang="it">-ito</i> (<i lang="it">dormire, dormito</i>; also <i lang="it">finire, finito</i> and <i lang="it">capire, capito</i>)</li>
</ul>
<p>Two regular participles use a slightly different stem: <i lang="it">bere, bevuto</i> (the longer stem bev-) and <i lang="it">conoscere, conosciuto</i> (the <i lang="it">i</i> keeps the <i lang="it">sc</i> soft).</p>` },
    { h: `Irregular past participles`, html: `
<p>These must be learnt. In Core: <i lang="it">fare, fatto; dire, detto; scrivere, scritto; leggere, letto; prendere, preso; vedere, visto; aprire, aperto; chiudere, chiuso; venire, venuto; essere, stato</i>. Extended adds <i lang="it">mettere, messo; chiedere, chiesto; rispondere, risposto; scegliere, scelto; decidere, deciso; spendere, speso; perdere, perso; offrire, offerto; rimanere, rimasto; nascere, nato; morire, morto</i>. Some verbs have a second, less usual form (<i lang="it">perso</i> or <i lang="it">perduto</i>; <i lang="it">visto</i> or <i lang="it">veduto</i>); both are accepted here.</p>` },
    { h: `Avere or essere?`, html: `
<ul>
<li><strong>Essere</strong> is used with verbs of movement (<i lang="it">andare, venire, arrivare, partire, uscire, entrare, tornare</i>; but verbs that describe the way of moving take avere: <i lang="it">ho camminato, ho viaggiato, ho nuotato</i>), with verbs of being, staying and changing (<i lang="it">essere, stare, rimanere, nascere, morire, diventare</i>), and with <strong>all reflexive verbs</strong> (<i lang="it">mi sono alzata</i>).</li>
<li><strong>Avere</strong> is used with most other verbs, and always with a verb that has a direct object: <i lang="it">ho comprato un libro</i>.</li>
<li>A few verbs (for example <i lang="it">finire, cominciare, vivere, correre, salire</i>) can take either, depending on the meaning or the construction. They are left out of the practice here so that every answer is clear.</li>
</ul>` },
    { h: `Agreement of the participle`, html: `
<ul>
<li>With <i lang="it">essere</i> the participle agrees with the subject in gender and number: <i lang="it">-o, -a, -i, -e</i>. <i lang="it">Marco è andato, Lucia è andata, i ragazzi sono andati, le ragazze sono andate.</i> A mixed group takes the masculine plural.</li>
<li>With <i lang="it">avere</i> the participle does not change for the subject: <i lang="it">Lucia ha parlato, le ragazze hanno parlato.</i> (It does agree with a direct object pronoun that comes before the verb, as in <i lang="it">l'ho comprata</i>, "I bought it" for <i lang="it">la mela</i>. That belongs with the pronouns page and is not practised here.)</li>
<li>In the practice items, <i lang="it">(f)</i> after io or tu means a woman is speaking or spoken to. After noi, voi or loro, <i lang="it">(m)</i> means men or a mixed group, and <i lang="it">(f)</i> means a group of women.</li>
</ul>` },
    { h: `Word order and time expressions`, html: `
<ul>
<li><i lang="it">Non</i> goes before the auxiliary: <i lang="it">non ho mangiato, non sono andata</i>.</li>
<li><i lang="it">Già</i> and <i lang="it">mai</i> sit between the auxiliary and the participle: <i lang="it">ho già mangiato; sei mai stato a Roma?</i> With <i lang="it">non ... ancora</i> and <i lang="it">non ... mai</i> the pattern is <i lang="it">non ho ancora mangiato, non sono mai stato a Roma</i>.</li>
<li>Typical time words: <i lang="it">ieri</i> (yesterday), <i lang="it">ieri sera</i>, <i lang="it">la settimana scorsa</i> (last week), <i lang="it">due giorni fa</i> (two days ago).</li>
</ul>` },
    { h: `Pronunciation and spelling`, html: `
<ul>
<li><i lang="it">È</i> (is) has a grave accent to separate it from <i lang="it">e</i> (and). The <i lang="it">h</i> in <i lang="it">ho, hai, ha, hanno</i> is silent.</li>
<li><i lang="it">Sono</i> means both "I am" and "they are", so <i lang="it">sono andata</i> (io) and <i lang="it">sono andate</i> (loro) differ only in the final vowel.</li>
</ul>` },
  ],
  run: function (QE, document) {
const { h, sample, shuffle } = QE;
const PRON = ['io', 'tu', 'lei', 'noi', 'voi', 'loro'];
const AUXF = { a: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], e: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'] };
const REFL = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
const ACC = 'è (is) carries a grave accent to separate it from e (and).';
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

// [infinitive, English, auxiliary (a avere, e essere, r reflexive), past participle, level]
const RAW = [
  ['parlare', 'to speak', 'a', 'parlato', 'c'], ['mangiare', 'to eat', 'a', 'mangiato', 'c'], ['comprare', 'to buy', 'a', 'comprato', 'c'],
  ['lavorare', 'to work', 'a', 'lavorato', 'c'], ['studiare', 'to study', 'a', 'studiato', 'c'], ['guardare', 'to watch, look at', 'a', 'guardato', 'c'],
  ['ascoltare', 'to listen to', 'a', 'ascoltato', 'c'], ['giocare', 'to play', 'a', 'giocato', 'c'], ['vendere', 'to sell', 'a', 'venduto', 'c'],
  ['dormire', 'to sleep', 'a', 'dormito', 'c'], ['capire', 'to understand', 'a', 'capito', 'c'], ['fare', 'to do, make', 'a', 'fatto', 'c'],
  ['dire', 'to say, tell', 'a', 'detto', 'c'], ['scrivere', 'to write', 'a', 'scritto', 'c'], ['leggere', 'to read', 'a', 'letto', 'c'],
  ['prendere', 'to take', 'a', 'preso', 'c'], ['vedere', 'to see', 'a', 'visto', 'c'], ['aprire', 'to open', 'a', 'aperto', 'c'],
  ['chiudere', 'to close', 'a', 'chiuso', 'c'], ['bere', 'to drink', 'a', 'bevuto', 'c'],
  ['andare', 'to go', 'e', 'andato', 'c'], ['venire', 'to come', 'e', 'venuto', 'c'], ['arrivare', 'to arrive', 'e', 'arrivato', 'c'],
  ['partire', 'to leave', 'e', 'partito', 'c'], ['uscire', 'to go out', 'e', 'uscito', 'c'], ['entrare', 'to enter', 'e', 'entrato', 'c'],
  ['tornare', 'to return', 'e', 'tornato', 'c'], ['essere', 'to be', 'e', 'stato', 'c'],
  ['alzarsi', 'to get up', 'r', 'alzato', 'c'], ['svegliarsi', 'to wake up', 'r', 'svegliato', 'c'], ['lavarsi', 'to wash (oneself)', 'r', 'lavato', 'c'],
  ['divertirsi', 'to enjoy oneself', 'r', 'divertito', 'c'],
  ['mettere', 'to put', 'a', 'messo', 'e'], ['avere', 'to have', 'a', 'avuto', 'e'], ['ricevere', 'to receive', 'a', 'ricevuto', 'e'],
  ['preferire', 'to prefer', 'a', 'preferito', 'e'], ['sentire', 'to hear, to feel', 'a', 'sentito', 'e'], ['abitare', 'to live (reside)', 'a', 'abitato', 'e'],
  ['chiedere', 'to ask (for)', 'a', 'chiesto', 'e'], ['rispondere', 'to answer', 'a', 'risposto', 'e'], ['scegliere', 'to choose', 'a', 'scelto', 'e'],
  ['decidere', 'to decide', 'a', 'deciso', 'e'], ['spendere', 'to spend (money)', 'a', 'speso', 'e'], ['perdere', 'to lose', 'a', 'perso', 'e'],
  ['offrire', 'to offer', 'a', 'offerto', 'e'], ['conoscere', 'to know (a person or place), to meet', 'a', 'conosciuto', 'e'],
  ['stare', 'to stay, to be (well)', 'e', 'stato', 'e'], ['rimanere', 'to remain', 'e', 'rimasto', 'e'], ['nascere', 'to be born', 'e', 'nato', 'e'],
  ['morire', 'to die', 'e', 'morto', 'e'], ['diventare', 'to become', 'e', 'diventato', 'e'],
  ['vestirsi', 'to get dressed', 'r', 'vestito', 'e'], ['sedersi', 'to sit down', 'r', 'seduto', 'e'], ['addormentarsi', 'to fall asleep', 'r', 'addormentato', 'e'],
  ['fermarsi', 'to stop (oneself)', 'r', 'fermato', 'e']
];
const STEM = { bere: 'bev', conoscere: 'conosci' };
function regPtc(inf) {
  let b = inf; if (/rsi$/.test(b)) b = b.slice(0, -3) + 're';
  return (STEM[inf] || b.slice(0, -3)) + ({ are: 'ato', ere: 'uto', ire: 'ito' })[b.slice(-3)];
}
const ALTP = { perdere: ['perduto'], vedere: ['veduto'] };
const V = RAW.map(a => { const v = { inf: a[0], en: a[1], aux: a[2], ptc: a[3], lvl: a[4] }; v.reg = regPtc(v.inf); v.irr = v.ptc !== v.reg; return v; });
const verb = inf => V.find(v => v.inf === inf);
const vs = lvl => V.filter(v => lvl === 'extended' || v.lvl === 'c');

const agree = (p, g, i) => p.slice(0, -1) + (i >= 3 ? (g === 'm' ? 'i' : 'e') : (g === 'm' ? 'o' : 'a'));
const mkForm = (v, i, ak, part) => (v.aux === 'r' ? REFL[i] + ' ' : '') + AUXF[ak][i] + ' ' + part;
// the correct form: v, person i, gender g ('-' for avere verbs)
function formOf(v, i, g, ptc) {
  const p = ptc || v.ptc;
  return v.aux === 'a' ? mkForm(v, i, 'a', p) : mkForm(v, i, 'e', agree(p, g, i));
}
const allAnswers = (v, i, g) => [formOf(v, i, g)].concat((ALTP[v.inf] || []).map(p => formOf(v, i, g, p)));
const PS = g => ['io', 'tu', g === 'f' ? 'lei' : (g === 'm' ? 'lui' : 'lui / lei'), 'noi', 'voi', 'loro'];
function lab(v, i, g) {
  let s = PS(g)[i];
  if (v.aux !== 'a' && (i < 2 || i > 2)) s += ' (' + g + ')';
  return s;
}
const SPK = (v, i, g) => (i === 2 ? (g === 'f' || g === '-' ? 'lei' : 'lui') : PRON[i]);

const MOVE = ['andare', 'venire', 'arrivare', 'partire', 'uscire', 'entrare', 'tornare'];
const CHANGE = ['nascere', 'morire', 'diventare'];
function whyAux(v) {
  if (v.aux === 'r') return v.inf + ' is reflexive, and all reflexive verbs take essere.';
  if (v.aux === 'a') return v.inf === 'avere' ? 'avere itself takes avere: ho avuto.' : v.inf + ' takes avere, as most verbs do, including every verb that has a direct object.';
  if (MOVE.includes(v.inf)) return v.inf + ' is a verb of movement, so it takes essere.';
  if (CHANGE.includes(v.inf)) return v.inf + ' describes a change of state, so it takes essere.';
  if (v.inf === 'essere') return 'essere takes essere: sono stato.';
  return v.inf + ' is a verb of being or staying, so it takes essere.';
}
function whyPtc(v) {
  if (v.irr) return 'The participle of ' + v.inf + ' is irregular: ' + v.ptc + '. It has to be learnt.' + (ALTP[v.inf] ? ' The form ' + ALTP[v.inf][0] + ' also exists.' : '');
  if (v.inf === 'bere') return 'bevuto is formed regularly (-uto) on the longer stem bev-.';
  if (v.inf === 'conoscere') return 'conosciuto is regular (-uto); the i keeps the sc soft.';
  const b = v.inf.replace(/rsi$/, 're');
  const e = { are: '-are verbs end in -ato', ere: '-ere verbs end in -uto', ire: '-ire verbs end in -ito' }[b.slice(-3)];
  return 'The participle is regular: ' + e + ', giving ' + v.ptc + '.';
}
const ENDNAME = (g, i) => (i >= 3 ? (g === 'm' ? 'masculine plural, -i' : 'feminine plural, -e') : (g === 'm' ? 'masculine singular, -o' : 'feminine singular, -a'));
function whyAgree(v, i, g) {
  if (v.aux === 'a') return 'With avere the participle does not change.';
  return 'With essere the participle agrees with the subject (' + ENDNAME(g, i) + ')' + (i >= 3 && g === 'm' ? ', and a mixed group is masculine' : '') + '.';
}
const explainMk = (v, i, g) => whyAux(v) + ' ' + whyAgree(v, i, g) + ' ' + whyPtc(v);

const SUBJ = [
  { t: 'Marco', i: 2, g: 'm', d: 'masculine singular' }, { t: 'Lucia', i: 2, g: 'f', d: 'feminine singular' },
  { t: 'Mio fratello', i: 2, g: 'm', d: 'masculine singular' }, { t: 'Mia sorella', i: 2, g: 'f', d: 'feminine singular' },
  { t: 'I ragazzi', i: 5, g: 'm', d: 'masculine plural' }, { t: 'Le ragazze', i: 5, g: 'f', d: 'feminine plural' },
  { t: 'Luca e Marco', i: 5, g: 'm', d: 'masculine plural' }, { t: 'Anna e Lucia', i: 5, g: 'f', d: 'feminine plural' },
  { t: 'Anna e Marco', i: 5, g: 'm', d: 'a mixed group, which takes the masculine plural' }
];

function wrongPtcForm(v, i, g) {
  if (v.irr && !ALTP[v.inf]) return formOf(v, i, g, v.reg);
  const o = sample(V.filter(x => x.ptc !== v.ptc && !(ALTP[v.inf] || []).includes(x.ptc)), 1)[0];
  return formOf(v, i, g, o.ptc);
}
const UND = QE.understand(document.getElementById('understand'), [
 [
  "Which verbs take essere in the passato prossimo?",
  "Verbs of movement, verbs of being, staying and changing, and all reflexive verbs",
  [
   "Any verb that has a direct object",
   "All verbs ending in -are",
   "Only the verb essere itself"
  ],
  "Essere goes with andare, venire, arrivare, rimanere, nascere, morire and all reflexive verbs. Most other verbs take avere, and always do when there is a direct object."
 ],
 [
  "In \"Lucia è andata\", why does the participle end in -a?",
  "With essere, the participle agrees with the subject",
  [
   "With essere, the participle agrees with the direct object",
   "A participle ends in -a for women whichever auxiliary is used",
   "The participle agrees with the auxiliary"
  ],
  "With essere the participle agrees with the subject in gender and number: Marco è andato, Lucia è andata, i ragazzi sono andati, le ragazze sono andate."
 ],
 [
  "Which is correct for \"The girls spoke\"?",
  "Le ragazze hanno parlato",
  [
   "Le ragazze hanno parlate",
   "Le ragazze sono parlate",
   "Le ragazze sono parlato"
  ],
  "Parlare takes avere, and with avere the participle does not change for the subject: Lucia ha parlato, le ragazze hanno parlato."
 ],
 [
  "Where do non and già go in the passato prossimo?",
  "Non goes before the auxiliary, and già between the auxiliary and the participle",
  [
   "Both go before the auxiliary",
   "Both go after the participle",
   "Non goes between the auxiliary and the participle, and già before the auxiliary"
  ],
  "Non ho mangiato; ho già mangiato. With non ... ancora and non ... mai the pattern is non ho ancora mangiato, non sono mai stato a Roma."
 ],
 [
  "Which of these past participles is irregular?",
  "fatto (fare)",
  [
   "venduto (vendere)",
   "dormito (dormire)",
   "capito (capire)"
  ],
  "Fare has the irregular participle fatto. Vendere, dormire and capire are regular: venduto, dormito, capito."
 ],
 [
  "What are the regular past participle endings of -are, -ere and -ire verbs, in that order?",
  "-ato, -uto, -ito",
  [
   "-ato, -ito, -uto",
   "-ato, -eto, -ito",
   "-ato, -ato, -ato"
  ],
  "Parlare gives parlato, vendere gives venduto and dormire gives dormito."
 ]
]);
function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const p = id.split(':'), k = p[0];
  if (k === 'mk') {
    const v = verb(p[1]), i = +p[2], g = p[3]; if (!v) return null;
    const ans = allAnswers(v, i, g), f = ans[0];
    const opts = () => {
      const wrong = [];
      // wrong auxiliary
      if (v.aux === 'a') wrong.push(mkForm(v, i, 'e', agree(v.ptc, g === '-' ? 'm' : g, i)));
      else wrong.push(mkForm(v, i, 'a', v.ptc));
      // wrong agreement, or wrong participle
      if (v.aux === 'a') wrong.push(wrongPtcForm(v, i, g));
      else wrong.push(mkForm(v, i, 'e', agree(v.ptc, g === 'm' ? 'f' : 'm', i)));
      // another person
      const j = sample([0, 1, 2, 3, 4, 5].filter(x => x !== i), 1)[0];
      wrong.push(formOf(v, j, g));
      const w = uniq(wrong).filter(x => !ans.includes(x));
      return [f].concat(sample(w, Math.min(3, w.length)));
    };
    return { id, kind: 'form', prompt: lab(v, i, g) + ' + ' + v.inf, gloss: v.en + ' (passato prossimo)', answers: ans, accentNote: /(^| )è /.test(f) ? ACC : undefined,
      opts, explain: explainMk(v, i, g), say: SPK(v, i, g) + ' ' + f };
  }
  if (k === 'pt') {
    const v = verb(p[1]); if (!v) return null;
    const ans = [v.ptc].concat(ALTP[v.inf] || []);
    const opts = () => {
      const wrong = [];
      if (v.irr && !ALTP[v.inf]) wrong.push(v.reg);
      sample(uniq(V.map(x => x.ptc)).filter(x => !ans.includes(x) && x !== v.reg), 3).forEach(x => wrong.push(x));
      return [v.ptc].concat(uniq(wrong).slice(0, 3));
    };
    return { id, kind: 'participle', prompt: 'Past participle of ' + v.inf, gloss: v.en, answers: ans, opts, explain: whyPtc(v), say: v.ptc };
  }
  if (k === 'aux') {
    const v = verb(p[1]); if (!v) return null;
    const a = v.aux === 'a' ? 'avere' : 'essere';
    return { id, kind: 'auxiliary', prompt: 'Which auxiliary does "' + v.inf + '" take in the passato prossimo?', gloss: v.en, answers: [a], choices: ['avere', 'essere'],
      explain: whyAux(v) + ' For example: ' + formOf(v, 0, 'm') + '.', say: formOf(v, 0, 'm') };
  }
  if (k === 'agr') {
    const v = verb(p[1]), s = SUBJ[+p[2]]; if (!v || !s) return null;
    const g = v.aux === 'a' ? '-' : s.g, f = formOf(v, s.i, g);
    const ak = v.aux === 'a' ? 'a' : 'e';
    const ends = [['m', 0], ['f', 0], ['m', 3], ['f', 3]].map(a => mkForm(v, s.i, ak, agree(v.ptc, a[0], a[1]))).filter(x => x !== f);
    const wa = v.aux === 'a' ? mkForm(v, s.i, 'e', agree(v.ptc, s.g, s.i)) : mkForm(v, s.i, 'a', v.ptc);
    const choices = [f].concat(sample(uniq(ends), 2), [wa]);
    const full = (v.aux === 'r' ? '' : '') ;
    return { id, kind: 'agreement', prompt: s.t + ' ___ (' + v.inf + ').', gloss: v.en + ' (passato prossimo)', answers: [f].concat((ALTP[v.inf] || []).map(q => formOf(v, s.i, g, q))), choices,
      accentNote: /(^| )è /.test(f) ? ACC : undefined,
      explain: s.t + ' is ' + s.d + '. ' + whyAux(v) + ' ' + whyAgree(v, s.i, s.g) + ' So: ' + s.t + ' ' + f + '.', say: s.t + ' ' + f };
  }
  if (k === 'tb') {
    const v = verb(p[1]), i = +p[2], g = p[3]; if (!v) return null;
    return { id, kind: 'table', prompt: lab(v, i, g) + ' + ' + v.inf, gloss: v.en, answers: allAnswers(v, i, g), accentNote: /(^| )è /.test(formOf(v, i, g)) ? ACC : undefined, explain: explainMk(v, i, g) };
  }
  if (k === 'tp') {
    const v = verb(p[1]); if (!v) return null;
    return { id, kind: 'table', prompt: 'Past participle of ' + v.inf, gloss: v.en, answers: [v.ptc].concat(ALTP[v.inf] || []), explain: whyPtc(v) };
  }
  if (k === 'te') {
    const e = { are: 'ato', ere: 'uto', ire: 'ito' }[p[1]]; if (!e) return null;
    return { id, kind: 'table', prompt: 'Participle ending of -' + p[1] + ' verbs', answers: ['-' + e, e], explain: 'Regular -' + p[1] + ' verbs have the participle ending -' + e + '.' };
  }
  return null;
}

let focus = 'mixed', tbl = 'verb', curVerb = 'parlare';
function mkIds(list, genders) {
  const ids = [];
  list.forEach(v => { (v.aux === 'a' ? ['-'] : genders).forEach(g => { for (let i = 0; i < 6; i++) ids.push('mk:' + v.inf + ':' + i + ':' + g); }); });
  return ids;
}
function poolMake(lvl, f) {
  const list = vs(lvl), ptIds = list.map(v => 'pt:' + v.inf);
  if (f === 'pt') return sample(ptIds, 10);
  if (f === 'mixed') return shuffle(sample(mkIds(list, ['m', 'f']), 7).concat(sample(ptIds, 3)));
  return sample(mkIds(list.filter(v => v.aux === f), ['m', 'f']), 10);
}
function poolIdentify(lvl) {
  const list = vs(lvl), ids = [];
  list.forEach(v => { ids.push('aux:' + v.inf); for (let n = 0; n < SUBJ.length; n++) ids.push('agr:' + v.inf + ':' + n); });
  const au = ids.filter(x => x.startsWith('aux:')), ag = ids.filter(x => x.startsWith('agr:'));
  return shuffle(sample(au, 4).concat(sample(ag, 6)));
}
function verbRows(inf) {
  const v = verb(inf), gs = v.aux === 'a' ? ['-'] : ['m', 'f'];
  return gs.map(g => ({
    label: v.inf + ' (' + v.en + ')' + (g === '-' ? '' : (g === 'm' ? ': masculine subjects' : ': feminine subjects')),
    cells: [0, 1, 2, 3, 4, 5].map(i => ({ id: 'tb:' + v.inf + ':' + i + ':' + g, label: PS(g)[i], value: formOf(v, i, g), answers: allAnswers(v, i, g) }))
  }));
}
function ptcRows(lvl) {
  const rows = [{ label: 'Regular endings', cells: ['are', 'ere', 'ire'].map(c => ({ id: 'te:' + c, label: '-' + c + ' verbs', value: '-' + { are: 'ato', ere: 'uto', ire: 'ito' }[c], answers: ['-' + { are: 'ato', ere: 'uto', ire: 'ito' }[c], { are: 'ato', ere: 'uto', ire: 'ito' }[c]] })) }];
  const seen = [];
  const irr = vs(lvl).filter(v => v.irr && !seen.includes(v.ptc + v.inf) && (seen.push(v.ptc + v.inf), true));
  const cells = irr.map(v => ({ id: 'tp:' + v.inf, label: v.inf, value: v.ptc, answers: [v.ptc].concat(ALTP[v.inf] || []) }));
  rows.push({ label: 'Irregular participles', cells });
  return rows;
}

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
        QE.quiz(stage, { ids: poolIdentify(ctx.level), make: makeItem, mode: 'choice', onNew: () => sh.redraw() }); } },
    { id: 'make', label: 'Make the form', style: true, render(stage, ctx) {
        const q = h('div');
        const start = () => QE.quiz(q, { ids: poolMake(ctx.level, focus), make: makeItem, mode: ctx.style, onNew: start });
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['mixed', 'Mixed'], ['a', 'Avere verbs'], ['e', 'Essere verbs'], ['r', 'Reflexive verbs'], ['pt', 'Participles only']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        const g = h('div'); const list = vs(ctx.level);
        if (!list.find(v => v.inf === curVerb)) curVerb = list[0].inf;
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tbl === 'verb' ? verbRows(curVerb) : ptcRows(ctx.level), itemFor: makeItem }); };
        const sel = h('select', { class: 'inp', id: 'vsel', style: 'max-width:18rem', onchange: e => { curVerb = e.target.value; draw(); } },
          list.map(v => h('option', { value: v.inf, text: v.inf + ' (' + (v.aux === 'a' ? 'avere' : 'essere') + ')' })));
        sel.value = curVerb;
        const pick = h('div', { class: 'ansrow', style: 'margin-bottom:.5rem' }, h('div', { class: 'field' }, h('label', { for: 'vsel', class: 'muted' }, 'Verb'), sel));
        const toggle = () => { pick.style.display = tbl === 'verb' ? '' : 'none'; };
        stage.append(h('div', { style: 'margin-bottom:.5rem' }, QE.seg('Table', 'tbl', [['verb', 'One verb'], ['ptc', 'Participles']], tbl, v => { tbl = v; toggle(); draw(); })), pick, g);
        toggle(); draw(); } }
  ]
});
QE.connect(sh);
QE.models(document.getElementById('models'), [
 [
  "Ieri {ho mangiato} troppo.",
  "Yesterday I ate too much.",
  "Avere + the past participle: -ato for an -are verb."
 ],
 [
  "Lucia {è andata} al mercato.",
  "Lucia went to the market.",
  "Andare takes essere, so the participle agrees with the subject: andata for a woman."
 ],
 [
  "I ragazzi {sono arrivati} alle otto.",
  "The boys arrived at eight.",
  "Arrivare takes essere. The participle is plural, arrivati."
 ],
 [
  "Le ragazze {hanno parlato} con il professore.",
  "The girls spoke with the teacher.",
  "With avere the participle does not change: parlato, even for several girls."
 ],
 [
  "Che cosa {hai fatto} ieri sera?",
  "What did you do last night?",
  "Fatto is the irregular participle of fare."
 ],
 [
  "{Non} ho {ancora} mangiato.",
  "I have not eaten yet.",
  "Non goes before the auxiliary, and ancora goes between the auxiliary and the participle."
 ],
 [
  "Mi {sono alzata} alle sette.",
  "I got up at seven. (a woman speaking)",
  "Reflexive verbs take essere, and the participle agrees with the subject."
 ],
 [
  "Due giorni {fa} abbiamo {visto} un bel film.",
  "Two days ago we saw a good film.",
  "Fa follows the period of time. Visto is the irregular participle of vedere."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: a day in Florence",
 "intro": "A short account of a day trip, told in the passato prossimo.",
 "lines": [
  [
   "",
   "Sabato [scorso|last] {sono andato} a Firenze con mia sorella.",
   "Last Saturday I went to Florence with my sister."
  ],
  [
   "",
   "{Abbiamo preso} il treno alle otto e {siamo arrivati} dopo due ore.",
   "We took the train at eight and arrived two hours later."
  ],
  [
   "",
   "Prima {abbiamo visitato} gli Uffizi, dove {abbiamo visto} molti [quadri|paintings] famosi.",
   "First we visited the Uffizi, where we saw many famous paintings."
  ],
  [
   "",
   "Poi {abbiamo mangiato} una pizza in una [piazzetta|small square].",
   "Then we ate a pizza in a small square."
  ],
  [
   "",
   "Nel [pomeriggio|afternoon] mia sorella {ha comprato} una [borsa|bag], ma io non {ho comprato} niente.",
   "In the afternoon my sister bought a bag, but I bought nothing."
  ],
  [
   "",
   "Alle sei {siamo tornati} alla stazione e {abbiamo aspettato} il treno per [mezz'ora|half an hour].",
   "At six we returned to the station and waited for the train for half an hour."
  ],
  [
   "",
   "{Siamo rientrati} a casa [stanchi|tired] ma molto [contenti|happy].",
   "We got home tired but very happy."
  ]
 ],
 "questions": [
  [
   "Where did the writer go?",
   "To Florence",
   [
    "To Rome",
    "To Venice",
    "To Milan"
   ],
   "The first line says: sono andato a Firenze."
  ],
  [
   "Who went with the writer?",
   "A sister",
   [
    "A brother",
    "A friend from school",
    "Nobody"
   ],
   "Con mia sorella means \"with my sister\"."
  ],
  [
   "How long did the train journey take?",
   "Two hours",
   [
    "One hour",
    "Half an hour",
    "Four hours"
   ],
   "Siamo arrivati dopo due ore."
  ],
  [
   "What did they do first?",
   "They visited the Uffizi",
   [
    "They ate a pizza",
    "They went shopping",
    "They went home"
   ],
   "Prima abbiamo visitato gli Uffizi. The pizza came after (poi)."
  ],
  [
   "What did the sister buy?",
   "A bag",
   [
    "A book",
    "A dress",
    "Nothing"
   ],
   "Mia sorella ha comprato una borsa. The writer bought nothing (non ho comprato niente)."
  ],
  [
   "How long did they wait for the train?",
   "Half an hour",
   [
    "Two hours",
    "Ten minutes",
    "They did not wait"
   ],
   "Abbiamo aspettato il treno per mezz'ora."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Yesterday I went to Florence. (a man speaking)",
  [
   "Ieri sono andato a Firenze"
  ],
  "Andare takes essere, and the participle agrees with the subject: andato (masculine) or andata (feminine)."
 ],
 [
  "We ate a pizza.",
  [
   "Abbiamo mangiato una pizza",
   "Noi abbiamo mangiato una pizza"
  ],
  "Mangiare takes avere, so the participle does not change."
 ],
 [
  "Maria arrived at eight.",
  [
   "Maria è arrivata alle otto"
  ],
  "Arrivare takes essere, so the participle agrees: arrivata."
 ],
 [
  "I did not buy anything.",
  [
   "Non ho comprato niente",
   "Non ho comprato nulla"
  ],
  "Non comes before the auxiliary, and niente follows the participle."
 ],
 [
  "The girls have left.",
  [
   "Le ragazze sono partite"
  ],
  "Partire takes essere, so the participle agrees with the plural feminine subject: partite."
 ],
 [
  "We got up late. (a mixed group)",
  [
   "Ci siamo alzati tardi"
  ],
  "Reflexive verbs take essere. A group of women would say: ci siamo alzate."
 ]
]);
QE.ready();
return { V, ALTP };   // for js/why.js
  }
};
