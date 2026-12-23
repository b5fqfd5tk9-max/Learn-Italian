/* Comprehension questions for the conversations (content/situations.js). The longer texts carry their own in content/stories.js.
   ear: exam questions on what is heard. close: questions with the text open. Rows are numbered in saved progress: add new ones at the END.
   at = the line, or [first, last], that holds the answer.
     ['tf', at, statement, 'T' | 'F' | 'N', note]            true, false, not mentioned
     ['mc', at, question, right, [wrong x 3], note, topic]   choices in English      ['mi', ...] choices in Italian
     ['gap', at, word, note]                                 the word missing from that line
     ['it', at, question, model, [key, ...], note]           a short answer in Italian: every key (a pattern, without accents) must be in it
     ['gr', at, task, [answers], note, topic]                a form or a rewriting, which must match */
const COMP = {
  bar: {
    ear: [
      ['tf', 1, 'The customer orders an espresso.', 'F', 'He asks for un cappuccino.'],
      ['gap', 2, 'marmellata', 'Alla marmellata: "with jam".'],
      ['gap', 6, 'frizzante', 'Naturale o frizzante? "Still or sparkling?"'],
      ['mc', 10, 'What does the barista hand over at the end?', 'The receipt', ['The change', 'The menu', 'A paper bag'], 'Ecco lo scontrino.'],
      ['tf', [0, 11], 'The customer comes to this bar every morning.', 'N', 'Nothing is said about other days.']],
    close: [
      ['it', [2, 3], 'Com\'è il cornetto che sceglie il cliente?', 'È alla crema.', ['crema'], 'Alla crema: a and the article, for a filling or a flavour.'],
      ['mi', 1, 'Perché il cliente dice «vorrei» e non «voglio»?', 'Perché è più gentile', ['Perché parla del passato', 'Perché non ha fame', 'Perché parla per un amico'], 'The conditional softens a request.', 'impf'],
      ['mc', 2, 'In "Il cornetto lo vuole vuoto", what does lo do?', 'It repeats il cornetto, which has been moved to the front', ['It is the article that belongs to vuoto', 'It is the polite word for "you"', 'It makes the question negative'], 'When the object comes first, a pronoun picks it up again.', 'pronouns'],
      ['gr', 0, 'Say it to a friend. Put "Che cosa prende?" in the tu form.', ['Che cosa prendi?', 'Cosa prendi?', 'Che prendi?'], 'Lei takes the third person, tu the second.', 'present'],
      ['gr', 9, 'Replace il cornetto with a pronoun: "Posso pagare il cornetto?"', ['Posso pagarlo?', 'Lo posso pagare?'], 'With potere and an infinitive the pronoun can go in either place.', 'neg'],
      ['mc', 11, 'What does "altrettanto" do here?', 'It returns the good wish', ['It asks for another coffee', 'It promises to come back', 'It corrects the price'], 'Altrettanto: "the same to you".']] },
  meet: {
    ear: [
      ['tf', 1, 'The visitor is in Bologna for work.', 'F', 'Sono qui in vacanza.'],
      ['gap', 3, 'imparare', 'Devo ancora imparare molto: "I still have a lot to learn".'],
      ['mc', 8, 'Who is Giulia going out with this evening?', 'Some friends', ['Her sister', 'Her colleagues', 'Nobody'], 'Stasera esco con degli amici.'],
      ['tf', 7, 'The visitor likes the food in Bologna.', 'T', 'Si mangia benissimo!'],
      ['tf', [0, 11], 'Giulia has been to England.', 'N', 'She only learns that the visitor is English.']],
    close: [
      ['it', 10, 'Dove si vedono stasera?', 'In Piazza Maggiore.', ['piazza'], 'Vedersi: "to see each other", so "to meet".'],
      ['it', [8, 9], 'Quale parola dimostra che il visitatore accetta con piacere?', 'Volentieri.', ['volentieri'], 'Volentieri: "gladly".'],
      ['mc', 3, 'Why is the present used in "Lo studio da un anno"?', 'He began a year ago and is still studying', ['He will begin in a year', 'He studied for a year and then stopped', 'He studies only once a year'], 'Da with the present, like iam with the present in Latin.', 'tenses'],
      ['mc', 6, 'What is a libreria?', 'A shop that sells books', ['A place that lends books', 'A shop that prints books', 'A school'], 'A library is una biblioteca.'],
      ['mc', 7, 'Who eats well in "Si mangia benissimo"?', 'People in general', ['Giulia', 'The visitor alone', 'Giulia and her friends'], 'The impersonal si: "one eats very well".', 'si'],
      ['gr', 8, 'Put it in the loro form: "Stasera esco con degli amici."', ['Stasera escono con degli amici.'], 'Uscire: esco, esci, esce, usciamo, uscite, escono.', 'irr'],
      ['gr', 3, 'Replace l\'italiano with a pronoun: "Studio l\'italiano da un anno."', ['Lo studio da un anno.'], 'The pronoun goes before the verb.', 'pronouns']] },
  hotel: {
    ear: [
      ['tf', 1, 'The guest is staying for three nights.', 'F', 'Per due notti.'],
      ['tf', 4, 'The room has its own bathroom.', 'T', 'Con bagno.'],
      ['gap', 6, 'compresa', 'La colazione è compresa: "breakfast is included".'],
      ['mc', 8, 'Which floor is the room on?', 'The second', ['The first', 'The third', 'The fourth'], 'Al secondo piano. Breakfast is on the first.'],
      ['mc', 10, 'What may the guest do after leaving the room?', 'Leave the luggage at the hotel', ['Have lunch at the hotel', 'Keep the key until evening', 'Come back for a shower'], 'Può lasciare i bagagli qui.'],
      ['tf', [0, 11], 'The guest will have dinner at the hotel.', 'N', 'Only breakfast is mentioned.']],
    close: [
      ['it', 6, 'A che piano si fa colazione?', 'Al primo piano.', ['primo|1'], 'Al primo piano: the floor above the ground floor, il pianterreno.'],
      ['it', [9, 10], 'Entro che ora il cliente deve lasciare la camera?', 'Entro le undici.', ['undici|11'], 'Entro: "by", a time limit.'],
      ['mc', 8, 'Why does Sua have a capital letter?', 'It is the polite "yours"', ['It is the name of the room', 'It means "hers"', 'It begins a new sentence'], 'Polite Lei, La, Le and Suo can be written with a capital.', 'possdem'],
      ['mc', 6, 'What does si express in "Si fa colazione dalle sette e mezza"?', 'People in general', ['A condition: "if"', 'An answer: "yes"', 'The guest: "himself"'], 'The impersonal si.', 'si'],
      ['gr', 9, 'Replace la camera with a pronoun: "Devo lasciare la camera."', ['Devo lasciarla.', 'La devo lasciare.'], 'Both places are correct with dovere and an infinitive.', 'neg'],
      ['gr', 1, 'Replace la camera with a pronoun: "Ho prenotato la camera."', ['L\'ho prenotata.'], 'After la the participle agrees: prenotata.', 'pp']] },
  train: {
    ear: [
      ['gap', 1, 'ritorno', 'Andata e ritorno: "return".'],
      ['tf', [2, 3], 'The next train to leave is the fast one.', 'F', 'Il prossimo è un regionale.'],
      ['tf', [6, 7], 'The fast train is direct.', 'T', 'È un treno diretto.'],
      ['mc', 8, 'When does the traveller want to come back?', 'Tomorrow evening', ['This evening', 'Tomorrow morning', 'The day after tomorrow'], 'Domani sera, verso le sei.'],
      ['mc', 9, 'How much are the tickets?', '58 euros', ['48 euros', '68 euros', '85 euros'], 'Cinquantotto euro in tutto.'],
      ['tf', [0, 12], 'The traveller asks for a seat by the window.', 'N', 'Seats are not discussed.']],
    close: [
      ['it', 5, 'Quanto tempo ci mette la Freccia?', 'Quaranta minuti.', ['quaranta|40'], 'Ci mette quaranta minuti: "it takes forty minutes".'],
      ['it', [4, 6], 'Perché il viaggiatore sceglie la Freccia?', 'Perché è più veloce.', ['veloc\\w*|rapid\\w*|meno tempo|prima|quaranta|40|fretta'], 'He asks which is il più veloce, and then says allora, "in that case".'],
      ['mc', 5, 'What does "ci mette" mean here?', 'It takes', ['It costs', 'It stops', 'It puts us'], 'Metterci is used for the time that something takes.'],
      ['mc', 6, 'Why is the present used in "Allora prendo la Freccia"?', 'It is a decision made at that moment', ['It is something he always does', 'It is something he has already done', 'It is an order'], 'English says "I will take".', 'tenses'],
      ['gr', 4, 'Make it plural: "Qual è il treno più veloce?"', ['Quali sono i treni più veloci?'], 'Veloce, veloci: one ending for both genders.', 'nouns'],
      ['gr', 5, 'Write in Italian: "The regional train is slower than the Freccia."', ['Il regionale è più lento della Freccia.', 'Il treno regionale è più lento della Freccia.', 'Il regionale è meno veloce della Freccia.', 'Il treno regionale è meno veloce della Freccia.'], 'Than before a noun is di, here with its article.', 'comp']] },
  street: {
    ear: [
      ['gap', 1, 'dritto', 'Sempre dritto: "straight on".'],
      ['tf', 1, 'The museum is a long way off.', 'F', 'Non è lontano.'],
      ['mc', 5, 'Which road do you take after the bridge?', 'The second on the right', ['The first on the right', 'The second on the left', 'The third on the right'], 'Prenda la seconda strada a destra.'],
      ['tf', 7, 'It takes about ten minutes on foot.', 'T', 'Sono dieci minuti.'],
      ['gap', 9, 'fermata', 'La fermata: "the stop".'],
      ['tf', [0, 11], 'The museum is closed today.', 'N', 'Opening times are not mentioned.']],
    close: [
      ['it', 9, 'Dov\'è la fermata dell\'autobus?', 'È all\'angolo.', ['angolo'], 'All\'angolo: "at the corner".'],
      ['it', 4, 'Che cosa chiede il turista alla signora?', 'Chiede di ripetere più lentamente.', ['ripet\\w*|lent\\w*|piano'], 'Chiedere di and an infinitive: "to ask someone to".'],
      ['mc', 0, 'What shows that the tourist is being polite to a stranger?', 'The Lei forms scusi and sa', ['The tu forms scusi and sa', 'The word dov\'è', 'The word museo'], 'To a friend: scusa, sai dov\'è...?', 'imper'],
      ['gr', 3, 'Say it to a friend: "Giri a sinistra."', ['Gira a sinistra.'], 'Verbs in -are: gira (tu), giri (Lei).', 'imper'],
      ['gr', 5, 'Say it to a friend: "Prenda la seconda strada."', ['Prendi la seconda strada.'], 'Verbs in -ere: prendi (tu), prenda (Lei).', 'imper'],
      ['mc', 10, 'Why is it stata and not stato?', 'He is speaking to a woman', ['The speaker is a woman', 'It agrees with mille', 'It agrees with la strada'], 'With essere the participle agrees with the person meant.', 'pp']] },
  weekend: {
    ear: [
      ['tf', 1, 'He went to the seaside on his own.', 'F', 'Con degli amici.'],
      ['tf', 3, 'It was sunny on Saturday.', 'T', 'Sabato c\'era il sole.'],
      ['gap', 5, 'castello', 'Un castello: "a castle".'],
      ['mc', 7, 'What did he eat?', 'Spaghetti with clams', ['Grilled fish', 'Seafood risotto', 'A pizza'], 'Gli spaghetti alle vongole.'],
      ['mc', 8, 'Why did Marta stay at home?', 'She was tired', ['She was ill', 'It was raining', 'She had to work'], 'Ero stanca, così sono rimasta a casa.'],
      ['tf', [0, 11], 'Marta watched the film with her brother.', 'N', 'She does not say whether anyone was with her.']],
    close: [
      ['it', 10, 'Perché a Marta il film non è piaciuto molto?', 'Perché era troppo lungo.', ['lung\\w*|addorment\\w*|noios\\w*'], 'Era troppo lungo e mi sono addormentata.'],
      ['mc', 3, 'Why are c\'era and pioveva in the imperfect?', 'They describe the background', ['They are single, finished events', 'They are polite requests', 'They happened before Saturday'], 'Weather and setting take the imperfect; the events take the passato prossimo.', 'tenses'],
      ['mc', 9, 'What is the subject of "Ti è piaciuto?"', 'The film', ['Marta', 'The weekend by the sea', 'The speaker'], 'Piacere: the thing that pleases is the subject, as with placet.', 'pronouns'],
      ['mi', 11, 'Che cosa fa il ragazzo nell\'ultima frase?', 'Invita Marta', ['Critica Marta', 'Saluta Marta', 'Ringrazia Marta'], 'Vieni con noi! "Come with us!"'],
      ['gr', 1, 'Now a woman is speaking: "Sono andato al mare."', ['Sono andata al mare.'], 'With essere the participle agrees with the subject.', 'pp'],
      ['gr', 10, 'Marta said "Mi sono addormentata." Say that Paolo fell asleep.', ['Paolo si è addormentato.', 'Si è addormentato.'], 'Reflexive verbs take essere: si è addormentato.', 'pp']] },
  rest: {
    ear: [
      ['mc', 3, 'What do they order to drink?', 'Still water and red wine', ['Sparkling water and red wine', 'Still water and white wine', 'Only red wine'], 'Acqua naturale e mezzo litro di vino rosso.'],
      ['gap', 6, 'consiglio', 'Vi consiglio: "I recommend to you".'],
      ['tf', [7, 8], 'The ravioli contain nuts.', 'F', 'Ci sono noci? No, stia tranquillo.'],
      ['mc', 9, 'How does the friend want the steak?', 'Well done', ['Rare', 'Medium', 'With a sauce'], 'Ben cotta.'],
      ['tf', [11, 12], 'They enjoyed the meal.', 'T', 'Era tutto buonissimo.'],
      ['tf', [0, 1], 'They booked by telephone.', 'N', 'He booked, but does not say how.']],
    close: [
      ['it', 12, 'Che cosa ordinano come dolce?', 'Un tiramisù.', ['tirami ?su'], 'Come dolce: "for dessert".'],
      ['mc', [7, 8], 'Why does the waitress say "stia tranquillo"?', 'To reassure him about his allergy', ['To ask him to speak quietly', 'To ask him to sit down', 'To say that the food will be late'], 'Stia tranquillo: "do not worry".', 'imper'],
      ['mi', 12, 'Perché chiedono due cucchiaini?', 'Perché dividono il dolce', ['Perché ordinano due dolci', 'Perché prendono anche il caffè', 'Perché un cucchiaino è sporco'], 'One dessert and two teaspoons: they are sharing.'],
      ['mc', [12, 13], 'In "ve lo porto subito", what does lo refer to?', 'The tiramisù', ['The bill', 'The wine', 'The teaspoon'], 'Un tiramisù is masculine singular.', 'pronouns'],
      ['gr', 13, 'Rewrite with two pronouns: "Vi porto il dolce."', ['Ve lo porto.'], 'Vi becomes ve before lo.', 'pronouns'],
      ['gr', 14, 'Rewrite with two pronouns: "Ci porta il conto?"', ['Ce lo porta?'], 'Ci becomes ce before lo.', 'pronouns']] },
  pharm: {
    ear: [
      ['tf', 1, 'He has a sore throat and a slight temperature.', 'T', 'Mi fa male la gola e ho un po\' di febbre.'],
      ['gap', 4, 'secca', 'Una tosse secca: "a dry cough".'],
      ['mc', 7, 'What is he allergic to?', 'Penicillin', ['Aspirin', 'Syrup', 'Dust'], 'Sono allergico alla penicillina.'],
      ['mc', [9, 10], 'For how many days must he take the syrup?', 'Five', ['Two', 'Three', 'Seven'], 'Per cinque giorni. Three is the number of times a day.'],
      ['tf', [11, 12], 'He needs a prescription.', 'F', 'No, per questo no.'],
      ['tf', [0, 13], 'He has a headache.', 'N', 'He mentions his throat, a temperature and a cough.']],
    close: [
      ['it', [3, 5], 'Perché il cliente dorme male?', 'Perché ha la tosse.', ['toss\\w*'], 'Non riesco a dormire: "I cannot manage to sleep".'],
      ['it', 10, 'Che cosa deve fare se la febbre non passa?', 'Deve andare dal medico.', ['medico|dottor\\w*'], 'Da with a person: "to the doctor\'s".'],
      ['mi', 1, 'Qual è il soggetto di «Mi fa male la gola»?', 'La gola', ['Io', 'La febbre', 'Il farmacista'], 'Literally "the throat does harm to me".', 'pronouns'],
      ['gr', [2, 3], 'Write in Italian: "I have been ill for two days." Use stare male.', ['Sto male da due giorni.', 'È da due giorni che sto male.', 'Sono due giorni che sto male.', 'Da due giorni sto male.'], 'The present with da, because he is still ill.', 'tenses'],
      ['gr', 9, 'Move the pronoun to its other place: "Lo devo prendere."', ['Devo prenderlo.'], 'The infinitive drops its last e: prenderlo.', 'neg'],
      ['gr', 12, 'Say it to a friend: "Si riposi!"', ['Riposati!'], 'With tu the pronoun is joined to the end.', 'imper']] },
  shop: {
    ear: [
      ['tf', 1, 'He is looking for a warm winter jacket.', 'F', 'Una giacca leggera: a light one.'],
      ['gap', 4, 'camerino', 'Il camerino: "the changing room".'],
      ['mc', [8, 11], 'Which size does he buy?', '52', ['48', '50', '54'], 'The fifty is too tight; he takes la cinquantadue.'],
      ['tf', 10, 'The jacket used to cost ninety euros.', 'T', 'Costava novanta euro.'],
      ['mc', 12, 'How long does he have to bring it back?', '30 days', ['3 days', '13 days', '20 days'], 'Entro trenta giorni.'],
      ['tf', [11, 13], 'He pays by card.', 'N', 'He does not say how he will pay.']],
    close: [
      ['it', 7, 'Che problema c\'è con la prima giacca?', 'È un po\' stretta.', ['strett\\w*|piccol\\w*'], 'Stretta: "tight"; the opposite is larga.'],
      ['mc', 9, 'In "più comoda dell\'altra", what is the other one?', 'The jacket in size fifty', ['The jacket in another colour', 'The jacket at sixty euros', 'The jacket he is wearing at home'], 'Dell\'altra (giacca).', 'comp'],
      ['mc', 8, 'What does Le mean in "Questa Le sta benissimo"?', 'You, politely', ['Them', 'Her', 'The, before a plural'], 'Stare bene a qualcuno: "to suit someone".', 'pronouns'],
      ['mc', 10, 'Why is it costava?', 'It gives the price before the discount', ['It is a guess about the future', 'It is a way of being polite', 'It happened once and was over'], 'The imperfect for how things used to be.', 'tenses'],
      ['gr', 5, 'Replace la giacca with a pronoun: "Provo la giacca subito."', ['La provo subito.'], 'The pronoun goes before the verb.', 'pronouns'],
      ['gr', 11, 'Replace la giacca with a pronoun: "Posso riportare la giacca?"', ['Posso riportarla?', 'La posso riportare?'], 'Both places are correct with potere.', 'neg']] },
  phone: {
    ear: [
      ['mc', 3, 'What is he ringing about?', 'The Italian course', ['An exam result', 'A job', 'A book he has lost'], 'Chiamo per il corso d\'italiano.'],
      ['gap', 4, 'messaggio', 'Lasciare un messaggio: "to leave a message".'],
      ['tf', 6, 'The secretary hears him clearly the first time.', 'F', 'Non La sento bene.'],
      ['mc', 10, 'When is Professor Conti usually in her office?', 'After four', ['Before four', 'At ten', 'At nine'], 'Dopo le quattro.'],
      ['tf', [0, 12], 'He has already met Professor Conti.', 'N', 'He is a new student, but nothing is said about meeting her.']],
    close: [
      ['it', 4, 'Dov\'è adesso la professoressa?', 'È in classe.', ['classe|aula|lezione'], 'In classe, with no article.'],
      ['mc', 5, 'In "Può dirle che domani arriverò", who is le?', 'Professor Conti', ['The secretary', 'The other students', 'The caller'], 'Dire a lei: dirle, "to tell her".', 'pronouns'],
      ['mc', 8, 'Why is it "Vuole che La richiami" and not richiama?', 'Volere che takes the subjunctive', ['The tu form is needed', 'The call is in the past', 'It is an order to the caller'], 'Wanting someone else to do something: che and the subjunctive.', 'subjuse'],
      ['mc', 9, 'Why does he say io in "richiamerò io"?', 'To stress that he will be the one to ring', ['Because the future needs a pronoun', 'Because it is more formal', 'Because the line is bad'], 'After the verb, io carries the weight: "I will ring back myself".', 'pronouns'],
      ['gr', 9, 'Put it in the noi form: "Richiamerò io."', ['Richiameremo noi.'], 'Verbs in -are change a to e in the future: richiameremo.', 'impf'],
      ['gr', 7, 'Report his words. Begin with "Ha detto che": "Arriverò alle dieci."', ['Ha detto che arriverà alle dieci.', 'Ha detto che sarebbe arrivato alle dieci.', 'Ha detto che arriva alle dieci.'], 'The future can stay, because the arrival is still to come; from a point in the past, sarebbe arrivato.', 'tenses']] },
  doctor: {
    ear: [
      ['mc', 1, 'How long has his back been hurting?', 'A week', ['A day', 'Ten days', 'Two weeks'], 'Da una settimana.'],
      ['gap', 3, 'divano', 'Spostare un divano: "to move a sofa".'],
      ['tf', 4, 'It hurts when he walks.', 'F', 'No, solo quando mi siedo o mi piego.'],
      ['mc', 12, 'How long should he go without sport?', 'Two weeks', ['Ten days', 'Two days', 'A month'], 'Per due settimane è meglio di no.'],
      ['tf', 12, 'She tells him to stay in bed.', 'F', 'Cammini ogni giorno: he should walk every day.'],
      ['tf', [10, 15], 'He has to pay for the visit.', 'N', 'Nothing is said about paying.']],
    close: [
      ['it', 3, 'Che cosa ha spostato il paziente?', 'Un divano.', ['divan\\w*|sof\\w*'], 'Spostare: "to move something".'],
      ['mc', 1, 'Why is it "mi fa male" and not "mi ha fatto male"?', 'His back still hurts', ['It has stopped hurting', 'It hurt only once', 'It is more polite'], 'Da and the present: it began a week ago and goes on.', 'tenses'],
      ['mc', 14, 'What is she doing when she says "niente divani"?', 'Joking about how he hurt himself', ['Telling him to sell the sofa', 'Forbidding him to sit down', 'Changing the subject'], 'He moved a sofa, and that began it.'],
      ['gr', 12, 'Say it to a friend: "Cammini ogni giorno."', ['Cammina ogni giorno.'], 'The tu command of -are verbs ends in -a.', 'imper'],
      ['gr', 12, 'Say it to a friend: "Non resti seduto."', ['Non restare seduto.'], 'With tu, a negative command is non and the infinitive.', 'imper'],
      ['gr', 7, 'Replace una compressa with ne: "Ho preso una compressa."', ['Ne ho presa una.'], 'Ne replaces the noun; una stays, and the participle agrees.', 'pronouns']] },
  film: {
    ear: [
      ['mc', 1, 'What did he like?', 'The actors', ['The ending', 'The story', 'The length'], 'Gli attori erano bravissimi.'],
      ['tf', 2, 'Chiara also found the film long.', 'F', 'A me è sembrato breve.'],
      ['gap', 5, 'musica', 'La musica era stupenda.'],
      ['mc', 4, 'What did Chiara dislike about last year\'s film?', 'Nothing happened in it', ['It was too sad', 'The music was too loud', 'It lasted three hours'], 'Non succedeva nulla.'],
      ['tf', 13, 'He will pay for the meal.', 'T', 'Offro io.'],
      ['tf', [10, 11], 'They have chosen the next film.', 'N', 'He is to choose, but no title is given.']],
    close: [
      ['it', 7, 'Secondo lui, che cosa ha fatto la donna alla fine del film?', 'È partita.', ['partit\\w*|andat\\w*|part\\w*|lasciat\\w*'], 'Credo che lei sia partita: the past subjunctive.'],
      ['mc', 9, 'What does ne stand for in "non me ne sono accorto"?', 'The suitcase behind the door', ['The cinema', 'The music', 'Chiara'], 'Accorgersi di qualcosa, so di and the thing become ne.', 'pronouns'],
      ['mc', 2, 'Why is it sia in "Penso che sia il suo film migliore"?', 'It follows an opinion with che', ['It is a wish', 'It is a polite request', 'Film is plural'], 'Pensare che takes the subjunctive.', 'subjuse'],
      ['mc', 12, 'What does "una fame da lupo" mean?', 'Great hunger', ['A bad mood', 'A strong smell', 'A fear of the dark'], 'The hunger of a wolf.'],
      ['gr', 8, 'Begin with "Secondo me": "Credo che sia rimasta."', ['Secondo me è rimasta.'], 'Secondo me takes the indicative.', 'subjuse'],
      ['gr', 4, 'Now it is about the music: "Quello non mi è piaciuto."', ['La musica non mi è piaciuta.', 'Quella non mi è piaciuta.'], 'The participle agrees with what is liked.', 'pp']] },
  flat: {
    ear: [
      ['tf', 2, 'There is a lift.', 'F', 'Purtroppo no.'],
      ['mc', 4, 'What does the large bedroom look onto?', 'The courtyard', ['The street', 'A garden', 'A church'], 'Una grande, che dà sul cortile.'],
      ['mc', 8, 'How much is the rent?', '700 euros a month', ['600 euros a month', '760 euros a month', '1,700 euros a month'], 'Settecento euro.'],
      ['gap', 11, 'gatto', 'Ho un gatto.'],
      ['mc', 13, 'When would he like to move in?', 'Early in March', ['At the end of March', 'Early in May', 'Tomorrow'], 'All\'inizio di marzo.'],
      ['tf', [0, 15], 'The owner lives in the same building.', 'N', 'She does not say where she lives.']],
    close: [
      ['it', 14, 'Perché deve chiamare entro mezzogiorno?', 'Perché ci sono altre due persone interessate.', ['altr\\w*|person\\w*|interessat\\w*'], 'Entro: "no later than".'],
      ['mc', 4, 'What does dare mean in "dà sul cortile"?', 'To look onto', ['To give', 'To belong to', 'To fall into'], 'Dare su: "to look onto", of a window or room.'],
      ['mc', 8, 'Why is it "si pagano" and not "si paga"?', 'Two things are paid', ['It is formal', 'It is in the future', 'The owner pays'], 'La luce e il gas: the verb agrees with them.', 'si'],
      ['mc', 13, 'What does ci stand for in "posso pensarci"?', 'The flat, or taking it', ['The two of us', 'The cat', 'That place'], 'Pensare a qualcosa: ci replaces a and the thing.', 'pronouns'],
      ['gr', 11, 'Now ask about one cat: "Si possono tenere animali?"', ['Si può tenere un gatto?'], 'A singular noun takes a singular verb.', 'si'],
      ['gr', 13, 'Move the pronoun to its other place: "Posso pensarci?"', ['Ci posso pensare?'], 'Both places are correct with potere.', 'neg']] },
  lost: {
    ear: [
      ['mc', 1, 'Where did he leave his rucksack?', 'On a train', ['On a bus', 'In a bar', 'In a museum'], 'Sul treno per Firenze.'],
      ['mc', 3, 'What time did the train leave?', 'About six in the evening', ['About six in the morning', 'About seven in the evening', 'At midday'], 'Verso le sei di sera.'],
      ['gap', 7, 'tasca', 'Una tasca grande davanti: "a large pocket at the front".'],
      ['tf', 10, 'His identity card was in the rucksack.', 'F', 'Niente documenti, and he shows it at the end.'],
      ['mc', 12, 'When was the rucksack handed in?', 'This morning', ['Last night', 'Yesterday afternoon', 'It was not handed in'], 'Stamattina qualcuno ha consegnato uno zaino verde.'],
      ['tf', 12, 'A cleaner found the rucksack.', 'N', 'Qualcuno: we are not told who.']],
    close: [
      ['it', 13, 'Dove c\'è scritto il suo nome?', 'Sulla prima pagina del libro.', ['libr\\w*|pagin\\w*'], 'C\'è il mio (nome).'],
      ['it', 11, 'Quando si è accorto di non avere lo zaino?', 'Appena è uscito dalla stazione.', ['stazion\\w*|uscit\\w*|usc\\w*'], 'Appena: "as soon as".'],
      ['mc', 5, 'Why is it ero and not sono stato?', 'It describes where he was at the time', ['It happened several times', 'It is more polite', 'It was a mistake'], 'The imperfect for a state in the past.', 'tenses'],
      ['mc', 11, 'In "me ne sono accorto", what does ne stand for?', 'Having left the rucksack behind', ['The station', 'The book', 'The train to Florence'], 'Accorgersi di qualcosa.', 'pronouns'],
      ['gr', 11, 'Now a woman is speaking: "Sono uscito dalla stazione."', ['Sono uscita dalla stazione.'], 'With essere the participle agrees with the subject.', 'pp'],
      ['gr', 1, 'Replace lo zaino with a pronoun: "Ho dimenticato lo zaino sul treno."', ['L\'ho dimenticato sul treno.', 'Lo ho dimenticato sul treno.'], 'Lo becomes l\' before ho.', 'pronouns']] }
};
