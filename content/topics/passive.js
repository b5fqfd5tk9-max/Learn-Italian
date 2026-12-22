/* The passive. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['passive'] = {
  title: 'The passive',
  desc: `Essere, venire and andare with the past participle, the agent with da, and the passive in compound tenses.`,
  latin: `<strong>Latin comparison.</strong> Latin had a one-word passive (<i>amatur</i>) in all tenses, but for the perfect tenses it already used a participle with <i>esse</i> (<i>amatus est</i>, "he was loved"). Italian has only the participle method, so <i lang="it">è amato</i> is present and <i lang="it">è stato amato</i> is past. The agent <i>a</i> or <i>ab</i> + ablative (<i>a Marco</i>) is Italian <i lang="it">da</i>. Italian <i lang="it">va letto</i> does the work of the Latin passive periphrastic, <i>liber legendus est</i> ("the book must be read").`,
  sections: [
    { h: `Essere + past participle`, html: `
<ul>
<li>The passive is formed with <strong>essere</strong> in the tense you need and the <strong>past participle</strong>, which agrees with the subject like an adjective: <i lang="it">la pizza è preparata dal cuoco; le lettere sono scritte da mia madre</i>.</li>
<li>The person or thing that does the action (the agent) is introduced by <strong>da</strong>: <i lang="it">la Divina Commedia è stata scritta da Dante</i>. With the article, <i lang="it">da</i> contracts: <i lang="it">dalla polizia, dai bambini</i>.</li>
<li>In compound tenses the passive has two participles. <i lang="it">Essere</i> is in the compound tense, so it uses <i lang="it">essere</i> as its own auxiliary, and its participle is <i lang="it">stato</i>, which agrees with the subject: <i lang="it">il libro è stato scritto; la casa è stata costruita; i ragazzi sono stati rimproverati; le finestre sono state aperte</i>. Both <i lang="it">stato</i> and the main participle agree.</li>
<li>Only verbs that take a direct object (transitive verbs) have a passive: <i lang="it">il professore punisce gli alunni</i> becomes <i lang="it">gli alunni sono puniti dal professore</i>.</li>
</ul>` },
    { h: `Venire + past participle`, html: `
<p><i lang="it">Venire</i> can replace <i lang="it">essere</i> in the <strong>simple</strong> tenses (present, imperfect, future, conditional), often stressing the action rather than the state: <i lang="it">la lettera viene scritta ogni giorno; le lettere vengono spedite; in passato queste case venivano costruite in legno; domani il progetto verrà presentato</i>. It is never used in the compound tenses (there is no <i lang="it">è venuto scritto</i>).</p>` },
    { h: `Andare + past participle`, html: `
<p><i lang="it">Andare</i> with a participle can express necessity (<i lang="it">questo libro va letto</i>, it must be read; <i lang="it">queste regole vanno rispettate</i>) or, with some verbs, loss (<i lang="it">le chiavi sono andate perse</i>, the keys got lost).</p>` },
    { h: `Alternatives`, html: `
<p>Italian often avoids the passive. It prefers the <strong>passive si</strong> (<i lang="it">si vendono libri</i>, practised on the page for reflexive and impersonal <i lang="it">si</i>), or an active sentence with an impersonal subject (<i lang="it">dicono che ...</i>, <i lang="it">mi hanno detto che ...</i>).</p>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
es || c || La pizza ___ preparata dal cuoco. || (essere) || The pizza is prepared by the cook. || è || sono|ha|sei || The passive is essere + participle. Pizza is singular, so the verb is è and the participle agrees: preparata.
es || c || Le lettere sono ___ da mia madre. || (scrivere) || The letters are written by my mother. || scritte || scritto|scritti|scrivute || The participle agrees with the subject, lettere (feminine plural): scritte. Scrivere has the irregular participle scritto.
es || c || Il libro è stato ___ da Umberto Eco. || (scrivere) || The book was written by Umberto Eco. || scritto || scritta|scritti|scritte || Both stato and the main participle agree with libro (masculine singular): stato scritto.
es || c || La casa è stata ___ nel 1900. || (costruire) || The house was built in 1900. || costruita || costruito|costruiti|costruite || Both stata and the main participle agree with casa (feminine singular): stata costruita.
es || c || I ragazzi sono stati ___ dal professore. || (rimproverare) || The boys were told off by the teacher. || rimproverati || rimproverato|rimproverate|rimproverata || Both stati and the main participle agree with ragazzi (masculine plural): stati rimproverati.
es || c || Le finestre sono state ___ dai bambini. || (aprire) || The windows were opened by the children. || aperte || aperti|aperta|aperto || Both state and the main participle agree with finestre (feminine plural). Aprire has the irregular participle aperto, so aperte.
es || c || Il problema è stato ___ dall'insegnante. || (risolvere) || The problem was solved by the teacher. || risolto || risolta|risolti|risoluto || Both stato and the main participle agree with problema (masculine singular here). Risolvere has the irregular participle risolto.
es || c || Il ladro è stato ___ dalla polizia. || (prendere) || The thief was caught by the police. || preso || presa|presi|prese || Both stato and the main participle agree with ladro (masculine singular). Prendere has the irregular participle preso.
es || c || La partita è stata ___ per la pioggia. || (cancellare) || The match was cancelled because of the rain. || cancellata || cancellato|cancellati|cancellate || Both stata and the main participle agree with partita (feminine singular): stata cancellata.
es || c || Questa canzone è ___ da tutti. || (conoscere) || This song is known by everyone. || conosciuta || conosciuto|conosciute|conosciuti || The participle agrees with canzone (feminine singular): conosciuta.
ag || c || La Divina Commedia è stata scritta ___ Dante. ||  || The Divine Comedy was written by Dante. || da || di|per|con || The agent in a passive sentence is introduced by da.
ag || c || Il quadro è dipinto ___ un artista famoso. ||  || The painting is painted by a famous artist. || da || di|per|con || The agent in a passive sentence is introduced by da.
ag || c || La torta è fatta ___ mia nonna. ||  || The cake is made by my grandmother. || da || di|per|con || The agent in a passive sentence is introduced by da.
ag || c || Il ladro è stato arrestato ___ polizia. ||  || The thief was arrested by the police. || dalla || da|della|nella || Da + la contracts to dalla before a feminine noun with the article.
ag || c || I biscotti sono stati mangiati ___ bambini. ||  || The biscuits were eaten by the children. || dai || da|dei|nei || Da + i contracts to dai before a masculine plural noun with the article.
vn || c || La lettera ___ scritta ogni giorno. || (venire) || The letter is written every day. || viene || vengono|vieni|va || Venire can replace essere in the simple tenses of the passive. Lettera is singular, so viene.
vn || c || Le lettere ___ spedite ogni giorno. || (venire) || The letters are sent every day. || vengono || viene|vanno|vengo || Venire can replace essere in the simple tenses of the passive. Lettere is plural, so vengono.
vn || c || In passato queste case ___ costruite in legno. || (venire) || In the past these houses were built of wood. || venivano || vengono|andavano|veniva || Venire in the imperfect: venivano. Case is plural.
vn || e || Domani il progetto ___ presentato. || (venire) || Tomorrow the project will be presented. || verrà || andrà|verranno|veniva || Venire in the future: verrà (irregular stem verr-). Progetto is singular.
vn || c || Questo libro ___ letto: è bellissimo! || (andare) || This book must be read: it is wonderful! || va || viene|è|vanno || Andare + participle expresses necessity: va letto. Libro is singular.
vn || c || Queste regole ___ rispettate. || (andare) || These rules must be respected. || vanno || va|vengono|vengo || Andare + participle expresses necessity: vanno rispettate. Regole is plural.
vn || e || Le chiavi ___ perse. || (andare, passato prossimo) || The keys got lost. || sono andate || vengono|vanno|hanno || Andare + perso means "to get lost". In the passato prossimo, andare takes essere and agrees with chiavi: sono andate perse.
ct || c || La finestra ___ stata rotta da un pallone. ||  || The window was broken by a ball. || è || ha|sono|viene || In a compound tense the passive uses essere + stato + participle, all agreeing with the subject: è stata rotta.
ct || c || I biscotti ___ stati mangiati da mio fratello. ||  || The biscuits were eaten by my brother. || sono || è|hanno|siamo || The subject is plural, so the auxiliary is sono: sono stati mangiati.
ct || c || Il film ___ stato visto da milioni di persone. ||  || The film was seen by millions of people. || è || ha|sono|viene || The subject is singular, so the auxiliary is è: è stato visto.
ct || c || La casa ___ stata venduta ieri. ||  || The house was sold yesterday. || è || ha|sono|viene || The passive in the passato prossimo is essere + stata + participle: è stata venduta. Venire cannot be used in compound tenses.
ct || c || Le case ___ state costruite negli anni cinquanta. ||  || The houses were built in the fifties. || sono || è|hanno|siamo || The subject is plural, so the auxiliary is sono: sono state costruite.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
// choose the correct sentence: [English, right, wrong1, wrong2, wrong3, explanation]
const WO = [
  ['The book is read by many people.', 'Il libro è letto da molte persone.', 'Il libro è letta da molte persone.', 'Il libro ha letto da molte persone.', 'Il libro è leggere da molte persone.', 'Essere + participle, agreeing with libro (masculine singular): è letto. The agent is introduced by da.'],
  ['The windows were opened by the children.', 'Le finestre sono state aperte dai bambini.', 'Le finestre sono stati aperti dai bambini.', 'Le finestre sono state aperto dai bambini.', 'Le finestre hanno state aperte dai bambini.', 'Both state and the participle agree with finestre (feminine plural): sono state aperte.'],
  ['The letter must be written today.', 'La lettera va scritta oggi.', 'La lettera vanno scritta oggi.', 'La lettera va scritto oggi.', 'La lettera viene scrivere oggi.', 'Andare + participle expresses necessity. The participle agrees with lettera (feminine singular): va scritta.'],
  ['The pizzas are made by a famous cook.', 'Le pizze sono fatte da un cuoco famoso.', 'Le pizze sono fatti da un cuoco famoso.', 'Le pizze è fatta da un cuoco famoso.', 'Le pizze hanno fatte da un cuoco famoso.', 'The verb and the participle agree with pizze (feminine plural): sono fatte.'],
  ['The match was cancelled.', 'La partita è stata cancellata.', 'La partita è stato cancellata.', 'La partita ha stata cancellata.', 'La partita è cancellato.', 'Both stata and the participle agree with partita (feminine singular): è stata cancellata.'],
  ['The museum is opened at nine.', 'Il museo viene aperto alle nove.', 'Il museo viene aperta alle nove.', 'Il museo è venuto aperto alle nove.', 'Il museo viene aprire alle nove.', 'Venire + participle forms the passive in simple tenses. The participle agrees with museo: aperto. Venire is never used in compound tenses.'],
  ['This film must be seen.', 'Questo film va visto.', 'Questo film vanno visto.', 'Questo film va vista.', 'Questo film è andato visto.', 'Andare + participle expresses necessity: va visto. The verb is singular, like film.'],
  ['The thieves were arrested by the police.', 'I ladri sono stati arrestati dalla polizia.', 'I ladri sono stati arrestato dalla polizia.', 'I ladri sono state arrestati dalla polizia.', 'I ladri hanno stati arrestati dalla polizia.', 'Both stati and the participle agree with ladri (masculine plural): sono stati arrestati. The agent is dalla polizia.']
];
const extra = WO.map((w, i) => ({ id: 'w' + i, type: 'id', lvl: i < 4 ? 'c' : 'e', prompt: 'Choose the correct sentence:  “' + w[0] + '”', answers: [w[1]], choices: [w[1], w[2], w[3], w[4]], explain: w[5], say: w[1] }));
QE.sbank({ understand: [
    ['In "la casa è stata costruita", what do stata and costruita agree with?', 'Both agree with casa (feminine singular)', ['Only costruita agrees; stata does not change', 'Neither agrees, because passive participles never change', 'Both agree with the agent'],
     'In a compound passive there are two participles, stato and the main participle, and both agree with the subject: il libro è stato scritto, la casa è stata costruita.'],
    ['For which tenses can venire replace essere in the passive?', 'The simple tenses only (present, imperfect, future, conditional)', ['The compound tenses only, such as the passato prossimo', 'All tenses, simple and compound', 'The present tense only'],
     'Venire can be used in simple tenses: la lettera viene scritta, venivano costruite, verrà presentato. It is never used in compound tenses, so there is no è venuto scritto.'],
    ['What does "questo libro va letto" mean?', 'This book must be read', ['This book is going to read', 'This book was read', 'This book is being read'],
     'Andare + participle can express necessity: va letto means "must be read". It is the Italian counterpart of the Latin passive periphrastic.'],
    ['Which verbs can have a passive?', 'Transitive verbs, which take a direct object', ['Only verbs of motion', 'Only verbs that take essere in the passato prossimo', 'All verbs without exception'],
     'The object of the active sentence becomes the subject of the passive: il professore punisce gli alunni becomes gli alunni sono puniti dal professore.'],
    ['Which of these does Italian often use instead of a passive?', 'The passive si: si vendono libri', ['The infinitive: vendere libri', 'The gerund: vendendo libri', 'The imperative: vendi libri'],
     'Italian often avoids the passive and prefers the passive si (si vendono libri) or an active sentence with an impersonal subject (dicono che ...).'],
    ['In "la Divina Commedia è stata scritta da Dante", what is the job of da Dante?', 'It names the agent, the person who did the action', ['It shows the place where the book was written', 'It shows the tense of the verb', 'It shows that the verb is reflexive'],
     'The agent, the person or thing that does the action, is introduced by da. With an article, da contracts: dalla polizia, dai bambini.']
  ],
  lines: RAW, extra, groups: [['es', 'Essere + participle'], ['ag', 'The agent'], ['vn', 'Venire and andare'], ['ct', 'Compound tenses']] });
QE.models(document.getElementById('models'), [
 [
  "Il libro {è scritto da} un giovane autore.",
  "The book is written by a young author.",
  "Essere + the past participle, with da introducing the agent."
 ],
 [
  "La casa {è stata costruita} nel 1990.",
  "The house was built in 1990.",
  "Stata and costruita both agree with casa (feminine singular)."
 ],
 [
  "Gli studenti {sono stati puniti dal} professore.",
  "The pupils were punished by the teacher.",
  "Both participles agree with gli studenti. Da + il becomes dal."
 ],
 [
  "Le lettere {verranno spedite} domani.",
  "The letters will be sent tomorrow.",
  "Venire can replace essere in simple tenses, here the future."
 ],
 [
  "Questo libro {va letto} con attenzione.",
  "This book must be read carefully.",
  "Andare + the past participle can mean \"must be\"."
 ],
 [
  "Qui {si vendono} libri usati.",
  "Second-hand books are sold here.",
  "Passive si: the verb agrees with the noun, libri (plural)."
 ],
 [
  "Il ladro {è stato arrestato dalla} polizia.",
  "The thief was arrested by the police.",
  "Da + la becomes dalla. The agent is the police."
 ],
 [
  "La festa {è organizzata} ogni anno dalla scuola.",
  "The party is organised every year by the school.",
  "The agent, la scuola, follows da: dalla scuola."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: a guide at the Colosseum",
 "intro": "A guide speaks about a famous monument, using the passive voice.",
 "lines": [
  [
   "",
   "Il Colosseo {è stato costruito} dagli [imperatori|emperors] Flavi.",
   "The Colosseum was built by the Flavian emperors."
  ],
  [
   "",
   "{È stato inaugurato} nell'anno 80 dopo Cristo.",
   "It was opened in the year AD 80."
  ],
  [
   "",
   "Ogni anno {viene visitato} da milioni di turisti.",
   "Every year it is visited by millions of tourists."
  ],
  [
   "",
   "Nell'[antichità|ancient times] {erano organizzati} [combattimenti|fights] di gladiatori.",
   "In ancient times fights of gladiators were organised."
  ],
  [
   "",
   "Oggi {sono conservate} solo alcune parti dell'[edificio|building].",
   "Today only some parts of the building are preserved."
  ],
  [
   "",
   "Le [rovine|ruins] {vanno protette} con molta [cura|care].",
   "The ruins must be protected with great care."
  ],
  [
   "",
   "Il monumento {è stato restaurato} [di recente|recently].",
   "The monument was restored recently."
  ]
 ],
 "questions": [
  [
   "Who built the Colosseum?",
   "The Flavian emperors",
   [
    "Julius Caesar",
    "The Senate",
    "The gladiators"
   ],
   "Il Colosseo è stato costruito dagli imperatori Flavi."
  ],
  [
   "When was it opened?",
   "In the year AD 80",
   [
    "In the year 80 BC",
    "In the year AD 800",
    "In the year AD 180"
   ],
   "È stato inaugurato nell'anno 80 dopo Cristo."
  ],
  [
   "Who visits it every year?",
   "Millions of tourists",
   [
    "Only Roman citizens",
    "A few scholars",
    "No one"
   ],
   "Viene visitato da milioni di turisti."
  ],
  [
   "What was organised there in ancient times?",
   "Fights of gladiators",
   [
    "Concerts",
    "Football matches",
    "Markets"
   ],
   "Erano organizzati combattimenti di gladiatori."
  ],
  [
   "What must be done with the ruins?",
   "They must be protected with great care",
   [
    "They must be sold",
    "They must be rebuilt at once",
    "They must be closed forever"
   ],
   "Vanno protette is andare + participle, which expresses a duty: \"must be protected\"."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "The letter was written by Marco.",
  [
   "La lettera è stata scritta da Marco"
  ],
  "Essere + participle, and the participle agrees with the subject: scritta."
 ],
 [
  "The windows are closed every evening.",
  [
   "Le finestre vengono chiuse ogni sera",
   "Le finestre sono chiuse ogni sera"
  ],
  "Venire can replace essere in the passive of an action that is repeated."
 ],
 [
  "This book was written by a famous author.",
  [
   "Questo libro è stato scritto da un autore famoso",
   "Questo libro è stato scritto da un famoso autore"
  ],
  "The agent is introduced by da."
 ],
 [
  "The town was destroyed by the earthquake.",
  [
   "La città è stata distrutta dal terremoto",
   "La città fu distrutta dal terremoto"
  ],
  "In a historical account, the passato remoto fu is also possible."
 ],
 [
  "The exams must be marked by Friday.",
  [
   "Gli esami vanno corretti entro venerdì",
   "Gli esami devono essere corretti entro venerdì"
  ],
  "Andare + participle expresses a duty. Entro means \"by\", \"within\"."
 ],
 [
  "The film was seen by millions of people.",
  [
   "Il film è stato visto da milioni di persone"
  ],
  "Millions \"of\" something takes di: milioni di persone."
 ]
]);
QE.ready();
  }
};
