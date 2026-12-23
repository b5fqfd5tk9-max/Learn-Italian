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
  notice: ['<i lang="it">La Sua</i> is often written with a capital: it is the possessive of <i lang="it">Lei</i>, "yours".', '<i lang="it">Una camera matrimoniale</i> has a double bed. <i lang="it">Una camera doppia</i> usually has two single beds, and <i lang="it">una singola</i> one.', '<i lang="it">Primo piano</i> is the floor above the ground floor, <i lang="it">il pianterreno</i>, as in Britain.'] },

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
    ['Il treno è in ritardo.', 'The train is late.', [], ''],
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
    ['Marta', "Allora, com'è andato il fine settimana?", 'So, how did the weekend go?'],
    ['Tu', 'Benissimo! Sono andato al mare con degli amici.', 'Very well! I went to the seaside with some friends.', 'Very well! You went to the seaside with some friends.', ['Benissimo! Sono andata al mare con degli amici', 'Benissimo! Sono andato al mare con alcuni amici', 'Benissimo! Sono andata al mare con alcuni amici', 'Molto bene! Sono andato al mare con degli amici', 'Molto bene! Sono andata al mare con degli amici']],
    ['Marta', "Che bello! E com'era il tempo?", 'How nice! And what was the weather like?'],
    ['Tu', "Sabato c'era il sole, ma domenica pioveva.", 'On Saturday it was sunny, but on Sunday it was raining.', 'On Saturday it was sunny, but on Sunday it was raining.', ["Sabato c'era il sole, ma domenica ha piovuto", "Sabato c'era sole, ma domenica pioveva"]],
    ['Marta', 'Peccato! E che cosa avete fatto domenica?', 'What a pity! And what did you do on Sunday?'],
    ['Tu', 'Abbiamo visitato un castello e poi abbiamo mangiato in una trattoria.', 'We visited a castle and then we ate in a trattoria.', 'You (all) visited a castle and then ate in a trattoria.', ['Abbiamo visitato un castello e abbiamo mangiato in una trattoria', 'Abbiamo visitato un castello, poi abbiamo mangiato in una trattoria']],
    ['Marta', 'Avete mangiato bene?', 'Did you eat well?'],
    ['Tu', 'Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, che cosa hai fatto?', 'Yes, I had the spaghetti with clams. They were delicious. And you, what did you do?', 'Yes, you had the spaghetti with clams. They were delicious. Ask what she did.', ['Sì, ho mangiato gli spaghetti alle vongole. Erano buonissimi. E tu, che cosa hai fatto?', 'Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, cosa hai fatto?', "Sì, ho preso gli spaghetti alle vongole. Erano buonissimi. E tu, cos'hai fatto?", 'Sì, ho mangiato gli spaghetti alle vongole. Erano buonissimi. E tu, cosa hai fatto?']],
    ['Marta', 'Niente di speciale. Ero stanca, così sono rimasta a casa e ho visto un film.', 'Nothing special. I was tired, so I stayed at home and watched a film.'],
    ['Tu', 'Ti è piaciuto?', 'Did you like it?', 'Ask if she liked it.', ['Ti è piaciuto il film?']],
    ['Marta', 'Così così. Era troppo lungo e mi sono addormentata!', 'So-so. It was too long and I fell asleep!'],
    ['Tu', 'La prossima volta vieni con noi!', 'Next time come with us!', 'Next time, tell her to come with you (all)!', ['La prossima volta devi venire con noi', 'Vieni con noi la prossima volta']]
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
    ['What did Marta do?', 'She stayed at home and watched a film', ['She went to the seaside', 'She visited a castle', 'She ate in a trattoria'], 'Sono rimasta a casa e ho visto un film.'],
    ['Why did she not think much of the film?', 'It was too long', ['It was too sad', 'It was too noisy', 'She had already seen it'], 'Era troppo lungo e mi sono addormentata.']
  ],
  notice: ['Events are in the passato prossimo (<i lang="it">sono andato, abbiamo visitato</i>). Weather, feelings and descriptions are in the imperfect (<i lang="it">pioveva, ero stanca, erano buonissimi</i>).', '<i lang="it">Ti è piaciuto?</i> Piacere takes <i lang="it">essere</i>, and the participle agrees with the thing liked: <i lang="it">ti sono piaciuti gli spaghetti?</i>', '<i lang="it">Domenica</i> alone means "on Sunday". <i lang="it">La domenica</i> means "on Sundays".'] },

