/* Irregular verbs and principal parts. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['irr'] = {
  title: 'Irregular verbs and principal parts',
  desc: `Present io form, passato remoto and past participle of the verbs you most need to recognise when reading.`,
  latin: `<strong>Latin comparison.</strong> The passato remoto comes from the Latin perfect. Many irregular forms are almost recognisable: <i>fecit</i> gives <i lang="it">fece</i>, <i>dixit</i> gives <i lang="it">disse</i>, <i>misit</i> gives <i lang="it">mise</i>, <i>scripsit</i> gives <i lang="it">scrisse</i>, <i>vixit</i> gives <i lang="it">visse</i>, <i>vidit</i> gives <i lang="it">vide</i>, <i>habuit</i> gives <i lang="it">ebbe</i>, <i>voluit</i> gives <i lang="it">volle</i>, <i>fuit</i> gives <i lang="it">fu</i>, <i>rupit</i> gives <i lang="it">ruppe</i>, and <i>clausit</i> gives <i lang="it">chiuse</i>. The irregular participles come from the Latin perfect passive participle: <i>factus</i> gives <i lang="it">fatto</i>, <i>dictus</i> gives <i lang="it">detto</i>, <i>scriptus</i> gives <i lang="it">scritto</i>, <i>ruptus</i> gives <i lang="it">rotto</i>, <i>apertus</i> gives <i lang="it">aperto</i> and <i>missus</i> gives <i lang="it">messo</i>.`,
  sections: [
    { h: `Why principal parts?`, html: `
<p>If you know the infinitive, the io form of the present, the passato remoto and the past participle, you can build almost every other form. These steps practise the last three. The participle is also practised, with its auxiliary, on the page for the past participle and passato prossimo.</p>` },
    { h: `The passato remoto`, html: `
<ul>
<li>It is the past tense of narrative: novels, histories, fairy tales and biographies. In everyday speech, especially in much of northern Italy, the passato prossimo is preferred, but when reading you will meet the passato remoto constantly, mostly in the lui / lei and loro forms.</li>
<li>Regular endings: <i lang="it">-are</i>: <i lang="it">-ai, -asti, -ò, -ammo, -aste, -arono</i>; <i lang="it">-ere</i>: <i lang="it">-ei (or -etti), -esti, -é (or -ette), -emmo, -este, -erono (or -ettero)</i>; <i lang="it">-ire</i>: <i lang="it">-ii, -isti, -ì, -immo, -iste, -irono</i>.</li>
<li>Most irregular verbs are irregular only in <strong>three</strong> persons: io, lui / lei and loro. The tu, noi and voi forms take the ordinary endings on the infinitive stem. For example <i lang="it">prendere</i> gives <i lang="it">presi, prendesti, prese, prendemmo, prendeste, presero</i>. <i lang="it">Fare, dire</i> and <i lang="it">bere</i> build them on <i lang="it">fac-, dic-, bev-</i> (<i lang="it">facesti, dicesti, bevesti</i>). <i lang="it">Essere, dare</i> and <i lang="it">stare</i> are irregular throughout.</li>
<li>The irregular forms follow a few patterns: <i lang="it">-si, -se, -sero</i> (<i lang="it">presi, prese, presero; scrissi, scrisse; chiusi, chiuse; decisi; misi</i>); a doubled consonant (<i lang="it">ebbi, ebbe; seppi; volli; cadde; conobbe; venni, venne</i>); and a different stem (<i lang="it">feci, fece; dissi, disse; vidi, vide; fui, fu</i>).</li>
<li>Write the accent on the final vowel of the regular lui / lei forms: <i lang="it">andò, aprì, morì, uscì</i>, and on <i lang="it">poté, dové, perdé</i>.</li>
<li>Stress: the irregular forms are stressed on the stem, not on the ending: <i lang="it">FE-ce, DIS-se, ri-MA-se, co-NOB-be</i>.</li>
</ul>` },
    { h: `Past participles`, html: `
<p>Regular participles end in <i lang="it">-ato, -uto, -ito</i>. Irregular ones are very often <i lang="it">-to</i> or <i lang="it">-so</i> added to a shortened stem: <i lang="it">fatto, detto, scritto, letto, aperto, rotto, vinto, chiuso, preso, speso, acceso</i>.</p>` },
  ],
  run: function (QE, document) {
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
// inf | English | level | present io | passato remoto io | lui / lei | loro | participle   (alternatives separated by /)
const RAW = `essere|to be|c|sono|fui|fu|furono|stato
avere|to have|c|ho|ebbi|ebbe|ebbero|avuto
andare|to go|c|vado|andai|andò|andarono|andato
fare|to do, make|c|faccio|feci|fece|fecero|fatto
dare|to give|c|do|diedi/detti|diede/dette|diedero/dettero|dato
stare|to stay, be (well)|c|sto|stetti|stette|stettero|stato
dire|to say, tell|c|dico|dissi|disse|dissero|detto
venire|to come|c|vengo|venni|venne|vennero|venuto
vedere|to see|c|vedo|vidi|vide|videro|visto/veduto
sapere|to know (a fact)|c|so|seppi|seppe|seppero|saputo
potere|to be able|c|posso|potei/potetti|poté/potette|poterono/potettero|potuto
volere|to want|c|voglio|volli|volle|vollero|voluto
dovere|to have to, must|c|devo/debbo|dovei/dovetti|dové/dovette|doverono/dovettero|dovuto
bere|to drink|e|bevo|bevvi/bevetti|bevve/bevette|bevvero/bevettero|bevuto
prendere|to take|c|prendo|presi|prese|presero|preso
scrivere|to write|c|scrivo|scrissi|scrisse|scrissero|scritto
leggere|to read|c|leggo|lessi|lesse|lessero|letto
chiudere|to close|c|chiudo|chiusi|chiuse|chiusero|chiuso
aprire|to open|c|apro|aprii/apersi|aprì/aperse|aprirono/apersero|aperto
mettere|to put|c|metto|misi|mise|misero|messo
chiedere|to ask|c|chiedo|chiesi|chiese|chiesero|chiesto
rispondere|to answer|c|rispondo|risposi|rispose|risposero|risposto
vivere|to live|c|vivo|vissi|visse|vissero|vissuto
nascere|to be born|c|nasco|nacqui|nacque|nacquero|nato
morire|to die|c|muoio|morii|morì|morirono|morto
rimanere|to remain|c|rimango|rimasi|rimase|rimasero|rimasto
scegliere|to choose|e|scelgo|scelsi|scelse|scelsero|scelto
conoscere|to know (a person or place)|c|conosco|conobbi|conobbe|conobbero|conosciuto
decidere|to decide|c|decido|decisi|decise|decisero|deciso
perdere|to lose|c|perdo|persi/perdei/perdetti|perse/perdé/perdette|persero/perderono/perdettero|perso/perduto
vincere|to win|e|vinco|vinsi|vinse|vinsero|vinto
spendere|to spend|e|spendo|spesi|spese|spesero|speso
tenere|to hold, keep|e|tengo|tenni|tenne|tennero|tenuto
cadere|to fall|c|cado|caddi|cadde|caddero|caduto
correre|to run|c|corro|corsi|corse|corsero|corso
rompere|to break|e|rompo|ruppi|ruppe|ruppero|rotto
piangere|to weep|e|piango|piansi|pianse|piansero|pianto
spegnere|to switch off|e|spengo|spensi|spense|spensero|spento
accendere|to switch on|e|accendo|accesi|accese|accesero|acceso
uscire|to go out|c|esco|uscii|uscì|uscirono|uscito`;
const V = RAW.split('\n').map(l => {
  const a = l.split('|'), f = s => s.split('/');
  return { inf: a[0], en: a[1], lvl: a[2], pres: f(a[3]), r: [f(a[4]), f(a[5]), f(a[6])], pp: f(a[7]) };
});
const REGREM = ['andare', 'morire', 'uscire', 'potere', 'dovere', 'aprire'];
const LATR = { fare: 'fecit', dire: 'dixit', mettere: 'misit', scrivere: 'scripsit', vivere: 'vixit', essere: 'fuit', rompere: 'rupit', vedere: 'vidit', avere: 'habuit', volere: 'voluit', chiudere: 'clausit' };
const LATP = { scrivere: 'scriptus', dire: 'dictus', fare: 'factus', rompere: 'ruptus', mettere: 'missus', chiudere: 'clausus', leggere: 'lectus', correre: 'cursus', accendere: 'accensus', aprire: 'apertus', morire: 'mortuus', nascere: 'natus' };
const SLOT = ['io', 'lui / lei', 'loro'], SLOTW = ['io', 'lui / lei', 'loro'];
const stem = v => v.inf.slice(0, -3), cls = v => v.inf.slice(-3);
function naiveR(v, k) {
  const c = cls(v), s = stem(v);
  if (c === 'are') return [s + 'ai', s + 'ò', s + 'arono'][k];
  if (c === 'ere') return [s + 'ei', s + 'ette', s + 'ettero'][k];
  return [s + 'ii', s + 'ì', s + 'irono'][k];
}
const naivePP = v => stem(v) + { are: 'ato', ere: 'uto', ire: 'ito' }[cls(v)];
const naivePres = v => stem(v) + 'o';
const nb = (idx, off) => V[(idx + off) % V.length];
const hasAccent = a => /[àèéìòù]/.test(a[0]);
const ACC = 'Do not forget the written accent.';
function whyR(v, k) {
  const a = v.r[k];
  let s = 'The ' + SLOT[k] + ' form of the passato remoto of ' + v.inf + ' (' + v.en + ') is ' + a[0] + '.';
  if (REGREM.includes(v.inf)) s += ' This verb has a regular passato remoto.';
  else if (v.inf === 'essere') s += ' Essere is irregular throughout: fui, fosti, fu, fummo, foste, furono.';
  else if (v.inf === 'dare' || v.inf === 'stare') s += ' This verb is irregular throughout: ' + (v.inf === 'dare' ? 'diedi, desti, diede, demmo, deste, diedero.' : 'stetti, stesti, stette, stemmo, steste, stettero.');
  else s += ' This is a strong passato remoto: io, lui / lei and loro have a special stem, while tu, noi and voi take the ordinary endings.';
  if (a.length > 1) s += ' ' + (a.length > 2 ? 'Other forms also exist: ' : 'An alternative form also exists: ') + a.slice(1).join(' and ') + '.';
  if (k === 1 && LATR[v.inf]) s += ' Compare Latin ' + LATR[v.inf] + '.';
  return s;
}
function whyPP(v) {
  const a = v.pp;
  let s = 'The past participle of ' + v.inf + ' (' + v.en + ') is ' + a[0] + '.';
  s += a[0] === naivePP(v) ? ' This is a regular participle.' : ' This participle is irregular.';
  if (a.length > 1) s += ' An alternative form also exists: ' + a[1] + '.';
  if (LATP[v.inf]) s += ' Compare Latin ' + LATP[v.inf] + '.';
  return s;
}
function whyPres(v) {
  const a = v.pres;
  let s = 'The io form of the present of ' + v.inf + ' (' + v.en + ') is ' + a[0] + '.';
  s += a[0] === naivePres(v) ? ' This form is regular.' : ' This form is irregular, so it has to be learned.';
  if (a.length > 1) s += ' An alternative form also exists: ' + a[1] + '.';
  return s;
}
const items = [];
V.forEach((v, i) => {
  const lv = v.lvl;
  // present io
  const wpres = uniq([naivePres(v), v.pp[0], v.r[0][0], nb(i, 5).pres[0], nb(i, 11).pres[0], nb(i, 17).pres[0]]).filter(x => !v.pres.includes(x));
  items.push({ id: 'pr:' + v.inf, lvl: lv, type: 'mk', grp: 'pres', prompt: 'io + ' + v.inf, gloss: v.en + ' (present)', answers: v.pres, wrong: wpres, explain: whyPres(v), say: 'io ' + v.pres[0] });
  // participle
  const wpp = uniq([naivePP(v), v.r[0][0], v.r[1][0], v.pres[0], nb(i, 5).pp[0], nb(i, 11).pp[0], nb(i, 17).pp[0]]).filter(x => !v.pp.includes(x));
  items.push({ id: 'pp:' + v.inf, lvl: lv, type: 'mk', grp: 'pp', prompt: 'past participle of ' + v.inf, gloss: v.en, answers: v.pp, wrong: wpp, explain: whyPP(v), say: v.pp[0] });
  // passato remoto
  [0, 1, 2].forEach(k => {
    const a = v.r[k], others = [0, 1, 2].filter(j => j !== k).map(j => v.r[j][0]);
    const w = uniq([naiveR(v, k), v.pp[0]].concat(others, [nb(i, 5).r[k][0], nb(i, 11).r[k][0], nb(i, 17).r[k][0]])).filter(x => !a.includes(x));
    const it = { id: 'rm:' + v.inf + ':' + k, lvl: lv, type: 'mk', grp: 'rem', prompt: SLOTW[k] + ' + ' + v.inf, gloss: v.en + ' (passato remoto)', answers: a, wrong: w, explain: whyR(v, k), say: SLOTW[k] + ' ' + a[0] };
    if (a.some(x => /[àèéìòù]/.test(x))) it.accentNote = ACC;
    items.push(it);
    // identify the verb
    const pool = uniq([nb(i, 3).inf, nb(i, 9).inf, nb(i, 15).inf, nb(i, 21).inf, nb(i, 27).inf]).filter(x => x !== v.inf);
    items.push({ id: 'ir:' + v.inf + ':' + k, lvl: lv, type: 'id', prompt: 'Which verb does the passato remoto form "' + a[0] + '" come from?', gloss: 'passato remoto, ' + SLOT[k], answers: [v.inf], choices: [v.inf].concat(pool.slice(0, 3)), explain: whyR(v, k) });
  });
  // identify the verb from the participle (essere and stare share stato)
  if (v.inf !== 'essere' && v.inf !== 'stare') {
    const pool = uniq([nb(i, 4).inf, nb(i, 10).inf, nb(i, 16).inf, nb(i, 22).inf]).filter(x => x !== v.inf && x !== 'essere' && x !== 'stare');
    items.push({ id: 'ip:' + v.inf, lvl: lv, type: 'id', prompt: 'Which verb has the past participle "' + v.pp[0] + '"?', answers: [v.inf], choices: [v.inf].concat(pool.slice(0, 3)), explain: whyPP(v) });
  }
});
// full passato remoto
const FULLRAW = `essere|fui|fosti|fu|fummo|foste|furono|c
avere|ebbi|avesti|ebbe|avemmo|aveste|ebbero|c
andare|andai|andasti|andò|andammo|andaste|andarono|c
fare|feci|facesti|fece|facemmo|faceste|fecero|c
dare|diedi/detti|desti|diede/dette|demmo|deste|diedero/dettero|e
stare|stetti|stesti|stette|stemmo|steste|stettero|e
dire|dissi|dicesti|disse|dicemmo|diceste|dissero|c
venire|venni|venisti|venne|venimmo|veniste|vennero|c
vedere|vidi|vedesti|vide|vedemmo|vedeste|videro|c
volere|volli|volesti|volle|volemmo|voleste|vollero|e
sapere|seppi|sapesti|seppe|sapemmo|sapeste|seppero|e
prendere|presi|prendesti|prese|prendemmo|prendeste|presero|c
scrivere|scrissi|scrivesti|scrisse|scrivemmo|scriveste|scrissero|c`;
const PL = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const fullRows = FULLRAW.split('\n').map(l => {
  const a = l.split('|'), v = V.find(x => x.inf === a[0]);
  return { label: a[0] + ' (' + v.en + ')', cells: [1, 2, 3, 4, 5, 6].map((j, k) => {
    const ans = a[j].split('/'), c = { id: 'tf:' + a[0] + ':' + k, label: PL[k], value: ans[0], answers: ans, lvl: a[7], prompt: PL[k] + ' + ' + a[0] + ' (passato remoto)', explain: 'The ' + PL[k] + ' form of the passato remoto of ' + a[0] + ' is ' + ans[0] + ((k === 1 || k === 3 || k === 4) && !['essere', 'dare', 'stare'].includes(a[0]) ? '. The tu, noi and voi forms take ordinary endings.' : '.') };
    if (/[àèéìòù]/.test(ans[0])) c.accentNote = ACC;
    return c;
  }) };
});
const COLS = ['present io', 'passato remoto io', 'passato remoto lui / lei', 'passato remoto loro', 'participio passato'];
const paRows = V.map((v, i) => ({ label: v.inf + ' (' + v.en + ')', cells: [v.pres, v.r[0], v.r[1], v.r[2], v.pp].map((a, c) => {
  const cell = { id: 'ta:' + v.inf + ':' + c, label: COLS[c], value: a[0], answers: a, lvl: v.lvl, prompt: COLS[c] + ' of ' + v.inf, explain: c === 0 ? whyPres(v) : c === 4 ? whyPP(v) : whyR(v, c - 1) };
  if (a.some(x => /[àèéìòù]/.test(x))) cell.accentNote = ACC;
  return cell;
}) }));
const REGE = { are: ['ai', 'asti', 'ò', 'ammo', 'aste', 'arono'], ere: ['ei', 'esti', 'é', 'emmo', 'este', 'erono'], ire: ['ii', 'isti', 'ì', 'immo', 'iste', 'irono'] };
const REGALT = { ere: { 0: 'etti', 2: 'ette', 5: 'ettero' } };
const regRows = [['are', '-are verbs'], ['ere', '-ere verbs'], ['ire', '-ire verbs']].map(r => ({ label: r[1], cells: REGE[r[0]].map((e, k) => {
  const alt = REGALT[r[0]] && REGALT[r[0]][k], ans = ['-' + e, e].concat(alt ? ['-' + alt, alt] : []);
  if (r[0] === 'ere' && k === 2) ans.push('-è', 'è');
  const c = { id: 'tr:' + r[0] + ':' + k, label: PL[k], value: '-' + e + (alt ? ' (-' + alt + ')' : ''), answers: ans, prompt: 'Regular passato remoto ending of ' + r[1] + ': ' + PL[k], explain: 'The ' + PL[k] + ' ending of ' + r[1] + ' is -' + e + (alt ? ' (or -' + alt + ')' : '') + '.' };
  if (/[àèéìòù]/.test(e)) c.accentNote = ACC;
  return c;
}) }));
const tables = [
  { id: 'pa', label: 'Principal parts', rows: paRows },
  { id: 'fr', label: 'Full passato remoto', rows: fullRows },
  { id: 'rr', label: 'Regular endings', rows: regRows }
];
QE.bank({ understand: [
 [
  "In most irregular passato remoto verbs, which three persons are irregular?",
  "io, lui / lei and loro",
  [
   "tu, noi and voi",
   "io, tu and noi",
   "lui / lei, noi and voi"
  ],
  "Prendere gives presi, prendesti, prese, prendemmo, prendeste, presero. Tu, noi and voi take the ordinary endings on the infinitive stem."
 ],
 [
  "What is the passato remoto mostly used for?",
  "Narrative: novels, histories, fairy tales and biographies",
  [
   "Polite requests",
   "Things that will happen",
   "Habits in the present"
  ],
  "It is the past tense of narrative. In everyday speech, especially in northern Italy, the passato prossimo is preferred, but you meet the passato remoto constantly when reading."
 ],
 [
  "Why is there an accent in the regular forms andò, aprì and morì?",
  "The stress falls on the final vowel",
  [
   "To separate them from another word",
   "They are irregular verbs",
   "To show a long vowel"
  ],
  "The regular lui / lei forms of the passato remoto are stressed on the last vowel, and the accent shows it. The irregular forms are stressed on the stem, not on the ending: FE-ce, DIS-se."
 ],
 [
  "Which pattern do presi, prese and presero follow?",
  "-si, -se, -sero",
  [
   "A doubled consonant",
   "A completely different stem",
   "-etti, -ette, -ettero"
  ],
  "The -si, -se, -sero pattern also gives scrissi, scrisse; chiusi, chiuse; decisi; misi."
 ],
 [
  "Which passato remoto form belongs to the doubled-consonant pattern?",
  "ebbi (avere)",
  [
   "presi (prendere)",
   "feci (fare)",
   "dissi (dire)"
  ],
  "Ebbi and ebbe, seppi, volli, cadde, conobbe and venni all have a doubled consonant. Presi follows -si, while feci and dissi have a different stem."
 ],
 [
  "Where does the stress fall in irregular forms such as fece, disse, prese and ebbe?",
  "On the first syllable: FE-ce, DIS-se",
  [
   "On the last syllable: fe-CE, dis-SE",
   "On the ending, as in regular verbs",
   "There is no fixed stress"
  ],
  "The irregular forms of the passato remoto are stressed on the stem, not on the ending: FE-ce, DIS-se, PRE-se, EB-be."
 ],
 [
  "What do many irregular past participles look like?",
  "-to or -so added to a shortened stem: fatto, scritto, preso",
  [
   "-ato added to the stem",
   "-uto added to the stem",
   "-ito added to the stem"
  ],
  "Irregular participles are very often -to or -so on a shortened stem: fatto, detto, scritto, letto, aperto, rotto, vinto, chiuso, preso, speso, acceso."
 ]
], items, tables, groups: [['rem', 'Passato remoto'], ['pp', 'Participle'], ['pres', 'Present io']] });
QE.models(document.getElementById('models'), [
 [
  "Dante {scrisse} la Divina Commedia.",
  "Dante wrote the Divine Comedy.",
  "Scrivere has the irregular passato remoto scrissi, scrisse, scrissero (the -si pattern)."
 ],
 [
  "Il re {prese} la spada e {uscì} dal castello.",
  "The king took the sword and left the castle.",
  "Prese is irregular. Uscì is regular, with an accent because the stress falls on the last vowel."
 ],
 [
  "Colombo {arrivò} in America nel 1492.",
  "Columbus arrived in America in 1492.",
  "A regular -are verb: -ò in the lui / lei form, with an accent."
 ],
 [
  "Gli antichi Romani {vinsero} molte battaglie.",
  "The ancient Romans won many battles.",
  "Vincere follows the -si, -se, -sero pattern: vinsi, vinse, vinsero."
 ],
 [
  "Il giorno dopo il principe {ebbe} un'idea.",
  "The next day the prince had an idea.",
  "Avere has a doubled consonant: ebbi, ebbe, ebbero."
 ],
 [
  "La regina {fece} un lungo viaggio e {vide} il mare.",
  "The queen made a long journey and saw the sea.",
  "Fare and vedere have a different stem: fece, vide. The stress falls on the first syllable: FE-ce."
 ],
 [
  "I contadini {dissero} la verità.",
  "The farmers told the truth.",
  "Dire has a different stem: dissi, disse, dissero."
 ],
 [
  "Il mercante {fu} molto fortunato.",
  "The merchant was very lucky.",
  "Essere is irregular: fui, fosti, fu, fummo, foste, furono."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: the king and the dragon",
 "intro": "A short tale in the passato remoto, the tense of stories.",
 "lines": [
  [
   "",
   "C'era una volta un re che {ebbe} tre figli.",
   "Once upon a time there was a king who had three children."
  ],
  [
   "",
   "Un giorno il più giovane {prese} la [spada|sword] e {uscì} dal [castello|castle].",
   "One day the youngest took the sword and left the castle."
  ],
  [
   "",
   "Nel [bosco|wood] {vide} un [drago|dragon] e {disse}: Non ho paura!",
   "In the wood he saw a dragon and said: I am not afraid!"
  ],
  [
   "",
   "Il drago {fece} un grande [salto|leap], ma il giovane {fu} più [veloce|fast].",
   "The dragon made a great leap, but the young man was faster."
  ],
  [
   "",
   "Con un solo [colpo|blow] {vinse} la battaglia.",
   "With a single blow he won the battle."
  ],
  [
   "",
   "Poi {tornò} al castello e {scrisse} una lettera al padre.",
   "Then he returned to the castle and wrote a letter to his father."
  ],
  [
   "",
   "Il re {lesse} la lettera e {pianse} di [gioia|joy].",
   "The king read the letter and wept for joy."
  ]
 ],
 "questions": [
  [
   "How many children did the king have?",
   "Three",
   [
    "One",
    "Two",
    "Five"
   ],
   "Ebbe tre figli. Ebbe is the passato remoto of avere."
  ],
  [
   "What did the youngest take?",
   "A sword",
   [
    "A horse",
    "A book",
    "A map"
   ],
   "Prese la spada."
  ],
  [
   "What did he see in the wood?",
   "A dragon",
   [
    "A wolf",
    "A bridge",
    "A castle"
   ],
   "Nel bosco vide un drago."
  ],
  [
   "Who won the battle?",
   "The young man",
   [
    "The dragon",
    "The king",
    "Nobody"
   ],
   "Con un solo colpo vinse la battaglia."
  ],
  [
   "What did the king do after reading the letter?",
   "He wept for joy",
   [
    "He went to the wood",
    "He wrote back at once",
    "He laughed at it"
   ],
   "Il re lesse la lettera e pianse di gioia."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Dante wrote the Divine Comedy. (passato remoto)",
  [
   "Dante scrisse la Divina Commedia"
  ],
  "Scrivere: scrissi, scrisse, scrissero."
 ],
 [
  "The king took the sword. (passato remoto)",
  [
   "Il re prese la spada"
  ],
  "Prendere: presi, prese, presero."
 ],
 [
  "The Romans won many battles. (passato remoto)",
  [
   "I Romani vinsero molte battaglie"
  ],
  "Vincere: vinsi, vinse, vinsero."
 ],
 [
  "He had an idea. (passato remoto)",
  [
   "Ebbe un'idea",
   "Lui ebbe un'idea"
  ],
  "Avere: ebbi, ebbe, ebbero."
 ],
 [
  "She made a long journey and saw the sea. (passato remoto)",
  [
   "Fece un lungo viaggio e vide il mare",
   "Lei fece un lungo viaggio e vide il mare"
  ],
  "Fare: feci, fece. Vedere: vidi, vide."
 ],
 [
  "They told the truth. (passato remoto)",
  [
   "Dissero la verità",
   "Loro dissero la verità"
  ],
  "Dire: dissi, disse, dissero."
 ]
]);
QE.ready();
return { V, FULL: FULLRAW.split('\n').map(l => { const a = l.split('|'); return [a[0], a.slice(1, 7).map(f => f.split('/'))]; }) };   // for js/why.js
  }
};
