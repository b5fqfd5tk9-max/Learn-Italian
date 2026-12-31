/* Negation and clitic word order. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['neg'] = {
  title: 'Negation and clitic word order',
  desc: `Double negatives, where the negative word goes in compound tenses, and where pronouns sit with infinitives, imperatives and compound verbs.`,
  latin: `<strong>Latin comparison.</strong> Latin works the other way round: two negatives normally cancel each other (<i>nemo non venit</i> means "everyone came"), whereas Italian double negatives are required (<i lang="it">non vedo nessuno</i>). Italian <i lang="it">né ... né</i> corresponds to Latin <i>nec ... nec</i> or <i>neque ... neque</i>. The attached pronouns of <i lang="it">dammelo</i> and <i lang="it">vederlo</i> are a little like the Latin enclitics <i>-que</i> and <i>-ne</i>, which also join to the end of the word before them.`,
  sections: [
    { h: `Negation`, html: `
<ul>
<li><i lang="it">Non</i> goes directly before the verb (and before any pronoun that precedes it): <i lang="it">non parlo; non lo vedo; non gli ho detto niente</i>.</li>
<li>Other negative words usually follow the verb, and then <i lang="it">non</i> is also needed (a double negative reinforces, it does not cancel): <i lang="it">non ... mai</i> (never), <i lang="it">non ... niente</i> or <i lang="it">nulla</i> (nothing), <i lang="it">non ... nessuno</i> (no one), <i lang="it">non ... più</i> (no longer), <i lang="it">non ... ancora</i> (not yet), <i lang="it">non ... affatto</i> (not at all), <i lang="it">non ... neanche / nemmeno / neppure</i> (not even), <i lang="it">non ... né ... né</i> (neither ... nor).</li>
<li>If the negative word comes <strong>before</strong> the verb, <i lang="it">non</i> is left out: <i lang="it">nessuno ha telefonato; niente è impossibile; mai ho visto una cosa simile</i>.</li>
<li>In compound tenses, <i lang="it">mai, più, ancora, affatto</i> go between the auxiliary and the participle: <i lang="it">non ho mai visto; non è ancora arrivato; non ho più mangiato</i>. <i lang="it">Niente</i> and <i lang="it">nessuno</i> follow the participle: <i lang="it">non ho visto nessuno; non ho mangiato niente</i>. With two negatives, <i lang="it">mai</i> comes first: <i lang="it">non dice mai niente</i>.</li>
</ul>` },
    { h: `Where pronouns go`, html: `
<ul>
<li>Object, indirect and combined pronouns come <strong>before</strong> a conjugated verb, and <i lang="it">non</i> comes before them: <i lang="it">non li ho visti; glielo dà; l'ho visto</i>.</li>
<li>With an <strong>infinitive</strong> they attach to the end, and the infinitive loses its final <i lang="it">-e</i>: <i lang="it">voglio vederlo; vado a comprarla; non posso dirtelo</i>. With a modal verb they may instead go before it (<i lang="it">lo voglio vedere</i>), but the attached form is the one to learn first.</li>
<li>With a <strong>gerund</strong> they attach to the end: <i lang="it">vedendolo, ha sorriso</i>.</li>
<li>With an <strong>affirmative imperative</strong> (tu, noi, voi) they attach to the end: <i lang="it">dammelo!; facciamolo!; fallo!</i> The negative tu imperative is <i lang="it">non</i> + infinitive, and the pronoun attaches or goes first: <i lang="it">non farlo!</i> or <i lang="it">non lo fare!</i></li>
<li>The formal (Lei) imperative is a subjunctive form, and the pronoun goes <strong>before</strong>: <i lang="it">lo faccia!</i></li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
nm || c || Non ho ___ visto Marco. ||  || I have never seen Marco. || mai || niente|nessuno|più || Non ... mai means "never". In a compound tense, mai goes between the auxiliary and the participle.
nm || c || Non ho mangiato ___. ||  || I have not eaten anything. || niente/nulla || mai|nessuno|più || Non ... niente (or nulla) means "nothing". It follows the participle.
nm || c || Non ho visto ___. ||  || I have not seen anyone. || nessuno || niente|mai|più || Non ... nessuno means "no one". It follows the participle.
nm || c || Non abito ___ a Roma. ||  || I no longer live in Rome. || più || mai|niente|nessuno || Non ... più means "no longer".
nm || c || Il treno non è ___ arrivato. ||  || The train has not arrived yet. || ancora || mai|più|niente || Non ... ancora means "not yet". It goes between the auxiliary and the participle.
nm || c || Non voglio né caffè ___ tè. ||  || I want neither coffee nor tea. || né || o|e|che || Né ... né means "neither ... nor". After a verb with non, each noun has its own né.
nm || c || Oggi ___ ha telefonato. ||  || Nobody has phoned today. || nessuno || niente|mai|più || When nessuno comes before the verb, non is left out: nessuno ha telefonato.
nm || c || Non è ___ difficile. ||  || It is not at all difficult. || affatto || niente|nessuno|né || Non ... affatto means "not at all".
nm || c || Non ho ___ un euro. ||  || I do not have even one euro. || neanche/nemmeno/neppure || mai|niente|nessuno || Non ... neanche (or nemmeno, neppure) means "not even".
nm || c || Non vado ___ in palestra. ||  || I never go to the gym. || mai || niente|nessuno|né || Non ... mai means "never".
nm || e || Non ho ___ mangiato niente oggi. ||  || I have not eaten anything yet today. || ancora || nessuno|affatto|né || Non ho ancora mangiato niente: ancora goes between the auxiliary and the participle, and niente follows the participle.
ng || e || Non ___! || (tu, mangiare) || Do not eat! (to one person you call tu) || mangiare || mangia|mangi|mangiate || The negative imperative to one person you call tu uses non + the infinitive.
ng || e || Non ___ in ritardo! || (voi, arrivare) || Do not arrive late! (to several people) || arrivate || arrivare|arrivi|arriva || The negative imperative to voi is {non} and the second person plural of the present: non arrivate.
ng || e || Non ___ tardi! || (Lei, tornare) || Do not come back late! (formal) || torni || tornare|torna|tornate || The formal negative imperative is non + the Lei form, which is the present subjunctive: non torni.
ng || e || Non ___ qui! || (noi, fumare) || Let us not smoke here! || fumiamo || fumare|fumate|fumi || The negative imperative for noi is non + the noi form: non fumiamo.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
// word order: [group, English, right sentence, wrong 1, wrong 2, wrong 3, explanation]
const WO = [
  ['n', 'I have never been to Rome.', 'Non sono mai stato a Roma.', 'Sono non mai stato a Roma.', 'Mai non sono stato a Roma.', 'Non mai sono stato a Roma.', 'In a compound tense, mai goes between the auxiliary and the participle, with non before the auxiliary.'],
  ['n', 'I have not seen anyone.', 'Non ho visto nessuno.', 'Non ho nessuno visto.', 'Nessuno non ho visto.', 'Ho non visto nessuno.', 'Nessuno follows the participle, and non goes before the auxiliary.'],
  ['n', 'I no longer live in Milan.', 'Non abito più a Milano.', 'Non più abito a Milano.', 'Abito non più a Milano.', 'Non abito niente a Milano.', 'Non goes before the verb and più follows it.'],
  ['n', 'He has not arrived yet.', 'Non è ancora arrivato.', 'Non ancora è arrivato.', 'È non ancora arrivato.', 'Non è ancora arrivare.', 'Ancora goes between the auxiliary and the participle, and non goes before the auxiliary.'],
  ['n', 'Nobody phoned me.', 'Nessuno mi ha telefonato.', 'Non nessuno mi ha telefonato.', 'Nessuno non mi ha telefonato.', 'Mi ha telefonato nessuno non.', 'When nessuno comes before the verb, non is not used. (After the verb it is: non mi ha telefonato nessuno.)'],
  ['n', 'I have not eaten anything.', 'Non ho mangiato niente.', 'Non ho niente mangiato.', 'Niente non ho mangiato.', 'Non niente ho mangiato.', 'Niente follows the participle, and non goes before the auxiliary.'],
  ['n', 'She never says anything.', 'Non dice mai niente.', 'Dice non mai niente.', 'Non mai dice niente.', 'Mai non dice niente.', 'With two negative words, mai comes first, then niente, and non goes before the verb.'],
  ['p', 'I want to see it. (the film)', 'Voglio vederlo.', 'Voglio lo vedere.', 'Voglio vedere lo.', 'Lo voglio vederlo.', 'The pronoun attaches to the end of the infinitive, which loses its final -e: vederlo.'],
  ['p', 'Give it to me! (to one person you call tu)', 'Dammelo!', 'Dallo mi!', 'Dami lo!', 'Mi lo da!', 'With an affirmative tu imperative, the pronouns attach to the end in the order indirect then direct (me + lo), and the m doubles after da’: dammelo.'],
  ['p', 'Do not do it! (to one person you call tu)', 'Non farlo!', 'Non fare lo!', 'Non fa lo!', 'Non lo fa!', 'The negative tu imperative is non + infinitive, and the pronoun attaches to the infinitive: farlo (non lo fare is also possible).'],
  ['p', 'Do it! (formal, to Lei)', 'Lo faccia!', 'Faccialo!', 'Facciolo!', 'Fallo!', 'The formal imperative is a subjunctive form, and the pronoun goes before it: lo faccia.'],
  ['p', 'I have seen him.', 'L’ho visto.', 'Ho visto lo.', 'Ho lo visto.', 'Visto l’ho.', 'The pronoun goes before the auxiliary and lo becomes l’ before ho.'],
  ['p', 'She gives it to him.', 'Glielo dà.', 'Lo gli dà.', 'Gli lo dà.', 'Dà glielo.', 'When gli and lo meet, they join into glielo, and the word goes before the verb.'],
  ['p', 'Let us do it!', 'Facciamolo!', 'Facciamo lo!', 'Faccialo noi!', 'Facciamoci lo!', 'With an affirmative noi imperative, the pronoun attaches to the end: facciamolo.'],
  ['p', 'Seeing him, she smiled.', 'Vedendolo, ha sorriso.', 'Lo vedendo, ha sorriso.', 'Vedendo lo, ha sorriso.', 'Vedelo, ha sorriso.', 'The pronoun attaches to the end of a gerund: vedendolo.'],
  ['p', 'I did not see them.', 'Non li ho visti.', 'Non ho li visti.', 'Li non ho visti.', 'Non ho visti li.', 'The pronoun goes before the auxiliary, after non. The participle agrees with li: visti.'],
  ['p', 'I am going to buy it. (the car)', 'Vado a comprarla.', 'Vado a comprare la.', 'Vado a la comprare.', 'Vado comprarla a.', 'The pronoun attaches to the end of the infinitive, which loses its final -e: comprarla.'],
  ['p', 'Do not tell it to me! (to one person you call tu)', 'Non dirmelo!', 'Non dir me lo!', 'Non mi lo dire!', 'Non dimmelo!', 'The negative tu imperative is non + infinitive, and the pronouns attach to the infinitive in the order me + lo: dirmelo.']
];
const extra = WO.map((w, i) => ({ id: 'w' + i, type: 'id', lvl: i < 11 ? 'c' : 'e', prompt: 'Choose the correct sentence:  “' + w[1] + '”', answers: [w[2]], choices: [w[2], w[3], w[4], w[5]], explain: w[6], say: w[2] }));
QE.sbank({ understand: [
 [
  "What happens when a negative word such as niente or nessuno comes after the verb?",
  "Non is also needed: non vedo nessuno",
  [
   "Non is left out: vedo nessuno",
   "The two negatives cancel: the sentence becomes positive",
   "Non goes after the verb: vedo non nessuno"
  ],
  "A double negative reinforces in Italian and does not cancel, unlike in Latin: non ... mai, non ... niente, non ... nessuno."
 ],
 [
  "Which is correct for \"Nobody has phoned\"?",
  "Nessuno ha telefonato",
  [
   "Nessuno non ha telefonato",
   "Non nessuno ha telefonato",
   "Ha nessuno telefonato"
  ],
  "When the negative word comes before the verb, non is left out: nessuno ha telefonato. After the verb it is needed: non ha telefonato nessuno."
 ],
 [
  "Where does mai go in a compound tense?",
  "Between the auxiliary and the participle: non ho mai visto",
  [
   "After the participle: non ho visto mai",
   "Before the auxiliary: non mai ho visto",
   "At the end of the sentence: non ho visto Marco mai"
  ],
  "Mai, più, ancora and affatto go between the auxiliary and the participle. Niente and nessuno follow the participle."
 ],
 [
  "What is the order when two negative words are used, as in \"She never says anything\"?",
  "Non dice mai niente",
  [
   "Non dice niente mai",
   "Mai non dice niente",
   "Non mai dice niente"
  ],
  "With two negatives, mai comes first, then niente, and non goes before the verb."
 ],
 [
  "How is the negative tu imperative formed, and where can the pronoun go?",
  "non + the infinitive, with the pronoun attached or before: non farlo! or non lo fare!",
  [
   "non + the tu imperative: non fallo!",
   "non + the Lei form: non lo faccia!",
   "non + the noi form: non lo facciamo!"
  ],
  "The negative tu imperative is non + infinitive, and the pronoun attaches to the infinitive or goes in front of it."
 ],
 [
  "Where do pronouns go with an affirmative tu imperative and with a Lei imperative?",
  "Attached to the end for tu (fallo!), before the verb for Lei (lo faccia!)",
  [
   "Before the verb for both",
   "Attached to the end for both",
   "Before the verb for tu, attached to the end for Lei"
  ],
  "With an affirmative tu, noi or voi imperative the pronoun attaches to the end: dammelo!, facciamolo! The Lei imperative is a subjunctive form, and the pronoun goes before it."
 ]
], lines: RAW, extra, groups: [['nm', 'Negative words'], ['ng', 'Negative imperatives']] });
QE.models(document.getElementById('models'), [
 [
  "{Non} parlo giapponese.",
  "I do not speak Japanese.",
  "Non goes directly before the verb."
 ],
 [
  "Non {lo} vedo da una settimana.",
  "I have not seen him for a week.",
  "Non comes before the object pronoun."
 ],
 [
  "Non mangio {mai} carne.",
  "I never eat meat.",
  "Non ... mai: with the negative word after the verb, non is still needed."
 ],
 [
  "Non ho visto {nessuno}.",
  "I did not see anyone.",
  "In compound tenses nessuno follows the participle."
 ],
 [
  "{Nessuno} ha telefonato.",
  "No one telephoned.",
  "When the negative word comes first, non is left out."
 ],
 [
  "Non è {ancora} arrivato.",
  "He has not arrived yet.",
  "Ancora goes between the auxiliary and the participle."
 ],
 [
  "Voglio {vederlo} domani.",
  "I want to see him tomorrow.",
  "With an infinitive the pronoun attaches to the end, and the infinitive loses its final -e."
 ],
 [
  "{Dammelo}, per favore!",
  "Give it to me, please!",
  "With an affirmative imperative the pronouns attach: da' + mi + lo gives dammelo."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: where is Luca?",
 "intro": "A conversation full of negative words.",
 "lines": [
  [
   "Marco",
   "Dov'è Luca? {Non} {lo} vedo da [stamattina|this morning].",
   "Where is Luca? I have not seen him since this morning."
  ],
  [
   "Giulia",
   "{Non} ha {ancora} [risposto|answered] al telefono.",
   "He has not answered the telephone yet."
  ],
  [
   "Marco",
   "{Nessuno} sa dove è andato.",
   "No one knows where he went."
  ],
  [
   "Giulia",
   "Strano: lui {non} esce {mai} [senza|without] telefono.",
   "Strange: he never goes out without his telephone."
  ],
  [
   "Marco",
   "{Non} c'è {nessuno} a casa sua.",
   "There is nobody at his house."
  ],
  [
   "Giulia",
   "{Non} preoccuparti: {non} è [successo|happened] {niente}.",
   "Do not worry: nothing has happened."
  ],
  [
   "Marco",
   "Hai ragione. {Aspettiamolo} qui.",
   "You are right. Let us wait for him here."
  ]
 ],
 "questions": [
  [
   "Since when has Marco not seen Luca?",
   "Since this morning",
   [
    "Since last week",
    "Since yesterday",
    "For an hour"
   ],
   "Non lo vedo da stamattina."
  ],
  [
   "Has Luca answered the telephone?",
   "Not yet",
   [
    "Yes, twice",
    "Never",
    "He has no telephone"
   ],
   "Non ha ancora risposto al telefono."
  ],
  [
   "Does Luca usually go out without his telephone?",
   "Never",
   [
    "Always",
    "Sometimes",
    "Only at night"
   ],
   "Non esce mai senza telefono."
  ],
  [
   "Who is at Luca's house?",
   "Nobody",
   [
    "His mother",
    "Giulia",
    "A friend"
   ],
   "Non c'è nessuno a casa sua."
  ],
  [
   "What do they decide to do?",
   "Wait for him here",
   [
    "Go to his house",
    "Telephone the police",
    "Go home"
   ],
   "Aspettiamolo qui: the pronoun lo joins the end of the imperative."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I never drink coffee.",
  [
   "Non bevo mai caffè",
   "Non bevo mai il caffè"
  ],
  "Non ... mai."
 ],
 [
  "I did not see anyone.",
  [
   "Non ho visto nessuno"
  ],
  "Nessuno follows the participle."
 ],
 [
  "Nobody telephoned.",
  [
   "Nessuno ha telefonato"
  ],
  "Nessuno before the verb: no non."
 ],
 [
  "He has not arrived yet.",
  [
   "Non è ancora arrivato",
   "Lui non è ancora arrivato"
  ],
  "Ancora goes between the auxiliary and the participle."
 ],
 [
  "I do not want to see him.",
  [
   "Non voglio vederlo",
   "Non lo voglio vedere"
  ],
  "Non comes before the pronoun."
 ],
 [
  "Do not say anything! (tu)",
  [
   "Non dire niente",
   "Non dire nulla"
  ],
  "The negative tu imperative is non + infinitive."
 ]
]);
QE.ready();
  }
};
