/* Morning reminders. A phone cannot wake a web app by itself, so a timer in the owner's private repository (TIMER, a GitHub workflow)
   runs reminders/send.mjs from this repository. The app registers this device in reminders.json there, through the link in js/sync.js. shared/remind.js registers
   and removes a device; this file adds what only this app does: the timer, its state, and the other apps' codes.
   The key that signs the messages is made here once and lives only in that private file. */
const Remind = (function () {
  const FILE = 'reminders.json', FLOW = '.github/workflows/reminders.yml';
  const TIMER = `name: Reminders
on:
  schedule:
    - cron: '47 4,5 * * *'
    - cron: '17 5,6,7 * * *'
  workflow_dispatch:
permissions:
  contents: write
concurrency: reminders
jobs:
  send:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - run: |
          curl -fsSL --retry 3 https://raw.githubusercontent.com/b5fqfd5tk9-max/Learn-Italian/main/reminders/send.mjs -o send.mjs
          node send.mjs
        env:
          GITHUB_TOKEN: \${{ github.token }}
`;
  const id = () => localStorage.getItem('italiano-device') || 'device';
  const R = MorningReminder({ key: 'italiano-remind', app: 'si', id, title: 'S\u00ec', icon: 'icons/icon-192.png', sync: Sync, starts: true }), { bytes, makeKeys } = R;
  /* Is the timer in place, and what happened last? */
  async function status() { const [timer, log, repo] = [await Sync.has(FLOW), await Sync.look('reminders-sent.json'), await Sync.about()], me = log && log.devices && log.devices[id()]; return { timer, last: me ? me.day : '', failed: me ? me.failed : '', add: 'https://github.com/' + Sync.repo + '/new/' + encodeURIComponent(repo.default_branch || 'main') + '?filename=' + encodeURIComponent(FLOW) + '&value=' + encodeURIComponent(TIMER) }; }
  /* Another app of the owner's (Practice room) makes a code for its own notifications; pasted here once, the same timer serves it too. */
  const OTHERS = { practice: 'Practice room', greek: 'Greek review' };
  async function add(code) {
    let x; try { const m = code.replace(/\s+/g, '').match(/REM1\.([\w-]+)/); x = JSON.parse(new TextDecoder().decode(bytes(m[1]))); } catch (e) { x = null; }
    const str = v => typeof v === 'string' && /^[\w-]+$/.test(v);
    if (!x || !OTHERS[x.app] || !str(x.id) || !x.sub || !/^https:\/\//.test(x.sub.endpoint) || !str(x.sub.p256dh) || !str(x.sub.auth) || !x.keys || !str(x.keys.pub) || !x.keys.priv || !str(x.keys.priv.d)) throw new Error('That is not a whole reminder code. Copy it again in the other app and paste all of it.');
    const { kty, crv, x: X, y, d } = x.keys.priv, mine = { app: x.app, name: String(x.name || 'device').slice(0, 30), keys: { pub: x.keys.pub, priv: { kty, crv, x: X, y, d } }, sub: { endpoint: x.sub.endpoint, keys: { p256dh: x.sub.p256dh, auth: x.sub.auth } } }, fresh = await makeKeys();
    await Sync.edit(FILE, f => { f = f && f.keys ? f : { v: 1, keys: fresh, devices: {} }; return Object.assign({}, f, { devices: Object.assign({}, f.devices, { [x.app + '-' + x.id]: mine }) }); }); return OTHERS[x.app];
  }
  const drop = k => Sync.edit(FILE, f => { if (!f || !f.devices[k]) return f; const devices = Object.assign({}, f.devices); delete devices[k]; return Object.assign({}, f, { devices }); });
  async function others() { const [f, log] = [await Sync.look(FILE), await Sync.look('reminders-sent.json')]; return Object.entries(f && f.devices || {}).filter(([, d]) => OTHERS[d.app]).map(([k, d]) => { const l = log && log.devices && log.devices[k] || {}; return { key: k, title: OTHERS[d.app] + ', ' + d.name, last: l.day || '', failed: l.failed && (!l.gone || l.gone === d.sub.endpoint) ? l.failed : '' }; }); }
  return { can: R.can, phone: R.phone, on: R.on, off: R.off, refresh: R.refresh, add, drop, others, status, TIMER, get isOn() { return R.isOn; } };
})();
