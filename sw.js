// Türkçe Practice offline copy, build 47e3ce6. Generated; do not edit.
const CACHE = "tp-47e3ce6";
const FILES = ["./","apple-touch-icon.png","assets/Inter-C2S99t-D.woff2","assets/anki-ASbwK1XS.js","assets/index-CA_xBzJF.js","assets/index-CTOZ2C8D.css","assets/item-bamboo-Wt3ygtpL.webp","assets/item-bamboo-large-SoAxgezx.webp","assets/item-book-B68TiqCj.webp","assets/item-lamp-BtPLd3a_.webp","assets/item-rug-CndRLPh4.webp","assets/item-sunflower-D0yldgYc.webp","assets/panda-asking-DPf7jvwv.webp","assets/panda-cheering-saTSwJ3Y.webp","assets/panda-comfort-Dtiqb9Um.webp","assets/panda-eating-x1-Og8Jb.webp","assets/panda-grateful-DDwyIUbE.webp","assets/panda-happy-hello-DZZRgY_q.webp","assets/panda-head-BDdT7Wz_.webp","assets/panda-head-sleepy-tdoK5RlP.webp","assets/panda-receiving-OrCCjRMW.webp","assets/panda-sleeping-CW9fkba5.webp","assets/panda-waking-up-IOLrikRC.webp","assets/partners-CYvCjiw-.js","assets/register-m8D1FiiE.js","assets/sql-wasm-browser-B-9ndiyM.wasm","assets/sql-wasm-browser-BBY04LvK.js","assets/sql-wasm-browser-C82gfA1N.js","assets/word-machine-Dn6FDQp9.js","favicon-16.png","favicon-32.png","favicon.ico","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest"];
const PICTURES = [];
const PICTURE_CACHE = "turkce-pictures";
let wanted;
const isPicture = (url) => (wanted = wanted || new Set(PICTURES.map((f) => new URL(f, self.registration.scope).href))).has(url);
const loadPicture = (req) => fetch(req, { signal: AbortSignal.timeout(30000) });
async function fetchPictures() {
  if (!PICTURES.length && !(await caches.has(PICTURE_CACHE))) return;   // an app without pictures makes no store
  const cache = await caches.open(PICTURE_CACHE);
  const have = new Set();
  for (const { url } of await cache.keys()) {
    if (isPicture(url)) have.add(url);
    else if (url.startsWith(self.registration.scope)) await cache.delete(url);
  }
  const rest = PICTURES.map((f) => new URL(f, self.registration.scope).href).filter((url) => !have.has(url));
  const some = async () => {
    for (let url = rest.shift(); url; url = rest.shift()) {
      try {
        const res = await loadPicture(url);
        if (res.ok) await cache.put(url, res);
      } catch {
        rest.length = 0;
      }
    }
  };
  await Promise.all([some(), some(), some()]);
}
let fetching = null;
self.addEventListener('message', (event) => {
  if (event.data !== 'pictures') return;
  fetching = fetching || fetchPictures().catch(() => {}).then(() => { fetching = null; });
  event.waitUntil(fetching);
});
async function answerPicture(req, event) {
  const cache = await caches.open(PICTURE_CACHE);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await loadPicture(req);
  if (res.ok) {
    const copy = res.clone();
    event.waitUntil(cache.put(req.url, copy).catch(() => {}));
  }
  return res;
}
const scope = () => self.registration.scope;
const abs = (f) => new URL(f, scope()).href;
const OVER = () => abs('__took-over');

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(FILES.map(async (f) => {
    let res = await fetch(abs(f), { cache: 'reload' });
    if (!res.ok) throw new Error('offline copy: ' + f + ' ' + res.status);
    // A response the host redirected cannot answer a page load; keep a clean copy instead.
    if (res.redirected) res = new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    await cache.put(abs(f), res);
  }))).then(() => self.skipWaiting()));
});

async function tidy() {
  const others = (await caches.keys()).filter((k) => k.startsWith('tp-') && k !== CACHE);
  let before = others[0], last = 0;
  for (const k of others) {
    const mark = await caches.match(OVER(), { cacheName: k });
    const at = mark ? Number(await mark.text()) : 0;
    if (at > last) { before = k; last = at; }
  }
  await (await caches.open(CACHE)).put(OVER(), new Response(String(Date.now())));
  await Promise.all(others.filter((k) => k !== before).map((k) => caches.delete(k)));
}
self.addEventListener('activate', (event) => {
  event.waitUntil(tidy().then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (isPicture(req.url)) { event.respondWith(answerPicture(req, event)); return; }
  if (req.mode === 'navigate') {
    event.respondWith(caches.match(abs('./'), { cacheName: CACHE, ignoreVary: true }).then((hit) => hit || fetch(req)));
    return;
  }
  const how = { ignoreSearch: true, ignoreVary: true };
  event.respondWith(caches.match(req, { cacheName: CACHE, ...how }).then((hit) => hit || caches.match(req, how)).then((hit) => hit || fetch(req)));
});
