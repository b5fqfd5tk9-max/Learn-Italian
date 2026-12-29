/* Quick questions on the sounds of Italian spelling (js/quick.js). One line for each:
   key | what is shown | sound | three other sounds, separated by ; | why | example | its English | topic and section with the rule, or - | the question the other way round: the sound shown; the right spelling; three others, or -
   Never set two right answers against each other (c in cuore and qu are both "kw"), and never let the wording of the right one give it away. Never change a key. */
const SOUNDS = `
ch|ch|k, as in kite|ch, as in chat;sh, as in ship;h, as in hat|The h keeps the c hard before e and i. It is never the "ch" of "chat".|chiesa|church|nouns 6|k, as in kite, before e or i;ch;c;sc;gh
ce|c + e, i|ch, as in chat|k, as in kite;s, as in sit;ts, as in cats|Before e and i, c is soft: the sound of "chat".|cena|dinner|nouns 6|-
ca|c + a, o, u|k, as in kite|ch, as in chat;s, as in sit;ts, as in cats|Before a, o and u, c is hard, as in English "cat".|casa|house|nouns 6|-
cia|ci + a, o, u|ch, as in chat|k, as in kite;s, as in sit;sh, as in ship|The i only makes the c soft, and is not heard unless it is stressed, as in farmacia.|cioccolato|chocolate|nouns 6|ch, as in chat, before a, o or u;ci;c;ch;sc
gh|gh|g, as in get|j, as in jam;f, as in fan;h, as in hat|The h keeps the g hard before e and i.|laghi|lakes|nouns 6|g, as in get, before e or i;gh;g;gi;gn
ge|g + e, i|j, as in jam|g, as in get;y, as in yes;h, as in hat|Before e and i, g is soft: the sound of "jam".|gelato|ice cream|nouns 6|-
ga|g + a, o, u|g, as in get|j, as in jam;y, as in yes;k, as in kite|Before a, o and u, g is hard.|gatto|cat|nouns 6|-
gia|gi + a, o, u|j, as in jam|g, as in get;y, as in yes;zh, as in measure|The i only makes the g soft, and is not heard unless it is stressed.|giacca|jacket|nouns 6|j, as in jam, before a, o or u;gi;g;gh;gn
gli|gli|lli, as in million|gl, as in glass;l, as in lamp;g, as in get|The g is not heard. The tongue is flat against the roof of the mouth.|figlio|son|articles 4|lli, as in million;gli;ll;gn;gi
gn|gn|ny, as in canyon|gn, as in signal;ng, as in sing;n, as in net|The two letters are one sound.|bagno|bathroom|articles 4|ny, as in canyon;gn;ng;gl;gh
sce|sc + e, i|sh, as in ship|sk, as in sky;s, as in sit;ch, as in chat|Before e and i, sc is soft: the sound of "ship".|pesce|fish|present 4|-
sca|sc + a, o, u|sk, as in sky|sh, as in ship;s, as in sit;ch, as in chat|Before a, o and u, sc is hard.|scuola|school|present 4|-
sch|sch|sk, as in sky|sh, as in ship;s, as in sit;ch, as in chat|The h keeps the c hard before e and i.|schiena|back|nouns 6|sk, as in sky, before e or i;sch;sc;sci;ch
scia|sci + a, o, u|sh, as in ship|sk, as in sky;s, as in sit;ch, as in chat|The i only makes the sc soft, and is not heard unless it is stressed.|sciopero|strike|present 4|sh, as in ship, before a, o or u;sci;sc;sch;ci
z|z|ts, as in cats, or ds, as in beds|z, as in zoo, or s, as in sit;z, as in zoo, or zh, as in measure;s, as in sit, or sh, as in ship|Italian z is two sounds said together: "ts" in pizza, "ds" in zaino. It is never the z of "zoo".|pizza|pizza|articles 4|-
h|h + vowel|nothing: it is silent|h, as in hat;h, as in huge;ch, as in loch|H is never heard at the beginning of a word. In ho, hai, ha and hanno it is only written.|ho|I have|pp 6|-
qu|qu|kw, as in queen|k, as in kite;g, as in get;gw, as in Gwen|The u is always heard, as in "queen", and never silent, as in "antique".|quaderno|exercise book|-|-
`.trim().split('\n').map(l => { const [k, show, sound, other, why, it, en, rule, back] = l.split('|'), b = back === '-' ? null : back.split(';'), r = rule === '-' ? null : rule.split(' '); return { k, show, sound, other: other.split(';'), why, it, en, rule: r && { t: r[0], s: [+r[1]] }, back: b && { sound: b[0], right: b[1], other: b.slice(2) } }; });
