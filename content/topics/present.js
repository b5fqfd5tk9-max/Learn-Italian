/* Present tense verbs. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['present'] = {
  title: 'Present tense verbs',
  desc: `The present indicative: regular patterns, spelling rules and the most useful irregular verbs.`,
  latin: `<strong>Latin comparison.</strong> The voi ending <i>-ate</i> and the loro ending <i>-ano</i> still echo Latin <i>amatis</i> and <i>amant</i>. The forms <i>è, siete, sono</i> echo <i>est, estis, sunt</i>, and <i>faccio</i> and <i>dico</i> keep the Latin stems of <i>facio</i> and <i>dico</i>.`,
  sections: [
    { h: `Regular endings`, html: `
<ul>
<li><i lang="it">-are</i> (<i lang="it">parlare</i>): <i lang="it">parlo, parli, parla, parliamo, parlate, parlano</i></li>
<li><i lang="it">-ere</i> (<i lang="it">vendere</i>): <i lang="it">vendo, vendi, vende, vendiamo, vendete, vendono</i></li>
<li><i lang="it">-ire</i> (<i lang="it">dormire</i>): <i lang="it">dormo, dormi, dorme, dormiamo, dormite, dormono</i></li>
<li><i lang="it">-ire</i> with <i lang="it">-isc-</i> (<i lang="it">finire</i>): <i lang="it">finisco, finisci, finisce, finiamo, finite, finiscono</i>. The <i lang="it">-isc-</i> appears in the io, tu, lui and loro forms only. Which <i lang="it">-ire</i> verbs take it must be learnt (<i lang="it">capire, preferire, pulire</i> do; <i lang="it">partire, aprire, sentire</i> do not).</li>
</ul>` },
    { h: `Subject pronouns, tu and Lei`, html: `
<p>The ending shows the person, so the pronoun is normally left out: <i lang="it">parlo italiano</i>. It is added for emphasis or contrast. <i lang="it">Tu</i> is informal (friends, family, children). <i lang="it">Lei</i> is the polite "you" for one person and takes the third person singular: <i lang="it">Lei parla inglese?</i> In the plural, <i lang="it">voi</i> is used for both formal and informal "you" in everyday Italian.</p>` },
    { h: `Spelling rules`, html: `
<ul>
<li><i lang="it">-care</i> and <i lang="it">-gare</i> add <i lang="it">h</i> before <i lang="it">i</i> to keep the hard sound: <i lang="it">cerco, cerchi, cerchiamo; pago, paghi, paghiamo</i>.</li>
<li><i lang="it">-iare</i> verbs keep one <i lang="it">i</i> only: <i lang="it">mangio, mangi, mangia, mangiamo</i>.</li>
</ul>` },
    { h: `Irregular verbs`, html: `
<p><i lang="it">essere, avere, andare, fare, stare</i> and the modals <i lang="it">potere, volere, dovere</i> are in Core. Extended adds <i lang="it">dare, dire, venire, sapere, uscire, bere, scegliere, rimanere, salire, tenere, conoscere</i>. Many irregular verbs are irregular in io and loro, and regular in noi and voi.</p>` },
    { h: `Pronunciation`, html: `
<ul>
<li>The stress in the loro form falls on the stem, not the ending: <i lang="it">PAR-la-no, VEN-do-no, DOR-mo-no</i>.</li>
<li>In <i lang="it">capisco</i> the <i lang="it">sc</i> is hard (like "sk"), but in <i lang="it">capisci</i> and <i lang="it">capisce</i> it is soft (like "sh").</li>
</ul>` },
  ],
  run: function (QE, document) {
const { h, sample } = QE;
const PERSP = ['io', 'tu', 'lui / lei / Lei', 'noi', 'voi', 'loro'];
const PRON = ['io', 'tu', 'lei', 'noi', 'voi', 'loro'];
const PSHORT = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const ENDS = { are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'], isc: ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'] };
const CLSNAME = { are: 'an -are verb', ere: 'an -ere verb', ire: 'an -ire verb', isc: 'an -ire verb that takes -isc-' };

function conj(inf, cls) {
  const st = inf.slice(0, -3);
  return ENDS[cls].map((e, i) => {
    let s = st;
    if (cls === 'are') { if (/[cg]$/.test(s) && (i === 1 || i === 3)) s += 'h'; if (/i$/.test(s) && (i === 1 || i === 3)) s = s.slice(0, -1); }
    return s + e;
  });
}
// [infinitive, English, class, level]
const REG = [
  ['parlare', 'to speak', 'are', 'c'], ['lavorare', 'to work', 'are', 'c'], ['abitare', 'to live (reside)', 'are', 'c'], ['mangiare', 'to eat', 'are', 'c'],
  ['studiare', 'to study', 'are', 'c'], ['cercare', 'to look for', 'are', 'c'], ['pagare', 'to pay', 'are', 'c'], ['comprare', 'to buy', 'are', 'c'],
  ['ascoltare', 'to listen to', 'are', 'c'], ['vendere', 'to sell', 'ere', 'c'], ['prendere', 'to take', 'ere', 'c'], ['leggere', 'to read', 'ere', 'c'],
  ['scrivere', 'to write', 'ere', 'c'], ['chiudere', 'to close', 'ere', 'c'], ['dormire', 'to sleep', 'ire', 'c'], ['partire', 'to leave', 'ire', 'c'],
  ['aprire', 'to open', 'ire', 'c'], ['finire', 'to finish', 'isc', 'c'], ['capire', 'to understand', 'isc', 'c'], ['preferire', 'to prefer', 'isc', 'c'],
  ['giocare', 'to play', 'are', 'e'], ['guardare', 'to watch, look at', 'are', 'e'], ['cantare', 'to sing', 'are', 'e'], ['arrivare', 'to arrive', 'are', 'e'],
  ['vivere', 'to live', 'ere', 'e'], ['rispondere', 'to answer', 'ere', 'e'], ['correre', 'to run', 'ere', 'e'], ['credere', 'to believe', 'ere', 'e'],
  ['sentire', 'to hear, to feel', 'ire', 'e'], ['offrire', 'to offer', 'ire', 'e'], ['pulire', 'to clean', 'isc', 'e']
].map(a => ({ inf: a[0], en: a[1], cls: a[2], lvl: a[3], forms: conj(a[0], a[2]), irr: false }));

const IRR_DATA = [
  ['essere', 'to be', 'c', ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], 'essere is wholly irregular. Sono is both io and loro, so the pronoun is sometimes needed.'],
  ['avere', 'to have', 'c', ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], 'avere is irregular. The h of ho, hai, ha, hanno is silent and only separates them from o, ai, a and anno.'],
  ['andare', 'to go', 'c', ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], 'In andare the singular and the loro form are irregular; noi and voi are regular.'],
  ['fare', 'to do, make', 'c', ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], 'fare is irregular. The forms with facc- keep the Latin stem of facio.'],
  ['stare', 'to stay, to be (well)', 'c', ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], 'stare is irregular in tu (stai) and loro (stanno), and is used for temporary states: sto bene.'],
  ['potere', 'to be able', 'c', ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], 'potere is irregular except in voi (potete). Compare Latin possum.'],
  ['volere', 'to want', 'c', ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], 'volere is irregular except in voi.'],
  ['dovere', 'to have to, must', 'c', ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], 'dovere has the stem dev- in the singular and loro, and dob- in noi. The forms debbo and debbono also exist but are less usual.'],
  ['dare', 'to give', 'e', ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], 'dare is irregular in tu (dai) and loro (danno), and dà takes an accent.'],
  ['dire', 'to say, tell', 'e', ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], 'dire has the stem dic- (compare Latin dico) except in voi, which is dite.'],
  ['venire', 'to come', 'e', ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], 'venire has vengo and vengono, and the diphthong ie in tu and lui.'],
  ['sapere', 'to know (a fact), to know how', 'e', ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], 'sapere is irregular in every person.'],
  ['uscire', 'to go out', 'e', ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], 'uscire changes its stem to esc- when the stress falls on the stem.'],
  ['bere', 'to drink', 'e', ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], 'bere uses the longer stem bev- throughout the present.'],
  ['scegliere', 'to choose', 'e', ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], 'scegliere has scelgo and scelgono; the other forms keep gli.'],
  ['rimanere', 'to remain', 'e', ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], 'rimanere has rimango and rimangono; the other forms are regular.'],
  ['salire', 'to go up', 'e', ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'], 'salire has salgo and salgono; the other forms are regular.'],
  ['tenere', 'to hold, keep', 'e', ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], 'tenere behaves like venire: tengo, tengono, and the diphthong ie in tu and lui.'],
  ['conoscere', 'to know (a person or place)', 'e', ['conosco', 'conosci', 'conosce', 'conosciamo', 'conoscete', 'conoscono'], 'conoscere is regular in form. The sc is hard in conosco and conoscono, and soft before i and e.']
].map(a => ({ inf: a[0], en: a[1], cls: 'irr', lvl: a[2], forms: a[3], irr: true, note: a[4] }));
const ALT = { dovere: { 0: ['debbo'], 5: ['debbono'] } };
const ACC = { 'è': 'è (is) carries a grave accent to separate it from e (and).', 'dà': 'dà (gives) carries an accent to separate it from the preposition da.', 'può': 'Monosyllables ending in a stressed diphthong take an accent: può, più, già.' };
const V = REG.concat(IRR_DATA);
const verb = inf => V.find(v => v.inf === inf);
const vs = lvl => V.filter(v => lvl === 'extended' || v.lvl === 'c');

function explain(v, i) {
  const f = v.forms[i];
  if (v.irr) return v.note;
  let s = v.inf + ' is ' + CLSNAME[v.cls] + ', so the ' + PERSP[i] + ' form is ' + f + '.';
  if (v.cls === 'are' && /[cg]are$/.test(v.inf) && (i === 1 || i === 3)) s += ' An h is added before i to keep the hard sound.';
  if (v.cls === 'are' && /iare$/.test(v.inf) && (i === 1 || i === 3)) s += ' The i of the stem and the i of the ending merge into one i.';
  if (v.cls === 'isc') s += (i === 3 || i === 4) ? ' The -isc- is not used in noi and voi.' : ' The -isc- is added in io, tu, lui and loro.';
  return s;
}
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

function makeItem(id) {
  if (id.startsWith('u:')) return UND.make(id);
  const [k, a, b] = id.split(':');
  if (k === 'mk') {
    const v = verb(a), i = +b; if (!v) return null; const f = v.forms[i];
    const alts = (ALT[v.inf] && ALT[v.inf][i]) || [];
    return { id, kind: 'form', prompt: PERSP[i] + ' + ' + v.inf, gloss: v.en, answers: [f, ...alts], accentNote: ACC[f],
      opts: () => [f, ...sample(uniq(v.forms).filter(x => x !== f), 3)], explain: explain(v, i), say: PRON[i] + ' ' + f };
  }
  if (k === 'idp') {
    const v = verb(a), i = +b; if (!v) return null; const f = v.forms[i];
    return { id, kind: 'person', prompt: 'Which person is "' + f + '" (from ' + v.inf + ')?', answers: [PERSP[i]], choices: PERSP.slice(), explain: f + ' is the ' + PERSP[i] + ' form of ' + v.inf + '. ' + explain(v, i), say: PRON[i] + ' ' + f };
  }
  if (k === 'isc') {
    const v = verb(a); if (!v) return null; const yes = v.cls === 'isc';
    return { id, kind: 'isc', prompt: 'Does "' + v.inf + '" take -isc- in the present?', gloss: v.en, answers: [yes ? 'Yes, with -isc-' : 'No, without -isc-'], choices: ['Yes, with -isc-', 'No, without -isc-'],
      explain: v.inf + ': ' + v.forms.join(', ') + '. The -isc- never appears in noi and voi.' };
  }
  if (k === 'tb') {
    const v = verb(a), i = +b; if (!v) return null;
    return { id, kind: 'table', prompt: PERSP[i] + ' + ' + v.inf, gloss: v.en, answers: [v.forms[i], ...((ALT[v.inf] && ALT[v.inf][i]) || [])], accentNote: ACC[v.forms[i]], explain: explain(v, i) };
  }
  if (k === 'tbe') {
    const i = +b; if (!ENDS[a]) return null;
    return { id, kind: 'table', prompt: 'Ending of ' + CLSNAME[a].replace('an ', 'an ') + ': ' + PSHORT[i], answers: ['-' + ENDS[a][i], ENDS[a][i]], explain: 'The ' + PSHORT[i] + ' ending of ' + CLSNAME[a] + ' is -' + ENDS[a][i] + '.' };
  }
  return null;
}

const UND = QE.understand(document.getElementById('understand'), [
  ['In a verb like finire (-ire with -isc-), in which forms does -isc- appear?', 'io, tu, lui / lei and loro', ['All six forms', 'noi and voi only', 'io and loro only'],
   'The -isc- appears in finisco, finisci, finisce and finiscono. It does not appear in noi (finiamo) or voi (finite).'],
  ['Why does cercare become cerchi in the tu form?', 'An h is added to keep the c hard before i', ['Cercare is an irregular verb', 'The h shows where the stress falls', 'Every -are verb adds h before i'],
   'Before i, a c would be pronounced soft, like English "ch". The h keeps the hard sound: cerco, cerchi, cerchiamo. Only verbs in -care and -gare do this.'],
  ['What happens to the i of the stem in mangiare when the ending also begins with i?', 'The two i sounds merge into one i', ['Both are kept: mangii', 'An h is inserted: manghi', 'The verb becomes irregular'],
   'Verbs in -iare keep one i only: mangi (not mangii) and mangiamo (not mangiiamo). The few with a stressed i in the io form, such as inviare and sciare, keep both in the tu form: invii, scii.'],
  ['Which sentence addresses one person politely, using Lei?', 'Lei parla inglese?', ['Lei parli inglese?', 'Lei parlate inglese?', 'Lei parlano inglese?'],
   'Lei is the polite "you" for one person and takes the third person singular: Lei parla. Parlate is the voi form.'],
  ['Why is the subject pronoun normally left out in Italian, as in "parlo italiano"?', 'The verb ending already shows the person', ['Italian has no subject pronouns', 'Pronouns are used only in writing', 'Pronouns are used only with irregular verbs'],
   'The ending shows the person, so io is unnecessary. The pronoun is added for emphasis or contrast, for example Io parlo italiano, ma lui parla inglese.'],
  ['Which two persons are regular in many verbs that are otherwise irregular in the present?', 'noi and voi', ['io and loro', 'tu and lui / lei', 'io and tu'],
   'Many irregular verbs are irregular in io and loro and regular in noi and voi: for example vado and vanno, but andiamo and andate.']
]);

let focus = 'all', tbl = 'verb', curVerb = 'parlare';
function poolMake(lvl, f) {
  const ids = [];
  vs(lvl).forEach(v => { if (f === 'all' || (f === 'irregular') === v.irr) for (let i = 0; i < 6; i++) ids.push('mk:' + v.inf + ':' + i); });
  return ids;
}
function poolIdentify(lvl) {
  const ids = [];
  vs(lvl).forEach(v => { for (let i = 0; i < 6; i++) { if (v.inf === 'essere' && (i === 0 || i === 5)) continue; ids.push('idp:' + v.inf + ':' + i); } });
  vs(lvl).filter(v => v.cls === 'isc' || v.cls === 'ire').forEach(v => { for (let n = 0; n < 3; n++) ids.push('isc:' + v.inf); });
  return ids;
}
function verbRows(inf) { const v = verb(inf); return [{ label: v.inf + ' (' + v.en + ')', cells: v.forms.map((f, i) => ({ id: 'tb:' + v.inf + ':' + i, label: PSHORT[i], value: f, answers: [f, ...((ALT[v.inf] && ALT[v.inf][i]) || [])] })) }]; }
function endRows() { return Object.keys(ENDS).map(c => ({ label: CLSNAME[c].replace('an ', '').replace('verb', 'verbs'), cells: ENDS[c].map((e, i) => ({ id: 'tbe:' + c + ':' + i, label: PSHORT[i], value: '-' + e, answers: ['-' + e, e] })) })); }

const sh = QE.shell({
  controls: document.getElementById('controls'), stage: document.getElementById('stage'), make: makeItem,
  modes: [
    { id: 'identify', label: 'Identify', style: false, render(stage, ctx) {
        QE.quiz(stage, { ids: sample(poolIdentify(ctx.level), 10), make: makeItem, mode: 'choice', onNew: () => sh.redraw() }); } },
    { id: 'make', label: 'Make the form', style: true, render(stage, ctx) {
        const q = h('div');
        const start = () => QE.quiz(q, { ids: sample(poolMake(ctx.level, focus), 10), make: makeItem, mode: ctx.style, onNew: start });
        stage.append(h('div', { style: 'margin-bottom:1rem' }, QE.seg('Focus', 'focus', [['all', 'Mixed'], ['regular', 'Regular'], ['irregular', 'Irregular']], focus, v => { focus = v; start(); })), q);
        start(); } },
    { id: 'tables', label: 'Tables', style: false, render(stage, ctx) {
        const g = h('div'); const list = vs(ctx.level);
        if (!list.find(v => v.inf === curVerb)) curVerb = list[0].inf;
        const draw = () => { g.replaceChildren(); QE.grid(g, { rows: tbl === 'verb' ? verbRows(curVerb) : endRows(), itemFor: makeItem }); };
        const sel = h('select', { class: 'inp', id: 'vsel', style: 'max-width:16rem', onchange: e => { curVerb = e.target.value; draw(); } }, list.map(v => h('option', { value: v.inf, text: v.inf + (v.irr ? ' (irregular)' : '') })));
        sel.value = curVerb;
        const pick = h('div', { class: 'ansrow', style: 'margin-bottom:.5rem' }, h('div', { class: 'field' }, h('label', { for: 'vsel', class: 'muted' }, 'Verb'), sel));
        const toggle = () => { pick.style.display = tbl === 'verb' ? '' : 'none'; };
        stage.append(h('div', { style: 'margin-bottom:.5rem' }, QE.seg('Table', 'tbl', [['verb', 'One verb'], ['end', 'Regular endings']], tbl, v => { tbl = v; toggle(); draw(); })), pick, g);
        toggle(); draw(); } }
  ]
});
QE.connect(sh);
QE.models(document.getElementById('models'), [
 [
  "{Parlo} italiano con i miei amici.",
  "I speak Italian with my friends.",
  "No io is needed: the ending -o already shows the person."
 ],
 [
  "Mia sorella {finisce} il lavoro alle cinque.",
  "My sister finishes work at five.",
  "An -isc- verb: finisco, finisci, finisce. The -isc- appears again in finiscono."
 ],
 [
  "Noi {capiamo} tutto, ma loro non {capiscono} niente.",
  "We understand everything, but they understand nothing.",
  "The -isc- appears in loro (capiscono) but not in noi (capiamo)."
 ],
 [
  "Tu {cerchi} le chiavi?",
  "Are you looking for the keys?",
  "The h keeps the c hard before the ending -i: cerco, cerchi."
 ],
 [
  "{Mangiamo} sempre insieme la domenica.",
  "We always eat together on Sundays.",
  "Mangiare keeps only one i: mangi, mangiamo."
 ],
 [
  "{Lei parla} molto bene l'inglese.",
  "You speak English very well. (polite, to one person)",
  "Polite Lei takes the third person singular, the same form as lui and lei."
 ],
 [
  "{Vado} in centro, ma i miei genitori {vanno} al mare.",
  "I am going into town, but my parents are going to the seaside.",
  "Andare is irregular in io and loro (vado, vanno) but regular in noi and voi (andiamo, andate)."
 ],
 [
  "{Io} parlo italiano, ma {lui} parla inglese.",
  "I speak Italian, but he speaks English.",
  "The pronouns are added here only to contrast the two people."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: at the bar",
 "intro": "A short conversation in the present tense.",
 "lines": [
  [
   "Giulia",
   "Ciao, Marco! {Prendi} un caffè con me?",
   "Hello, Marco! Are you having a coffee with me?"
  ],
  [
   "Marco",
   "[Volentieri|gladly]! Di solito {bevo} un cappuccino, ma oggi {preferisco} un espresso.",
   "Gladly! Usually I drink a cappuccino, but today I prefer an espresso."
  ],
  [
   "Giulia",
   "Perché? Non {dormi} bene?",
   "Why? Do you not sleep well?"
  ],
  [
   "Marco",
   "No, {finisco} il lavoro molto tardi e {comincio} di nuovo alle sette.",
   "No, I finish work very late and I start again at seven."
  ],
  [
   "Giulia",
   "Io [invece|on the other hand] {abito} vicino all'[ufficio|office] e {cammino} ogni mattina.",
   "I, on the other hand, live near the office and walk every morning."
  ],
  [
   "Marco",
   "Che [fortuna|luck]! Noi {lavoriamo} in tre città diverse.",
   "How lucky! We work in three different cities."
  ],
  [
   "Giulia",
   "{Capisco}. [Allora|then] {pago} io il caffè!",
   "I understand. Then I will pay for the coffee!"
  ],
  [
   "Marco",
   "Grazie! {Sei} molto [gentile|kind].",
   "Thank you! You are very kind."
  ]
 ],
 "questions": [
  [
   "What does Marco usually drink?",
   "A cappuccino",
   [
    "An espresso",
    "A tea",
    "A hot chocolate"
   ],
   "Marco says: di solito bevo un cappuccino."
  ],
  [
   "What does Marco prefer today?",
   "An espresso",
   [
    "A cappuccino",
    "A glass of water",
    "Nothing"
   ],
   "He says: oggi preferisco un espresso."
  ],
  [
   "What does Marco say about his working day?",
   "He finishes very late and starts again at seven",
   [
    "He finishes early and starts at nine",
    "He works only in the afternoons",
    "He does not work on Fridays"
   ],
   "Finisco il lavoro molto tardi e comincio di nuovo alle sette."
  ],
  [
   "Where does Giulia live?",
   "Near the office",
   [
    "Far from the office",
    "In another city",
    "Next to the café"
   ],
   "Giulia says: abito vicino all'ufficio."
  ],
  [
   "Who pays for the coffee?",
   "Giulia",
   [
    "Marco",
    "They share the bill",
    "The waiter"
   ],
   "Giulia says: pago io il caffè."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I speak Italian with my friends.",
  [
   "Parlo italiano con i miei amici",
   "Io parlo italiano con i miei amici"
  ],
  "No subject pronoun is needed: the ending -o shows the person."
 ],
 [
  "We finish work at six.",
  [
   "Finiamo il lavoro alle sei",
   "Finiamo di lavorare alle sei",
   "Noi finiamo il lavoro alle sei"
  ],
  "Noi finiamo has no -isc-: the -isc- appears only in io, tu, lui / lei and loro."
 ],
 [
  "You (tu) look for the book in the garden.",
  [
   "Cerchi il libro in giardino",
   "Cerchi il libro nel giardino",
   "Tu cerchi il libro in giardino"
  ],
  "An h is added to keep the hard c before the ending -i: cerchi."
 ],
 [
  "Marco never eats meat.",
  [
   "Marco non mangia mai carne",
   "Marco non mangia mai la carne"
  ],
  "Non ... mai: non is needed before the verb."
 ],
 [
  "They begin the lesson at nine.",
  [
   "Cominciano la lezione alle nove",
   "Iniziano la lezione alle nove",
   "Loro cominciano la lezione alle nove"
  ],
  "Cominciare and iniziare both mean \"to begin\"."
 ],
 [
  "Are you (tu) paying for the coffee?",
  [
   "Paghi tu il caffè",
   "Paghi il caffè",
   "Tu paghi il caffè"
  ],
  "An h is added in pagare before -i: paghi."
 ]
]);
QE.ready();
return { V, ALT };   // for js/why.js
  }
};
