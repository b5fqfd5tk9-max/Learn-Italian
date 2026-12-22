/* Comparatives and superlatives. Notes are in sections (one per heading); the function holds the exercise data and is run by js/engine.js. */
TOPICS['comp'] = {
  title: 'Comparatives and superlatives',
  desc: `Più ... di or che, equality, the superlative, -issimo, and the irregular forms.`,
  latin: `<strong>Latin comparison.</strong> The irregular forms are the Latin ones: <i>melior</i> gives <i lang="it">migliore</i>, <i>peior</i> gives <i lang="it">peggiore</i>, <i>maior</i> gives <i lang="it">maggiore</i>, <i>minor</i> gives <i lang="it">minore</i>; and <i>optimus, pessimus, maximus, minimus</i> give <i lang="it">ottimo, pessimo, massimo, minimo</i>. The adverbs <i lang="it">meglio</i> and <i lang="it">peggio</i> come from <i>melius</i> and <i>peius</i>. Italian <i lang="it">-issimo</i> is Latin <i>-issimus</i>. The choice between <i lang="it">di</i> and <i lang="it">che</i> resembles the Latin choice between the ablative of comparison (<i>altior Marco</i>, "taller than Marcus") and <i>quam</i> (<i>altior quam Marcus</i>).`,
  sections: [
    { h: `Comparing: di or che?`, html: `
<ul>
<li><strong>Di</strong> compares two different people or things (nouns or pronouns): <i lang="it">Marco è più alto di Luca; mia sorella è meno paziente di me</i>. It is also used before a number: <i lang="it">ha più di trent'anni</i>.</li>
<li><strong>Che</strong> is used when the two things compared are the same kind of word or sit in the same position: two adjectives (<i lang="it">più grande che interessante</i>), two infinitives (<i lang="it">è più facile parlare che scrivere</i>), two nouns that play the same part in the sentence (<i lang="it">ho più amici che amiche; mi piace più la pizza che la pasta</i>), or before a preposition (<i lang="it">fa più caldo in Italia che in Inghilterra</i>).</li>
<li>Before a whole clause, Italian uses <i lang="it">di quanto</i> or <i lang="it">di quel che</i>: <i lang="it">è più difficile di quanto pensavo</i>. Careful writing often has the subjunctive here: <i lang="it">di quanto pensassi</i>.</li>
</ul>` },
    { h: `Equality`, html: `
<p><i lang="it">Così ... come</i> or <i lang="it">tanto ... quanto</i> mean "as ... as": <i lang="it">Marco è così alto come Luca; studio tanto quanto te</i>. The <i lang="it">così</i> or <i lang="it">tanto</i> is often dropped: <i lang="it">alto come Luca</i>.</p>` },
    { h: `The relative superlative`, html: `
<p>Article + <i lang="it">più</i> or <i lang="it">meno</i> + adjective, and then <i lang="it">di</i> (or <i lang="it">tra</i>) for "in, of": <i lang="it">Anna è la più alta della classe; è il ragazzo più simpatico di tutti; sono le ragazze più simpatiche della scuola</i>. When the adjective follows the noun, the article is not repeated: <i lang="it">è la città più bella</i>.</p>` },
    { h: `The absolute superlative: -issimo`, html: `
<ul>
<li>Drop the final vowel and add <i lang="it">-issimo</i>, which behaves like an ordinary four-ending adjective: <i lang="it">bello, bellissimo; grande, grandissima; facile, facilissimo; felice, felicissimi</i>.</li>
<li>Spelling: <i lang="it">-co, -go</i> keep the hard sound with <i lang="it">h</i> (<i lang="it">ricco, ricchissimo; lungo, lunghissima; stanco, stanchissimo; bianco, bianchissimo</i>); the <i lang="it">i</i> of <i lang="it">-io</i> disappears (<i lang="it">vecchio, vecchissimo</i>). Adjectives in <i lang="it">-ico</i> are less predictable, because the superlative follows the masculine plural: <i lang="it">simpatico</i> (plural <i lang="it">simpatici</i>) gives <i lang="it">simpaticissimo</i>, with no <i lang="it">h</i>. Check the plural if you are unsure.</li>
<li><i lang="it">Molto</i> + adjective means the same: <i lang="it">molto bello</i>.</li>
</ul>` },
    { h: `Irregular forms`, html: `
<ul>
<li><i lang="it">buono</i>: <i lang="it">migliore</i> (better), <i lang="it">ottimo</i> (very good, best); <i lang="it">cattivo</i>: <i lang="it">peggiore</i>, <i lang="it">pessimo</i>; <i lang="it">grande</i>: <i lang="it">maggiore</i> (greater, older), <i lang="it">massimo</i>; <i lang="it">piccolo</i>: <i lang="it">minore</i> (smaller, younger), <i lang="it">minimo</i>. The regular forms <i lang="it">più buono, più cattivo, più grande, più piccolo</i> also exist.</li>
<li>Adverbs: <i lang="it">bene</i>: <i lang="it">meglio</i>; <i lang="it">male</i>: <i lang="it">peggio</i>; <i lang="it">molto</i>: <i lang="it">più</i>; <i lang="it">poco</i>: <i lang="it">meno</i>. Compare the adjective <i lang="it">migliore</i> with the adverb <i lang="it">meglio</i>: <i lang="it">questo vino è migliore</i>, but <i lang="it">canta meglio di me</i>.</li>
</ul>` },
  ],
  run: function (QE, document) {
// group || level || sentence || cue || English || right (alternatives with /) || wrong forms (with |) || explanation
const RAW = `
dc || c || Marco è più alto ___ Luca. ||  || Marco is taller than Luca. || di || che|come|da || Two different people are compared (nouns), so Italian uses di.
dc || c || Mi piace più la pizza ___ la pasta. ||  || I like pizza more than pasta. || che || di|come|da || Two nouns that play the same part in the sentence are compared, so Italian uses che.
dc || c || Questo libro è più interessante ___ quello. ||  || This book is more interesting than that one. || di || che|come|da || Two different things are compared, so Italian uses di.
dc || c || È più facile parlare ___ scrivere. ||  || It is easier to speak than to write. || che || di|come|da || Two infinitives are compared, so Italian uses che.
dc || c || Ho più amici ___ amiche. ||  || I have more male friends than female friends. || che || di|come|da || Two nouns in the same position are compared, so Italian uses che.
dc || c || In Italia fa più caldo ___ in Inghilterra. ||  || It is hotter in Italy than in England. || che || di|come|da || The second term begins with a preposition (in), so Italian uses che.
dc || c || Mia sorella è meno paziente ___ me. ||  || My sister is less patient than I am. || di || che|come|da || A pronoun is compared with the subject, so Italian uses di.
dc || c || Questa città è più grande ___ interessante. ||  || This city is bigger than it is interesting. || che || di|come|da || Two adjectives describing the same thing are compared, so Italian uses che.
dc || c || Ha più ___ trent'anni. ||  || He is over thirty. || di || che|come|da || Before a number, Italian uses di: più di trent'anni.
dc || c || Lui mangia più ___ me. ||  || He eats more than I do. || di || che|come|da || A pronoun is compared with the subject, so Italian uses di.
dc || e || È più difficile ___ pensavo. ||  || It is harder than I thought. || di quanto/di quel che/di quello che || che|di|come || Before a whole clause (pensavo), Italian uses di quanto or di quel che.
eq || c || Marco è così alto ___ Luca. ||  || Marco is as tall as Luca. || come || di|che|più || Così ... come means "as ... as".
eq || c || Marco è tanto alto ___ Luca. ||  || Marco is as tall as Luca. || quanto || di|che|più || Tanto ... quanto means "as ... as".
eq || c || Anna parla italiano ___ un'italiana. ||  || Anna speaks Italian like an Italian woman. || come || di|che|più || Come is used for "as" or "like" in a comparison of equality.
eq || c || Studio ___ quanto te. ||  || I study as much as you do. || tanto || così|più|meno || Tanto ... quanto means "as much as". Così goes with come.
su || c || Anna è la ragazza ___ alta della classe. ||  || Anna is the tallest girl in the class. || più || meno|molto|tanto || The relative superlative is article + più + adjective: la più alta. Della classe means "in the class".
su || c || Questo è il ristorante ___ caro della città. ||  || This is the most expensive restaurant in the city. || più || meno|molto|tanto || The relative superlative is article + più + adjective: il più caro.
su || c || È il ragazzo più simpatico ___ tutti. ||  || He is the nicest boy of all. || di/tra/fra || che|come|da || After a superlative, "of" or "in" is expressed with di (or tra, fra): il più simpatico di tutti.
su || c || Questa è la ___ bella casa che io abbia mai visto. ||  || This is the most beautiful house I have ever seen. || più || meno|molto|tanto || The relative superlative is article + più + adjective: la più bella. The subjunctive abbia follows a superlative.
su || c || Sono le ragazze ___ simpatiche della scuola. ||  || They are the nicest girls in the school. || più || meno|molto|tanto || The relative superlative is article + più + adjective: le più simpatiche.
as || c || Il film è molto bello: è ___. ||  || The film is very beautiful: it is really beautiful. || bellissimo || bellessimo|belissimo|più bello || For the absolute superlative, drop the final vowel of bello and add -issimo.
as || c || La casa è molto grande: è ___. ||  || The house is very big: it is enormous. || grandissima || grandissimo|grandessima|grandisima || Drop the final vowel and add -issimo. It agrees with casa, feminine: grandissima.
as || c || La strada è molto lunga: è ___. ||  || The road is very long. || lunghissima || lungissima|lunghessima|lunghisima || Words in -go keep the hard g with an h before -issimo: lunghissima.
as || c || Quell'uomo è molto ricco: è ___. ||  || That man is very rich. || ricchissimo || riccissimo|ricchissima|ricchesimo || Words in -co keep the hard c with an h before -issimo: ricchissimo.
as || c || L'esame è molto facile: è ___. ||  || The exam is very easy. || facilissimo || facilesimo|facilissima|facilmente || Drop the final -e and add -issimo: facilissimo.
as || c || Il castello è molto vecchio: è ___. ||  || The castle is very old. || vecchissimo || vecchiissimo|vecchissima|vecchisimo || The i of -io disappears before -issimo: vecchissimo.
as || c || Siamo molto felici: siamo ___. ||  || We are very happy. || felicissimi/felicissime || felicissimo|felicisimi|felicessimi || Drop the final -e and add -issimo. It agrees with the subject, noi: felicissimi (or felicissime if all are women).
as || c || Sono molto stanco: sono ___. ||  || I am very tired. || stanchissimo || stancissimo|stanchissima|stanchesimo || Words in -co keep the hard c with an h before -issimo: stanchissimo.
as || c || Questo vino è molto buono: è ___. ||  || This wine is very good. || buonissimo/ottimo || buonessimo|migliore|più buono || Buono has two absolute superlatives: buonissimo and ottimo.
as || c || Questo odore è molto cattivo: è ___. ||  || This smell is very bad. || cattivissimo/pessimo || cattivessimo|peggiore|più cattivo || Cattivo has two absolute superlatives: cattivissimo and pessimo.
as || c || Il gelato è molto dolce: è ___. ||  || The ice cream is very sweet. || dolcissimo || dolcessimo|dolcisimo|dolcissima || Drop the final -e and add -issimo: dolcissimo.
as || c || Mia nonna è molto cara a tutti: è ___. ||  || My grandmother is very dear to everyone. || carissima || caressima|carisima|carissimo || Drop the final vowel and add -issimo. It agrees with nonna, feminine: carissima.
ir || c || Questo vino è ___ di quello. || (buono, comparative) || This wine is better than that one. || migliore/più buono || meglio|più bene|buonissimo || The irregular comparative of the adjective buono is migliore. Più buono is also possible.
ir || c || Marco canta ___ di me. || (bene, comparative) || Marco sings better than I do. || meglio || migliore|più bene|più buono || The comparative of the adverb bene is meglio. Migliore is the adjective.
ir || c || Oggi sto ___ di ieri. || (bene, comparative) || I am better today than yesterday. || meglio || migliore|più bene|più buono || Sto bene is an adverb phrase, so its comparative is meglio.
ir || c || Questo film è ___ di quello. || (cattivo, comparative) || This film is worse than that one. || peggiore || peggio|più male|più cattivo || The irregular comparative of the adjective cattivo is peggiore. Più cattivo is mostly said of people (more unkind) and of taste.
ir || c || Parli italiano ___ di me. || (male, comparative) || You speak Italian worse than I do. || peggio || peggiore|più male|più cattivo || The comparative of the adverb male is peggio. Peggiore is the adjective.
ir || e || Mio fratello è il ___ della famiglia. || (grande, superlative) || My brother is the eldest in the family. || maggiore/più grande || migliore|minore|più maggiore || The irregular form maggiore means "elder, eldest" for people. Il più grande is also possible.
ir || e || Mia sorella è la ___ della famiglia. || (piccola, superlative) || My sister is the youngest in the family. || minore/più piccola || maggiore|peggiore|più minore || The irregular form minore means "younger, youngest" for people. La più piccola is also possible.
ir || c || Lavoro ___ di te. || (molto, comparative) || I work more than you. || più || meglio|maggiore|molto || The comparative of the adverb molto is più.
ir || c || Mangio ___ carne di prima. || (poco, comparative) || I eat less meat than before. || meno || minore|peggio|poco || The comparative of poco is meno.
`.trim().split('\n').map(l => l.split(' || ').map(x => x.trim()));
QE.sbank({ understand: [
 [
  "Which word means \"than\" when you compare two different people, as in \"Marco is taller than Luca\"?",
  "di: più alto di Luca",
  [
   "che: più alto che Luca",
   "come: più alto come Luca",
   "da: più alto da Luca"
  ],
  "Di compares two different people or things, and also comes before a number: ha più di trent'anni."
 ],
 [
  "When is che used to mean \"than\"?",
  "To compare two adjectives, two infinitives, or two nouns that play the same part in the sentence: più grande che interessante",
  [
   "Always before a name or a pronoun",
   "Only before a number",
   "Only before a whole clause"
  ],
  "Che is used when the two things compared are the same kind of word or sit in the same position: è più facile parlare che scrivere; ho più amici che amiche."
 ],
 [
  "Which is correct for \"It is harder than I thought\"?",
  "È più difficile di quanto pensavo",
  [
   "È più difficile che pensavo",
   "È più difficile di che pensavo",
   "È più difficile quanto pensavo"
  ],
  "Before a whole clause, Italian uses di quanto or di quel che."
 ],
 [
  "How is the relative superlative formed (\"the tallest in the class\")?",
  "Article + più + adjective, then di: la più alta della classe",
  [
   "Article + adjective + -issimo: la altissima della classe",
   "più + adjective + che: più alta che la classe",
   "molto + adjective: molto alta della classe"
  ],
  "The relative superlative is article + più (or meno) + adjective, and di (or tra) means \"in\" or \"of\": è il ragazzo più simpatico di tutti."
 ],
 [
  "What is the difference between \"bellissimo\" and \"il più bello\"?",
  "Bellissimo means very beautiful, and il più bello means the most beautiful",
  [
   "Bellissimo means the most beautiful, and il più bello means very beautiful",
   "There is no difference",
   "Bellissimo is a comparative, and il più bello is an absolute superlative"
  ],
  "The absolute superlative in -issimo means \"very\": bellissimo. The relative superlative compares with others: il più bello."
 ],
 [
  "Which is the comparative of the adverb bene?",
  "meglio",
  [
   "migliore",
   "più bene",
   "più buono"
  ],
  "Meglio is the adverb: canta meglio di me. Migliore is the adjective: questo vino è migliore."
 ]
], lines: RAW, groups: [['dc', 'Di or che'], ['eq', 'Equality'], ['su', 'Superlative'], ['as', '-issimo'], ['ir', 'Irregular']] });
QE.models(document.getElementById('models'), [
 [
  "Marco è più alto {di} Luca.",
  "Marco is taller than Luca.",
  "Di compares two different people or things."
 ],
 [
  "È più facile parlare {che} scrivere.",
  "It is easier to speak than to write.",
  "Che links two infinitives, or two words of the same kind."
 ],
 [
  "Ha più {di} trent'anni.",
  "He is more than thirty years old.",
  "Before a number, di is used."
 ],
 [
  "Il test è più difficile {di quanto} pensavo.",
  "The test is harder than I thought.",
  "Before a whole clause, di quanto is used."
 ],
 [
  "Anna è {la più alta} della classe.",
  "Anna is the tallest in the class.",
  "Article + più + adjective, then di for \"in\" or \"of\"."
 ],
 [
  "Questa pizza è {buonissima}.",
  "This pizza is extremely good.",
  "Drop the final vowel and add -issimo, which then agrees: buonissima."
 ],
 [
  "Questo vino è {migliore} di quello, e Marta canta {meglio} di me.",
  "This wine is better than that one, and Marta sings better than I do.",
  "Migliore is the adjective, meglio is the adverb."
 ],
 [
  "Studio {tanto quanto} te.",
  "I study as much as you do.",
  "Tanto ... quanto means \"as much as\"."
 ]
]);
QE.reading(document.getElementById('reading'), {
 "title": "Read it: my sister Anna",
 "intro": "Comparisons between two sisters.",
 "lines": [
  [
   "",
   "Mia sorella Anna è {più alta di} me.",
   "My sister Anna is taller than I am."
  ],
  [
   "",
   "Ma io sono {più veloce di} lei.",
   "But I am faster than she is."
  ],
  [
   "",
   "Lei è {la più brava} della classe.",
   "She is the best in the class."
  ],
  [
   "",
   "È più [divertente|fun] studiare con lei {che} [da sola|alone].",
   "It is more fun to study with her than alone."
  ],
  [
   "",
   "Anna è {simpaticissima}, ma è {tanto} [testarda|stubborn] {quanto} mia madre.",
   "Anna is very nice, but she is as stubborn as my mother."
  ],
  [
   "",
   "Cucina {meglio} di me: la sua pasta è {migliore} della mia.",
   "She cooks better than I do: her pasta is better than mine."
  ],
  [
   "",
   "Anna ha {più di} vent'anni.",
   "Anna is more than twenty years old."
  ]
 ],
 "questions": [
  [
   "Who is taller?",
   "Anna",
   [
    "The speaker",
    "They are the same",
    "Their mother"
   ],
   "Mia sorella Anna è più alta di me."
  ],
  [
   "Who is faster?",
   "The speaker",
   [
    "Anna",
    "Their mother",
    "Nobody"
   ],
   "Io sono più veloce di lei."
  ],
  [
   "What is Anna in the class?",
   "The best",
   [
    "The tallest",
    "The youngest",
    "The worst"
   ],
   "La più brava della classe."
  ],
  [
   "Who cooks better?",
   "Anna",
   [
    "The speaker",
    "Their mother",
    "They cook equally well"
   ],
   "Cucina meglio di me. Meglio is an adverb, migliore an adjective."
  ],
  [
   "How old is Anna?",
   "More than twenty",
   [
    "Exactly twenty",
    "Less than twenty",
    "Forty"
   ],
   "Più di vent'anni: before a number, di is used."
  ]
 ]
});
QE.writing(document.getElementById('writing'), [
 [
  "Marco is taller than Luca.",
  [
   "Marco è più alto di Luca"
  ],
  "Di compares two different people."
 ],
 [
  "It is easier to read than to write.",
  [
   "È più facile leggere che scrivere"
  ],
  "Che links two infinitives."
 ],
 [
  "She has more than thirty books.",
  [
   "Ha più di trenta libri",
   "Lei ha più di trenta libri"
  ],
  "Before a number: più di."
 ],
 [
  "This is the most beautiful city in Italy.",
  [
   "Questa è la città più bella d'Italia",
   "Questa è la città più bella dell'Italia"
  ],
  "Article + più + adjective, then di for \"in\"."
 ],
 [
  "My pizza is better than yours. (tu)",
  [
   "La mia pizza è migliore della tua",
   "La mia pizza è più buona della tua"
  ],
  "Migliore is the irregular comparative of buono."
 ],
 [
  "The film was very interesting.",
  [
   "Il film è stato interessantissimo",
   "Il film era interessantissimo",
   "Il film è stato molto interessante",
   "Il film era molto interessante"
  ],
  "-issimo, or molto + adjective."
 ]
]);
QE.ready();
  }
};
