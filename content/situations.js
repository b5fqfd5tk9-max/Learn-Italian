/* Conversations. Written for this app; not yet checked by a native speaker.
   lines: [speaker, Italian, English, cue, other accepted versions]. Speaker 'Tu' is the learner; cue is the English prompt for that turn.
   phrases: [Italian, English, other accepted versions, note].  questions: [question, right, [wrong], why].  The order and number of
   phrases are used as saved ids, so add new ones at the end of a list. */
const SITUATIONS = [
{ id: 'bar', title: 'At the bar', it: 'Al bar', pair: 'articles', goal: 'Order a drink and something to eat, ask for extras and pay.',
  lines: [
    ['Barista', 'Buongiorno! Che cosa prende?', 'Good morning! What are you having?'],
    ['Tu', 'Buongiorno. Vorrei un cappuccino e un cornetto, per favore.', 'Good morning. I would like a cappuccino and a croissant, please.', 'Say good morning and say you would like a cappuccino and a croissant, please.', ['Buongiorno, un cappuccino e un cornetto, per favore', 'Buongiorno. Prendo un cappuccino e un cornetto, per favore', 'Buongiorno. Vorrei un cappuccino e un cornetto, grazie']],
    ['Barista', 'Il cornetto lo vuole vuoto, alla crema o alla marmellata?', 'Would you like the croissant plain, with custard or with jam?'],
    ['Tu', 'Alla crema, grazie.', 'With custard, thank you.', 'With custard, thank you.', ['Lo vorrei alla crema, grazie', 'Alla crema, per favore']],
    ['Barista', 'Al banco o al tavolo?', 'At the counter or at a table?'],
    ['Tu', "Al banco. Posso avere anche un bicchiere d'acqua?", 'At the counter. Can I also have a glass of water?', 'At the counter. Ask if you can also have a glass of water.', ["Al banco. Potrei avere anche un bicchiere d'acqua?", "Al banco. Posso avere un bicchiere d'acqua?", "Al banco. Vorrei anche un bicchiere d'acqua"]],
    ['Barista', 'Certo. Naturale o frizzante?', 'Of course. Still or sparkling?'],
    ['Tu', "Naturale, per favore. Quant'è?", 'Still, please. How much is it?', 'Still, please. Ask how much it is.', ["Naturale, grazie. Quant'è?", 'Naturale, per favore. Quanto costa?', 'Naturale, per favore. Quanto pago?']],
    ['Barista', 'Sono tre euro e cinquanta.', 'That is three euros fifty.'],
    ['Tu', 'Posso pagare con la carta?', 'Can I pay by card?', 'Ask if you can pay by card.', ['Posso pagare con carta?', 'Si può pagare con la carta?', 'Accettate la carta?']],
    ['Barista', 'Sì, certo. Ecco lo scontrino. Buona giornata!', 'Yes, of course. Here is the receipt. Have a good day!'],
    ['Tu', 'Grazie, altrettanto!', 'Thank you, you too!', 'Thank you, you too!', ['Grazie, anche a Lei', 'Grazie, buona giornata']]
  ],
  phrases: [
    ['Vorrei un caffè, per favore.', 'I would like a coffee, please.', ['Un caffè, per favore'], 'Vorrei is the conditional of volere, the polite way to ask. Voglio sounds like a demand.'],
    ["Quant'è?", 'How much is it (in all)?', ['Quanto pago?', 'Quanto costa?', 'Quanto viene?'], ''],
    ['Il conto, per favore.', 'The bill, please.', ['Posso avere il conto, per favore?', 'Mi porta il conto, per favore?'], ''],
    ['Posso pagare con la carta?', 'Can I pay by card?', ['Posso pagare con carta?'], ''],
    ["Un bicchiere d'acqua, per favore.", 'A glass of water, please.', ["Vorrei un bicchiere d'acqua, per favore"], "Di loses its vowel before acqua: d'acqua."],
    ['Che cosa mi consiglia?', 'What do you recommend? (formal)', ['Cosa mi consiglia?'], 'Mi is an indirect object, "to me", as with Latin suadere and the dative.'],
    ['Sono allergico alle noci.', 'I am allergic to nuts. (a man speaking)', ['Io sono allergico alle noci'], 'A woman says allergica. Allergico takes a, so a + le gives alle. Noci is strictly walnuts, but is often used for nuts in general: frutta a guscio is the exact term.'],
    ['Per me lo stesso.', 'The same for me.', ['Lo stesso per me', 'Anche per me'], ''],
    ['Da portare via, per favore.', 'To take away, please.', ['Da portar via, per favore', 'Da asporto, per favore'], ''],
    ['Tenga il resto.', 'Keep the change. (formal)', [], 'A Lei command, so the present subjunctive of tenere.']
  ],
  questions: [
    ['What filling does the customer choose?', 'Custard', ['Jam', 'None', 'Chocolate'], 'Alla crema means "with custard". Vuoto means "plain" (empty) and alla marmellata "with jam".'],
    ['Where does the customer have breakfast?', 'At the counter', ['At a table', 'Outside', 'At home'], 'Al banco is standing at the counter. In many bars sitting al tavolo costs more.'],
    ['How much is it?', '3.50 euros', ['3.15 euros', '13.50 euros', '3.05 euros'], 'Tre euro e cinquanta. The plural of euro is euro.']
  ],
  notice: ['<i lang="it">Al, alla, allo</i>: Italian uses <i lang="it">a</i> + article for flavours and fillings, <i lang="it">alla crema, al cioccolato, ai funghi</i>.', '<i lang="it">Lo scontrino</i>, not <i lang="it">il</i>, because the word begins with s + consonant.', '<i lang="it">Il cornetto lo vuole vuoto?</i> The object comes first and is picked up again by <i lang="it">lo</i>. This is very common in speech.', 'In much of northern Italy a <i lang="it">cornetto</i> is called a <i lang="it">brioche</i>.'] },

{ id: 'meet', title: 'Meeting someone', it: 'Piacere!', pair: 'present', goal: 'Introduce yourself, say what you do and accept an invitation.',
  lines: [
    ['Giulia', 'Ciao, sono Giulia. Di dove sei?', 'Hi, I am Giulia. Where are you from?'],
    ['Tu', 'Ciao, piacere! Sono inglese, ma sono qui in vacanza.', 'Hi, pleased to meet you! I am English, but I am here on holiday.', 'Say hi, pleased to meet you. You are English, but you are here on holiday.', ['Ciao Giulia, piacere! Sono inglese, ma sono qui in vacanza', "Ciao, piacere! Vengo dall'Inghilterra, ma sono qui in vacanza"]],
    ['Giulia', "Parli bene l'italiano! Lo studi da molto tempo?", 'You speak Italian well! Have you been studying it for a long time?'],
    ['Tu', 'Lo studio da un anno, ma devo ancora imparare molto.', 'I have been studying it for a year, but I still have a lot to learn.', 'You have been studying it for a year, but you still have to learn a lot.', ['Lo studio da un anno, ma ho ancora molto da imparare', 'Da un anno, ma devo ancora imparare molto', "Studio l'italiano da un anno, ma devo ancora imparare molto"]],
    ['Giulia', 'E che lavoro fai?', 'And what work do you do?'],
    ['Tu', 'Sono insegnante. E tu, che cosa fai?', 'I am a teacher. And you, what do you do?', 'You are a teacher. Ask what she does.', ['Sono un insegnante. E tu, che cosa fai?', "Sono un'insegnante. E tu, che cosa fai?", "Faccio l'insegnante. E tu, che cosa fai?", 'Sono insegnante. E tu, cosa fai?', 'Sono insegnante. E tu, che lavoro fai?', 'Sono insegnante. E tu?']],
    ['Giulia', 'Lavoro in una libreria in centro. Ti piace Bologna?', 'I work in a bookshop in the centre. Do you like Bologna?'],
    ['Tu', 'Sì, mi piace moltissimo. Si mangia benissimo!', 'Yes, I like it very much. The food is wonderful!', 'Yes, you like it very much. Say that one eats very well!', ['Sì, mi piace molto. Si mangia benissimo', 'Sì, mi piace moltissimo. Si mangia molto bene', 'Sì, mi piace molto. Si mangia molto bene', 'Sì, moltissimo. Si mangia benissimo']],
    ['Giulia', 'È vero! Senti, stasera esco con degli amici. Vuoi venire con noi?', 'It is true! Listen, this evening I am going out with some friends. Do you want to come with us?'],
    ['Tu', 'Volentieri! A che ora vi vedete?', 'With pleasure! What time are you meeting?', 'With pleasure! Ask what time they are meeting.', ['Volentieri! A che ora vi trovate?', 'Volentieri! A che ora vi incontrate?', 'Volentieri! A che ora?', 'Con piacere! A che ora vi vedete?', 'Volentieri! A che ora ci vediamo?']],
    ['Giulia', 'Alle otto, in Piazza Maggiore.', 'At eight, in Piazza Maggiore.'],
    ['Tu', 'Perfetto. A stasera!', 'Perfect. See you this evening!', 'Perfect. See you this evening!', ['Perfetto. A dopo', 'Benissimo. A stasera', 'Va bene. A stasera']]
  ],
  phrases: [
    ['Come ti chiami?', 'What is your name? (informal)', ['Tu come ti chiami?', 'Come ti chiami tu?'], 'Formal: come si chiama?'],
    ['Piacere di conoscerti.', 'Pleased to meet you. (informal)', ['Piacere'], 'Formal: piacere di conoscerLa.'],
    ['Di dove sei?', 'Where are you from? (informal)', ['Da dove vieni?'], 'Essere di, but venire da.'],
    ["Studio l'italiano da un anno.", 'I have been studying Italian for a year.', ['Studio italiano da un anno'], 'Italian uses the present with da for something still going on, just as Latin uses the present with iam: multos annos iam studeo.'],
    ['Che lavoro fai?', 'What work do you do? (informal)', ['Che cosa fai nella vita?', 'Cosa fai nella vita?'], ''],
    ['Mi piace molto.', 'I like it very much.', ['Mi piace moltissimo'], 'Literally "it pleases me very much": the thing liked is the subject and mi is indirect, like Latin mihi placet.'],
    ['Ti va di prendere un caffè?', 'Do you feel like having a coffee? (informal)', ['Hai voglia di prendere un caffè?', 'Vuoi prendere un caffè?'], ''],
    ['Possiamo darci del tu?', 'Can we use tu with each other?', ['Ci diamo del tu?', 'Diamoci del tu'], 'Usually the older person offers it. Until then, use Lei.'],
    ['Come si dice in italiano?', 'How do you say it in Italian?', [], 'Impersonal si: "how does one say".'],
    ['Non ho capito. Puoi ripetere?', 'I did not understand. Can you repeat that? (informal)', ['Non ho capito, puoi ripetere?', 'Non capisco. Puoi ripetere?'], 'Formal: può ripetere?']
  ],
  questions: [
    ['Where does Giulia work?', 'In a bookshop', ['In a library', 'In a school', 'In a restaurant'], 'Libreria is a false friend: it means "bookshop". A library is una biblioteca.'],
    ['How long has the visitor been studying Italian?', 'For a year', ['For a month', 'Since last week', 'For ten years'], 'Lo studio da un anno: present + da, because the studying is still going on.'],
    ['When and where are they meeting?', 'At eight, in the main square', ['At seven, at the bookshop', 'At eight, at the station', 'At nine, in a restaurant'], 'Alle otto, in Piazza Maggiore.']
  ],
  notice: ['Giulia uses <i lang="it">tu</i> at once, as younger people usually do with each other. With strangers in shops, hotels and offices, use <i lang="it">Lei</i>.', '<i lang="it">Sono insegnante</i>: jobs need no article after <i lang="it">essere</i>.', '<i lang="it">Esco stasera</i>: the present is enough for a plan in the near future.'] },

{ id: 'hotel', title: 'Checking in', it: 'In albergo', pair: 'numbers', goal: 'Check in, ask about breakfast and the room, and report a problem.',
  lines: [
    ['Receptionist', 'Buonasera, mi dica.', 'Good evening, how can I help?'],
    ['Tu', 'Buonasera. Ho prenotato una camera per due notti.', 'Good evening. I have booked a room for two nights.', 'Say good evening. You have booked a room for two nights.', ['Buonasera. Ho una prenotazione per due notti', 'Buonasera. Ho prenotato una stanza per due notti']],
    ['Receptionist', 'A che nome, scusi?', 'In what name, please?'],
    ['Tu', 'A nome Taylor. Ecco il passaporto.', 'In the name of Taylor. Here is the passport.', 'In the name of Taylor. Here is the passport.', ['Taylor. Ecco il passaporto', 'A nome Taylor. Ecco il mio passaporto', 'Taylor. Ecco il mio passaporto']],
    ['Receptionist', 'Grazie. Una camera matrimoniale con bagno, giusto?', 'Thank you. A double room with a bathroom, is that right?'],
    ['Tu', 'Sì. La colazione è compresa?', 'Yes. Is breakfast included?', 'Yes. Ask if breakfast is included.', ['Sì. La colazione è inclusa?', 'Sì, giusto. La colazione è compresa?', 'Sì. È compresa la colazione?']],
    ['Receptionist', 'Sì, è compresa. Si fa colazione dalle sette e mezza alle dieci, al primo piano.', 'Yes, it is included. Breakfast is from half past seven to ten, on the first floor.'],
    ['Tu', "Benissimo. C'è il wi-fi in camera?", 'Great. Is there wi-fi in the room?', 'Great. Ask if there is wi-fi in the room.', ["Benissimo. C'è il wifi in camera?", "Perfetto. C'è il wi-fi in camera?", "Benissimo. C'è il wi-fi nella camera?"]],
    ['Receptionist', 'Certo, trova la password in camera. La Sua è la duecentoquattordici, al secondo piano.', 'Of course, you will find the password in the room. Yours is number two hundred and fourteen, on the second floor.'],
    ['Tu', "Grazie. Un'ultima cosa: a che ora devo lasciare la camera?", 'Thank you. One last thing: what time do I have to leave the room?', 'Thank you. One last thing: ask what time you have to leave the room.', ["Grazie. Un'ultima cosa: a che ora devo lasciare la stanza?", "Grazie. Un'ultima cosa: entro che ora devo lasciare la camera?"]],
    ['Receptionist', 'Entro le undici. Se vuole, può lasciare i bagagli qui.', 'By eleven. If you like, you can leave your luggage here.'],
    ['Tu', 'Perfetto, grazie mille. Buona serata!', 'Perfect, thank you very much. Have a good evening!', 'Perfect, thank you very much. Have a good evening!', ['Perfetto, grazie mille. Buonasera', 'Perfetto, molte grazie. Buona serata']]
  ],
  phrases: [
    ['Ho prenotato una camera.', 'I have booked a room.', ['Ho prenotato una stanza', 'Ho una prenotazione'], ''],
    ['La colazione è compresa?', 'Is breakfast included?', ['La colazione è inclusa?', 'È compresa la colazione?'], 'The participle agrees with colazione: compresa.'],
    ['A che ora è la colazione?', 'What time is breakfast?', ["A che ora si fa colazione?", "A che ora c'è la colazione?"], ''],
    ["L'aria condizionata non funziona.", 'The air conditioning is not working.', ['Non funziona l\'aria condizionata'], 'Funzionare is for machines. Lavorare is for people.'],
    ["Non c'è acqua calda.", 'There is no hot water.', ["Non c'è l'acqua calda", "Manca l'acqua calda"], ''],
    ['Ho perso la chiave.', 'I have lost the key.', ['Ho perso le chiavi'], ''],
    ['Vorrei una camera più tranquilla.', 'I would like a quieter room.', ['Vorrei una stanza più tranquilla'], ''],
    ['Posso lasciare qui i bagagli?', 'Can I leave my luggage here?', ['Posso lasciare i bagagli qui?', 'Posso lasciare qui le valigie?', 'Posso lasciare le valigie qui?'], 'No possessive is needed: it is clear whose luggage it is.'],
    ['A che piano è la camera?', 'What floor is the room on?', ['A che piano è la stanza?', 'La camera a che piano è?', 'Su che piano è la camera?'], ''],
    ['Può chiamarmi un taxi?', 'Can you call me a taxi? (formal)', ['Mi può chiamare un taxi?', 'Può chiamare un taxi?', 'Mi chiama un taxi?'], 'With potere the pronoun can join the infinitive or go before the whole group.']
  ],
  questions: [
    ['When does breakfast start?', 'At 7:30', ['At 7:00', 'At 6:30', 'At 10:00'], 'Dalle sette e mezza alle dieci: from half past seven to ten.'],
    ['What is the room number?', '214', ['204', '240', '114'], 'Duecentoquattordici: due + cento + quattordici, written as one word.'],
    ['By when must the guest leave the room?', '11:00', ['10:00', '12:00', '7:30'], 'Entro le undici: by eleven. Entro sets a limit; dopo le undici would be "after eleven".']
  ],
  notice: ['The receptionist writes <i lang="it">La Sua</i> with a capital: it is the possessive of <i lang="it">Lei</i>, "yours".', '<i lang="it">Una camera matrimoniale</i> has a double bed. <i lang="it">Una camera doppia</i> usually has two single beds, and <i lang="it">una singola</i> one.', '<i lang="it">Primo piano</i> is the floor above the ground floor, <i lang="it">il pianterreno</i>, as in Britain.'] },

{ id: 'train', title: 'At the station', it: 'Alla stazione', pair: 'numbers', goal: 'Buy a ticket, compare trains and find the platform.',
  lines: [
    ['Tu', 'Buongiorno. Un biglietto per Firenze, per favore.', 'Good morning. A ticket to Florence, please.', 'Say good morning and ask for a ticket to Florence, please.', ['Buongiorno. Vorrei un biglietto per Firenze, per favore', 'Buongiorno. Vorrei un biglietto per Firenze']],
    ['Impiegata', 'Solo andata o andata e ritorno?', 'Single or return?'],
    ['Tu', 'Andata e ritorno. A che ora parte il prossimo treno?', 'Return. What time does the next train leave?', 'Return. Ask what time the next train leaves.', ['Andata e ritorno, per favore. A che ora parte il prossimo treno?', 'Andata e ritorno. Quando parte il prossimo treno?', "Andata e ritorno. A che ora c'è il prossimo treno?"]],
    ['Impiegata', "Il prossimo parte alle dieci e venti, ma è un regionale. Alle undici meno dieci c'è una Freccia.", 'The next one leaves at twenty past ten, but it is a regional train. At ten to eleven there is a Freccia.'],
    ['Tu', 'Qual è il più veloce?', 'Which is the faster?', 'Ask which is the faster.', ['Quale è il più veloce?', 'Quale treno è più veloce?', 'Qual è più veloce?', 'Qual è il treno più veloce?']],
    ['Impiegata', 'La Freccia: ci mette quaranta minuti. Il regionale ci mette quasi due ore.', 'The Freccia: it takes forty minutes. The regional train takes almost two hours.'],
    ['Tu', 'Allora prendo la Freccia. Devo cambiare?', 'Then I will take the Freccia. Do I have to change?', 'Then you will take the Freccia. Ask if you have to change.', ['Allora prendo la Freccia. Bisogna cambiare?', 'Prendo la Freccia. Devo cambiare?', 'Allora prendo la Freccia. Devo cambiare treno?']],
    ['Impiegata', 'No, è un treno diretto. Quando vuole tornare?', 'No, it is a direct train. When do you want to come back?'],
    ['Tu', 'Domani sera, verso le sei.', 'Tomorrow evening, at about six.', 'Tomorrow evening, at about six.', ['Domani sera, alle sei circa', 'Domani sera verso le diciotto', 'Vorrei tornare domani sera, verso le sei']],
    ['Impiegata', 'Va bene. Sono cinquantotto euro in tutto.', 'All right. That is fifty-eight euros in all.'],
    ['Tu', 'Ecco. Da quale binario parte?', 'Here you are. Which platform does it leave from?', 'Here you are. Ask which platform it leaves from.', ['Ecco a Lei. Da quale binario parte?', 'Ecco. Da che binario parte?', 'Ecco. Da quale binario parte il treno?']],
    ['Impiegata', 'Dal binario sedici. Buon viaggio!', 'From platform sixteen. Have a good journey!'],
    ['Tu', 'Grazie, arrivederci!', 'Thank you, goodbye!', 'Thank you, goodbye!', ['Grazie mille, arrivederci', 'Grazie, buona giornata']]
  ],
  phrases: [
    ['Un biglietto di andata e ritorno, per favore.', 'A return ticket, please.', ['Un biglietto andata e ritorno, per favore', 'Vorrei un biglietto di andata e ritorno, per favore'], 'A single is un biglietto di sola andata.'],
    ['A che ora parte il treno per Roma?', 'What time does the train to Rome leave?', ['Quando parte il treno per Roma?'], 'Partire per, but andare a: vado a Roma.'],
    ['Da quale binario parte?', 'Which platform does it leave from?', ['Da che binario parte?'], ''],
    ['Il treno è in ritardo.', 'The train is late.', ['Il treno è in ritardo di dieci minuti'], ''],
    ['Quanto tempo ci mette?', 'How long does it take?', ['Quanto ci mette?', 'Quanto ci vuole?', 'Quanto tempo ci vuole?'], 'Metterci has a person or train as its subject. Volerci has the time: ci vogliono due ore.'],
    ['È libero questo posto?', 'Is this seat free?', ['Questo posto è libero?'], ''],
    ['Questo treno ferma a Pisa?', 'Does this train stop at Pisa?', ['Questo treno si ferma a Pisa?', 'Il treno ferma a Pisa?'], ''],
    ['Ho perso il treno.', 'I have missed the train.', [], 'Perdere is both "lose" and "miss".'],
    ['Dove devo scendere?', 'Where do I have to get off?', ['Dove scendo?'], ''],
    ['Dove posso comprare i biglietti?', 'Where can I buy the tickets?', ['Dove si comprano i biglietti?', 'Dove posso comprare un biglietto?'], '']
  ],
  questions: [
    ['When does the faster train leave?', 'At 10:50', ['At 10:20', 'At 11:10', 'At 12:10'], 'Alle undici meno dieci: "eleven minus ten". The regional leaves at 10:20.'],
    ['How long does the regional train take?', 'Almost two hours', ['Forty minutes', 'Exactly one hour', 'More than three hours'], 'Ci mette quasi due ore. Quasi means "almost" (and is the Latin word).'],
    ['Which platform is it?', '16', ['6', '60', '17'], 'Dal binario sedici.']
  ],
  notice: ['<i lang="it">Freccia</i> is the name of a family of fast trains. They have reserved seats. <i lang="it">Regionali</i> do not.', 'A paper ticket for a regional train has to be stamped (<i lang="it">convalidare il biglietto</i>) in the machine before you get on.', '<i lang="it">Qual è</i> has no apostrophe. Timetables and announcements use the 24-hour clock: <i lang="it">le diciotto e dieci</i>.'] },

{ id: 'street', title: 'Asking the way', it: 'Per strada', pair: 'imper', goal: 'Ask for directions, follow them and ask someone to repeat.',
  lines: [
    ['Tu', "Scusi, signora, sa dov'è il Museo Archeologico?", 'Excuse me, madam, do you know where the Archaeological Museum is?', 'Say excuse me, madam, and ask if she knows where the Archaeological Museum is.', ["Scusi, signora, dov'è il Museo Archeologico?", "Mi scusi, signora, sa dov'è il Museo Archeologico?"]],
    ['Signora', 'Sì, non è lontano. Vada sempre dritto fino alla piazza.', 'Yes, it is not far. Go straight on as far as the square.'],
    ['Tu', 'Fino alla piazza. E poi?', 'As far as the square. And then?', 'As far as the square. And then?', ['Fino alla piazza. E dopo?']],
    ['Signora', 'Poi giri a sinistra in Via Garibaldi e attraversi il ponte.', 'Then turn left into Via Garibaldi and cross the bridge.'],
    ['Tu', 'Mi scusi, può ripetere più lentamente?', 'I am sorry, can you repeat that more slowly?', 'Say sorry, and ask if she can repeat that more slowly.', ['Scusi, può ripetere più lentamente?', 'Mi scusi, può ripetere più piano?', 'Scusi, può ripetere più lentamente, per favore?']],
    ['Signora', 'Certo. Giri a sinistra, attraversi il ponte e prenda la seconda strada a destra.', 'Of course. Turn left, cross the bridge and take the second road on the right.'],
    ['Tu', 'La seconda a destra. È lontano a piedi?', 'The second on the right. Is it far on foot?', 'The second on the right. Ask if it is far on foot.', ['La seconda strada a destra. È lontano a piedi?']],
    ['Signora', 'No, sono dieci minuti. Il museo è accanto alla chiesa, di fronte alla farmacia.', 'No, it is ten minutes. The museum is next to the church, opposite the chemist.'],
    ['Tu', "C'è anche un autobus?", 'Is there a bus as well?', 'Ask if there is a bus as well.', ["C'è un autobus?"]],
    ['Signora', "Sì, può prendere il numero dodici. La fermata è all'angolo.", 'Yes, you can take the number twelve. The stop is at the corner.'],
    ['Tu', 'Grazie mille, è stata molto gentile!', 'Thank you very much, you have been very kind!', 'Thank her very much and say she has been very kind.', ['Grazie mille, Lei è stata molto gentile', 'Grazie mille, è molto gentile', 'Molte grazie, è stata molto gentile', 'Grazie mille, è stata gentilissima']],
    ['Signora', 'Di niente, si figuri!', 'Not at all, do not mention it!']
  ],
  phrases: [
    ["Scusi, dov'è la stazione?", 'Excuse me, where is the station? (formal)', ["Mi scusi, dov'è la stazione?", "Scusi, sa dov'è la stazione?"], ''],
    ['Come si arriva al museo?', 'How do you get to the museum?', ['Come arrivo al museo?', 'Come si va al museo?', 'Come posso arrivare al museo?'], ''],
    ['Mi sono perso.', 'I am lost. (a man speaking)', ['Mi sono persa'], 'A woman says mi sono persa. Reflexive verbs take essere, so the participle agrees.'],
    ['Può ripetere, per favore?', 'Can you repeat that, please? (formal)', ['Può ripetere?', 'Potrebbe ripetere, per favore?'], ''],
    ['Vada sempre dritto.', 'Go straight on. (formal)', ['Sempre dritto'], 'Vada is the present subjunctive used as a command, like Latin eat.'],
    ['Giri a sinistra al semaforo.', 'Turn left at the traffic lights. (formal)', ['Al semaforo giri a sinistra'], 'To a friend: gira a sinistra.'],
    ['Prenda la prima a destra.', 'Take the first on the right. (formal)', ['Prenda la prima strada a destra'], 'To a friend: prendi la prima a destra.'],
    ['È lontano da qui?', 'Is it far from here?', ['È lontano?', 'È molto lontano da qui?'], ''],
    ['Dove si prende l\'autobus?', 'Where do you catch the bus?', ["Dove posso prendere l'autobus?", "Dove prendo l'autobus?"], ''],
    ["C'è una farmacia qui vicino?", 'Is there a chemist near here?', ["C'è una farmacia vicino?", "C'è una farmacia da queste parti?", "C'è una farmacia vicino a qui?"], '']
  ],
  questions: [
    ['What do you do at the square?', 'Turn left', ['Turn right', 'Go straight on', 'Take the bus'], 'Giri a sinistra. Left is sinistra, the Latin word unchanged.'],
    ['What is opposite the museum?', 'A chemist', ['A church', 'A bridge', 'A bus stop'], 'Di fronte alla farmacia. The church is next to it: accanto alla chiesa.'],
    ['Which bus goes there?', 'Number 12', ['Number 2', 'Number 20', 'Number 10'], 'Il numero dodici.']
  ],
  notice: ['The directions are all <i lang="it">Lei</i> commands, which are present subjunctives: <i lang="it">giri, attraversi</i> from -are verbs, but <i lang="it">vada, prenda</i>. Compare the Latin jussive subjunctive: <i>eat</i>, "let him go".', '<i lang="it">È stata gentile</i>: with a woman addressed as <i lang="it">Lei</i> the participle is feminine. To a man, <i lang="it">è stato gentile</i>.', 'Repeating the last instruction as a question gives you time and shows what you have understood.'] },

{ id: 'weekend', title: 'How was your weekend?', it: 'Il fine settimana', pair: 'tenses', goal: 'Tell a short story in the past and ask someone about theirs.',
  lines: [
    ['Luca', "Allora, com'è andato il fine settimana?", 'So, how did the weekend go?'],
    ['Tu', 'Benissimo! Sono andato al mare con degli amici.', 'Very well! I went to the seaside with some friends.', 'Very well! You went to the seaside with some friends.', ['Benissimo! Sono andata al mare con degli amici', 'Benissimo! Sono andato al mare con alcuni amici', 'Benissimo! Sono andata al mare con alcuni amici', 'Molto bene! Sono andato al mare con degli amici', 'Molto bene! Sono andata al mare con degli amici']],
    ['Luca', "Che bello! E com'era il tempo?", 'How nice! And what was the weather like?'],
    ['Tu', "Sabato c'era il sole, ma domenica pioveva.", 'On Saturday it was sunny, but on Sunday it was raining.', 'On Saturday it was sunny, but on Sunday it was raining.', ["Sabato c'era il sole, ma domenica ha piovuto", "Sabato c'era sole, ma domenica pioveva"]],
    ['Luca', 'Peccato! E che cosa avete fatto domenica?', 'What a pity! And what did you do on Sunday?'],
    ['Tu', 'Abbiamo visitato un castello e poi abbiamo mangiato in una trattoria.', 'We visited a castle and then we ate in a trattoria.', 'You (all) visited a castle and then ate in a trattoria.', ['Abbiamo visitato un castello e abbiamo mangiato in una trattoria', 'Abbiamo visitato un castello, poi abbiamo mangiato in una trattoria']],
    ['Luca', 'Avete mangiato bene?', 'Did you eat well?'],
    ['Tu', 'Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, che cosa hai fatto?', 'Yes, I had the spaghetti with clams. They were delicious. And you, what did you do?', 'Yes, you had the spaghetti with clams. They were delicious. Ask what he did.', ['Sì, ho mangiato gli spaghetti alle vongole. Erano buonissimi. E tu, che cosa hai fatto?', 'Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, cosa hai fatto?', "Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, cos'hai fatto?", 'Sì, ho mangiato gli spaghetti alle vongole. Erano buonissimi. E tu, cosa hai fatto?']],
    ['Luca', 'Niente di speciale. Ero stanco, così sono rimasto a casa e ho visto un film.', 'Nothing special. I was tired, so I stayed at home and watched a film.'],
    ['Tu', 'Ti è piaciuto?', 'Did you like it?', 'Ask if he liked it.', ['Ti è piaciuto il film?']],
    ['Luca', 'Così così. Era troppo lungo e mi sono addormentato!', 'So-so. It was too long and I fell asleep!'],
    ['Tu', 'La prossima volta vieni con noi!', 'Next time come with us!', 'Next time, tell him to come with you (all)!', ['La prossima volta devi venire con noi', 'Vieni con noi la prossima volta']]
  ],
  phrases: [
    ["Com'è andata?", 'How did it go?', ["Com'è andato?"], 'The feminine andata refers to nothing in particular, "the thing".'],
    ['Che cosa hai fatto ieri?', 'What did you do yesterday? (informal)', ['Cosa hai fatto ieri?', "Cos'hai fatto ieri?", "Che cos'hai fatto ieri?"], ''],
    ['Sono rimasto a casa.', 'I stayed at home. (a man speaking)', ['Sono rimasta a casa', 'Sono restato a casa', 'Sono stato a casa'], 'A woman says sono rimasta.'],
    ['Mi sono divertito molto.', 'I enjoyed myself a lot. (a man speaking)', ['Mi sono divertita molto', 'Mi sono divertito moltissimo', 'Mi sono divertita moltissimo'], 'A woman says mi sono divertita.'],
    ['Faceva molto caldo.', 'It was very hot. (the weather)', [], 'The imperfect for the background, and fare for the weather.'],
    ['Mentre mangiavamo, ha cominciato a piovere.', 'While we were eating, it began to rain.', ['Mentre mangiavamo ha iniziato a piovere', 'Mentre mangiavamo è cominciato a piovere'], 'Imperfect for what was going on, passato prossimo for what interrupted it, the same contrast as in Latin.'],
    ['Non ci sono mai stato.', 'I have never been there. (a man speaking)', ['Non ci sono mai stata'], 'Ci means "there". Mai sits between the auxiliary and the participle.'],
    ['Che peccato!', 'What a pity!', ['Peccato'], 'From Latin peccatum, "fault, sin".'],
    ['Che bello!', 'How nice!', [], 'Che + adjective, where English has "how".'],
    ["L'anno scorso sono andato in Sicilia.", 'Last year I went to Sicily. (a man speaking)', ["L'anno scorso sono andata in Sicilia", "Sono andato in Sicilia l'anno scorso", "Sono andata in Sicilia l'anno scorso"], 'In with regions, countries and large islands; a with towns.']
  ],
  questions: [
    ['What was the weather like on Sunday?', 'It was raining', ['It was sunny', 'It was snowing', 'It was windy'], "Sabato c'era il sole, ma domenica pioveva."],
    ['What did Luca do?', 'He stayed at home and watched a film', ['He went to the seaside', 'He visited a castle', 'He ate in a trattoria'], 'Sono rimasto a casa e ho visto un film.'],
    ['Why did he not think much of the film?', 'It was too long', ['It was too sad', 'It was too noisy', 'He had already seen it'], 'Era troppo lungo e mi sono addormentato.']
  ],
  notice: ['Events are in the passato prossimo (<i lang="it">sono andato, abbiamo visitato</i>). Weather, feelings and descriptions are in the imperfect (<i lang="it">pioveva, ero stanco, erano buonissimi</i>).', '<i lang="it">Ti è piaciuto?</i> Piacere takes <i lang="it">essere</i>, and the participle agrees with the thing liked: <i lang="it">ti sono piaciuti gli spaghetti?</i>', '<i lang="it">Domenica</i> alone means "on Sunday". <i lang="it">La domenica</i> means "on Sundays".'] }
];
