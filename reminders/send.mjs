/* Sends the morning reminder. It is run by the timer in the owner's private progress repository (js/remind.js holds that file),
   never by the app. It reads reminders.json (the signing key and the devices) and progress.json there, sends one encrypted
   message to each device, and notes in reminders-sent.json what was sent, so that a second run on the same morning stays quiet. */
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
const ZONE = 'Europe/London', AT = 6 * 60, UNTIL = 9 * 60, EARLY = 20;   // minutes of the day; a run up to 20 minutes early waits
const HOME = 'https://b5fqfd5tk9-max.github.io/Learn-Italian/';
const b64 = b => Buffer.from(b).toString('base64url'), un = s => Buffer.from(s, 'base64url');

export function clock(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now).map(x => [x.type, x.value]));
  return { day: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
}
/* What to do at this minute: send, wait (minutes), or nothing. */
export const plan = min => min >= UNTIL || min < AT - EARLY ? 'no' : min >= AT ? 'send' : AT - min;

/* RFC 8291 message encryption, one record. `fixed` is only for checking against the example in the standard. */
export function encrypt(text, keys, fixed = {}) {
  const theirs = un(keys.p256dh), auth = un(keys.auth), me = crypto.createECDH('prime256v1'); if (fixed.priv) me.setPrivateKey(un(fixed.priv)); else me.generateKeys();
  const mine = me.getPublicKey(), salt = fixed.salt ? un(fixed.salt) : crypto.randomBytes(16), hk = (ikm, s, info, n) => Buffer.from(crypto.hkdfSync('sha256', ikm, s, info, n));
  const ikm = hk(me.computeSecret(theirs), auth, Buffer.concat([Buffer.from('WebPush: info\0'), theirs, mine]), 32);
  const c = crypto.createCipheriv('aes-128-gcm', hk(ikm, salt, 'Content-Encoding: aes128gcm\0', 16), hk(ikm, salt, 'Content-Encoding: nonce\0', 12));
  const body = Buffer.concat([c.update(Buffer.concat([Buffer.from(text), Buffer.from([2])])), c.final(), c.getAuthTag()]), size = Buffer.alloc(4); size.writeUInt32BE(4096);
  return Buffer.concat([salt, size, Buffer.from([mine.length]), mine, body]);
}
/* The signature that shows the message comes from this owner (VAPID). */
export function sign(endpoint, keys) {
  const part = x => b64(JSON.stringify(x)), what = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 6 * 3600, sub: HOME });
  return 'vapid t=' + what + '.' + b64(crypto.sign('sha256', Buffer.from(what), { key: crypto.createPrivateKey({ key: keys.priv, format: 'jwk' }), dsaEncoding: 'ieee-p1363' })) + ', k=' + keys.pub;
}
/* The words, or '' when today's practice is already done. */
export function words(progress, day) {
  const d = progress && progress.days && progress.days[day]; if (d && d.n) return '';
  const n = Object.values(progress && progress.cards || {}).filter(c => !c.x && c.due <= day).length;
  return 'Buongiorno! ' + (n ? n + (n === 1 ? ' review is' : ' reviews are') + ' due today.' : 'Your next lesson is ready.');
}

/* Other apps of the owner's can join (Remind.add in js/remind.js). Each brings its own signing key. Their progress is known here once they are linked to the same repository; until then theirs come every morning. */
const LINES = ['Ten minutes now is worth more than an hour on Sunday.', 'Start with one scale, slowly.', 'A few minutes of sight-reading before the day begins?', 'Pick the hardest four bars and play only those.', 'Your instrument is waiting. Five minutes counts.', 'Warm up, one scale, one piece.', 'Something you enjoy playing first, then something new.'];
const TITLE = { si: 'S\u00ec', practice: 'Practice room', greek: 'Greek review' };
/* the Greek app keeps its progress in the same repository: a day is counted from 1 January 1970 */
export const greek = (g, day) => {
  const n = Math.round(Date.parse(day + 'T00:00:00Z') / 864e5); if (Object.values(g && g.devs || {}).some(d => d && d[n] && d[n].done > 0)) return '';
  const due = Object.values(g && g.cards || {}).filter(c => c.due <= n).length; return due ? 'Good morning. ' + due + (due === 1 ? ' Greek card is' : ' Greek cards are') + ' ready.' : 'Good morning. A few minutes of Greek?';
};
export const message = (app, day, progress) => app === 'practice' ? (progress && progress.data && (progress.data.sessions || []).some(x => x.day === day)) ? '' : LINES[Math.floor(Date.parse(day + 'T12:00:00Z') / 864e5) % LINES.length] : app === 'greek' ? greek(progress, day) : words(progress, day);

