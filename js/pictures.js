/* The pictures: paintings in the public domain, photographs given to the public domain (CC0), and one under CC BY-SA, from Wikimedia Commons.
   The files are in img/. cap: the caption shown on it; by, page: the credit in Settings; licence: only where one has to be named; at: the part to keep in view when it is cropped. */
const PICTURES = {
  venice: { cap: 'Venice, by Canaletto', by: 'View of the Grand Canal, by Canaletto', page: 'File:Canaletto_-_Veduta_del_Canal_Grande_-_Google_Art_Project.jpg', at: '50% 55%' },
  portofino: { cap: 'Portofino', by: 'Portofino, photograph by Wiki rkit, cropped, and dimmed in the dark version', page: 'File:Portofino_02.jpg', at: '50% 45%', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], photo: true },
  naples: { cap: 'Naples, about 1890', by: 'Narrow streets, Naples, colour print of about 1890, Library of Congress', page: 'File:Narrow_streets,_Naples,_Italy-LCCN2001700910.jpg', at: '60% 70%' },
  tuscany: { cap: 'Val d\u2019Orcia, Tuscany', by: 'Val d\u2019Orcia in autumn, photograph by Fabrizio Lunardi', page: 'File:Val_D_Orcia_In_Autumn_(179351679).jpeg', at: '50% 50%', photo: true },
  colosseum: { cap: 'Rome, the Colosseum', by: 'The Colosseum, photograph by Mattia.masala', page: 'File:Colosseum_-_Rome.jpg', at: '70% 60%', photo: true },
  pantheon: { cap: 'Rome, the Pantheon, by Panini', by: 'Interior of the Pantheon, by Giovanni Paolo Panini', page: 'File:Giovanni_Paolo_Panini_-_Interior_of_the_Pantheon,_Rome_-_Google_Art_Project.jpg', at: '50% 60%' },
  athens: { cap: 'The School of Athens, by Raphael', by: 'The School of Athens, by Raphael', page: 'File:The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg', at: '50% 55%' }
};
const DAY_PIC = ['venice', 'tuscany', 'portofino', 'colosseum'];   // Today: one a day, in turn
const STAGE_PIC = ['', 'venice', 'colosseum', 'naples', 'athens'], COURSE_PIC = 'tuscany';
const TALK_PIC = ['naples', 'portofino', 'venice', 'pantheon'], STORY_PIC = ['tuscany', 'athens', 'pantheon', 'colosseum'];   // conversations and longer texts, in turn
