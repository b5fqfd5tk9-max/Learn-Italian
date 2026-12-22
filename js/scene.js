/* The harbour drawn at the top of the Today page. Its colours are in css/theme.css, so it turns to night with the dark theme. */
const SCENE = `<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path fill="var(--sky)" d="M0 0h600v340H0z"/><g fill="#fff" style="opacity:var(--stars)"><circle cx="70" cy="46" r="2"/><circle cx="142" cy="92" r="1.6"/><circle cx="196" cy="34" r="2.2"/><circle cx="262" cy="76" r="1.6"/><circle cx="316" cy="28" r="1.8"/><circle cx="366" cy="70" r="1.5"/><circle cx="548" cy="38" r="2"/><circle cx="108" cy="140" r="1.5"/></g>
<circle cx="455" cy="84" r="46" fill="var(--disc)"/><path d="M0 178C80 120 150 128 230 170S380 196 430 178V240H0Z" fill="var(--far)"/><path d="M250 190C330 110 420 74 600 96V260H250Z" fill="var(--hill)"/><path d="M330 190C420 120 500 118 600 130V260H330Z" fill="var(--hill2)"/>
<path fill="var(--h1)" d="M372 150h44v62h-44z"/><path fill="var(--h2)" d="M416 132h40v80h-40zM548 140h52v72h-52z"/><path fill="var(--h3)" d="M456 146h50v66h-50z"/><path fill="var(--h4)" d="M506 120h42v92h-42z"/><path fill="var(--roof)" d="M416 132l20-16 20 16zM506 120l21-18 21 18z"/>
<path fill="var(--win)" d="M383 164h8v13h-8zM399 164h8v13h-8zM425 146h8v13h-8zM441 146h8v13h-8zM425 172h8v13h-8zM441 172h8v13h-8zM467 162h8v13h-8zM487 162h8v13h-8zM516 136h8v13h-8zM532 136h8v13h-8zM516 164h8v13h-8zM532 164h8v13h-8zM561 156h8v13h-8zM580 156h8v13h-8z"/>
<path fill="var(--sea1)" d="M0 212h600v128H0z"/><path d="M0 250C100 238 200 262 300 250S500 238 600 250V340H0Z" fill="var(--sea2)"/><path d="M0 296C100 284 200 308 300 296S500 284 600 296V340H0Z" fill="var(--sea3)"/>
<path d="M196 238h86l-14 22h-58zM236 236v-74l40 68z" fill="var(--sail)"/><path d="M230 232v-56l-28 56z" fill="#ffd02e"/></svg>`;

/* Smaller pictures for cards: the four stages, conversation and "Up next". */
const PIC = (() => {
  const b = (body, sky = 'var(--sky)') => `<svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${sky}" d="M0 0h300v220H0z"/>${body}</svg>`;
  const tree = (x, y, k) => `<path fill="var(--hill)" d="M${x} ${y}c-${9 * k} -${20 * k} -${7 * k} -${52 * k} 0 -${70 * k}c${7 * k} ${18 * k} ${9 * k} ${50 * k} 0 ${70 * k}z"/>`;
  const arch = (x, y, w, t) => `M${x} ${y}v-${t}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${t}z`;
  return {
    harbour: SCENE.replace('0 0 600 340', '330 70 270 200'),
    boat: SCENE.replace('0 0 600 340', '130 120 220 170'),
    // Stage 2, the past: an aqueduct
    past: b(`<circle cx="70" cy="62" r="26" fill="var(--disc)"/><path fill="var(--far)" d="M0 150C60 110 120 118 180 140S270 130 300 118V220H0Z"/><path fill="var(--h3)" d="M20 60h280v130H20z"/><path fill="var(--roof)" d="M20 54h280v8H20zM20 112h280v7H20z"/><path fill="var(--sky)" d="${[34, 78, 122, 166, 210, 254].map(x => arch(x, 110, 28, 22)).join('')}"/><path fill="var(--far)" d="${[32, 98, 164, 230].map(x => arch(x, 192, 48, 34)).join('')}"/><path fill="var(--hill2)" d="M0 184C80 172 200 196 300 180V220H0Z"/>`),
    // Stage 3, everyday: a table with coffee
    cafe: b(`<path fill="var(--h1)" d="M0 0h300v150H0z"/><path fill="var(--sail)" d="M22 0h44v66H22zM118 0h44v66h-44zM214 0h44v66h-44z"/><path fill="var(--roof)" d="M66 0h52v66H66zM162 0h52v66h-52zM258 0h42v66h-42zM0 0h22v66H0z"/><path fill="var(--sea3)" d="M0 150h300v70H0z"/><path fill="var(--h2)" d="M112 104h84c0 34-16 54-42 54s-42-20-42-54z"/><path d="M194 112c26-4 28 30-6 28" fill="none" stroke="var(--h2)" stroke-width="8"/><ellipse cx="154" cy="106" rx="36" ry="6" fill="#6b3a22"/><ellipse cx="154" cy="164" rx="70" ry="9" fill="var(--sail)"/><circle cx="246" cy="158" r="13" fill="#ffd02e"/>`),
    // Stage 4, longer sentences: a long road through the hills
    hills: b(`<circle cx="214" cy="58" r="28" fill="var(--disc)"/><path fill="var(--far)" d="M0 118C70 78 140 86 200 108S280 100 300 92V220H0Z"/><path fill="var(--hill2)" d="M0 156C80 112 180 128 300 144V220H0Z"/><path fill="var(--h3)" d="M0 192C100 160 200 164 300 182V220H0Z"/><path fill="none" stroke="var(--sail)" stroke-width="9" d="M150 224C230 196 70 186 150 164S190 146 214 134"/><path fill="var(--h1)" d="M206 108h34v26h-34z"/><path fill="var(--roof)" d="M202 108l21-13 21 13z"/>${tree(258, 146, .8)}${tree(274, 150, .95)}${tree(110, 170, .7)}${tree(52, 176, 1)}${tree(74, 178, .8)}`)
  };
})();
const STAGE_PIC = ['', 'harbour', 'past', 'cafe', 'hills'];