{ id: 'rest', title: 'At the restaurant', it: 'Al ristorante', pair: 'pronouns', goal: 'Give your booking, order a meal for two, mention an allergy and ask for the bill.',
  lines: [
    ['Cameriera', 'Buonasera. Avete prenotato?', 'Good evening. Have you booked?'],
    ['Tu', 'Buonasera. Sì, ho prenotato un tavolo per due, per le otto.', 'Good evening. Yes, I booked a table for two, for eight o\'clock.', 'Say good evening. Yes, you booked a table for two, for eight o\'clock.', ['Buonasera. Sì, ho prenotato un tavolo per due alle otto', 'Buonasera. Sì, ho prenotato per due, per le otto', 'Buonasera. Sì, abbiamo prenotato un tavolo per due, per le otto', 'Sì, ho prenotato un tavolo per due, per le otto']],
    ['Cameriera', 'Prego, da questa parte. Che cosa vi porto da bere?', 'This way, please. What can I bring you to drink?'],
    ['Tu', "Una bottiglia d'acqua naturale e mezzo litro di vino rosso, per favore.", 'A bottle of still water and half a litre of red wine, please.', 'Ask for a bottle of still water and half a litre of red wine, please.', ["Una bottiglia d'acqua naturale e mezzo litro di rosso, per favore", "Vorremmo una bottiglia d'acqua naturale e mezzo litro di vino rosso, per favore", "Una bottiglia di acqua naturale e mezzo litro di vino rosso, per favore"]],
    ['Cameriera', 'Subito. Siete pronti per ordinare?', 'Right away. Are you ready to order?'],
    ['Tu', 'Quasi. Che cosa ci consiglia?', 'Almost. What do you recommend to us?', 'Almost. Ask what she recommends to you both.', ['Quasi. Cosa ci consiglia?', 'Non ancora. Che cosa ci consiglia?', 'Quasi. Lei che cosa ci consiglia?']],
    ['Cameriera', 'Come primo vi consiglio i ravioli al burro e salvia. Li facciamo noi.', 'As a first course I recommend the ravioli with butter and sage. We make them ourselves.'],
    ['Tu', 'Allora li prendiamo. Ci sono noci? Sono allergico.', 'Then we will have them. Are there nuts in them? I am allergic.', 'Then you will both have them. Ask if there are nuts, and say you are allergic.', ['Allora li prendiamo. Ci sono noci? Sono allergica', 'Li prendiamo. Ci sono noci? Sono allergico', 'Allora prendiamo i ravioli. Ci sono noci? Sono allergico', 'Allora li prendiamo. Ci sono delle noci? Sono allergico']],
    ['Cameriera', 'No, stia tranquillo. E come secondo?', 'No, do not worry. And as a main course?'],
    ['Tu', 'Per me il pesce del giorno, e per la mia amica una bistecca ben cotta.', 'For me the fish of the day, and for my friend a well-done steak.', 'For you the fish of the day, and for your friend (a woman) a well-done steak.', ['Per me il pesce del giorno e per la mia amica la bistecca ben cotta', 'Il pesce del giorno per me e una bistecca ben cotta per la mia amica']],
    ['Cameriera', 'Benissimo, arrivo subito con il vino.', 'Very good, I will be right back with the wine.'],
    ['Cameriera', 'Vi è piaciuto tutto? Volete un dolce?', '(After the meal.) Did you enjoy everything? Would you like a dessert?'],
    ['Tu', 'Era tutto buonissimo, grazie. Un tiramisù e due cucchiaini, per favore.', 'Everything was delicious, thank you. One tiramisù and two teaspoons, please.', 'Everything was delicious, thank you. Ask for one tiramisù and two teaspoons, please.', ['Era tutto squisito, grazie. Un tiramisù e due cucchiaini, per favore', 'Era tutto molto buono, grazie. Un tiramisù e due cucchiaini, per favore', 'Era tutto buonissimo, grazie. Un tiramisù con due cucchiaini, per favore']],
    ['Cameriera', 'Certo, ve lo porto subito.', 'Of course, I will bring it to you right away.'],
    ['Tu', 'Grazie. E poi ci porta il conto, per favore?', 'Thank you. And then will you bring us the bill, please?', 'Thank you. Ask her to bring you both the bill afterwards, please.', ['Grazie. Poi ci porta il conto, per favore?', 'Grazie. E poi ci può portare il conto, per favore?', 'Grazie. E poi il conto, per favore', 'Grazie. E poi può portarci il conto, per favore?']]
  ],
  phrases: [
    ['Vorrei prenotare un tavolo per due.', 'I would like to book a table for two.', ['Vorrei prenotare un tavolo per due persone'], 'With a time: per stasera alle otto.'],
    ['Avete un tavolo libero?', 'Do you have a free table?', ["C'è un tavolo libero?"], 'A shop or restaurant is usually addressed as voi, even when you are talking to one person.'],
    ['Come primo prendo gli gnocchi.', 'As a first course I will have the gnocchi.', ['Per primo prendo gli gnocchi', 'Di primo prendo gli gnocchi'], 'Il primo is pasta, rice or soup; il secondo is meat or fish. Gli, because the word begins with gn.'],
    ['Che cosa avete come contorno?', 'What do you have as a side dish?', ['Cosa avete come contorno?', 'Cosa avete di contorno?', 'Che cosa avete di contorno?'], 'Vegetables and salad are ordered separately from the secondo.'],
    ['Me lo può portare senza formaggio?', 'Can you bring it to me without cheese? (formal)', ['Può portarmelo senza formaggio?', 'Me lo porta senza formaggio?'], 'Mi becomes me before lo. The pair goes before può or joins on to portare.'],
    ['Avete piatti vegetariani?', 'Do you have vegetarian dishes?', ['Avete dei piatti vegetariani?', 'Ci sono piatti vegetariani?'], ''],
    ['Un altro po\' di pane, per favore.', 'A little more bread, please.', ["Ancora un po' di pane, per favore", "Vorrei un altro po' di pane, per favore"], "Po' is short for poco, so it has an apostrophe and not an accent."],
    ['Non ho ordinato questo.', 'I did not order this.', ['Questo non l\'ho ordinato', 'Io non ho ordinato questo'], 'Politer with scusi in front.'],
    ['Il servizio è compreso?', 'Is service included?', ['È compreso il servizio?', 'Il servizio è incluso?'], 'The coperto on the bill is a cover charge for each person, not a tip.'],
    ['Possiamo pagare separatamente?', 'Can we pay separately?', ['Possiamo fare conti separati?', 'Possiamo avere conti separati?'], '']
  ],
  questions: [
    ['What do they both have as a first course?', 'Ravioli with butter and sage', ['Gnocchi with butter and sage', 'Fish soup', 'Risotto'], 'I ravioli al burro e salvia. Li facciamo noi: "we make them ourselves".'],
    ['Who has the steak?', 'His friend', ['He does', 'Both of them', 'Nobody'], 'Per la mia amica una bistecca ben cotta. He has the fish.'],
    ['What do they order for dessert?', 'One tiramisù to share', ['Two tiramisùs', 'Two ice creams', 'Nothing'], 'Un tiramisù e due cucchiaini: one dessert, two teaspoons.']
  ],
  notice: ['Pronouns before the verb: <i lang="it">vi porto</i> "I bring you", <i lang="it">ci consiglia</i> "you recommend to us", <i lang="it">li prendiamo</i> "we will have them".', '<i lang="it">Ve lo porto</i>: before <i lang="it">lo</i>, <i lang="it">vi</i> becomes <i lang="it">ve</i>, and the indirect pronoun comes first.', 'The present is used for offers and decisions where English has "will": <i lang="it">ve lo porto subito</i>.', '<i lang="it">Vi è piaciuto tutto?</i> Literally "was everything pleasing to you?", with <i lang="it">essere</i>.'] },

