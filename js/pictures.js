/* The pictures: paintings in the public domain, photographs given to the public domain (CC0), and one under CC BY-SA, from Wikimedia Commons.
   The files are in img/. cap: the caption shown on it; by, page: the credit in Settings; licence: only where one has to be named; note: what Today says about it; at: the part to keep in view when it is cropped. */
const PICTURES = {
  venice: { note: "Canaletto was born in Venice as Giovanni Antonio Canal. Many of his views were bought by English travellers on the Grand Tour, to take home.", cap: 'Venice, by Canaletto', by: 'View of the Grand Canal, by Canaletto', page: 'File:Canaletto_-_Veduta_del_Canal_Grande_-_Google_Art_Project.jpg', at: '50% 55%' },
  portofino: { note: "Pliny the Elder called this harbour Portus Delphini, the port of the dolphin. It lived from fishing until visitors took over in the 20th century.", cap: 'Portofino', by: 'Portofino, photograph by Wiki rkit, cropped, and dimmed in the dark version', page: 'File:Portofino_02.jpg', at: '50% 45%', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], photo: true },
  naples: { cap: 'Naples, about 1890', by: 'Narrow streets, Naples, colour print of about 1890, Library of Congress', page: 'File:Narrow_streets,_Naples,_Italy-LCCN2001700910.jpg', at: '60% 70%' },
  tuscany: { note: "The countryside south of Siena was reshaped in the 14th and 15th centuries to look like the ideal of a well governed land. It has been a World Heritage site since 2004.", cap: 'Val d\u2019Orcia, Tuscany', by: 'Val d\u2019Orcia in autumn, photograph by Fabrizio Lunardi', page: 'File:Val_D_Orcia_In_Autumn_(179351679).jpeg', at: '50% 50%', photo: true },
  colosseum: { note: "The Romans called it Amphitheatrum Flavium. Vespasian began it and Titus opened it in AD 80. The later name probably comes from a colossal statue of Nero nearby.", cap: 'Rome, the Colosseum', by: 'The Colosseum, photograph by Mattia.masala', page: 'File:Colosseum_-_Rome.jpg', at: '70% 60%', photo: true },
  pantheon: { cap: 'Rome, the Pantheon, by Panini', by: 'Interior of the Pantheon, by Giovanni Paolo Panini', page: 'File:Giovanni_Paolo_Panini_-_Interior_of_the_Pantheon,_Rome_-_Google_Art_Project.jpg', at: '50% 60%' },
  athens: { cap: 'The School of Athens, by Raphael', by: 'The School of Athens, by Raphael', page: 'File:The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg', at: '50% 55%' }
};
const DAY_PIC = ['venice', 'tuscany', 'portofino', 'colosseum'];   // Today: one a day, in turn
const STAGE_PIC = ['', 'venice', 'colosseum', 'naples', 'athens'], COURSE_PIC = 'tuscany';
const TALK_PIC = ['naples', 'portofino', 'venice', 'pantheon'], STORY_PIC = ['tuscany', 'athens', 'pantheon', 'colosseum'];   // conversations and longer texts, in turn
