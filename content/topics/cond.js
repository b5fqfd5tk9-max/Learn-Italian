/* Conditional sentences. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['cond'] = {
  title: 'Conditional sentences',
  desc: `The three types of sentence with <i lang="it">se</i> (if), and the verb forms each one needs.`,
  latin: `<strong>Latin comparison.</strong> Latin also uses the subjunctive for unreal conditions: the imperfect subjunctive for the present (<i>si adesses, gauderem</i>, "if you were here, I would be glad") and the pluperfect subjunctive for the past (<i>si affuisses, gavisus essem</i>). The Italian pairs line up: <i lang="it">se fossi qui, sarei contento</i> and <i lang="it">se fossi stato qui, sarei stato contento</i>. Italian <i lang="it">fossi</i> itself descends from Latin <i>fuissem</i>.`,
  sections: [
    { h: `The three types`, html: `
<ul>
<li><strong>Real or likely</strong>: <i lang="it">se</i> + present (or future); main clause in the present, future or imperative. <i lang="it">Se piove, resto a casa. Se avrò tempo, verrò.</i></li>
<li><strong>Unlikely or imagined</strong>: <i lang="it">se</i> + imperfect subjunctive; main clause in the conditional. <i lang="it">Se avessi tempo, verrei.</i></li>
<li><strong>Impossible, in the past</strong>: <i lang="it">se</i> + pluperfect subjunctive; main clause in the past conditional. <i lang="it">Se avessi avuto tempo, sarei venuto.</i></li>
</ul>
<ul>
<li>In a condition the <strong>present subjunctive</strong> is never used after <i lang="it">se</i>, and the <strong>conditional</strong> is never used in the <i lang="it">se</i> clause. The tense of the <i lang="it">se</i> clause is what tells you the type.</li>
<li>Unlike English, Italian can use the future after <i lang="it">se</i> in the first type: <i lang="it">se verrai, sarò contento</i>. The present (<i lang="it">se vieni</i>) is equally correct.</li>
<li>A polite wish or advice uses the second type: <i lang="it">se fossi in te, non andrei</i> (if I were you, I would not go).</li>
<li>The types can be mixed: <i lang="it">se avessi studiato, ora saresti più tranquillo</i> (a past condition, a present result). The exercises below keep to the three standard patterns.</li>
</ul>` },
    { h: `Forms you need`, html: `
<ul>
<li><strong>Conditional</strong>: the future stem plus <i lang="it">-ei, -esti, -ebbe, -emmo, -este, -ebbero</i> (<i lang="it">verrei, farei, andrei, avrei, sarei</i>). It is practised on the page for the imperfect, future and conditional.</li>
<li><strong>Imperfect subjunctive</strong>: <i lang="it">avessi, fossi, andassi, facessi</i>. It is practised on the page for the subjunctive.</li>
<li><strong>Past conditional</strong>: conditional of <i lang="it">avere</i> or <i lang="it">essere</i> + past participle: <i lang="it">avrei passato, sarei venuto, avremmo mangiato, sarebbero partiti</i>.</li>
<li><strong>Pluperfect subjunctive</strong>: imperfect subjunctive of <i lang="it">avere</i> or <i lang="it">essere</i> + past participle: <i lang="it">avessi studiato, fossi andato, avessimo visto, fossero partiti</i>.</li>
<li>The auxiliary and the agreement of the participle are the same as in the passato prossimo.</li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
t1 || c || Se domani ___ bel tempo, andiamo al mare. || (fare) || If the weather is fine tomorrow, we will go to the sea. || fa/farà || faccia|facesse|farebbe || A likely condition takes se + present (or future). The present subjunctive and the conditional are never used after se.
t1 || c || Se ___ tempo, verrò alla festa. || (io, avere) || If I have time, I will come to the party. || avrò/ho || avessi|avrei|abbia|avrebbe || A likely condition takes se + future or present, with a future in the main clause.
t1 || c || Se tu ___ presto, possiamo prendere il treno delle otto. || (alzarsi) || If you get up early, we can catch the eight o'clock train. || ti alzi/ti alzerai || ti alzassi|ti alzeresti|ti sia alzato || A likely condition takes se + present (or future).
t1 || c || Se ___ questo libro, ti piacerà molto. || (tu, leggere) || If you read this book, you will like it a lot. || leggi/leggerai || leggessi|legga|leggeresti || A likely condition takes se + present (or future).
t1 || c || Se Marco ___, digli di chiamarmi. || (telefonare) || If Marco phones, tell him to call me. || telefona/telefonerà || telefoni|telefonasse|telefonerebbe || A likely condition takes se + present (or future), here with an imperative in the main clause.
t1 || c || Se non ___, andremo al cinema. || (piovere) || If it does not rain, we will go to the cinema. || piove/pioverà || piova|piovesse|pioverebbe || A likely condition takes se + present (or future).
t1 || c || Se ___ fame, mangia qualcosa. || (tu, avere) || If you are hungry, eat something. || hai/avrai || abbia|avessi|avresti || A real condition takes se + present, here with an imperative in the main clause.
t2 || c || Se ___ tempo, viaggerei di più. || (io, avere) || If I had time, I would travel more. || avessi || ho|avrò|avrei|abbia || An unlikely or imagined condition takes se + imperfect subjunctive, with the conditional in the main clause.
t2 || c || Se Anna ___ ricca, comprerebbe una casa al mare. || (essere) || If Anna were rich, she would buy a house by the sea. || fosse || è|sarà|sarebbe|sia || The conditional in the main clause (comprerebbe) means the se clause takes the imperfect subjunctive: fosse.
t2 || c || Se ___ in te, non andrei. || (io, essere) || If I were you, I would not go. || fossi || sono|sarei|sia|sarò || Se fossi in te is the standard way to give advice. Se takes the imperfect subjunctive: fossi.
t2 || c || Se tu ___ più attento, faresti meno errori. || (essere) || If you were more careful, you would make fewer mistakes. || fossi || sei|saresti|sia|sarai || The conditional in the main clause (faresti) calls for se + imperfect subjunctive: fossi.
t2 || c || Se vincessi alla lotteria, ___ il giro del mondo. || (io, fare) || If I won the lottery, I would go round the world. || farei || faccio|farò|facessi|ho fatto || The se clause is in the imperfect subjunctive (vincessi), so the main clause takes the conditional. Fare has the irregular future and conditional stem far-.
t2 || c || Se avessi più soldi, ___ una macchina nuova. || (io, comprare) || If I had more money, I would buy a new car. || comprerei || compro|comprerò|comprassi|ho comprato || The se clause is in the imperfect subjunctive (avessi), so the main clause takes the conditional.
t2 || c || Se potessimo, ___ domani. || (noi, partire) || If we could, we would leave tomorrow. || partiremmo || partiamo|partiremo|partissimo|siamo partiti || The se clause is in the imperfect subjunctive (potessimo), so the main clause takes the conditional.
t2 || c || Che cosa ___ se avessi un milione di euro? || (tu, fare) || What would you do if you had a million euros? || faresti || fai|farai|facessi|hai fatto || The se clause is in the imperfect subjunctive (avessi), so the main clause takes the conditional: faresti.
t2 || c || Se voi ___ più tempo, potreste imparare meglio. || (avere) || If you had more time, you could learn better. || aveste || avete|avrete|avreste|abbiate || The main clause is conditional (potreste), so the se clause takes the imperfect subjunctive: aveste.
t2 || c || Se loro ___ qui, ci aiuterebbero. || (essere) || If they were here, they would help us. || fossero || sono|saranno|sarebbero|siano || The main clause is conditional (aiuterebbero), so the se clause takes the imperfect subjunctive: fossero.
t2 || c || Se Marco ___ la verità, sarebbe molto arrabbiato. || (sapere) || If Marco knew the truth, he would be very angry. || sapesse || sa|saprà|saprebbe|sappia || The main clause is conditional (sarebbe), so the se clause takes the imperfect subjunctive: sapesse.
t2 || c || Se io ___ il tuo numero, ti telefonerei. || (avere) || If I had your number, I would phone you. || avessi || ho|avrò|avrei|abbia || The main clause is conditional (telefonerei), so the se clause takes the imperfect subjunctive: avessi.
t2 || c || Mi ___ andare in Italia, se avessi tempo. || (piacere) || I would like to go to Italy, if I had time. || piacerebbe || piace|piacerà|piacesse|è piaciuto || The se clause is in the imperfect subjunctive (avessi), so the main clause takes the conditional: piacerebbe.
t2 || c || Se ___ più alto, giocherei a pallacanestro. || (io, essere) || If I were taller, I would play basketball. || fossi || sono|sarei|sia|sarò || The main clause is conditional (giocherei), so the se clause takes the imperfect subjunctive: fossi.
t3 || c || Se avessi studiato, ___ l'esame. || (io, passare) || If I had studied, I would have passed the exam. || avrei passato || passerei|passavo|ho passato|passerò || The se clause is in the pluperfect subjunctive (avessi studiato), so the main clause takes the past conditional: avrei + participle.
t3 || c || Se ___ prima, avremmo preso il treno. || (noi, partire) || If we had left earlier, we would have caught the train. || fossimo partiti/fossimo partite || partissimo|siamo partiti|saremmo partiti|partiremmo || The main clause is a past conditional (avremmo preso), so the se clause takes the pluperfect subjunctive: fossimo + participle. Partire takes essere.
t3 || e || Se Marco avesse saputo la verità, non ___ così arrabbiato. || (essere) || If Marco had known the truth, he would not have been so angry. || sarebbe stato || è stato|sarà|fosse stato || The se clause is in the pluperfect subjunctive (avesse saputo), so the main clause takes the past conditional: sarebbe stato.
t3 || e || Se tu me lo ___, ti avrei aiutato. || (dire) || If you had told me, I would have helped you. || avessi detto || dicessi|hai detto|avrei detto|dici || The main clause is a past conditional (avrei aiutato), so the se clause takes the pluperfect subjunctive: avessi + participle. The participle of dire is detto.
t3 || e || Se non avessimo perso il treno, ___ in tempo. || (noi, arrivare) || If we had not missed the train, we would have arrived on time. || saremmo arrivati/saremmo arrivate || arrivassimo|siamo arrivati|arriviamo|avremmo arrivato || The se clause is in the pluperfect subjunctive (avessimo perso), so the main clause takes the past conditional. Arrivare takes essere.
t3 || e || Se avessi saputo, ti ___. || (io, telefonare) || If I had known, I would have phoned you. || avrei telefonato || telefonavo|ho telefonato|telefonerò|avessi telefonato || The se clause is in the pluperfect subjunctive (avessi saputo), so the main clause takes the past conditional: avrei telefonato.
t3 || e || Se ___ attenta, non avresti fatto quell'errore. || (tu, essere) || If you had been careful, you would not have made that mistake. || fossi stata || sei stata|saresti stata|sia stata|ero stata || The main clause is a past conditional (avresti fatto), so the se clause takes the pluperfect subjunctive: fossi stata. Essere takes essere, and attenta shows that the person is a woman.
pf || c || Io ___ venuto, ma ero malato. || (venire, past conditional) || I would have come, but I was ill. || sarei || avrei|sono|ero || The past conditional is the conditional of the auxiliary + participle. Venire takes essere, so: sarei venuto.
pf || c || Noi ___ mangiato di più, ma non avevamo fame. || (mangiare, past conditional) || We would have eaten more, but we were not hungry. || avremmo || saremmo|abbiamo|avevamo || The past conditional is the conditional of the auxiliary + participle. Mangiare takes avere: avremmo mangiato.
pf || c || Loro ___ partiti prima, ma c'era sciopero. || (partire, past conditional) || They would have left earlier, but there was a strike. || sarebbero || avrebbero|sono|erano || The past conditional is the conditional of the auxiliary + participle. Partire takes essere: sarebbero partiti.
pf || c || Se tu ___ venuto, ti saresti divertito. || (venire, pluperfect subjunctive) || If you had come, you would have enjoyed yourself. || fossi || avessi|sei|saresti || The pluperfect subjunctive is the imperfect subjunctive of the auxiliary + participle. Venire takes essere: fossi venuto.
pf || c || Se io ___ saputo, non sarei venuto. || (sapere, pluperfect subjunctive) || If I had known, I would not have come. || avessi || fossi|ho|avrei || The pluperfect subjunctive is the imperfect subjunctive of the auxiliary + participle. Sapere takes avere: avessi saputo.
pf || c || Se noi ___ andati a Roma, avremmo visto il Colosseo. || (andare, pluperfect subjunctive) || If we had gone to Rome, we would have seen the Colosseum. || fossimo || avessimo|siamo|saremmo || The pluperfect subjunctive is the imperfect subjunctive of the auxiliary + participle. Andare takes essere: fossimo andati.
pf || c || Se loro ___ studiato, avrebbero passato l'esame. || (studiare, pluperfect subjunctive) || If they had studied, they would have passed the exam. || avessero || fossero|hanno|avrebbero || The pluperfect subjunctive is the imperfect subjunctive of the auxiliary + participle. Studiare takes avere: avessero studiato.
pf || c || Se voi aveste parlato italiano, ___ una bella figura. || (fare, past conditional) || If you had spoken Italian, you would have made a good impression. || avreste fatto || aveste fatto|avete fatto|fareste|sareste fatto || The se clause is in the pluperfect subjunctive (aveste parlato), so the main clause takes the past conditional: avreste fatto.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
const TYPES = ['Real or likely', 'Unlikely or imagined', 'Impossible in the past'];
const WHY = [
  'This is a real or likely condition: se + present or future, with a present, future or imperative in the main clause.',
  'This is an unlikely or imagined condition: se + imperfect subjunctive, with the conditional in the main clause.',
  'This is an impossible condition in the past: se + pluperfect subjunctive, with the past conditional in the main clause.'
];
const CLS = [
  ['Se piove, resto a casa.', 0], ['Se avessi tempo, verrei da te.', 1], ['Se avessi avuto tempo, sarei venuto.', 2],
  ['Se vinci, ti darò un premio.', 0], ["Se fossi ricco, comprerei un'isola.", 1], ["Se avessimo studiato, avremmo passato l'esame.", 2],
  ['Se hai fame, mangia.', 0], ['Se potessi, partirei subito.', 1], ["Se non fossi partito, non l'avrei incontrata.", 2],
  ['Se domani avrò tempo, ti scriverò.', 0], ['Se fossimo in Italia, mangeremmo la pizza ogni giorno.', 1], ['Se aveste telefonato, vi avrei aiutato.', 2]
];
const extra = CLS.map((c, i) => ({ id: 'k' + i, type: 'id', lvl: i < 9 ? 'c' : 'e', prompt: 'Which type of conditional sentence is this?  ' + c[0], answers: [TYPES[c[1]]], choices: TYPES.slice(), explain: WHY[c[1]], say: c[0] }));
QE.sbank({ understand: [
 [
  "Which tense follows se in an unlikely or imagined condition?",
  "The imperfect subjunctive: se avessi tempo, verrei",
  [
   "The present subjunctive: se abbia tempo, verrei",
   "The conditional: se avrei tempo, verrei",
   "The present indicative: se ho tempo, verrei"
  ],
  "The unlikely type uses se + the imperfect subjunctive, with the conditional in the main clause: se avessi tempo, verrei."
 ],
 [
  "Which sentence is correct for an impossible condition in the past?",
  "Se avessi avuto tempo, sarei venuto",
  [
   "Se avrei avuto tempo, sarei venuto",
   "Se abbia avuto tempo, sarei venuto",
   "Se avrò avuto tempo, sarei venuto"
  ],
  "The impossible past type uses se + the pluperfect subjunctive and the past conditional in the main clause: se avessi avuto tempo, sarei venuto."
 ],
 [
  "Besides the present, what can follow se in the first type (real or likely)?",
  "The future: se verrai, sarò contento",
  [
   "The conditional: se verresti, sarò contento",
   "The present subjunctive: se venga, sarò contento",
   "The past conditional: se saresti venuto, sarò contento"
  ],
  "Unlike English, Italian can use the future after se in the first type. The present (se vieni) is equally correct."
 ],
 [
  "How is the past conditional formed?",
  "The conditional of avere or essere + the past participle: sarei venuto",
  [
   "The imperfect subjunctive of avere or essere + the past participle: fossi venuto",
   "The imperfect of avere or essere + the past participle: ero venuto",
   "The future of avere or essere + the past participle: sarò venuto"
  ],
  "Avrei passato, sarei venuto, avremmo mangiato, sarebbero partiti. The auxiliary and the agreement are the same as in the passato prossimo."
 ],
 [
  "What does \"se fossi in te, non andrei\" express?",
  "Advice: if I were you, I would not go",
  [
   "A real condition about the future",
   "An impossible condition in the past",
   "An imperative"
  ],
  "A polite wish or advice uses the second type: se + the imperfect subjunctive, with the conditional in the main clause."
 ],
 [
  "Which of these is never used in the se clause?",
  "The conditional: se avrei tempo",
  [
   "The present indicative: se ho tempo",
   "The imperfect subjunctive: se avessi tempo",
   "The pluperfect subjunctive: se avessi avuto tempo"
  ],
  "The conditional belongs to the main clause. The tense of the se clause tells you the type of condition."
 ]
], lines: RAW, extra, groups: [['t1', 'Real: se + present'], ['t2', 'Unlikely: imperfect subjunctive'], ['t3', 'Impossible: pluperfect subjunctive'], ['pf', 'Past forms']] });
QE.models(document.getElementById('models'), [
 [
  "Se {piove}, resto a casa.",
  "If it rains, I stay at home.",
  "The real or likely type: se + the present, with the present in the main clause."
 ],
 [
  "Se {avrò} tempo, {verrò} alla festa.",
  "If I have time, I will come to the party.",
  "Italian can use the future after se in this type, which English cannot."
 ],
 [
  "Se {avessi} più tempo, {verrei} volentieri.",
  "If I had more time, I would gladly come.",
  "The unlikely type: se + the imperfect subjunctive, then the conditional."
 ],
 [
  "Se {fossi} in te, non {andrei}.",
  "If I were you, I would not go.",
  "Advice uses the same pattern: imperfect subjunctive, then conditional."
 ],
 [
  "Se {avessi studiato}, {avrei passato} l'esame.",
  "If I had studied, I would have passed the exam.",
  "The impossible past type: se + the pluperfect subjunctive, then the past conditional."
 ],
 [
  "Se {fossi andato} a Roma, {avrei visto} il Colosseo.",
  "If I had gone to Rome, I would have seen the Colosseum.",
  "Andare takes essere, so fossi andato; vedere takes avere, so avrei visto."
 ],
 [
  "Se {vincessi} la lotteria, che cosa {faresti}?",
  "If you won the lottery, what would you do?",
  "Vincessi is the imperfect subjunctive. Faresti comes from the future stem far-."
 ],
 [
  "Se {avessi studiato}, ora {saresti} più tranquillo.",
  "If you had studied, you would be calmer now.",
  "The two halves can be mixed: a past condition and a present result."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: a million euros",
 "intro": "Two friends daydream, using the conditional.",
 "lines": [
  [
   "Giulia",
   "Che cosa {faresti} con un milione di euro?",
   "What would you do with a million euros?"
  ],
  [
   "Marco",
   "{Comprerei} una casa vicino al mare.",
   "I would buy a house near the sea."
  ],
  [
   "Marco",
   "{Viaggerei} molto e {visiterei} il Giappone.",
   "I would travel a lot and visit Japan."
  ],
  [
   "Marco",
   "{Vorrei} anche [aiutare|help] i miei amici.",
   "I would also like to help my friends."
  ],
  [
   "Marco",
   "{Darei} dei [soldi|money] a mia madre: {potrebbe} [smettere di|stop] lavorare.",
   "I would give some money to my mother: she could stop working."
  ],
  [
   "Giulia",
   "{Dovresti} [risparmiare|save] qualcosa, però!",
   "You should save something, though!"
  ],
  [
   "Marco",
   "{Sarebbe} bello, ma è solo un [sogno|dream].",
   "It would be nice, but it is only a dream."
  ]
 ],
 "questions": [
  [
   "What would Marco buy?",
   "A house near the sea",
   [
    "A car",
    "A restaurant",
    "A boat"
   ],
   "Comprerei una casa vicino al mare."
  ],
  [
   "Which country would he visit?",
   "Japan",
   [
    "Italy",
    "France",
    "America"
   ],
   "Visiterei il Giappone."
  ],
  [
   "What would he do for his mother?",
   "Give her money so that she could stop working",
   [
    "Buy her a house",
    "Take her to Japan",
    "Find her a job"
   ],
   "Darei dei soldi a mia madre: potrebbe smettere di lavorare."
  ],
  [
   "What does Giulia advise?",
   "To save something",
   [
    "To spend it all",
    "To give it away",
    "To buy a lottery ticket"
   ],
   "Dovresti risparmiare qualcosa is advice: \"you should\"."
  ],
  [
   "How does Marco describe the idea at the end?",
   "Nice, but only a dream",
   [
    "Impossible and silly",
    "Easy and quick",
    "Dangerous"
   ],
   "Sarebbe bello, ma è solo un sogno."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "If it rains, I stay at home.",
  [
   "Se piove, resto a casa",
   "Se piove, rimango a casa",
   "Se piove, sto a casa"
  ],
  "A real condition: se + present, then present or future."
 ],
 [
  "If I had money, I would buy a house.",
  [
   "Se avessi i soldi, comprerei una casa",
   "Se avessi soldi, comprerei una casa",
   "Se avessi dei soldi, comprerei una casa"
  ],
  "An unlikely condition: se + imperfect subjunctive, then conditional."
 ],
 [
  "If you (tu) studied more, you would pass the exam.",
  [
   "Se studiassi di più, passeresti l'esame",
   "Se studiassi di più, supereresti l'esame"
  ],
  "Imperfect subjunctive studiassi, then conditional passeresti."
 ],
 [
  "If I had known, I would have come.",
  [
   "Se avessi saputo, sarei venuto",
   "Se avessi saputo, sarei venuta"
  ],
  "An impossible past condition: pluperfect subjunctive, then past conditional."
 ],
 [
  "If we leave now, we will arrive on time.",
  [
   "Se partiamo adesso, arriveremo in tempo",
   "Se partiamo ora, arriveremo in tempo",
   "Se partiamo adesso, arriveremo in orario",
   "Se partiamo ora, arriveremo in orario"
  ],
  "A real condition: se + present, then the future."
 ],
 [
  "If I were you, I would telephone him.",
  [
   "Se fossi in te, gli telefonerei",
   "Se io fossi in te, gli telefonerei"
  ],
  "Se fossi in te is the set phrase for \"if I were you\"."
 ]
]);
QE.ready();
  }
};
