/* Subjunctive after opinion and desire. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['subjuse'] = {
  title: 'Subjunctive after opinion and desire',
  desc: `When Italian uses the congiuntivo, and when it keeps the indicative or the infinitive.`,
  latin: `<strong>Latin comparison.</strong> Latin also uses the subjunctive for purpose and wishing: <i>volo ut veniat</i> corresponds to <i lang="it">voglio che venga</i>, and <i>ut</i> + subjunctive for purpose corresponds to <i lang="it">affinché</i> or <i lang="it">perché</i> + subjunctive. The sequence of tenses is also similar: a present main verb takes the present subjunctive, a past one the imperfect. The difference is that Latin uses the accusative and infinitive after verbs of saying and thinking, where Italian uses a <i lang="it">che</i> clause: <i>dicit eum venire</i> but <i lang="it">dice che viene</i>.`,
  sections: [
    { h: `When the subjunctive is used`, html: `
<p>The subjunctive appears in a clause introduced by <i lang="it">che</i> when the main verb expresses something that is not stated as plain fact, and when the subject of the two verbs is different.</p>
<ul>
<li><strong>Opinion and belief</strong>: <i lang="it">penso che, credo che, ritengo che, immagino che, mi sembra che</i>.</li>
<li><strong>Doubt and possibility</strong>: <i lang="it">dubito che, non sono sicuro che, non credo che, è possibile che, è probabile che, può darsi che</i>.</li>
<li><strong>Desire and will</strong>: <i lang="it">voglio che, desidero che, preferisco che, ho bisogno che, bisogna che</i>.</li>
<li><strong>Emotion</strong>: <i lang="it">sono contento che, mi dispiace che, ho paura che, temo che</i>.</li>
<li><strong>Impersonal expressions of judgement</strong>: <i lang="it">è importante che, è necessario che, è meglio che, è giusto che</i>.</li>
<li><strong>Some conjunctions</strong>: <i lang="it">benché, sebbene, affinché, purché, a meno che, prima che, senza che</i>.</li>
</ul>` },
    { h: `When it is not used`, html: `
<ul>
<li>Verbs and phrases of knowing, saying and certainty take the <strong>indicative</strong>: <i lang="it">so che, vedo che, dico che, è vero che, è chiaro che, sono sicuro che</i> (<i lang="it">so che sei stanco</i>).</li>
<li>If the subject is the <strong>same</strong>, Italian uses <i lang="it">di</i> + infinitive (or the infinitive alone), not <i lang="it">che</i>: <i lang="it">penso di avere ragione</i>, but <i lang="it">penso che tu abbia ragione</i>; <i lang="it">voglio andare</i>, but <i lang="it">voglio che tu vada</i>.</li>
<li>In everyday speech many Italians use the indicative after <i lang="it">penso che</i> or <i lang="it">credo che</i>. These exercises follow the standard written form, which you will meet in print.</li>
</ul>` },
    { h: `Which tense?`, html: `
<ul>
<li>Present main verb: present subjunctive (<i lang="it">penso che sia, voglio che venga</i>).</li>
<li>Past main verb or conditional: imperfect subjunctive (<i lang="it">pensavo che fosse, volevo che venisse, vorrei che venisse, sarebbe meglio che restassi</i>).</li>
<li>An action that is already complete: past subjunctive, formed from <i lang="it">sia / abbia</i> + past participle (<i lang="it">penso che sia partito, credo che abbiano vinto</i>). Auxiliaries and agreement are as in the passato prossimo.</li>
<li>The forms themselves are on the page for the subjunctive. Note that the io, tu and lui / lei forms are the same, and the noi form is the same as the indicative.</li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
op || c || Penso che Marco ___ ragione. || (avere) || I think Marco is right. || abbia || ha|avrà|abbiamo || Penso che expresses an opinion, so the present subjunctive follows. Avere has the irregular subjunctive abbia.
op || c || Credo che voi ___ stanchi. || (essere) || I believe you are tired. || siate || siete|siamo|sono || Credo che takes the subjunctive. The voi form of essere is siate.
op || c || Non credo che Luca ___ a casa oggi. || (essere) || I do not think Luca is at home today. || sia || è|sarà|siamo || Non credo che expresses doubt, so the subjunctive follows. The lui form of essere is sia.
op || c || È importante che tu ___ la verità. || (dire) || It is important that you tell the truth. || dica || dici|dirai|dice || An impersonal expression of judgement (è importante che) takes the subjunctive. Dire builds it on dic-: dica.
op || c || Mi dispiace che tu non ___ venire. || (potere) || I am sorry that you cannot come. || possa || puoi|potrai|possiamo || Emotion (mi dispiace che) takes the subjunctive. Potere builds it on the io form posso: possa.
op || c || Sono contenta che voi ___ qui. || (essere) || I am pleased that you are here. || siate || siete|sarete|siano|siamo || Emotion (sono contenta che) takes the subjunctive. The voi form of essere is siate.
op || c || Ho paura che il treno ___ in ritardo. || (essere) || I am afraid the train is late. || sia || è|sarà|siano|stava || A feeling of fear (ho paura che) takes the subjunctive. The lui form of essere is sia.
op || c || Bisogna che lui ___ subito. || (partire) || He has to leave at once. || parta || parte|partirà|partono || Bisogna che takes the subjunctive. An -ire verb takes -a in the singular: parta.
op || c || Sembra che Anna ___ molto stanca. || (essere) || It seems that Anna is very tired. || sia || è|sarà|siamo || Sembra che takes the subjunctive. The lui / lei form of essere is sia.
op || c || Dubito che lei ___ la risposta. || (sapere) || I doubt that she knows the answer. || sappia || sa|saprà|sapete || Doubt (dubito che) takes the subjunctive. Sapere has the irregular subjunctive sappia.
op || c || È possibile che loro ___ in ritardo. || (arrivare) || It is possible that they will arrive late. || arrivino || arrivano|arriveranno|arriviamo || È possibile che takes the subjunctive. An -are verb takes -ino in the loro form.
op || c || Può darsi che Luisa ___ già a casa. || (essere) || It may be that Luisa is already at home. || sia || è|sarà|era|siamo || Può darsi che expresses possibility, so the subjunctive follows.
op || c || Pensi che io ___ ragione? || (avere) || Do you think I am right? || abbia || ho|avrò|abbiamo|hai || Pensare che takes the subjunctive, even in a question. Avere has the irregular subjunctive abbia.
op || c || Penso che tu ___ ragione. || (avere) || I think you are right. || abbia || hai|avrai|abbiate|ha || Penso che takes the subjunctive. In the present subjunctive the tu form is the same as io and lui: abbia.
op || e || Non sono sicuro che loro ___ onesti. || (essere) || I am not sure that they are honest. || siano || sono|saranno|siamo || Sono sicuro che takes the indicative, but when it is negated (non sono sicuro che) it expresses doubt, so the subjunctive is used.
ds || c || Voglio che tu ___ con me. || (venire) || I want you to come with me. || venga || vieni|verrai|vengano || Volere che takes the subjunctive when the subject changes. Venire builds it on vengo: venga.
ds || c || Voglio che mio fratello ___ più attento. || (essere) || I want my brother to be more careful. || sia || è|sarà|siamo || Volere che takes the subjunctive. The lui form of essere is sia.
ds || c || Preferisco che voi ___ a casa. || (restare) || I prefer you to stay at home. || restiate || restate|resterete|restino || Preferire che takes the subjunctive. The voi form of an -are verb ends in -iate.
ds || c || Desideriamo che i nostri ospiti ___ bene. || (stare) || We want our guests to feel well. || stiano || stanno|staranno|stiamo || Desiderare che takes the subjunctive. Stare has the irregular subjunctive stia, stiano.
ds || c || Mia madre vuole che io ___ di più. || (studiare) || My mother wants me to study more. || studi || studio|studierò|studiamo|studiate || Volere che takes the subjunctive. For an -are verb the io form is -i, the same as tu.
ds || c || Il professore vuole che i ragazzi ___ il compito domani. || (finire) || The teacher wants the boys and girls to finish the task tomorrow. || finiscano || finiscono|finiranno|finiamo || Volere che takes the subjunctive. An -isc- verb keeps -isc- in the loro form: finiscano.
ds || c || Preferiamo che tu non ___ da solo. || (uscire) || We prefer you not to go out alone. || esca || esci|uscirai|escano || Preferire che takes the subjunctive. Uscire builds it on esco: esca.
no || c || So che tu ___ stanco. || (essere) || I know you are tired. || sei || sia|fossi|saresti || Sapere che is a statement of fact, so the indicative is used.
no || c || Sono sicura che lui ___ ragione. || (avere) || I am sure he is right. || ha || abbia|avesse|avrebbe || Certainty (sono sicura che) takes the indicative.
no || c || È vero che il treno ___ in ritardo. || (essere) || It is true that the train is late. || è || sia|fosse|sarebbe || È vero che states a fact, so the indicative is used.
no || c || È certo che il museo ___ chiuso. || (essere) || It is certain that the museum is closed. || è || sia|fosse|sarebbe || È certo che expresses certainty, so the indicative is used.
no || c || È chiaro che tu ___ ragione. || (avere) || It is clear that you are right. || hai || abbia|avessi|avrebbe || È chiaro che states a fact, so the indicative is used.
no || c || Sappiamo che Marta ___ in Italia. || (vivere) || We know that Marta lives in Italy. || vive || viva|vivesse|vivrebbe || Sapere che takes the indicative.
no || c || Vedo che voi ___ molto. || (lavorare) || I see that you work a lot. || lavorate || lavoriate|lavorassero|lavoreranno || Vedere che reports a fact, so the indicative is used.
no || c || È ovvio che lei ___ nervosa. || (essere) || It is obvious that she is nervous. || è || sia|fosse|sarebbe || È ovvio che states a fact, so the indicative is used.
inf || c || Penso ___ avere ragione. ||  || I think I am right. || di || che|a|per || When the subject is the same, Italian uses di + infinitive instead of che + subjunctive.
inf || c || Voglio ___ tu venga alla festa. ||  || I want you to come to the party. || che || di|a|per || When the subject changes, Italian uses che + subjunctive.
inf || c || Credo ___ essere in ritardo. ||  || I think I am late. || di || che|a|per || The subject is the same, so Italian uses di + infinitive.
inf || c || Spero ___ vederti presto. ||  || I hope to see you soon. || di || che|a|per || The subject is the same, so Italian uses di + infinitive.
inf || c || Preferisco ___ tu resti qui. ||  || I prefer you to stay here. || che || di|a|per || The subject changes, so Italian uses che + subjunctive.
inf || c || Sono contento ___ vederti. ||  || I am pleased to see you. || di || che|a|per || The subject is the same, so Italian uses di + infinitive.
inf || c || Sono contento ___ tu sia qui. ||  || I am pleased that you are here. || che || di|a|per || The subject changes, so Italian uses che + subjunctive.
tm || c || Pensavo che Marco ___ ragione. || (avere) || I thought Marco was right. || avesse || abbia|ha|aveva || The main verb is in the past (pensavo), so the imperfect subjunctive follows: avesse.
tm || c || Volevo che tu ___ con me. || (venire) || I wanted you to come with me. || venissi || venga|vieni|venivi || Past main verb (volevo), so the imperfect subjunctive follows: venissi.
tm || e || Vorrei che voi ___ più spesso. || (venire) || I would like you to come more often. || veniste || veniate|venite|verrete || A conditional main verb (vorrei) takes the imperfect subjunctive: veniste.
tm || c || Mia madre voleva che io ___ medico. || (diventare) || My mother wanted me to become a doctor. || diventassi || diventi|diventavo|diventerò || Past main verb (voleva), so the imperfect subjunctive follows: diventassi.
tm || c || Era importante che loro ___ presto. || (arrivare) || It was important that they arrive early. || arrivassero || arrivino|arrivano|arrivavano || Past main verb (era), so the imperfect subjunctive follows: arrivassero.
tm || c || Credevo che tu ___ in Francia. || (essere) || I thought you were in France. || fossi || sia|sei|eri || Past main verb (credevo), so the imperfect subjunctive follows: fossi.
tm || e || Sarebbe meglio che tu ___ a casa. || (restare) || It would be better if you stayed at home. || restassi || resti|resterai|restavi || A conditional main verb (sarebbe meglio che) takes the imperfect subjunctive: restassi.
tm || e || Preferirei che Lei ___ domani. || (venire) || I would prefer you to come tomorrow. || venisse || venga|viene|verrà || A conditional main verb (preferirei) takes the imperfect subjunctive: venisse.
cj || e || Benché ___ stanco, Marco continua a lavorare. || (essere) || Although he is tired, Marco goes on working. || sia || è|era|sarà|siano || Benché always takes the subjunctive.
cj || e || Sebbene Anna ___ molto giovane, parla cinque lingue. || (essere) || Although Anna is very young, she speaks five languages. || sia || è|era|sarà|siano || Sebbene always takes the subjunctive.
cj || e || Ti presto il libro purché tu me lo ___ domani. || (restituire) || I will lend you the book as long as you give it back to me tomorrow. || restituisca || restituisci|restituirai|restituiscano || Purché always takes the subjunctive. Restituire is an -isc- verb: restituisca.
cj || e || Telefono a Marco prima che lui ___ di casa. || (uscire) || I will phone Marco before he leaves the house. || esca || esce|uscirà|escano || Prima che always takes the subjunctive. Uscire builds it on esco: esca.
cj || e || Ti spiego tutto affinché tu ___. || (capire) || I will explain everything to you so that you understand. || capisca || capisci|capirai|capiscano || Affinché (so that) always takes the subjunctive. Capire is an -isc- verb: capisca.
cj || e || Vengo domani, a meno che non ___. || (piovere) || I will come tomorrow, unless it rains. || piova || piove|pioverà|piovano || A meno che always takes the subjunctive.
cj || e || È uscito senza che io lo ___. || (sapere) || He went out without my knowing. || sapessi || sappia|so|sapevo || Senza che takes the subjunctive, and here the main verb is past, so it is the imperfect: sapessi.
pt || e || Penso che Marco ___ ieri. || (partire) || I think Marco left yesterday. || sia partito || è partito|partiva|partisse || A completed action after penso che takes the past subjunctive: sia + participle. Partire takes essere.
pt || e || Credo che loro ___ la partita. || (vincere) || I believe they have won the match. || abbiano vinto || hanno vinto|vincano|vinceranno || A completed action after credo che takes the past subjunctive: abbiano + participle. The participle of vincere is vinto.
pt || e || Mi dispiace che tu non ___ venire ieri. || (potere) || I am sorry that you could not come yesterday. || abbia potuto/sia potuto/sia potuta || hai potuto|possa|potrai || A completed action after mi dispiace che takes the past subjunctive: abbia + participle.
pt || e || Non credo che Anna ___ in tempo. || (arrivare) || I do not think Anna has arrived in time. || sia arrivata || è arrivata|sia arrivato|è arrivato || Non credo che takes the subjunctive. Arrivare takes essere, and the participle agrees with Anna: arrivata.
pt || e || Penso che voi ___ troppo. || (mangiare) || I think you have eaten too much. || abbiate mangiato || avete mangiato|mangiate|abbiano mangiato || A completed action after penso che takes the past subjunctive: abbiate + participle. The voi form of avere is abbiate.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
QE.sbank({ understand: [
 [
  "Which of these takes the subjunctive?",
  "credo che",
  [
   "so che",
   "vedo che",
   "dico che"
  ],
  "Verbs of opinion, doubt, wish and emotion take the subjunctive after che. Verbs of knowing, seeing and saying take the indicative: so che sei stanco."
 ],
 [
  "What does \"non sono sicuro che\" take, and why?",
  "The subjunctive, because it expresses doubt",
  [
   "The indicative, because sicuro expresses certainty",
   "The infinitive, because the subject is the same",
   "The conditional, because it is negative"
  ],
  "Sono sicuro che takes the indicative, but when negated it expresses doubt, so the subjunctive is used."
 ],
 [
  "Which is correct for \"I think I am right\", when the subject is the same?",
  "Penso di avere ragione",
  [
   "Penso che avere ragione",
   "Penso di abbia ragione",
   "Penso a avere ragione"
  ],
  "When the subject is the same, Italian uses di + infinitive, not che: penso di avere ragione, but penso che tu abbia ragione."
 ],
 [
  "Which tense follows a past main verb or a conditional, as in \"volevo che ...\"?",
  "The imperfect subjunctive: volevo che venisse",
  [
   "The present subjunctive: volevo che venga",
   "The past subjunctive: volevo che sia venuto",
   "The present indicative: volevo che viene"
  ],
  "Past main verb or conditional: imperfect subjunctive (pensavo che fosse, vorrei che venisse)."
 ],
 [
  "How is the past subjunctive formed?",
  "sia or abbia + the past participle: penso che sia partito",
  [
   "fosse or avesse + the past participle: penso che fosse partito",
   "The present subjunctive of stare + the gerund",
   "The future of essere or avere + the past participle"
  ],
  "The past subjunctive describes an action that is already complete: penso che sia partito, credo che abbiano vinto. The auxiliaries and the agreement are as in the passato prossimo."
 ],
 [
  "Which of these conjunctions is followed by the subjunctive?",
  "benché (although)",
  [
   "mentre (while)",
   "quando (when)",
   "e (and)"
  ],
  "Benché, sebbene, affinché, purché, a meno che, prima che and senza che take the subjunctive."
 ]
], lines: RAW, groups: [['op', 'Opinion and doubt'], ['ds', 'Desire'], ['no', 'Indicative'], ['inf', 'Che or di'], ['tm', 'Which tense'], ['cj', 'Conjunctions'], ['pt', 'Past subjunctive']] });
QE.models(document.getElementById('models'), [
 [
  "Penso che {tu abbia} ragione.",
  "I think that you are right.",
  "Opinion with a different subject: che + present subjunctive."
 ],
 [
  "Penso {di avere} ragione.",
  "I think that I am right.",
  "Same subject: di + infinitive, not che."
 ],
 [
  "Voglio che {tu venga} con noi.",
  "I want you to come with us.",
  "Desire with a different subject takes the subjunctive."
 ],
 [
  "So che {sei} stanco.",
  "I know that you are tired.",
  "Knowing takes the indicative."
 ],
 [
  "È importante che {tutti capiscano}.",
  "It is important that everyone understands.",
  "Impersonal judgement: è importante che + subjunctive."
 ],
 [
  "Vorrei che {venisse} anche Marco.",
  "I would like Marco to come too.",
  "Conditional main verb: imperfect subjunctive."
 ],
 [
  "Pensavo che {fosse} a casa.",
  "I thought that he was at home.",
  "Past main verb: imperfect subjunctive."
 ],
 [
  "Credo che {sia partito} ieri.",
  "I believe that he left yesterday.",
  "A completed action: past subjunctive, sia + participle."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: planning a party",
 "intro": "Two friends plan a party, using the subjunctive after verbs of opinion, fear, wish and doubt.",
 "lines": [
  [
   "Anna",
   "Penso che la festa {sia} una buona idea.",
   "I think that the party is a good idea."
  ],
  [
   "Marco",
   "Sì, ma temo che {piova} domani.",
   "Yes, but I am afraid that it will rain tomorrow."
  ],
  [
   "Anna",
   "Voglio che tutti {vengano} alle otto.",
   "I want everyone to come at eight."
  ],
  [
   "Marco",
   "Dubito che Luca {possa} venire: è molto [occupato|busy].",
   "I doubt that Luca can come: he is very busy."
  ],
  [
   "Anna",
   "Peccato! Ma è importante che {vengano} [gli altri|the others].",
   "Pity! But it is important that the others come."
  ],
  [
   "Marco",
   "So che {sono} tutti molto contenti.",
   "I know that they are all very happy."
  ],
  [
   "Anna",
   "Bene. Prima che {arrivino} gli [ospiti|guests], prepariamo la [tavola|table].",
   "Good. Before the guests arrive, let us set the table."
  ]
 ],
 "questions": [
  [
   "What does Marco fear?",
   "That it will rain tomorrow",
   [
    "That nobody will come",
    "That the food will be bad",
    "That Anna will be angry"
   ],
   "Temo che piova domani."
  ],
  [
   "At what time does Anna want everyone to come?",
   "At eight",
   [
    "At seven",
    "At nine",
    "At noon"
   ],
   "Voglio che tutti vengano alle otto."
  ],
  [
   "Who may not be able to come?",
   "Luca",
   [
    "Anna",
    "Marco",
    "The guests"
   ],
   "Dubito che Luca possa venire."
  ],
  [
   "Why might he not come?",
   "He is very busy",
   [
    "He is ill",
    "He is abroad",
    "He does not like parties"
   ],
   "È molto occupato."
  ],
  [
   "What do they do before the guests arrive?",
   "They set the table",
   [
    "They telephone Luca",
    "They go shopping",
    "They clean the garden"
   ],
   "Prima che arrivino gli ospiti, prepariamo la tavola."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "I think that Anna is right.",
  [
   "Penso che Anna abbia ragione",
   "Credo che Anna abbia ragione"
  ],
  "Opinion with a different subject: che + subjunctive."
 ],
 [
  "I think that I am right.",
  [
   "Penso di avere ragione",
   "Credo di avere ragione",
   "Penso di aver ragione",
   "Credo di aver ragione"
  ],
  "Same subject: di + infinitive."
 ],
 [
  "I know that he is tired.",
  [
   "So che è stanco",
   "So che lui è stanco"
  ],
  "Knowing takes the indicative."
 ],
 [
  "I want you (tu) to come.",
  [
   "Voglio che tu venga"
  ],
  "Desire with a different subject: subjunctive."
 ],
 [
  "I thought that Marco was at home.",
  [
   "Pensavo che Marco fosse a casa",
   "Credevo che Marco fosse a casa"
  ],
  "Past main verb: imperfect subjunctive."
 ],
 [
  "I believe that they left yesterday.",
  [
   "Credo che siano partiti ieri",
   "Penso che siano partiti ieri",
   "Credo che siano partite ieri",
   "Penso che siano partite ieri"
  ],
  "A completed action: past subjunctive, siano partiti."
 ]
]);
QE.ready();
  }
};