async function main() {
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo, GITHUB_EVENT_NAME: why, GITHUB_API_URL: api = 'https://api.github.com' } = process.env, test = why === 'workflow_dispatch';
  const file = (name, o = {}) => fetch(api + '/repos/' + repo + '/contents/' + name, { ...o, headers: { Authorization: 'Bearer ' + token, 'User-Agent': 'reminders', Accept: 'application/vnd.github.raw+json', ...o.headers } });
  const read = async name => { const r = await file(name); if (r.status === 404) return null; if (!r.ok) throw new Error(name + ' could not be read: ' + r.status); return JSON.parse(await r.text()); };
  if (!test) {
    const p = plan(clock().min); if (p === 'no') return console.log('Not between 6 and 9 in the morning. Nothing to do.');
    if (p !== 'send') { console.log('Waiting ' + p + ' minutes, until 6.'); await new Promise(f => setTimeout(f, p * 60000 - (Date.now() % 60000))); }
  }
  const set = await read('reminders.json'), list = Object.entries(set && set.devices || {}); if (!list.length) return console.log('No device has reminders switched on.');
  const { day } = clock(), progress = test ? null : await read('progress.json');
  const sent = await read('reminders-sent.json') || { devices: {} }; let news = 0, bad = 0;
  for (const [id, d] of list) {
    const app = d.app || 'si', was = sent.devices[id] || {}; if (!TITLE[app]) { console.log(d.name + ': unknown app.'); continue; }
    if (!test && was.gone === d.sub.endpoint) { console.log(TITLE[app] + ', ' + d.name + ': no longer registered.'); continue; }   // the phone has let go of it; Settings in S\u00ec says so
    const text = test ? 'Reminders are working. The real ones come at 6 in the morning.' : message(app, day, app === 'greek' ? await read('greek-progress.json') : app === 'practice' ? await read('practice-progress.json') : progress); if (!text) { console.log(TITLE[app] + ', ' + d.name + ': already practised today.'); continue; }
    if (!test && was.day === day) { console.log(d.name + ': already reminded today.'); continue; }
    let status = 0; try {
      const r = await fetch(d.sub.endpoint, { method: 'POST', headers: { Authorization: sign(d.sub.endpoint, d.keys || set.keys), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '10800', Urgency: 'high' }, body: encrypt(JSON.stringify({ title: TITLE[app], body: text }), d.sub.keys), signal: AbortSignal.timeout(20000) });
      status = r.status; if (!r.ok) console.log(d.name + ': ' + (await r.text()).slice(0, 200));
    } catch (e) { console.log(d.name + ': could not be reached.'); }
    const ok = status >= 200 && status < 300; console.log(TITLE[app] + ', ' + d.name + ': ' + (ok ? 'sent' : 'failed, ' + status)); if (!ok) bad++;
    if (!test || !ok) { sent.devices[id] = ok ? { day } : Object.assign({ day: was.day || '', failed: day, status }, status === 404 || status === 410 ? { gone: d.sub.endpoint } : {}); news++; }
  }
  for (const id in sent.devices) if (!set.devices[id]) { delete sent.devices[id]; news++; }
  for (let n = 0; news && n < 4; n++) {   // the app may be saving at the same moment
    const old = await file('reminders-sent.json', { headers: { Accept: 'application/vnd.github+json' } }), sha = old.ok ? (await old.json()).sha : undefined;
    const r = await file('reminders-sent.json', { method: 'PUT', headers: { Accept: 'application/vnd.github+json' }, body: JSON.stringify({ message: 'Note the reminders sent', content: Buffer.from(JSON.stringify(sent)).toString('base64'), sha }) });
    if (r.ok) break; console.log('The note was not saved: ' + r.status); await new Promise(f => setTimeout(f, 1000 * (n + 1)));
  }
  if (bad) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
