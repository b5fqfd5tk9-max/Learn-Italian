/* The pictures: paintings in the public domain, photographs given to the public domain (CC0), and one under CC BY-SA, from Wikimedia Commons.
   The files are in img/. cap: the caption shown on it; by, page: the credit in Settings; licence: only where one has to be named; note: what Today says about it; at: the part to keep in view when it is cropped. */
const PICTURES = {
  venice: { note: "Canaletto was born in Venice as Giovanni Antonio Canal. Many of his views were bought by English travellers on the Grand Tour, to take home.", cap: 'Venice, by Canaletto', by: 'View of the Grand Canal, by Canaletto', page: 'File:Canaletto_-_Veduta_del_Canal_Grande_-_Google_Art_Project.jpg', at: '50% 55%' },
  portofino: { note: "Pliny the Elder called this harbour Portus Delphini, the port of the dolphin. It lived from fishing until visitors took over in the 20th century.", cap: 'Portofino', by: 'Portofino, photograph by Wiki rkit, cropped, and dimmed in the dark version', page: 'File:Portofino_02.jpg', at: '50% 45%', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], photo: true },
  naples: { cap: 'Naples, about 1890', by: 'Narrow streets, Naples, colour print of about 1890, Library of Congress', page: 'File:Narrow_streets,_Naples,_Italy-LCCN2001700910.jpg', at: '60% 70%' },
  tuscany: { note: "The countryside south of Siena was reshaped in the 14th and 15th centuries to look like the ideal of a well governed land. It has been a World Heritage site since 2004.", cap: 'Val d\u2019Orcia, Tuscany', by: 'Val d\u2019Orcia in autumn, photograph by Fabrizio Lunardi', page: 'File:Val_D_Orcia_In_Autumn_(179351679).jpeg', at: '50% 50%', photo: true },
  colosseum: { note: "The Romans called it Amphitheatrum Flavium. Vespasian began it and Titus opened it in AD 80. The later name probably comes from a colossal statue of Nero nearby.", cap: 'Rome, the Colosseum', by: 'The Colosseum, photograph by Mattia.masala', page: 'File:Colosseum_-_Rome.jpg', at: '70% 60%', photo: true },
  athens: { cap: 'The School of Athens, by Raphael', by: 'The School of Athens, by Raphael', page: 'File:The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg', at: '50% 55%' },
  florence: { cap: 'Florence, the cathedral', by: 'Florence Cathedral, photograph by Gary Todd', page: 'File:Florence_Cathedral_of_Santa_Maria_del_Fiore_(9809678833).jpg', at: '50% 40%', photo: true },
  siena: { cap: 'Siena, the cathedral', by: 'Siena Cathedral, photograph by Perituss', page: 'File:Siena_Cathedral_2014_02.jpg', at: '40% 25%', photo: true },
  amalfi: { cap: 'The Amalfi Coast', by: 'The Amalfi Coast, photograph by Jan Tielens', page: 'File:Amalfi_Coast,_Amalfi,_Italy_(Unsplash_QVU_5fjXWe0).jpg', at: '70% 60%', photo: true },
  duomo: { cap: 'Amalfi, the cathedral', by: 'Amalfi Cathedral, photograph by Kailash U', page: 'File:Amalfi_(247891473).jpeg', at: '50% 45%', photo: true },
  fruit: { cap: 'Basket of Fruit, by Caravaggio', by: 'Basket of Fruit, by Caravaggio', page: 'File:Canestra_di_frutta_(Caravaggio).jpg', at: '50% 80%' },
  cafe: { cap: 'A caf\u00e9 in Trapani, Sicily', by: 'Cappuccino in a caf\u00e9 in Trapani, photograph by Kned Wiki, cropped', page: 'File:Carolina-cafe-trapani.jpg', at: '50% 38%', photo: true },
  vesuvius: { cap: 'Vesuvius, by Wright of Derby', by: 'Vesuvius in Eruption, by Joseph Wright of Derby', page: 'File:Joseph_Wright_of_Derby_-_Vesuvius_in_Eruption,_with_a_View_over_the_Islands_in_the_Bay_of_Naples_-_Google_Art_Project.jpg', at: '40% 78%' },
  trastevere: { cap: 'Trastevere, Rome', by: 'A restaurant in Trastevere, Rome, photograph by Daderot', page: 'File:Aristocampo_Trastevere_-_Trastevere_-_Rome,_Italy_-_DSC00445.jpg', at: '50% 72%', photo: true },
  vernazza: { cap: 'Vernazza, Cinque Terre', by: 'The harbour in Vernazza, photograph by Monica Rondoni', page: 'File:IL_PORTICCIOLO_DI_VERNAZZA.jpg', at: '60% 62%', photo: true },
  trevi: { cap: 'The Trevi Fountain, Rome', by: 'The Trevi Fountain, Rome, photograph by Wilfredo Rodr\u00edguez', page: 'File:Fontaine_Trevi_-_Rome.jpg', at: '50% 72%', photo: true },
  dolomites: { cap: 'The Dolomites', by: 'The Dolomites, near Baita Segantini, photograph by Fabrizio Lunardi', page: 'File:Baita_Segantini_(238530099).jpeg', at: '60% 25%', photo: true },
  canal: { cap: 'A canal in Venice', by: 'A canal in Venice, photograph by Alisa Anton', page: 'File:Canal_in_Venice_(Unsplash).jpg', at: '50% 65%', photo: true },
  station: { cap: 'Trastevere station, Rome', by: 'A regional train at Roma Trastevere station, photograph by CAPTAIN RAJU', page: 'File:Regionale_train_(Roma_Trastevere)_in_2025.03.jpg', at: '60% 45%', photo: true },
  matera: { cap: 'Matera', by: 'Matera, with the church of San Pietro Barisano, photograph by Hollowayvideo', page: "File:Church_of_Saint_Peter_'Barisano'_Matera_Italy.jpg", at: '50% 40%', photo: true }
};
const DAY_PIC = ['venice', 'tuscany', 'portofino', 'colosseum'];   // Today: one a day, in turn
const STAGE_PIC = ['', 'florence', 'siena', 'amalfi', 'dolomites'], COURSE_PIC = 'tuscany';
const PAGE_PIC = { talk: 'trastevere', words: 'vernazza', progress: 'duomo', grammar: 'trevi', quick: 'matera' };
const TALK_PIC = { bar: 'cafe', meet: 'canal', hotel: 'portofino', train: 'station', street: 'florence', weekend: 'amalfi', rest: 'trastevere', pharm: 'siena', shop: 'florence', phone: 'duomo', doctor: 'matera', film: 'colosseum', flat: 'naples', lost: 'canal' };
const STORY_PIC = { valigia: 'portofino', mail: 'amalfi', messaggi: 'florence', gatto: 'naples', quaderno: 'fruit', auto: 'colosseum', plinio: 'vesuvius', bronzi: 'athens' };   // conversations and longer texts; without one here they show COURSE_PIC