{ id: 'pharm', title: 'At the pharmacy', it: 'In farmacia', pair: 'imper', goal: 'Say what is wrong, answer questions about it and understand how to take a medicine.',
  lines: [
    ['Farmacista', 'Buongiorno, mi dica.', 'Good morning, how can I help? (Literally "tell me".)'],
    ['Tu', "Buongiorno. Mi fa male la gola e ho un po' di febbre.", 'Good morning. My throat hurts and I have a slight temperature.', 'Say good morning. Your throat hurts and you have a slight temperature.', ["Buongiorno. Ho mal di gola e un po' di febbre", "Buongiorno. Ho mal di gola e ho un po' di febbre", "Mi fa male la gola e ho un po' di febbre"]],
    ['Farmacista', 'Da quanto tempo sta male?', 'How long have you been ill?'],
    ['Tu', 'Da due giorni. Ho anche la tosse.', 'For two days. I also have a cough.', 'For two days. You also have a cough.', ['Sto male da due giorni. Ho anche la tosse', 'Da due giorni, e ho anche la tosse']],
    ['Farmacista', 'È una tosse secca o grassa?', 'Is it a dry cough or a chesty one?'],
    ['Tu', 'Secca. Di notte non riesco a dormire.', 'Dry. At night I cannot get to sleep.', 'Dry. You cannot manage to sleep at night.', ['È secca. Di notte non riesco a dormire', 'Secca. Non riesco a dormire di notte', 'Secca. La notte non riesco a dormire']],
    ['Farmacista', 'È allergico a qualche medicina?', 'Are you allergic to any medicine?'],
    ['Tu', 'Sì, sono allergico alla penicillina.', 'Yes, I am allergic to penicillin.', 'Yes, you are allergic to penicillin.', ['Sì, sono allergica alla penicillina', 'Sì, alla penicillina']],
    ['Farmacista', 'Va bene. Allora prenda questo sciroppo tre volte al giorno, dopo i pasti.', 'All right. Then take this syrup three times a day, after meals.'],
    ['Tu', 'Per quanti giorni lo devo prendere?', 'For how many days do I have to take it?', 'Ask for how many days you have to take it.', ['Per quanti giorni devo prenderlo?', 'Per quanto tempo lo devo prendere?', 'Per quanto tempo devo prenderlo?']],
    ['Farmacista', 'Per cinque giorni. Se la febbre non passa, vada dal medico.', 'For five days. If the temperature does not go away, go to the doctor.'],
    ['Tu', "D'accordo. Ho bisogno della ricetta?", 'All right. Do I need a prescription?', 'All right. Ask if you need a prescription.', ["D'accordo. Ci vuole la ricetta?", 'Va bene. Ho bisogno della ricetta?', "D'accordo. Serve la ricetta?", "D'accordo. Ho bisogno di una ricetta?"]],
    ['Farmacista', 'No, per questo no. E si riposi!', 'No, not for this. And get some rest!'],
    ['Tu', 'Grazie mille. Arrivederci!', 'Thank you very much. Goodbye!', 'Thank her very much and say goodbye.', ['Grazie mille e arrivederci', 'Molte grazie. Arrivederci', 'Grazie, arrivederci', 'Grazie mille. ArrivederLa']]
  ],
  phrases: [
    ['Ho mal di testa.', 'I have a headache.', ['Mi fa male la testa'], 'Ho mal di + the part of the body: mal di gola, mal di denti, mal di stomaco.'],
    ['Mi fanno male i piedi.', 'My feet hurt.', [], 'The part of the body is the subject, so a plural takes fanno. The person is mi, and there is no possessive: Latin mihi pedes dolent works in the same way.'],
    ['Non mi sento bene.', 'I do not feel well.', ['Mi sento male'], ''],
    ['Ho il raffreddore.', 'I have a cold.', ['Sono raffreddato', 'Sono raffreddata'], 'Freddo is "cold" in temperature: ho freddo means "I feel cold".'],
    ["Ha qualcosa per il mal d'auto?", 'Do you have something for car sickness? (formal)', ["Avete qualcosa per il mal d'auto?", "Ha qualcosa contro il mal d'auto?"], ''],
    ['Devo prenderlo prima o dopo i pasti?', 'Do I have to take it before or after meals?', ['Lo devo prendere prima o dopo i pasti?'], 'With dovere the pronoun goes before both verbs or joins on to the infinitive.'],
    ['Mi sono scottato al sole.', 'I got sunburnt. (a man speaking)', ['Mi sono scottata al sole'], 'A reflexive verb, so essere and agreement. A woman says scottata.'],
    ["C'è una farmacia aperta qui vicino?", 'Is there a pharmacy open near here?', ["C'è una farmacia aperta qua vicino?", "Qui vicino c'è una farmacia aperta?"], 'Outside normal hours, look for the farmacia di turno.'],
    ['Ho bisogno di un medico.', 'I need a doctor.', ['Mi serve un medico', 'Ho bisogno di un dottore'], 'Avere bisogno di: literally "to have need of". In an emergency anywhere in Italy, ring 112.'],
    ['Sto molto meglio, grazie.', 'I am much better, thank you.', ['Sto molto meglio'], 'Meglio is the adverb, so it goes with stare. Migliore is the adjective.']
  ],
  questions: [
    ['How long has he been ill?', 'Two days', ['Two weeks', 'Five days', 'Since this morning'], 'Da due giorni. Five days is how long he must take the syrup.'],
    ['What kind of cough does he have?', 'A dry one', ['A chesty one', 'He does not have a cough', 'He does not know'], 'Una tosse secca. The opposite is una tosse grassa.'],
    ['When should he take the syrup?', 'Three times a day, after meals', ['Three times a day, before meals', 'Twice a day, after meals', 'Only at night'], 'Tre volte al giorno, dopo i pasti.']
  ],
  notice: ['Polite commands use the present subjunctive: <i lang="it">mi dica, prenda, vada, si riposi</i>. The pronoun comes first, unlike the informal <i lang="it">dimmi, riposati</i>.', '<i lang="it">Mi fa male la gola</i>: "the throat does harm to me". Italian, like Latin, uses the indirect object and no possessive.', '<i lang="it">Da quanto tempo sta male?</i> Present tense with <i lang="it">da</i>, because he is still ill.', '<i lang="it">Dal medico</i>: <i lang="it">da</i> + a person means "to" or "at" their house or place of work.'] },

{ id: 'shop', title: 'Shopping for clothes', it: 'In un negozio', pair: 'comp', goal: 'Say what you are looking for, try it on, ask for another size and buy it.',
  lines: [
    ['Commessa', 'Buongiorno! Posso aiutarLa?', 'Good morning! Can I help you?'],
    ['Tu', 'Sì, grazie. Cerco una giacca leggera, non troppo cara.', 'Yes, thank you. I am looking for a light jacket, not too expensive.', 'Yes, thank you. You are looking for a light jacket, not too expensive.', ['Sì, grazie. Sto cercando una giacca leggera, non troppo cara', 'Sì, grazie. Cerco una giacca leggera e non troppo cara', 'Sì, grazie. Vorrei una giacca leggera, non troppo cara']],
    ['Commessa', 'Che taglia porta?', 'What size do you take?'],
    ['Tu', 'La cinquanta, credo. Posso provare quella blu?', 'Fifty, I think. Can I try on that blue one?', 'Fifty, you think. Ask if you can try on that blue one.', ['Credo la cinquanta. Posso provare quella blu?', 'La cinquanta, penso. Posso provare quella blu?', 'La cinquanta, credo. Posso provarmi quella blu?', 'La cinquanta, credo. Potrei provare quella blu?']],
    ['Commessa', 'Certo. Il camerino è in fondo a destra.', 'Of course. The changing room is at the back on the right.'],
    ['Tu', 'Grazie, la provo subito.', 'Thank you, I will try it on right away.', 'Thank her and say you will try it on right away.', ['Grazie. La provo subito', 'Grazie, me la provo subito', 'Grazie, la provo']],
    ['Commessa', 'Allora, come Le sta?', 'So, how does it fit you?'],
    ['Tu', "È un po' stretta. Ha una taglia più grande?", 'It is a bit tight. Do you have a bigger size?', 'It is a bit tight. Ask if she has a bigger size.', ["È un po' stretta. Avete una taglia più grande?", "È un po' stretta. Ce l'ha in una taglia più grande?", "Mi sta un po' stretta. Ha una taglia più grande?", "È un po' stretta. C'è una taglia più grande?"]],
    ['Commessa', 'Ecco la cinquantadue. Questa Le sta benissimo!', 'Here is the fifty-two. This one really suits you!'],
    ['Tu', "Sì, è più comoda dell'altra. Quanto costa?", 'Yes, it is more comfortable than the other one. How much does it cost?', 'Yes, it is more comfortable than the other one. Ask how much it costs.', ["Sì, è più comoda dell'altra. Quanto viene?", "Sì, questa è più comoda dell'altra. Quanto costa?", "Sì, è molto più comoda dell'altra. Quanto costa?"]],
    ['Commessa', 'Costava novanta euro, ma con lo sconto viene sessanta.', 'It was ninety euros, but with the discount it comes to sixty.'],
    ['Tu', 'Perfetto, la prendo. Se cambio idea, posso riportarla?', 'Perfect, I will take it. If I change my mind, can I bring it back?', 'Perfect, you will take it. Ask if you can bring it back if you change your mind.', ['Perfetto, la prendo. Posso riportarla se cambio idea?', 'Perfetto, la prendo. Se cambio idea, la posso riportare?', 'Benissimo, la prendo. Se cambio idea, posso riportarla?', 'Va bene, la prendo. Se cambio idea, posso riportarla?']],
    ['Commessa', 'Sì, entro trenta giorni. Ma conservi lo scontrino!', 'Yes, within thirty days. But keep the receipt!'],
    ['Tu', "Senz'altro. Grazie e arrivederci!", 'I certainly will. Thank you and goodbye!', 'You certainly will. Thank her and say goodbye.', ['Certo. Grazie e arrivederci', 'Certamente. Grazie e arrivederci', "Senz'altro. Grazie, arrivederci"]]
  ],
  phrases: [
    ["Do solo un'occhiata, grazie.", 'I am just looking, thank you.', ['Sto solo guardando, grazie', 'Sto dando solo un\'occhiata, grazie'], 'Literally "I am giving just a glance", from occhio, "eye".'],
    ['Posso provarlo?', 'Can I try it on? (a dress: il vestito)', ['Lo posso provare?', 'Posso provarmelo?'], 'The pronoun agrees with the garment: provarlo, provarla, provarli, provarle.'],
    ['Dove sono i camerini?', 'Where are the changing rooms?', ['Dove si trovano i camerini?'], ''],
    ["Ce l'avete in un altro colore?", 'Do you have it in another colour?', ["Ce l'ha in un altro colore?", "Lo avete in un altro colore?"], "Ce l'ho, ce l'hai and so on are the normal spoken way to say that you have a particular thing."],
    ['Che numero porta?', 'What shoe size do you take? (formal)', ['Lei che numero porta?'], 'Numero for shoes, taglia for clothes. Informal: che numero porti?'],
    ['Mi sta bene?', 'Does it suit me?', [], 'Stare bene a + person: Le sta bene, ti sta bene. It can mean both "fit" and "suit".'],
    ['È troppo caro per me.', 'It is too expensive for me.', ['Per me è troppo caro', 'Costa troppo per me'], ''],
    ['Avete qualcosa di meno caro?', 'Do you have anything less expensive?', ['Ha qualcosa di meno caro?', 'Avete qualcosa di più economico?', 'Ha qualcosa di più economico?'], 'Qualcosa di + masculine adjective: qualcosa di bello. Compare Latin aliquid boni, with the genitive.'],
    ['Vorrei cambiare questa camicia.', 'I would like to exchange this shirt.', ['Vorrei cambiare la camicia'], ''],
    ['È un regalo. Può farmi un pacchetto?', 'It is a present. Can you gift-wrap it for me? (formal)', ['È un regalo. Mi può fare un pacchetto?', 'È un regalo. Mi fa un pacchetto?', 'È un regalo. Può farmi un pacchetto regalo?'], 'Shops often do this free of charge.']
  ],
  questions: [
    ['What is wrong with the first jacket?', 'It is too tight', ['It is too expensive', 'It is the wrong colour', 'It is too heavy'], "È un po' stretta. The opposite is larga."],
    ['How much does he pay?', '60 euros', ['90 euros', '70 euros', '66 euros'], 'Costava novanta euro, ma con lo sconto viene sessanta.'],
    ['What must he keep?', 'The receipt', ['The bag', 'The label', 'The old jacket'], 'Conservi lo scontrino: a polite command. Conservare means "to keep safe".']
  ],
  notice: ['<i lang="it">Più comoda dell\'altra</i>: "than" is <i lang="it">di</i> when two things are compared (<i lang="it">che</i> when two qualities of one thing are). Latin can use the ablative alone here.', 'Everything agrees with <i lang="it">la giacca</i>, even when the word is not repeated: <i lang="it">quella blu, la provo, stretta, comoda</i>. <i lang="it">Blu</i> itself never changes.', '<i lang="it">Costava</i> is imperfect because it describes how things were before the sale.', 'A capital <i lang="it">La</i> or <i lang="it">Le</i> is the formal "you": <i lang="it">posso aiutarLa?</i> (direct), <i lang="it">come Le sta?</i> (indirect).', 'Italian sizes differ from British ones. A men\'s jacket 50 is about a British 40.'] },

