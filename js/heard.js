/* Marking an answer that was dictated. A phone writes capitals, full stops and figures ("Alle 8"), and cannot hear the difference
   between ha and a, or un amica and un'amica. Those count as right here; everything that can be heard still has to match. */
const Heard = (function () {
  const LOW = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove'];
  const TENS = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
  function spell(n) {
    if (n < 20) return LOW[n];
    if (n < 100) { const t = TENS[Math.floor(n / 10)], u = n % 10; return !u ? t : (u === 1 || u === 8 ? t.slice(0, -1) : t) + (u === 3 ? 'tr\u00e9' : LOW[u]); }
    if (n < 1000) { const c = Math.floor(n / 100), r = n % 100; return (c > 1 ? LOW[c] : '') + 'cento' + (r ? spell(r) : ''); }
    const m = Math.floor(n / 1000), r = n % 1000; return (m > 1 ? spell(m) + 'mila' : 'mille') + (r ? spell(r) : '');
  }
  const ways = n => n === 1 ? ['uno', 'un', 'una'] : [spell(n)];
  function time(h, m) { const out = []; ways(h).forEach(a => { if (!m) out.push(a); else { out.push(a + ' e ' + spell(m)); if (m === 30) out.push(a + ' e mezza', a + ' e mezzo'); if (m === 15) out.push(a + ' e un quarto'); if (m === 45) out.push(a + ' e tre quarti'); } }); return out; }
  /* Everything the figures could stand for, in words. */
  function words(given) {
    const t = given.replace(/\u20ac\s*(\d+)/g, '$1 euro').replace(/(\d)\s*\u20ac/g, '$1 euro').replace(/1\/2|\u00bd/g, 'mezzo').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');
    let all = ['']; t.split(/(\d{1,2}[:.]\d{2}(?!\d)|\d+)/).forEach((bit, i) => {
      let opts = [bit]; if (i % 2) { const c = bit.split(/[:.]/).map(Number); opts = c.length > 1 ? (c[0] < 25 && c[1] < 60 ? time(c[0], c[1]) : [bit]) : c[0] < 10000 ? ways(c[0]) : [bit]; }
      all = all.flatMap(a => opts.map(o => a + o)).slice(0, 200);
    });
    return all;
  }
  /* How it sounds: no silent h, no gaps, and no accent on a word of one syllable. A final accent on a longer word is heard, so it stays. */
  const sound = t => QE.norm(t).replace(/[^\p{L}\p{M}\d]+/gu, ' ').trim().split(/\s+/).map(w => { const v = w.replace(/^h/, ''); return (QE.strip(v).match(/[aeiou]+/g) || []).length < 2 ? QE.strip(v) : v.replace(/\u00e9/g, '\u00e8'); }).join('');
  return { spell, words, sound, fits: (given, answers) => { const g = words(given).map(sound); return answers.find(a => g.includes(sound(a))) || ''; } };
})();
