/* Words easily confused. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['confused'] = {
  title: 'Words easily confused',
  desc: `Conoscere and sapere, stare and essere, false friends, and small words that are often mixed up.`,
  latin: `<strong>Latin comparison.</strong> Latin made the same distinction between <i>noscere, cognoscere</i> (to become acquainted with, to know a person or place) and <i>scire</i> (to know a fact). Italian <i lang="it">conoscere</i> comes from <i>cognoscere</i>. <i lang="it">Sapere</i> comes from Latin <i>sapere</i>, which originally meant "to taste" and "to have good judgement", and it took over the work of <i>scire</i>. Italian <i lang="it">stare</i> is Latin <i>stare</i> ("to stand"), and <i lang="it">essere</i> comes from <i>esse</i>. The false friend <i lang="it">estate</i> (summer) is Latin <i>aestas</i>.`,
  sections: [
    { h: `Conoscere or sapere?`, html: `
<ul>
<li><strong>Conoscere</strong> is to be acquainted with a person, a place or a thing: <i lang="it">conosco Marco; conosci Roma? non conosco questo libro</i>.</li>
<li><strong>Sapere</strong> is to know a fact, or to know how to do something: <i lang="it">so che Luca è malato; sai dove abita? mia sorella sa nuotare</i>. Before an infinitive it means "can, know how to".</li>
<li>In the passato prossimo the meaning shifts: <i lang="it">ho conosciuto Anna</i> is "I met Anna", and <i lang="it">ho saputo che è partita</i> is "I found out that she has left".</li>
</ul>` },
    { h: `Stare or essere?`, html: `
<ul>
<li><strong>Essere</strong>: identity, nationality, origin, profession, description, time and place of an event: <i lang="it">sono italiano; mio padre è medico; il caffè è freddo; siamo stanchi</i>.</li>
<li><strong>Stare</strong>: health and wellbeing (<i lang="it">come stai? sto bene, sto male</i>), staying (<i lang="it">sto a casa</i>), the progressive (<i lang="it">sto leggendo</i>), <i lang="it">stare per</i> + infinitive (about to), and set phrases such as <i lang="it">stare attento, stare zitto, stare fermo</i>.</li>
</ul>` },
    { h: `False friends`, html: `
<p>These Italian words look like English ones but mean something different. The exercises give the meaning in English, and the Italian word is the answer. Learn them in pairs: <i lang="it">parenti</i> (relatives) and <i lang="it">genitori</i> (parents); <i lang="it">libreria</i> (bookshop) and <i lang="it">biblioteca</i> (library); <i lang="it">attualmente</i> (at present) and <i lang="it">in realtà</i> (actually); <i lang="it">eventualmente</i> (possibly) and <i lang="it">alla fine</i> (eventually, in the end), while <i lang="it">finalmente</i> is "finally, at last"; <i lang="it">simpatico</i> (nice) and <i lang="it">comprensivo</i> (sympathetic); <i lang="it">sensibile</i> (sensitive) and <i lang="it">ragionevole</i> (sensible); <i lang="it">fabbrica</i> (factory) and <i lang="it">stoffa</i> (fabric); <i lang="it">pretendere</i> (to demand) and <i lang="it">fingere</i> (to pretend).</p>` },
    { h: `Small words that are mixed up`, html: `
<ul>
<li><i lang="it">Già</i> (already) and <i lang="it">ancora</i> (still; yet, with a negative).</li>
<li><i lang="it">Però</i> (but, however) and <i lang="it">perciò, quindi, dunque</i> (so, therefore).</li>
<li><i lang="it">Anche</i> (also) and <i lang="it">neanche, nemmeno, neppure</i> (not even, neither).</li>
<li><i lang="it">Durante</i> + noun, but <i lang="it">mentre</i> + verb. <i lang="it">Prima di</i> + infinitive, but <i lang="it">prima che</i> + subjunctive when the subject changes.</li>
<li><i lang="it">Molto</i> agrees when it is an adjective (<i lang="it">molti amici</i>) and is invariable when it is an adverb (<i lang="it">molto stanco</i>). <i lang="it">Buono</i> and <i lang="it">cattivo</i> are adjectives; <i lang="it">bene</i> and <i lang="it">male</i> are adverbs.</li>
<li><i lang="it">Volta</i> (a time, an occasion) and <i lang="it">tempo</i> (time in general): <i lang="it">una volta, tre volte, ho poco tempo</i>.</li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
cs || c || Io ___ Marco da molti anni. ||  || I have known Marco for many years. || conosco || so|conosci|sappiamo || Conoscere is to be acquainted with a person. The present with da shows that it is still true.
cs || c || Mia sorella ___ parlare tre lingue. ||  || My sister can speak three languages. || sa || conosce|sanno|conoscono || Sapere + infinitive means "to know how to".
cs || c || Tu ___ dove abita Luca? ||  || Do you know where Luca lives? || sai || conosci|sa|conosce || Sapere is used before a question word such as dove: it is a fact.
cs || c || Non ___ questa città: è la prima volta che vengo. || (io) || I do not know this city: it is the first time I have come. || conosco || so|conoscevo|sapevo || Conoscere is used for being familiar with a place.
cs || c || Non ___ che Luca è malato. || (noi) || We do not know that Luca is ill. || sappiamo || conosciamo|sa|conosce || Sapere che introduces a fact.
cs || c || Lei ___ molto bene Parigi. ||  || She knows Paris very well. || conosce || sa|conoscono|sanno || Conoscere is used for being familiar with a place.
cs || c || Tu ___ nuotare? ||  || Can you swim? || sai || conosci|sa|conosce || Sapere + infinitive means "to know how to".
cs || c || Non ___ a che ora comincia il film. || (io) || I do not know what time the film starts. || so || conosco|sa|conoscono || Sapere is used for a fact such as a time.
cs || c || Ho ___ Anna a una festa. ||  || I met Anna at a party. || conosciuto || saputo|conosciuta|conoscuto || In the passato prossimo, conoscere means "met". The participle is conosciuto.
cs || c || Ho ___ che Anna si è sposata. ||  || I found out that Anna has got married. || saputo || conosciuto|saputa|conosciuta || In the passato prossimo, sapere means "found out". The participle is saputo.
cs || c || Voi ___ mia madre? ||  || Do you know my mother? || conoscete || sapete|conosciamo|sappiamo || Conoscere is used for being acquainted with a person.
cs || c || Noi ___ bene il direttore. ||  || We know the head well. || conosciamo || sappiamo|conosciuto|conosce || Conoscere is used for being acquainted with a person.
se || c || Come ___? Bene, grazie. || (tu) || How are you? Well, thank you. || stai || sei|sta|stia || Stare is used to ask about health and wellbeing: come stai?
se || c || Mio padre ___ medico. ||  || My father is a doctor. || è || sta|stia|sia || Essere is used for a profession.
se || c || Oggi non ___ bene. || (io) || I am not well today. || sto || sono|sta|sia || Stare is used for health: sto bene, sto male.
se || c || Che cosa ___ facendo? || (tu) || What are you doing? || stai || sei|stia|stavi || Stare + gerund makes the progressive: stai facendo.
se || c || Il caffè ___ freddo. ||  || The coffee is cold. || è || sta|stia|sia || Essere is used to describe something.
se || c || Come ___ i tuoi genitori? || (health) || How are your parents keeping? || stanno || sono|sta|stai || Stare is used for health, here in the third person plural: stanno.
se || c || Il film ___ per cominciare. ||  || The film is about to start. || sta || è|stia|va || Stare per + infinitive means "to be about to".
se || c || Noi ___ molto stanchi. ||  || We are very tired. || siamo || stiamo|state|sta || Essere is used with an adjective that describes a state.
se || c || Lei ___ italiana, di Firenze. ||  || She is Italian, from Florence. || è || sta|stia|sia || Essere is used for nationality and origin.
se || c || Sono stanca: ___ a casa stasera. || (stare) || I am tired: I am staying at home tonight. || sto || sono|resta|stai || Stare is used for staying in a place: sto a casa.
ff || c || Ho molti ___ a Napoli. ||  || I have many relatives in Naples. || parenti || genitori|fratelli|amici || Parente means "relative", not "parent". The word for parents is genitori.
ff || c || Mia madre e mio padre sono i miei ___. ||  || My mother and my father are my parents. || genitori || parenti|amici|nonni || Genitori means "parents". Parenti are relatives.
ff || c || Compro i libri in una ___. ||  || I buy my books in a bookshop. || libreria || biblioteca|cartoleria|edicola || Libreria is a bookshop. A library, where you borrow books, is a biblioteca.
ff || c || Prendo i libri in ___ e li restituisco dopo due settimane. ||  || I borrow books from the library and return them after two weeks. || biblioteca || libreria|cartoleria|edicola || Biblioteca is a library. A bookshop is a libreria.
ff || c || Ho dimenticato la ___ fotografica a casa. ||  || I left the camera at home. || macchina || camera|stanza|casa || A camera is a macchina fotografica. Camera means "room" or "bedroom".
ff || c || Non voglio parlare di questo ___. ||  || I do not want to talk about this topic. || argomento || discussione|ragione|lite || Argomento means "topic" or "subject". An argument in the sense of a quarrel is a lite or a discussione.
ff || c || Ieri ho avuto una ___ con mio fratello. ||  || Yesterday I had an argument with my brother. || lite/discussione/litigata || argomento|ragione|parola || An argument in the sense of a quarrel is a lite, a litigata or a discussione. Argomento means "topic".
ff || e || Mio fratello lavora ___ a Torino. ||  || My brother is currently working in Turin. || attualmente/al momento || in realtà|davvero|veramente || Attualmente means "at present", not "actually". For "actually" use in realtà.
ff || e || Sembra giovane, ma ___ ha cinquant'anni. ||  || She looks young, but actually she is fifty. || in realtà/veramente || attualmente|al momento|eventualmente || "Actually" is in realtà (or veramente). Attualmente means "at present".
ff || e || Ho ___ trovato le chiavi. ||  || I have finally found the keys. || finalmente || eventualmente|attualmente|subito || "Finally", in the sense "at last", is finalmente. Eventualmente means "possibly" or "if necessary".
ff || e || Mia sorella è sempre ___: ascolta tutti e capisce i problemi degli altri. ||  || My sister is always sympathetic: she listens to everyone and understands other people's problems. || comprensiva || simpatica|antipatica|educata || "Sympathetic" in the sense of understanding is comprensivo. Simpatico means "nice, likeable".
ff || c || Marco è molto ___: ha tanti amici e fa ridere tutti. ||  || Marco is very nice: he has many friends and makes everyone laugh. || simpatico || comprensivo|antipatico|sensibile || Simpatico means "nice, likeable, good company".
ff || e || È una persona molto ___: piange per tutto. ||  || He is a very sensitive person: he cries about everything. || sensibile || sensata|ragionevole|simpatica || Sensibile means "sensitive". "Sensible" is ragionevole or sensato.
ff || e || Comprare una casa adesso non è una scelta molto ___. ||  || Buying a house now is not a very sensible choice. || ragionevole/sensata || sensibile|sensuale|simpatica || "Sensible" is ragionevole or sensato. Sensibile means "sensitive".
ff || e || Mio zio lavora in una ___ di automobili. ||  || My uncle works in a car factory. || fabbrica || stoffa|tessuto|fibra || Fabbrica means "factory". "Fabric" is stoffa or tessuto.
ff || e || Questa ___ è molto morbida. ||  || This fabric is very soft. || stoffa || fabbrica|fattoria|camera || "Fabric, cloth" is stoffa (or tessuto, which is masculine). A fabbrica is a factory.
ff || e || Il bambino è molto ___: dice sempre grazie e per favore. ||  || The boy is very polite: he always says thank you and please. || educato/gentile/cortese || istruito|colto|simpatico || Educato means "polite", not "educated". "Educated" is istruito or colto.
ff || e || Leggo una ___ di moda. ||  || I am reading a fashion magazine. || rivista || magazzino|libreria|biblioteca || A magazine is a rivista. A magazzino is a warehouse or store room.
ff || e || Il professore ___ troppo da noi. ||  || The teacher demands too much of us. || pretende || finge|prende|pretendo || Pretendere means "to demand, to expect". "To pretend" is fingere.
ff || e || Lui ___ di dormire, ma in realtà è sveglio. ||  || He pretends to be asleep, but he is actually awake. || finge || pretende|prende|finisce || "To pretend" in the sense of making believe is fingere. Pretendere means "to demand".
ad || c || Ho ___ mangiato, grazie. ||  || I have already eaten, thank you. || già || ancora|mai|più || Già means "already".
ad || c || Non ho ___ mangiato. ||  || I have not eaten yet. || ancora || già|sempre|spesso || In a negative sentence, ancora means "yet".
ad || c || Abito ___ a Roma. ||  || I still live in Rome. || ancora || già|mai|subito || Ancora also means "still".
ad || c || Prendo il tè ___ del caffè. ||  || I will have tea instead of coffee. || invece || ma|oppure|anche || Invece di means "instead of"; before the article, di combines with it: invece del caffè.
ad || c || Ho studiato molto, ___ non ho passato l'esame. ||  || I studied a lot, but I did not pass the exam. || però/ma || perciò|quindi|dunque || Però means "however, but". Perciò, quindi and dunque mean "therefore".
ad || c || Ho studiato molto, ___ ho passato l'esame. ||  || I studied a lot, so I passed the exam. || perciò/quindi/dunque || però|ma|invece || Perciò, quindi and dunque mean "therefore, so". Però means "however".
ad || c || Marco viene e ___ Luca. ||  || Marco is coming and Luca is coming too. || anche || neanche|nemmeno|mai || Anche means "also, too".
ad || c || Marco non viene e ___ Luca. ||  || Marco is not coming and neither is Luca. || neanche/nemmeno/neppure || anche|mai|più || After a negative, "neither" or "not even" is neanche (nemmeno, neppure).
ad || c || Ho letto molto ___ le vacanze. ||  || I read a lot during the holidays. || durante || mentre|quando|se || Durante is followed by a noun. Mentre is followed by a verb.
ad || c || Ho letto ___ viaggiavo in treno. ||  || I read while I was travelling by train. || mentre || durante|dopo|prima || Mentre introduces a clause with a verb. Durante is followed by a noun.
ad || c || Telefonami ___ uscire. ||  || Phone me before going out. || prima di || prima che|dopo|prima || Prima di + infinitive is used when the subject is the same. Prima che + subjunctive is used when it changes.
ad || e || Telefonami prima ___ Luca esca. ||  || Phone me before Luca goes out. || che || di|a|da || Prima che + subjunctive is used when the subject changes.
ad || c || Ho ___ amici a Roma. ||  || I have many friends in Rome. || molti/tanti || molto|molta|molte || As an adjective, molto agrees with the noun: molti amici.
ad || c || Sono ___ stanco. ||  || I am very tired. || molto/tanto || molti|molta|molte || Before an adjective, molto is an adverb and does not change.
ad || c || Questo vino è ___. ||  || This wine is good. || buono || bene|buon|buona || Buono is the adjective ("good"). Bene is the adverb.
ad || c || Parli ___ italiano. ||  || You speak Italian well. || bene || buono|buon|buoni || Bene is the adverb ("well"). It describes how you speak.
ad || c || Sto ___. ||  || I feel ill. || male || cattivo|cattiva|cattivi || Male is the adverb ("badly, ill"). Cattivo is the adjective ("bad").
ad || c || Non so ___ arriva Luca. ||  || I do not know when Luca is arriving. || quando || quanto|dove|cosa || Quando means "when". Quanto means "how much".
ad || c || Una ___ ho visto un film italiano. ||  || Once I saw an Italian film. || volta || tempo|ora|anno || Una volta means "once, one time". Tempo means "time" in general.
ad || c || Quante ___ sei stato in Italia? ||  || How many times have you been to Italy? || volte || tempi|ore|anni || Volta means "occasion, time". Tempo is time in general.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
// meaning: [Italian, English, three wrong English, explanation]
const MEAN = [
  ['parenti', 'relatives', ['parents', 'neighbours', 'guests'], 'Parenti are relatives. The word for parents is genitori.'],
  ['estate', 'summer', ['estate (land and property)', 'autumn', 'holiday'], 'Estate (feminine) means "summer", from Latin aestas. It has nothing to do with the English "estate".'],
  ['bravo', 'good at something, clever', ['brave', 'rude', 'famous'], 'Bravo means "good at something, clever, well behaved". "Brave" is coraggioso.'],
  ['noioso', 'boring', ['noisy', 'nosy', 'noble'], 'Noioso means "boring" or "tiresome". "Noisy" is rumoroso.'],
  ['libreria', 'bookshop', ['library', 'stationer’s', 'newsagent’s'], 'Libreria is a bookshop. A library is a biblioteca.'],
  ['biblioteca', 'library', ['bookshop', 'school', 'archive'], 'Biblioteca is a library. A bookshop is a libreria.'],
  ['argomento', 'topic, subject', ['argument', 'dispute', 'reason'], 'Argomento means "topic" or "subject". An argument in the sense of a quarrel is a lite or discussione.'],
  ['attualmente', 'at present', ['actually', 'eventually', 'suddenly'], 'Attualmente means "at present". "Actually" is in realtà.'],
  ['eventualmente', 'possibly, if necessary', ['eventually', 'certainly', 'suddenly'], 'Eventualmente means "possibly" or "if necessary". "Eventually" is alla fine.'],
  ['simpatico', 'nice, likeable', ['sympathetic', 'sad', 'pitiful'], 'Simpatico means "nice, likeable". "Sympathetic" in the sense of understanding is comprensivo.'],
  ['sensibile', 'sensitive', ['sensible', 'sensual', 'senseless'], 'Sensibile means "sensitive". "Sensible" is ragionevole or sensato.'],
  ['fabbrica', 'factory', ['fabric', 'workshop', 'farm'], 'Fabbrica means "factory". "Fabric" is stoffa or tessuto.'],
  ['educato', 'polite', ['educated', 'educational', 'well fed'], 'Educato means "polite". "Educated" is istruito or colto.'],
  ['rivista', 'magazine', ['review (a critique)', 'newspaper', 'revision'], 'Rivista means "magazine". A newspaper is a giornale.'],
  ['magazzino', 'warehouse, store room', ['magazine', 'shop', 'library'], 'Magazzino means "warehouse" or "store room". A magazine is a rivista.'],
  ['pretendere', 'to demand, to expect', ['to pretend', 'to prevent', 'to forgive'], 'Pretendere means "to demand" or "to expect". "To pretend" is fingere.'],
  ['lettura', 'reading', ['lecture', 'letter', 'lesson'], 'Lettura means "reading". A lecture is a conferenza or lezione.'],
  ['romanzo', 'novel', ['romance', 'Roman', 'poem'], 'Romanzo means "novel". It is not the English "romance".']
];
const extra = MEAN.map((m, i) => ({ id: 'w' + i, type: 'id', lvl: i < 10 ? 'c' : 'e', prompt: 'What does “' + m[0] + '” mean?', answers: [m[1]], choices: [m[1]].concat(m[2]), explain: m[3], say: m[0] }));
QE.sbank({ understand: [
 [
  "Which sentence means \"I know Marco\" (I am acquainted with him)?",
  "Conosco Marco",
  [
   "So Marco",
   "Sto Marco",
   "Sono Marco"
  ],
  "Conoscere is for being acquainted with a person, a place or a thing. Sapere is for facts and skills: so che Marco è malato."
 ],
 [
  "What does \"ho conosciuto Anna\" mean?",
  "I met Anna",
  [
   "I knew Anna well",
   "I found out about Anna",
   "I know Anna"
  ],
  "In the passato prossimo, conoscere means \"met for the first time\" and sapere means \"found out\": ho saputo che è partita."
 ],
 [
  "Which verb is used to form the progressive, as in \"I am reading\"?",
  "stare: sto leggendo",
  [
   "essere: sono leggendo",
   "avere: ho leggendo",
   "fare: faccio leggendo"
  ],
  "The progressive is formed with stare and the gerund: sto leggendo, stavo mangiando. Stare is also used for health (come stai?) and for stare per + infinitive (about to)."
 ],
 [
  "What does the false friend parenti mean?",
  "Relatives",
  [
   "Parents",
   "Friends",
   "Neighbours"
  ],
  "Parenti are relatives. The word for parents is genitori."
 ],
 [
  "Which Italian word means \"actually\" (in fact)?",
  "in realtà",
  [
   "attualmente",
   "eventualmente",
   "finalmente"
  ],
  "Attualmente means \"at present\", eventualmente means \"possibly\", and finalmente means \"at last\"."
 ],
 [
  "Which is correct for \"while I was sleeping\"?",
  "Mentre dormivo",
  [
   "Durante dormivo",
   "Durante che dormivo",
   "Mentre il sonno"
  ],
  "Durante is used with a noun (durante la lezione) and mentre with a verb (mentre dormivo)."
 ]
], lines: RAW, extra, groups: [['cs', 'Conoscere or sapere'], ['se', 'Stare or essere'], ['ff', 'False friends'], ['ad', 'Small words']] });
QE.models(document.getElementById('models'), [
 [
  "{Conosco} Marco da molti anni.",
  "I have known Marco for many years.",
  "Conoscere means to be acquainted with a person."
 ],
 [
  "{So} che Luca è malato.",
  "I know that Luca is ill.",
  "Sapere means to know a fact."
 ],
 [
  "Mia sorella {sa} nuotare molto bene.",
  "My sister can swim very well.",
  "Sapere before an infinitive means \"know how to\"."
 ],
 [
  "Ieri {ho conosciuto} la tua amica.",
  "Yesterday I met your friend.",
  "In the passato prossimo, conoscere means \"met for the first time\"."
 ],
 [
  "Come {stai}? {Sto} bene, grazie.",
  "How are you? I am well, thank you.",
  "Stare is used for health and wellbeing."
 ],
 [
  "{Sto leggendo} un libro interessante.",
  "I am reading an interesting book.",
  "Stare + the gerund forms the progressive."
 ],
 [
  "Mio padre {è} medico, ma oggi {sta} a casa.",
  "My father is a doctor, but today he is staying at home.",
  "Essere gives a profession, and stare means \"to stay\"."
 ],
 [
  "{Durante} la cena parliamo molto, ma {mentre} cuciniamo ascoltiamo la radio.",
  "During dinner we talk a lot, but while we cook we listen to the radio.",
  "Durante goes with a noun, and mentre goes with a verb."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: do you know Anna?",
 "intro": "A conversation about knowing and being.",
 "lines": [
  [
   "Marco",
   "{Conosci} Anna?",
   "Do you know Anna?"
  ],
  [
   "Giulia",
   "No, non la {conosco}, ma {so} che è la sorella di Luca.",
   "No, I do not know her, but I know that she is Luca's sister."
  ],
  [
   "Marco",
   "{Sai} dove abita?",
   "Do you know where she lives?"
  ],
  [
   "Giulia",
   "No. Ieri {ho conosciuto} sua madre: {sta} molto bene.",
   "No. Yesterday I met her mother: she is very well."
  ],
  [
   "Marco",
   "Anna {è} [medico|doctor] e {sta per} [partire|leave].",
   "Anna is a doctor and is about to leave."
  ],
  [
   "Giulia",
   "{Ho saputo} che {sa} [nuotare|swim] molto bene.",
   "I found out that she can swim very well."
  ],
  [
   "Marco",
   "Io {sono} [stanco|tired] e {sto} a casa [stasera|this evening].",
   "I am tired and I am staying at home this evening."
  ]
 ],
 "questions": [
  [
   "Does Giulia know Anna?",
   "No",
   [
    "Yes, very well",
    "She is Anna's sister",
    "She met her yesterday"
   ],
   "Non la conosco."
  ],
  [
   "Who is Anna?",
   "Luca's sister",
   [
    "Giulia's mother",
    "Marco's teacher",
    "A neighbour"
   ],
   "So che è la sorella di Luca."
  ],
  [
   "Whom did Giulia meet yesterday?",
   "Anna's mother",
   [
    "Anna",
    "Luca",
    "A doctor"
   ],
   "Ieri ho conosciuto sua madre. Ho conosciuto means \"I met\"."
  ],
  [
   "What is Anna's job?",
   "She is a doctor",
   [
    "She is a teacher",
    "She is a swimmer",
    "She is a student"
   ],
   "Anna è medico."
  ],
  [
   "What did Giulia find out about Anna?",
   "That she swims very well",
   [
    "That she is leaving",
    "That she is ill",
    "That she lives nearby"
   ],
   "Ho saputo che sa nuotare molto bene. Ho saputo means \"I found out\"."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Do you (tu) know Marco?",
  [
   "Conosci Marco"
  ],
  "Conoscere: to be acquainted with a person."
 ],
 [
  "I know that she lives in Rome.",
  [
   "So che abita a Roma",
   "So che lei abita a Roma",
   "So che vive a Roma",
   "So che lei vive a Roma"
  ],
  "Sapere: to know a fact."
 ],
 [
  "Do you (tu) know how to swim?",
  [
   "Sai nuotare"
  ],
  "Sapere + infinitive means \"to know how to\"."
 ],
 [
  "Yesterday I met his sister.",
  [
   "Ieri ho conosciuto sua sorella"
  ],
  "In the passato prossimo, conoscere means \"to meet\"."
 ],
 [
  "How are you (tu)? I am well.",
  [
   "Come stai? Sto bene"
  ],
  "Health takes stare."
 ],
 [
  "My father is a doctor and he is about to leave.",
  [
   "Mio padre è medico e sta per partire",
   "Mio padre è un medico e sta per partire"
  ],
  "Profession takes essere. Stare per means \"about to\"."
 ]
]);
QE.ready();
  }
};