{ id: 'phone', title: 'On the telephone', it: 'Al telefono', pair: 'impf', goal: 'Ask for someone, leave a message, deal with a bad line and say that you will ring back.',
  lines: [
    ['Segretaria', 'Pronto, Scuola Dante, buongiorno.', 'Hello, Dante School, good morning.'],
    ['Tu', 'Buongiorno. Vorrei parlare con la professoressa Conti, per favore.', 'Good morning. I would like to speak to Professor Conti, please.', 'Say good morning. You would like to speak to la professoressa Conti, please.', ['Buongiorno. Potrei parlare con la professoressa Conti, per favore?', 'Buongiorno. Posso parlare con la professoressa Conti, per favore?', "Buongiorno. C'è la professoressa Conti, per favore?"]],
    ['Segretaria', 'Chi parla, scusi?', 'Who is speaking, please?'],
    ['Tu', "Sono un nuovo studente. Chiamo per il corso d'italiano.", 'I am a new student. I am calling about the Italian course.', 'You are a new student. You are calling about the Italian course.', ["Sono una nuova studentessa. Chiamo per il corso d'italiano", "Sono un nuovo studente. Telefono per il corso d'italiano", 'Sono un nuovo studente. Chiamo per il corso di italiano']],
    ['Segretaria', 'Mi dispiace, in questo momento è in classe. Vuole lasciare un messaggio?', 'I am sorry, she is in class at the moment. Would you like to leave a message?'],
    ['Tu', 'Sì, grazie. Può dirle che domani arriverò alle dieci?', 'Yes, thank you. Can you tell her that I will arrive at ten tomorrow?', 'Yes, thank you. Ask if she can tell her that you will arrive at ten tomorrow.', ['Sì, grazie. Può dirle che arriverò domani alle dieci?', 'Sì, grazie. Le può dire che domani arriverò alle dieci?', 'Sì, grazie. Le può dire che arriverò domani alle dieci?', 'Sì, grazie. Può dirle che domani arrivo alle dieci?']],
    ['Segretaria', 'Come, scusi? Non La sento bene.', 'Sorry? I cannot hear you very well.'],
    ['Tu', 'Ho detto che arriverò alle dieci, non alle nove.', 'I said that I will arrive at ten, not at nine.', 'You said that you will arrive at ten, not at nine.', ['Ho detto che arrivo alle dieci, non alle nove', 'Dicevo che arriverò alle dieci, non alle nove', 'Ho detto che arriverò alle dieci e non alle nove']],
    ['Segretaria', 'Ah, ho capito. Vuole che La richiami?', 'Ah, I see. Would you like her to ring you back?'],
    ['Tu', 'No, grazie, richiamerò io. Quando la trovo?', 'No, thank you, I will ring back myself. When will I find her in?', 'No, thank you, you will ring back yourself. Ask when you will find her in.', ['No, grazie, richiamo io. Quando la trovo?', 'No, grazie, richiamerò io. Quando la posso trovare?', 'No, grazie, richiamerò io. Quando posso trovarla?', 'No, grazie, richiamerò io. A che ora la trovo?']],
    ['Segretaria', 'Di solito è in ufficio dopo le quattro.', 'She is usually in the office after four.'],
    ['Tu', 'Allora proverò più tardi. Grazie, buona giornata!', 'Then I will try later. Thank you, have a good day!', 'Then you will try later. Thank her and wish her a good day.', ['Allora provo più tardi. Grazie, buona giornata', 'Allora proverò più tardi. Grazie e buona giornata', 'Allora riproverò più tardi. Grazie, buona giornata', 'Allora richiamerò più tardi. Grazie, buona giornata']],
    ['Segretaria', 'Anche a Lei. Arrivederci!', 'You too. Goodbye!']
  ],
  phrases: [
    ['Pronto, chi parla?', 'Hello, who is speaking?', ['Pronto, chi è?'], 'Pronto means "ready", and is used for "hello" only on the telephone.'],
    ["C'è Marta, per favore?", 'Is Marta there, please?', ['Potrei parlare con Marta, per favore?', 'Posso parlare con Marta, per favore?'], ''],
    ['Un attimo, gliela passo.', 'One moment, I will put her on. (speaking to a man or woman, formal)', ['Un momento, gliela passo', 'Attenda, gliela passo'], 'Le + la gives gliela. For a man: glielo passo.'],
    ['Ha sbagliato numero.', 'You have the wrong number. (formal)', ['Lei ha sbagliato numero'], 'Informal: hai sbagliato numero.'],
    ['Può parlare più lentamente?', 'Can you speak more slowly? (formal)', ['Può parlare più piano?', 'Potrebbe parlare più lentamente?', 'Potrebbe parlare più piano?'], 'Piano is "softly" as well as "slowly".'],
    ["Qui non c'è campo.", 'There is no signal here.', ["Non c'è campo qui", "Non c'è campo"], 'Campo is "field", from Latin campus.'],
    ['Come si scrive?', 'How is it spelt?', [], 'Literally "how is it written?", with si. Italians often spell with towns: A come Ancona, B come Bologna.'],
    ['La richiamo più tardi.', 'I will ring you back later. (formal)', ['La richiamerò più tardi', 'La chiamo più tardi'], 'La is the direct object, since chiamare takes one. Telefonare takes an indirect object: Le telefono.'],
    ['È caduta la linea.', 'We were cut off.', ['La linea è caduta'], 'Literally "the line fell". The subject often follows verbs like cadere, arrivare and succedere.'],
    ['Ti mando un messaggio.', 'I will send you a message. (informal)', ['Ti manderò un messaggio', 'Ti scrivo un messaggio'], '']
  ],
  questions: [
    ['Why can he not speak to Professor Conti?', 'She is teaching', ['She is ill', 'She is at lunch', 'She has gone home'], 'In questo momento è in classe.'],
    ['What time will he arrive tomorrow?', 'At ten', ['At nine', 'At four', 'After four'], 'Alle dieci, non alle nove.'],
    ['Who will ring back?', 'He will', ['Professor Conti', 'The secretary', 'Nobody'], 'Richiamerò io. Putting io after the verb stresses it: "I will do it myself".']
  ],
  notice: ['The future is one word: <i lang="it">arriverò, richiamerò, proverò</i>. The accent marks the stressed last syllable.', '<i lang="it">Può dirle</i>: <i lang="it">le</i> with a small letter is "to her". With a capital, <i lang="it">Le</i> would be the formal "to you". You cannot hear the difference.', '<i lang="it">Vuole che La richiami?</i> <i lang="it">Volere che</i> takes the subjunctive when someone else is to do it. Latin <i lang="la">volo</i> can do the same: <i lang="la">quid vis faciam?</i>', '<i lang="it">Professoressa</i> is used for a woman who teaches in a secondary school as well as at a university.'] },

