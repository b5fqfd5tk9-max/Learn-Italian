/* Offline copy of the app. Change VERSION with every release, or phones will keep the old files. */
const VERSION = 'italiano-24';
const FILES = [
  "./",
  "css/theme.css",
  "css/app.css",
  "css/fonts/josefin-600.woff2",
  "css/fonts/josefin-700.woff2",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-180.png",
  "js/theme.js",
  "js/pictures.js",
  "img/portofino.jpg",
  "img/venice.jpg",
  "img/naples.jpg",
  "img/tuscany.jpg",
  "img/colosseum.jpg",
  "img/pantheon.jpg",
  "img/athens.jpg",
  "js/engine.js",
  "content/vocab.js",
  "content/topics/articles.js",
  "content/topics/comp.js",
  "content/topics/cond.js",
  "content/topics/confused.js",
  "content/topics/imper.js",
  "content/topics/impf.js",
  "content/topics/irr.js",
  "content/topics/neg.js",
  "content/topics/nouns.js",
  "content/topics/numbers.js",
  "content/topics/passive.js",
  "content/topics/possdem.js",
  "content/topics/pp.js",
  "content/topics/present.js",
  "content/topics/pronouns.js",
  "content/topics/rel.js",
  "content/topics/si.js",
  "content/topics/subj.js",
  "content/topics/subjuse.js",
  "content/topics/tenses.js",
  "content/situations.js",
  "content/lexicon.js",
  "content/audio.js",
  "js/course.js",
  "content/terms.js",
  "js/store.js",
  "js/why.js",
  "js/explain.js",
  "js/words.js",
  "js/allow.js",
  "js/remind.js",
  "js/heard.js",
  "js/comp.js",
  "content/comprehension.js",
  "content/stories.js",
  "shared/link.js",
  "shared/remind.js",
  "js/sync.js",
  "js/speech.js",
  "js/app.js"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('italiano-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
/* Morning reminders: sent by the owner's own timer (js/remind.js). */
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch (x) { /* an empty message still gets the usual words */ } e.waitUntil(self.registration.showNotification(d.title || 'S\u00ec', { body: d.body || 'Time for some Italian.', icon: 'icons/icon-192.png', tag: 'reminder' })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(all => { const w = all.find(c => c.url.startsWith(self.registration.scope)); return w ? w.focus() : self.clients.openWindow(self.registration.scope); })); });
