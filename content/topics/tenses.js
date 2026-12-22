/* Uses of the tenses. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['tenses'] = {
  title: 'Uses of the tenses',
  desc: `Passato prossimo or imperfetto, da, per and fa, the future after quando, and stare + gerund.`,
  latin: `<strong>Latin comparison.</strong> The contrast between the imperfect and the perfect is the same as in Latin: the Latin imperfect (<i>ibam, vivebat</i>) is habitual or background, and the perfect names the event. Italian <i lang="it">andavo</i> and <i lang="it">viveva</i> continue the Latin imperfect. For ongoing action, Latin also uses the present with <i>iam diu</i> (<i>iam diu studeo</i>, "I have been studying for a long time"), just like Italian <i lang="it">studio da molto tempo</i>. The Italian gerund comes from the Latin gerund in the ablative (<i>legendo</i> gives <i lang="it">leggendo</i>).`,
  sections: [
    { h: `Passato prossimo or imperfetto?`, html: `
<ul>
<li><strong>Imperfetto</strong>: habits and repeated actions (<i lang="it">ogni giorno, di solito, spesso, da piccolo</i>); description and states in the past (age, weather, time, feelings); an action in progress in the background (<i lang="it">mentre</i>).</li>
<li><strong>Passato prossimo</strong>: a single completed event (<i lang="it">ieri, una volta, improvvisamente</i>); a sequence of events; an action with a stated end (<i lang="it">per tre settimane</i>); the event that interrupts a background action.</li>
<li>A story usually has both: <i lang="it">Pioveva e io camminavo quando ho visto Marco.</i> The first two verbs set the scene; the last one is the event.</li>
<li>Some verbs change their meaning: <i lang="it">conoscevo</i> is "I knew" but <i lang="it">ho conosciuto</i> is "I met"; <i lang="it">sapevo</i> is "I knew" but <i lang="it">ho saputo</i> is "I found out".</li>
</ul>` },
    { h: `Da, per and fa`, html: `
<ul>
<li><i lang="it">Da</i> + a period, with the <strong>present</strong>, is something that began in the past and is still going on: <i lang="it">studio italiano da due anni</i> (I have been studying Italian for two years). The English perfect becomes an Italian present.</li>
<li>With the <strong>imperfetto</strong>, <i lang="it">da</i> gives the same idea in the past: <i lang="it">aspettavo da un'ora quando è arrivato</i> (I had been waiting for an hour when he arrived).</li>
<li><i lang="it">Per</i> + a period is a finished span: <i lang="it">ho studiato per due anni</i>.</li>
<li><i lang="it">Fa</i> follows the period and means "ago": <i lang="it">tre anni fa</i>.</li>
</ul>` },
    { h: `The future`, html: `
<ul>
<li>After <i lang="it">quando</i> and <i lang="it">appena</i>, Italian uses the future where English uses the present, when the main verb is in the future: <i lang="it">quando arriverò, ti telefonerò</i>. In casual speech the present is sometimes heard (<i lang="it">quando arrivo, ti telefono</i>), but it is informal, so use the future in writing. After <i lang="it">dopo che</i> with a future meaning, the future perfect is used: <i lang="it">dopo che avrò mangiato, uscirò</i>.</li>
<li>The future can express a guess about the present: <i lang="it">sarà a casa</i> (he will be at home, he is probably at home); <i lang="it">avrà trent'anni</i> (he must be about thirty).</li>
</ul>` },
    { h: `Stare + gerund, and stare per`, html: `
<ul>
<li><i lang="it">Sto leggendo</i> means "I am (in the middle of) reading". The gerund ends in <i lang="it">-ando</i> for <i lang="it">-are</i> verbs and <i lang="it">-endo</i> for <i lang="it">-ere</i> and <i lang="it">-ire</i> verbs (<i lang="it">parlando, leggendo, dormendo</i>).</li>
<li>Irregular stems: <i lang="it">fare, facendo; dire, dicendo; bere, bevendo</i>. Also <i lang="it">dare, dando; stare, stando</i>.</li>
<li><i lang="it">Stare per</i> + infinitive is "to be about to": <i lang="it">il film sta per cominciare</i>.</li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
pi || c || Quando ero piccola, mia nonna ___ una torta ogni sabato. || (fare) || When I was little, my grandmother made a cake every Saturday. || faceva || ha fatto|facevano|facesse || Ogni sabato describes a habit in the past, so the imperfetto is used.
pi || c || Ieri sera noi ___ una pizza buonissima. || (mangiare) || Yesterday evening we ate a very good pizza. || abbiamo mangiato || mangiavamo|ho mangiato|mangiamo || Ieri sera points to one completed event, so the passato prossimo is used. Mangiare takes avere.
pi || c || Mentre io ___ la televisione, il telefono ha squillato. || (guardare) || While I was watching television, the phone rang. || guardavo || ho guardato|guardo|guardavano || Mentre introduces an action in progress, which the imperfetto describes. The interruption (ha squillato) is the passato prossimo.
pi || c || Ieri io ___ una lettera a mia zia. || (scrivere) || Yesterday I wrote a letter to my aunt. || ho scritto || scrivevo|scrivo|ho scrivuto || Ieri and a single completed action call for the passato prossimo. The participle of scrivere is irregular: scritto.
pi || c || Quando abitavo a Roma, io ___ l'autobus ogni giorno. || (prendere) || When I lived in Rome, I took the bus every day. || prendevo || ho preso|prendo|prendevi || Ogni giorno describes a repeated action in the past, so the imperfetto is used.
pi || c || Quando sono uscito, ___ molto freddo e pioveva. || (fare) || When I went out, it was very cold and it was raining. || faceva || ha fatto|fa|facevano || Weather in the past is background description, so the imperfetto is used, like pioveva.
pi || c || Quando mio padre è nato, mio nonno ___ trent'anni. || (avere) || When my father was born, my grandfather was thirty. || aveva || ha avuto|ha|avevano || Age is a state, and a state in the past takes the imperfetto.
pi || c || Ieri sera io ___ a casa alle otto. || (arrivare) || Yesterday evening I got home at eight. || sono arrivato/sono arrivata || arrivavo|arrivo|ho arrivato || A single event yesterday takes the passato prossimo. Arrivare takes essere, so the participle agrees with the subject.
pi || c || Improvvisamente noi ___ un rumore fortissimo. || (sentire) || Suddenly we heard a very loud noise. || abbiamo sentito || sentivamo|sentiamo|hanno sentito || Improvvisamente marks a sudden, completed event: passato prossimo.
pi || c || L'anno scorso noi ___ a Firenze per tre settimane. || (stare) || Last year we stayed in Florence for three weeks. || siamo stati/siamo state || stavamo|sono stato|siamo|saremo || A period with a clear end (per tre settimane) is a completed action, so the passato prossimo is used. Stare takes essere.
pi || c || Mentre mia madre ___ la cena, è arrivato mio zio. || (preparare) || While my mother was preparing dinner, my uncle arrived. || preparava || ha preparato|prepara|preparavano || The preparing is the background action in progress. The arrival (è arrivato) interrupts it and is the passato prossimo.
pi || c || Ieri la mia squadra ___ la partita. || (vincere) || Yesterday my team won the match. || ha vinto || vinceva|vince|vincerà || A single completed event yesterday takes the passato prossimo. The participle of vincere is irregular: vinto.
pi || c || Ieri pomeriggio io ___ con Luca per due ore. || (parlare) || Yesterday afternoon I talked to Luca for two hours. || ho parlato || parlavo|parlo|parlavamo || A single occasion with a stated duration takes the passato prossimo.
pi || c || Quando eravamo ragazzi, noi ___ a calcio ogni domenica. || (giocare) || When we were boys, we played football every Sunday. || giocavamo || abbiamo giocato|giochiamo|giocavano || Ogni domenica describes a repeated action in the past: imperfetto.
pi || c || Alle sette ___ ancora; non ho sentito il telefono. || (io, dormire) || At seven I was still asleep; I did not hear the phone. || dormivo || ho dormito|dormo|dormivano || Ancora and a state in progress at a moment in the past call for the imperfetto.
pi || c || Ieri Maria ___ al supermercato e ha comprato il pane. || (andare) || Yesterday Maria went to the supermarket and bought bread. || è andata || andava|va|è andato || A completed action in a sequence takes the passato prossimo. Andare takes essere, and the participle agrees with Maria: andata.
pi || e || Ieri sera io ___ la sorella di Marco, che è molto simpatica. || (conoscere) || Yesterday evening I met Marco's sister, who is very nice. || ho conosciuto || conoscevo|conosco|conoscevi || In the passato prossimo, conoscere means "met, got to know" (an event). In the imperfetto it means "knew".
pi || e || Quando ci siamo incontrati a Milano, io ___ già Luca da molti anni. || (conoscere) || When we met in Milan, I had known Luca for many years already. || conoscevo || ho conosciuto|conosco|conoscerò || In the imperfetto, conoscere means "knew", a state, and da molti anni extends it back from the past moment.
pi || e || Ieri sera io ___ finalmente la verità. || (sapere) || Yesterday evening I finally found out the truth. || ho saputo || sapevo|so|sapevi || In the passato prossimo, sapere means "found out" (an event). In the imperfetto it means "knew".
da || c || Studio italiano ___ due anni. ||  || I have been studying Italian for two years. || da || per|fa|in || For something that began in the past and is still going on, Italian uses the present tense with da. The English "have been studying" is a present tense in Italian.
da || c || Abito a Londra ___ cinque anni. ||  || I have lived in London for five years. || da || per|fa|in || The action continues now, so the present tense is used with da.
da || c || Ho studiato italiano ___ due anni, ma poi ho smesso. ||  || I studied Italian for two years, but then I stopped. || per || da|fa|dopo || The period is finished, so the passato prossimo is used with per, not da.
da || c || Ho conosciuto Marco tre anni ___. ||  || I met Marco three years ago. || fa || da|per|dopo || Fa follows the period of time and means "ago".
da || c || Ci siamo sposati dieci anni ___. ||  || We got married ten years ago. || fa || da|per|dopo || Fa follows the period of time and means "ago".
da || c || Sono alla fermata e ___ l'autobus da venti minuti. || (io, aspettare) || I am at the stop and I have been waiting for the bus for twenty minutes. || aspetto || ho aspettato|aspettavo|aspetterò || The waiting began in the past and is still going on, so Italian uses the present with da.
da || e || Quando Luca è arrivato, io ___ già da un'ora. || (aspettare) || When Luca arrived, I had already been waiting for an hour. || aspettavo || aspetto|ho aspettato|aspetterò || With da, the imperfetto shows that the action had been going on up to a moment in the past.
da || c || ___ da tre giorni, quindi non possiamo uscire. || (piovere) || It has been raining for three days, so we cannot go out. || piove || ha piovuto|pioveva|pioverà || The rain began in the past and is still going on, so Italian uses the present with da.
fut || c || Quando ___ a casa, ti telefonerò. || (io, arrivare) || When I get home, I will phone you. || arriverò/arrivo || sono arrivato|arrivavo|arrivassi|arriveranno || After quando, Italian puts the verb in the future when the main verb is future, where English uses the present. The present (arrivo) is also heard in speech.
fut || c || Appena ___ la risposta, ti scriverò. || (io, avere) || As soon as I have the answer, I will write to you. || avrò/ho || avevo|avessi|abbia|avranno || After appena, Italian puts the verb in the future when the main verb is future. The present (ho) is also heard in speech.
fut || c || Quando ___ grande, farò il medico. || (io, essere) || When I am grown up, I will be a doctor. || sarò/sono || ero|sarei|sia|siamo || After quando, Italian uses the future where English uses the present. Sarò is the standard form, but the present (sono) is also heard.
prog || c || Che cosa stai ___? || (fare) || What are you doing? || facendo || fatto|fando|fanto|faciendo || The gerund of fare is facendo, using the old stem fac- (Latin facere) with -endo.
prog || c || Sto ___ un libro molto interessante. || (leggere) || I am reading a very interesting book. || leggendo || letto|leggando|leggiendo|leggo || The gerund of an -ere verb ends in -endo.
prog || c || Mio fratello sta ___ e non vuole essere disturbato. || (dormire) || My brother is sleeping and does not want to be disturbed. || dormendo || dormito|dormando|dormiendo|dorme || The gerund of an -ire verb also ends in -endo.
prog || c || Che cosa stavate ___ quando sono entrato? || (voi, dire) || What were you saying when I came in? || dicendo || detto|dicando|diciendo|dendo || Dire has the irregular gerund dicendo, built on the stem dic-.
prog || c || I ragazzi stanno ___ la lezione. || (ascoltare) || The boys and girls are listening to the lesson. || ascoltando || ascoltato|ascoltendo|ascolto|ascoltano || The gerund of an -are verb ends in -ando.
prog || c || Stiamo ___ un caffè al bar. || (bere) || We are drinking a coffee at the bar. || bevendo || bevuto|bevando|beviendo|bendo || Bere uses the longer stem bev-, so the gerund is bevendo.
prog || c || Sto ___ una mail al direttore. || (scrivere) || I am writing an email to the head. || scrivendo || scritto|scrivando|scriviendo|scrivo || The gerund of an -ere verb ends in -endo. There is no irregularity in the gerund of scrivere, unlike its participle.
prog || c || Maria sta ___ in autobus. || (venire) || Maria is coming by bus. || venendo || venuto|veniendo|vendendo|vengo || The gerund of an -ire verb ends in -endo.
prog || c || Siamo in cucina e stiamo ___ la colazione. || (prendere) || We are in the kitchen and we are having breakfast. || prendendo || preso|prendando|prendiendo|prendo || The gerund of an -ere verb ends in -endo.
prog || c || Il film ___ cominciare. || (stare per) || The film is about to begin. || sta per || sta|va per|è per|sta di || Stare per + infinitive means "to be about to".
prog || c || Il treno ___ partire: corri! || (stare per) || The train is about to leave: run! || sta per || sta|è per|va per|sta di || Stare per + infinitive means "to be about to".
fut || c || Appena ___ a Roma, vi manderemo un messaggio. || (noi, arrivare) || As soon as we arrive in Rome, we will send you a message. || arriveremo/arriviamo || arrivavamo|arrivassimo|arriverete || After appena, Italian puts the verb in the future when the main verb is future. The present (arriviamo) is also heard in speech.
fut || c || Quando ___ più tempo, leggerò di più. || (io, avere) || When I have more time, I will read more. || avrò/ho || avevo|avessi|avrei || After quando, Italian uses the future where English uses the present. The present (ho) is also heard in speech.
fut || c || Quando Anna ___ in Italia, visiterà Firenze. || (essere) || When Anna is in Italy, she will visit Florence. || sarà/è || era|fosse|saranno || Both actions are in the future, so both verbs are in the future. The present (è) is also heard in speech.
fut || c || Non so che ore sono: ___ le otto. || (essere, a guess) || I do not know what time it is: it must be about eight. || saranno || sarà|erano|fossero || The future can express a guess about the present. Le otto is plural, so the verb is saranno.
fut || c || Marco non risponde: ___ in riunione. || (essere, a guess) || Marco is not answering: he must be in a meeting. || sarà || saranno|era|fosse || The future can express a guess about the present: sarà in riunione, he is probably in a meeting.
fut || c || Suo nonno ___ ottant'anni. || (avere, a guess) || His grandfather must be about eighty. || avrà || avranno|avesse|avrò || The future can express a guess about the present. Age takes avere.
fut || e || Dopo che ___, uscirò. || (io, mangiare) || After I have eaten, I will go out. || avrò mangiato/ho mangiato || mangiavo|avessi mangiato|avrei mangiato || The eating is finished before the going out, so dopo che takes the future perfect, avrò + participle. Ho mangiato is also heard in speech. When the subject is the same, dopo aver mangiato is the more usual way to say it.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
QE.sbank({ understand: [
 [
  "Which tense is used for a habit in the past, as in \"di solito andavo a scuola a piedi\"?",
  "The imperfetto",
  [
   "The passato prossimo",
   "The futuro semplice",
   "The condizionale"
  ],
  "The imperfetto is used for habits and repeated actions (ogni giorno, di solito, spesso, da piccolo), for description, and for background actions."
 ],
 [
  "In \"Pioveva e io camminavo quando ho visto Marco\", which verb is the event that interrupts?",
  "ho visto",
  [
   "pioveva",
   "camminavo",
   "None: all three are events"
  ],
  "The first two verbs set the scene, and the last one is the event. The passato prossimo is used for a single completed event."
 ],
 [
  "How does \"sapevo\" differ from \"ho saputo\"?",
  "Sapevo means I knew, and ho saputo means I found out",
  [
   "Sapevo means I found out, and ho saputo means I knew",
   "They mean the same",
   "Sapevo means I could, and ho saputo means I was able"
  ],
  "Some verbs change their meaning: conoscevo is \"I knew\" but ho conosciuto is \"I met\"; sapevo is \"I knew\" but ho saputo is \"I found out\"."
 ],
 [
  "How do you say \"I have been studying Italian for two years\"?",
  "Studio italiano da due anni",
  [
   "Ho studiato italiano da due anni",
   "Studio italiano per due anni",
   "Ho studiato italiano due anni fa"
  ],
  "Da + a period, with the present, is something that began in the past and is still going on. Per due anni is a finished span, and fa means \"ago\"."
 ],
 [
  "Which means \"three years ago\"?",
  "tre anni fa",
  [
   "per tre anni",
   "da tre anni",
   "dopo tre anni"
  ],
  "Fa follows the period and means \"ago\": tre anni fa. Per and da give a finished span and an ongoing one."
 ],
 [
  "Which is the standard way to say \"When I arrive, I will phone you\"?",
  "Quando arriverò, ti telefonerò",
  [
   "Quando arrivo, ti telefonerò",
   "Quando arriverei, ti telefonerò",
   "Quando arrivassi, ti telefonerò"
  ],
  "After quando and appena, Italian uses the future where English uses the present, when the main verb is in the future. The present is common in casual speech, but it is informal."
 ],
 [
  "What does \"il film sta per cominciare\" mean?",
  "The film is about to begin",
  [
   "The film is beginning right now",
   "The film began a while ago",
   "The film cannot begin"
  ],
  "Stare per + infinitive means \"to be about to\". Sto leggendo (stare + gerund) means \"I am in the middle of reading\"."
 ]
], lines: RAW, groups: [['pi', 'Prossimo or imperfetto'], ['da', 'Da, per, fa'], ['fut', 'Future'], ['prog', 'Gerund']] });
QE.models(document.getElementById('models'), [
 [
  "Da piccolo {giocavo} sempre in giardino.",
  "As a child I always played in the garden.",
  "Imperfetto: a habit in the past."
 ],
 [
  "Ieri {ho visto} Marco in centro.",
  "Yesterday I saw Marco in town.",
  "Passato prossimo: a single completed event."
 ],
 [
  "{Pioveva} quando {sono uscito}.",
  "It was raining when I went out.",
  "The imperfetto sets the scene and the passato prossimo is the event."
 ],
 [
  "Studio italiano {da} due anni.",
  "I have been studying Italian for two years.",
  "Da + a period with the present: still going on."
 ],
 [
  "Ho abitato a Roma {per} tre anni.",
  "I lived in Rome for three years.",
  "Per + a period is a finished span."
 ],
 [
  "L'ho conosciuto tre anni {fa}.",
  "I met him three years ago.",
  "Fa follows the period. Ho conosciuto means \"I met\"."
 ],
 [
  "Quando {arriverò}, ti telefonerò.",
  "When I arrive, I will telephone you.",
  "After quando, the future is used if the main verb is future."
 ],
 [
  "{Sto leggendo} un libro, e il film {sta per} cominciare.",
  "I am reading a book, and the film is about to begin.",
  "Stare + gerund is \"in the middle of\"; stare per is \"about to\"."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: a summer in Sicily",
 "intro": "Past tenses, da and per, the future and the progressive in one short text.",
 "lines": [
  [
   "",
   "L'anno [scorso|last] {sono andata} in Sicilia con la mia famiglia.",
   "Last year I went to Sicily with my family."
  ],
  [
   "",
   "{Faceva} molto [caldo|hot] e {c'era} il [sole|sun] ogni giorno.",
   "It was very hot and there was sun every day."
  ],
  [
   "",
   "Ogni mattina {andavamo} al mare e {nuotavamo} fino a [mezzogiorno|noon].",
   "Every morning we went to the sea and swam until noon."
  ],
  [
   "",
   "Un giorno, mentre {camminavo} in spiaggia, {ho trovato} un [portafoglio|wallet].",
   "One day, while I was walking on the beach, I found a wallet."
  ],
  [
   "",
   "{Ho aspettato} il [proprietario|owner] per un'ora, e poi {l'ho portato} alla polizia.",
   "I waited for the owner for an hour, and then I took it to the police."
  ],
  [
   "",
   "Studio italiano {da} due anni: l'anno prossimo {andrò} in Sicilia di nuovo.",
   "I have been studying Italian for two years: next year I will go to Sicily again."
  ],
  [
   "",
   "{Sto preparando} [già|already] la [valigia|suitcase]!",
   "I am already packing my suitcase!"
  ]
 ],
 "questions": [
  [
   "Where did the speaker go last year?",
   "To Sicily",
   [
    "To Sardinia",
    "To Rome",
    "To Venice"
   ],
   "Sono andata in Sicilia con la mia famiglia."
  ],
  [
   "What was the weather like?",
   "Very hot and sunny",
   [
    "Cold and rainy",
    "Windy",
    "Foggy"
   ],
   "Faceva molto caldo e c'era il sole: the imperfetto describes the scene."
  ],
  [
   "What did the speaker find on the beach?",
   "A wallet",
   [
    "A phone",
    "A key",
    "A shell"
   ],
   "Ho trovato un portafoglio."
  ],
  [
   "What did the speaker do with it?",
   "Waited an hour for the owner, then took it to the police",
   [
    "Kept it",
    "Left it on the beach",
    "Gave it to a friend"
   ],
   "Ho aspettato il proprietario per un'ora, e poi l'ho portato alla polizia."
  ],
  [
   "For how long has the speaker studied Italian?",
   "Two years",
   [
    "One year",
    "Five years",
    "Two months"
   ],
   "Studio italiano da due anni: da + present means \"for\" with an action still going on."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Yesterday I saw Marco in town.",
  [
   "Ieri ho visto Marco in centro"
  ],
  "A single completed event: passato prossimo."
 ],
 [
  "When I was a boy I played football.",
  [
   "Da ragazzo giocavo a calcio",
   "Quando ero ragazzo giocavo a calcio"
  ],
  "A habit in the past: imperfetto."
 ],
 [
  "I have been studying Italian for two years.",
  [
   "Studio italiano da due anni",
   "Io studio italiano da due anni"
  ],
  "Da + a period, with the present."
 ],
 [
  "I lived in Rome for three years.",
  [
   "Ho abitato a Roma per tre anni",
   "Ho vissuto a Roma per tre anni"
  ],
  "Per + a finished period, with the passato prossimo."
 ],
 [
  "When I arrive, I will telephone you. (tu)",
  [
   "Quando arriverò, ti telefonerò",
   "Quando arriverò, ti chiamerò"
  ],
  "After quando, the future is used if the main verb is future."
 ],
 [
  "I am reading a book.",
  [
   "Sto leggendo un libro",
   "Io sto leggendo un libro"
  ],
  "Stare + gerund: in the middle of an action."
 ]
]);
QE.ready();
  }
};