{ id: 'doctor', title: 'At the doctor\'s', it: 'Dal medico', pair: 'tenses', goal: 'Explain what hurts and for how long, answer questions about it and understand the advice.',
  lines: [
    ['Dottoressa', 'Buongiorno, si accomodi. Che cosa succede?', 'Good morning, have a seat. What is the matter?'],
    ['Tu', 'Buongiorno, dottoressa. Da una settimana mi fa male la schiena.', 'Good morning, doctor. My back has been hurting for a week.', 'Greet the doctor. Your back has been hurting for a week.', ['Buongiorno, dottoressa. Mi fa male la schiena da una settimana', 'Buongiorno, dottoressa. È una settimana che mi fa male la schiena', 'Buongiorno, dottoressa. Ho mal di schiena da una settimana']],
    ['Dottoressa', 'È caduto, o ha sollevato qualcosa di pesante?', 'Did you fall, or did you lift something heavy?'],
    ['Tu', 'Ho spostato un divano, e il giorno dopo non riuscivo ad alzarmi.', 'I moved a sofa, and the next day I could not get up.', 'You moved a sofa, and the next day you could not get up.', ['Ho spostato un divano, e il giorno dopo non potevo alzarmi', 'Ho spostato un divano e il giorno dopo non mi potevo alzare', 'Ho spostato un divano, e il giorno dopo non sono riuscito ad alzarmi']],
    ['Dottoressa', 'Le fa male anche quando cammina?', 'Does it hurt when you walk as well?'],
    ['Tu', 'No, solo quando mi siedo o mi piego.', 'No, only when I sit down or bend.', 'No, only when you sit down or bend.', ['No, soltanto quando mi siedo o mi piego', 'No, mi fa male solo quando mi siedo o mi piego']],
    ['Dottoressa', 'Prende già qualche medicina?', 'Are you already taking any medicine?'],
    ['Tu', 'Ho preso una compressa ieri sera, ma non è servita a niente.', 'I took a tablet yesterday evening, but it did not help at all.', 'You took a tablet yesterday evening, but it did not help at all.', ['Ieri sera ho preso una compressa, ma non è servita a niente', 'Ho preso una compressa ieri sera, ma non è servita a nulla', 'Ho preso una pastiglia ieri sera, ma non è servita a niente']],
    ['Dottoressa', 'Vediamo. Respiri profondamente. Le fa male qui?', 'Let us see. Breathe deeply. Does it hurt here?'],
    ['Tu', 'Sì, ma un po\' più in basso.', 'Yes, but a little lower down.', 'Yes, but a little lower down.', ['Sì, però un po\' più in basso', 'Sì, ma un po\' più giù']],
    ['Dottoressa', 'Non è niente di grave: è uno strappo muscolare. Le scrivo una ricetta.', 'It is nothing serious: it is a pulled muscle. I will write you a prescription.'],
    ['Tu', 'Posso continuare a fare sport?', 'Can I go on doing sport?', 'Ask if you can go on doing sport.', ['Posso continuare a praticare sport?', 'Potrei continuare a fare sport?']],
    ['Dottoressa', 'Per due settimane è meglio di no. Però cammini ogni giorno e non resti seduto troppo a lungo.', 'For two weeks it is better not to. But walk every day, and do not stay sitting for too long.'],
    ['Tu', 'Va bene. Devo tornare per un controllo?', 'All right. Do I have to come back for a check-up?', 'All right. Ask if you have to come back for a check-up.', ['D\'accordo. Devo tornare per un controllo?', 'Va bene. Devo ritornare per un controllo?']],
    ['Dottoressa', 'Solo se tra dieci giorni il dolore non è passato. E mi raccomando, niente divani!', 'Only if the pain has not gone in ten days. And remember, no sofas!'],
    ['Tu', 'Promesso! Grazie, dottoressa.', 'I promise! Thank you, doctor.', 'Promise, and thank her.', ['Lo prometto! Grazie, dottoressa', 'Prometto! Grazie, dottoressa']]
  ],
  phrases: [
    ['Mi fa male la testa.', 'My head hurts.', ['La testa mi fa male', 'Ho mal di testa'], 'Literally "the head does harm to me". With a plural: mi fanno male i denti.'],
    ['Da quanto tempo sta male?', 'How long have you been ill? (formal)', ['Da quanto sta male?', 'Da quando sta male?'], 'Italian uses the present, because the illness is not over. Latin iam diu does the same.'],
    ['Vorrei prendere un appuntamento.', 'I would like to make an appointment.', ['Vorrei fissare un appuntamento'], ''],
    ['Mi sono fatto male al ginocchio.', 'I have hurt my knee. (a man speaking)', ['Mi sono fatto male a un ginocchio'], 'A woman says mi sono fatta male. No possessive is needed with parts of the body.'],
    ['Non mi sento bene.', 'I do not feel well.', ['Non sto bene'], 'Sentirsi is reflexive; sentire on its own is "to hear" or "to feel something".'],
    ['Mi gira la testa.', 'I feel dizzy.', ['Ho le vertigini'], 'Literally "my head is spinning".'],
    ['È meglio di no.', 'It is better not to.', ['Meglio di no'], 'Di sì and di no stand for a whole clause: penso di sì, "I think so".'],
    ['Niente di grave.', 'Nothing serious.', ['Nulla di grave', 'Non è niente di grave'], 'Niente di and qualcosa di are followed by a masculine adjective. Compare Latin nihil novi.'],
    ['Mi raccomando!', 'Make sure you do! (a friendly reminder)', [], 'Used to stress a piece of advice. There is no exact English equivalent.'],
    ['Guarisca presto!', 'Get well soon! (formal)', ['Buona guarigione'], 'The present subjunctive of guarire, used as a polite command.']
  ],
  questions: [
    ['How did he hurt his back?', 'By moving a sofa', ['By falling over', 'By playing sport', 'By sitting too long'], 'Ho spostato un divano.'],
    ['When does it hurt?', 'When he sits down or bends', ['When he walks', 'When he breathes', 'All the time'], 'Solo quando mi siedo o mi piego.'],
    ['When should he come back?', 'Only if it still hurts in ten days', ['In two weeks, in any case', 'Tomorrow', 'When the tablets run out'], 'Solo se tra dieci giorni il dolore non è passato.']
  ],
  notice: ['<i lang="it">Da una settimana mi fa male</i>: the present with <i lang="it">da</i>, for something still going on.', '<i lang="it">Si accomodi, respiri, cammini, non resti</i>: formal commands, which are the present subjunctive.', '<i lang="it">Non riuscivo ad alzarmi</i>: <i lang="it">riuscire a</i> is "to manage to". The <i lang="it">a</i> may become <i lang="it">ad</i> before a vowel, above all before another <i lang="it">a</i>.', '<i lang="it">Qualcosa di pesante, niente di grave</i>: <i lang="it">di</i> and an adjective, like the Latin <i lang="la">aliquid novi</i>.'] },

{ id: 'film', title: 'What did you think of it?', it: 'Che cosa ne pensi?', pair: 'subjuse', goal: 'Give an opinion, agree and disagree politely, and say what you think happened.',
  lines: [
    ['Chiara', 'Allora, che cosa ne pensi del film?', 'So, what do you think of the film?'],
    ['Tu', 'Secondo me era troppo lungo, ma gli attori erano bravissimi.', 'In my opinion it was too long, but the actors were very good.', 'In your opinion it was too long, but the actors were very good.', ['Per me era troppo lungo, ma gli attori erano bravissimi', 'Secondo me era troppo lungo, però gli attori erano bravissimi', 'Secondo me era troppo lungo, ma gli attori erano molto bravi']],
    ['Chiara', 'Troppo lungo? A me è sembrato breve! Penso che sia il suo film migliore.', 'Too long? To me it seemed short! I think it is his best film.'],
    ['Tu', 'Non sono d\'accordo. Preferisco quello dell\'anno scorso.', 'I do not agree. I prefer last year\'s.', 'You do not agree. You prefer last year\'s.', ['Io non sono d\'accordo. Preferisco quello dell\'anno scorso', 'Non sono d\'accordo. Preferivo quello dell\'anno scorso']],
    ['Chiara', 'Davvero? Quello non mi è piaciuto per niente. Non succedeva nulla.', 'Really? I did not like that one at all. Nothing happened.'],
    ['Tu', 'Forse hai ragione, ma la musica era stupenda.', 'Perhaps you are right, but the music was wonderful.', 'Perhaps she is right, but the music was wonderful.', ['Forse hai ragione, però la musica era stupenda', 'Forse hai ragione, ma la musica era meravigliosa', 'Magari hai ragione, ma la musica era stupenda']],
    ['Chiara', 'Su questo siamo d\'accordo. E il finale di stasera? L\'hai capito?', 'We agree on that. And this evening\'s ending? Did you understand it?'],
    ['Tu', 'Non proprio. Credo che lei sia partita senza di lui.', 'Not really. I believe that she left without him.', 'Not really. You believe that she left without him.', ['Non proprio. Penso che lei sia partita senza di lui', 'Non proprio. Credo che sia partita senza di lui']],
    ['Chiara', 'Io invece credo che sia rimasta. Si vede la sua valigia dietro la porta.', 'I believe that she stayed, though. You can see her suitcase behind the door.'],
    ['Tu', 'Non me ne sono accorto! Allora devo rivederlo.', 'I did not notice! Then I must see it again.', 'You did not notice! Then you must see it again.', ['Non me ne sono accorta! Allora devo rivederlo', 'Non me ne sono accorto! Allora lo devo rivedere', 'Non l\'ho notato! Allora devo rivederlo']],
    ['Chiara', 'Dai, la prossima volta scegli tu.', 'Come on, next time you choose.'],
    ['Tu', 'Volentieri, purché non duri tre ore!', 'Gladly, as long as it does not last three hours!', 'Gladly, as long as it does not last three hours!', ['Volentieri, a condizione che non duri tre ore', 'Volentieri, basta che non duri tre ore']],
    ['Chiara', 'Promesso. Andiamo a mangiare qualcosa? Ho una fame da lupo.', 'I promise. Shall we go and eat something? I am starving.'],
    ['Tu', 'Buona idea. Offro io!', 'Good idea. It is on me!', 'Good idea. Say that it is on you.', ['Ottima idea. Offro io', 'Buona idea. Pago io']]
  ],
  phrases: [
    ['Secondo me hai torto.', 'In my opinion you are wrong. (informal)', ['Per me hai torto'], 'Avere ragione, "to be right"; avere torto, "to be wrong". Both take avere.'],
    ['Dipende.', 'It depends.', [], ''],
    ['Penso di sì.', 'I think so.', ['Credo di sì'], 'For "I do not think so": penso di no.'],
    ['Che ne dici di andare al cinema?', 'How about going to the cinema? (informal)', ['Che ne dici di un film al cinema?', 'Ti va di andare al cinema?'], 'Literally "what do you say of it?".'],
    ['Mi è piaciuto molto.', 'I liked it a lot.', ['Mi è piaciuto tanto'], 'Piacere takes essere, and agrees with the thing liked: la musica mi è piaciuta.'],
    ['Non vedo l\'ora!', 'I cannot wait!', [], 'Literally "I do not see the hour". Follow it with di and an infinitive: non vedo l\'ora di partire.'],
    ['Vale la pena vederlo.', 'It is worth seeing. (a film)', ['Vale la pena di vederlo'], 'Pena is Latin poena: "it is worth the trouble".'],
    ['Non sono sicuro che sia vero.', 'I am not sure that it is true. (a man speaking)', ['Non sono sicuro sia vero'], 'Doubt brings the subjunctive. A woman says sicura.'],
    ['Mi hai convinto.', 'You have convinced me. (informal, to a man)', ['M\'hai convinto'], 'To a woman: mi hai convinta, though convinto is also heard. With mi and ti the agreement is optional.'],
    ['Hai cambiato idea?', 'Have you changed your mind? (informal)', ['Hai cambiato opinione?'], '']
  ],
  questions: [
    ['What did he dislike about the film?', 'Its length', ['The actors', 'The music', 'The price'], 'Secondo me era troppo lungo.'],
    ['Why does Chiara think that the woman stayed?', 'Her suitcase is behind the door', ['She says so at the end', 'She waves from the window', 'The train has gone'], 'Si vede la sua valigia dietro la porta.'],
    ['What do they do next?', 'Go and eat', ['See the film again', 'Go home', 'Buy the music'], 'Andiamo a mangiare qualcosa?']
  ],
  notice: ['<i lang="it">Penso che sia, credo che sia partita</i>: an opinion takes <i lang="it">che</i> and the subjunctive. <i lang="it">Secondo me era</i> takes the indicative.', '<i lang="it">Che cosa ne pensi del film?</i> <i lang="it">Ne</i> points ahead to <i lang="it">del film</i>. In careful writing one of the two is enough.', '<i lang="it">Una fame da lupo</i>: "the hunger of a wolf". <i lang="it">Da</i> and a noun means "worthy of, like that of".', '<i lang="it">Purché</i> always takes the subjunctive, like Latin <i lang="la">dummodo</i>.'] },

{ id: 'flat', title: 'Viewing a flat', it: 'Un appartamento in affitto', pair: 'si', goal: 'Ask about the rooms, the rent and the rules, and say when you will decide.',
  lines: [
    ['Proprietaria', 'Buonasera, venga, Le faccio vedere l\'appartamento. È al terzo piano.', 'Good evening, come in, I will show you the flat. It is on the third floor.'],
    ['Tu', 'Buonasera. C\'è l\'ascensore?', 'Good evening. Is there a lift?', 'Say good evening and ask if there is a lift.', ['Buonasera. C\'è un ascensore?']],
    ['Proprietaria', 'Purtroppo no, ma le scale fanno bene! Ecco, questo è il soggiorno.', 'Unfortunately not, but stairs are good for you! Here we are, this is the living room.'],
    ['Tu', 'È molto luminoso. Quante camere da letto ci sono?', 'It is very bright. How many bedrooms are there?', 'It is very bright. Ask how many bedrooms there are.', ['È molto luminoso. Quante camere ci sono?', 'È luminosissimo. Quante camere da letto ci sono?']],
    ['Proprietaria', 'Due: una grande, che dà sul cortile, e una piccola, che dà sulla strada.', 'Two: a large one, which looks onto the courtyard, and a small one, which looks onto the street.'],
    ['Tu', 'Quella sulla strada è rumorosa?', 'Is the one on the street noisy?', 'Ask if the one on the street is noisy.', ['È rumorosa quella sulla strada?', 'La camera sulla strada è rumorosa?']],
    ['Proprietaria', 'Di giorno un po\', ma di notte non passa quasi nessuno.', 'By day a little, but at night hardly anyone goes by.'],
    ['Tu', 'Quanto costa l\'affitto al mese?', 'How much is the rent a month?', 'Ask how much the rent is a month.', ['Quant\'è l\'affitto al mese?', 'Quanto è l\'affitto al mese?', 'Quanto si paga di affitto al mese?', 'Quanto costa al mese l\'affitto?']],
    ['Proprietaria', 'Settecento euro, riscaldamento compreso. La luce e il gas si pagano a parte.', 'Seven hundred euros, heating included. Electricity and gas are paid separately.'],
    ['Tu', 'È arredato, o devo portare i miei mobili?', 'Is it furnished, or do I have to bring my own furniture?', 'Ask if it is furnished, or if you have to bring your own furniture.', ['È ammobiliato, o devo portare i miei mobili?', 'È arredato, oppure devo portare i miei mobili?']],
    ['Proprietaria', 'La cucina è arredata; nelle camere mancano solo i letti.', 'The kitchen is furnished; in the bedrooms only the beds are missing.'],
    ['Tu', 'Si possono tenere animali? Ho un gatto.', 'Are pets allowed? I have a cat.', 'Ask if pets are allowed. You have a cat.', ['Si possono tenere gli animali? Ho un gatto', 'Gli animali sono ammessi? Ho un gatto', 'Posso tenere un animale? Ho un gatto']],
    ['Proprietaria', 'Un gatto va benissimo. Quando vorrebbe trasferirsi?', 'A cat is absolutely fine. When would you like to move in?'],
    ['Tu', 'Se è possibile, all\'inizio di marzo. Posso pensarci fino a domani?', 'If it is possible, at the beginning of March. Can I think about it until tomorrow?', 'If possible, at the beginning of March. Ask if you can think about it until tomorrow.', ['Se possibile, all\'inizio di marzo. Posso pensarci fino a domani?', 'Se è possibile, all\'inizio di marzo. Ci posso pensare fino a domani?']],
    ['Proprietaria', 'Certo, ma mi chiami entro mezzogiorno: ci sono altre due persone interessate.', 'Of course, but ring me by midday: there are two other people interested.'],
    ['Tu', 'D\'accordo. La chiamo domani mattina.', 'All right. I will ring you tomorrow morning.', 'All right. You will ring her tomorrow morning.', ['Va bene. La chiamo domani mattina', 'D\'accordo. La chiamerò domani mattina', 'D\'accordo. Domani mattina La chiamo']]
  ],
  phrases: [
    ['Cerco un appartamento in affitto.', 'I am looking for a flat to rent.', ['Sto cercando un appartamento in affitto'], 'In affitto: "for rent"; in vendita: "for sale".'],
    ['Le spese sono comprese?', 'Are the bills included?', ['Sono comprese le spese?', 'Le spese sono incluse?'], 'Spese here covers the shared costs of the building and, sometimes, heating and water.'],
    ['Al piano terra.', 'On the ground floor.', ['Al pianterreno', 'Al pianoterra'], 'As in British English, il primo piano is one floor up.'],
    ['Non funziona il riscaldamento.', 'The heating does not work.', ['Il riscaldamento non funziona'], ''],
    ['Quando posso trasferirmi?', 'When can I move in?', ['Quando mi posso trasferire?'], 'Traslocare is also "to move house".'],
    ['Il bagno è in fondo al corridoio.', 'The bathroom is at the end of the corridor.', ['Il bagno si trova in fondo al corridoio'], 'In fondo a, from Latin fundus, "bottom".'],
    ['Si affitta una camera.', 'Room to let.', ['Affittasi camera'], 'You will see affittasi and vendesi on signs, with si joined to the end.'],
    ['Quanto dista dal centro?', 'How far is it from the centre?', ['Quanto è lontano dal centro?'], ''],
    ['Ci devo pensare.', 'I have to think about it.', ['Devo pensarci'], 'Pensare a qualcosa is "to think about something", and ci replaces a and the thing.'],
    ['Quando si firma il contratto?', 'When is the contract signed?', ['Quando firmiamo il contratto?'], '']
  ],
  questions: [
    ['Which floor is the flat on?', 'The third', ['The first', 'The second', 'The ground floor'], 'È al terzo piano.'],
    ['What does the rent include?', 'Heating', ['Electricity', 'Gas', 'Everything'], 'Riscaldamento compreso.'],
    ['What will he need to bring?', 'Beds', ['A cooker', 'Nothing', 'A washing machine'], 'Mancano solo i letti.']
  ],
  notice: ['<i lang="it">La luce e il gas si pagano</i>: with a plural noun <i lang="it">si</i> takes a plural verb. So too <i lang="it">si possono tenere animali</i>.', '<i lang="it">Le faccio vedere</i>: <i lang="it">fare</i> and an infinitive, "I make you see", so "I will show you".', '<i lang="it">Mancano i letti</i>: <i lang="it">mancare</i> is "to be missing", and what is missing is the subject.', '<i lang="it">Entro mezzogiorno</i>: <i lang="it">entro</i> is "by, no later than". <i lang="it">Dentro</i> is "inside".'] },

{ id: 'lost', title: 'Lost property', it: 'Oggetti smarriti', pair: 'pp', goal: 'Say what you have lost, where and when, and describe it.',
  lines: [
    ['Impiegata', 'Buongiorno, mi dica.', 'Good morning, how can I help?'],
    ['Tu', 'Buongiorno. Ieri ho dimenticato lo zaino sul treno per Firenze.', 'Good morning. Yesterday I left my rucksack on the train to Florence.', 'Say good morning. Yesterday you left your rucksack on the train to Florence.', ['Buongiorno. Ieri ho lasciato lo zaino sul treno per Firenze', 'Buongiorno. Ieri ho dimenticato il mio zaino sul treno per Firenze']],
    ['Impiegata', 'A che ora è partito il treno?', 'What time did the train leave?'],
    ['Tu', 'È partito da Bologna verso le sei di sera.', 'It left Bologna at about six in the evening.', 'It left Bologna at about six in the evening.', ['È partito da Bologna verso le sei', 'È partito da Bologna alle sei circa', 'È partito da Bologna verso le diciotto']],
    ['Impiegata', 'E dove era seduto?', 'And where were you sitting?'],
    ['Tu', 'Ero nella terza carrozza, vicino al finestrino.', 'I was in the third carriage, next to the window.', 'You were in the third carriage, next to the window.', ['Ero seduto nella terza carrozza, vicino al finestrino', 'Ero nella terza carrozza, accanto al finestrino']],
    ['Impiegata', 'Mi può descrivere lo zaino?', 'Can you describe the rucksack to me?'],
    ['Tu', 'È verde scuro, con una tasca grande davanti e una cerniera rotta.', 'It is dark green, with a large pocket at the front and a broken zip.', 'It is dark green, with a large pocket at the front and a broken zip.', ['È verde scuro, con una grande tasca davanti e una cerniera rotta', 'È verde scuro e ha una tasca grande davanti e una cerniera rotta']],
    ['Impiegata', 'Che cosa c\'era dentro?', 'What was inside?'],
    ['Tu', 'C\'erano un maglione, un libro di storia romana e i miei occhiali.', 'There were a jumper, a book of Roman history and my glasses.', 'There were a jumper, a book of Roman history and your glasses.', ['C\'erano un maglione, un libro di storia romana e gli occhiali', 'C\'era un maglione, un libro di storia romana e i miei occhiali']],
    ['Impiegata', 'Per fortuna niente documenti. Quando se n\'è accorto?', 'Luckily, no documents. When did you notice?'],
    ['Tu', 'Me ne sono accorto appena sono uscito dalla stazione.', 'I noticed as soon as I came out of the station.', 'You noticed as soon as you came out of the station.', ['Me ne sono accorta appena sono uscita dalla stazione', 'Appena sono uscito dalla stazione me ne sono accorto']],
    ['Impiegata', 'Un momento, controllo. Sì, stamattina qualcuno ha consegnato uno zaino verde. Nel libro c\'è scritto un nome?', 'One moment, I will check. Yes, this morning someone handed in a green rucksack. Is there a name written in the book?'],
    ['Tu', 'Sì, c\'è il mio, sulla prima pagina.', 'Yes, mine is there, on the first page.', 'Yes, yours is there, on the first page.', ['Sì, c\'è il mio nome sulla prima pagina', 'Sì, il mio, sulla prima pagina']],
    ['Impiegata', 'Allora è il Suo! Mi fa vedere un documento, per favore?', 'Then it is yours! Will you show me some identification, please?'],
    ['Tu', 'Ecco la carta d\'identità. Non so come ringraziarla!', 'Here is my identity card. I do not know how to thank you!', 'Here is your identity card. You do not know how to thank her!', ['Ecco la mia carta d\'identità. Non so come ringraziarla', 'Ecco la carta d\'identità. Non so proprio come ringraziarla']]
  ],
  phrases: [
    ['Ho perso il portafoglio.', 'I have lost my wallet.', ['Ho perso il mio portafoglio'], 'Perdere has two past participles, perso and perduto. Perso is the usual one.'],
    ['Mi hanno rubato la borsa.', 'My bag has been stolen.', ['Mi è stata rubata la borsa'], 'Literally "they have stolen the bag from me". Mi is the person who loses, like the Latin dative of disadvantage.'],
    ['Dov\'è l\'ufficio oggetti smarriti?', 'Where is the lost property office?', ['Dove si trova l\'ufficio oggetti smarriti?'], ''],
    ['Vorrei fare una denuncia.', 'I would like to report a crime. (to the police)', ['Devo fare una denuncia', 'Vorrei sporgere denuncia'], 'You need a copy of the denuncia for an insurance claim.'],
    ['L\'ho lasciato sul sedile.', 'I left it on the seat. (a rucksack)', ['L\'ho dimenticato sul sedile'], 'For a bag: l\'ho lasciata. The participle agrees with the object before it.'],
    ['È di pelle marrone.', 'It is made of brown leather.', ['È in pelle marrone'], 'Pelle is both "skin" and "leather". Marrone does not change here.'],
    ['Quando l\'ha visto l\'ultima volta?', 'When did you last see it? (formal, a rucksack)', ['Quand\'è l\'ultima volta che l\'ha visto?'], ''],
    ['Qualcuno l\'ha trovato?', 'Has anyone found it? (a rucksack)', ['L\'ha trovato qualcuno?'], ''],
    ['Mi può avvisare se lo trovate?', 'Can you let me know if you find it?', ['Può avvisarmi se lo trovate?'], 'Trovate is voi: the people in the office.'],
    ['Che sollievo!', 'What a relief!', [], '']
  ],
  questions: [
    ['Where was he sitting?', 'By the window', ['By the door', 'In the first carriage', 'In the restaurant car'], 'Vicino al finestrino.'],
    ['What is wrong with the rucksack?', 'The zip is broken', ['A strap is missing', 'It is torn', 'The pocket is stained'], 'Una cerniera rotta.'],
    ['How does she know that it is his?', 'His name is in the book', ['His address is on the label', 'His passport is inside', 'He knows what it cost'], 'Nel libro c\'è scritto un nome? Sì, c\'è il mio.']
  ],
  notice: ['<i lang="it">È partito, ho dimenticato, me ne sono accorto</i>: verbs of leaving and arriving, and all reflexives, take <i lang="it">essere</i>.', '<i lang="it">Accorgersi di qualcosa</i>: the thing noticed becomes <i lang="it">ne</i>, and <i lang="it">mi</i> before <i lang="it">ne</i> becomes <i lang="it">me</i>.', '<i lang="it">Il finestrino</i> is the window of a train or car; <i lang="it">la finestra</i> is the window of a house; <i lang="it">la vetrina</i> is a shop window. Latin <i lang="la">fenestra</i> served for the first two.', '<i lang="it">È il Suo</i>: the possessive alone, with its article, is "yours".'] }
];
