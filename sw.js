// Generated from sw.template.js by build_sw.py — edit the template, not sw.js.
const VERSION = '763d4079ef';
const CACHE = 'nisso-' + VERSION;
const FONT_CACHE = 'nisso-fonts';
const FILES = [
"./",
"index.html",
"manifest.webmanifest",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/apple-touch-icon.png",
"audio_long/cau/001.mp3",
"audio_long/cau/002.mp3",
"audio_long/cau/003.mp3",
"audio_long/cau/004.mp3",
"audio_long/cau/005.mp3",
"audio_long/cau/006.mp3",
"audio_long/cau/007.mp3",
"audio_long/cau/008.mp3",
"audio_long/cau/009.mp3",
"audio_long/cau/010.mp3",
"audio_long/cau/011.mp3",
"audio_long/cau/012.mp3",
"audio_long/cau/013.mp3",
"audio_long/cau/014.mp3",
"audio_long/cau/015.mp3",
"audio_long/cau/016.mp3",
"audio_long/cau/017.mp3",
"audio_long/cau/018.mp3",
"audio_long/cau/019.mp3",
"audio_long/cau/020.mp3",
"audio_long/cau/021.mp3",
"audio_long/cau/022.mp3",
"audio_long/cau/023.mp3",
"audio_long/cau/024.mp3",
"audio_long/cau/025.mp3",
"audio_long/cau/026.mp3",
"audio_long/cau/027.mp3",
"audio_long/cau/028.mp3",
"audio_long/cau/029.mp3",
"audio_long/cau/030.mp3",
"audio_long/cau/031.mp3",
"audio_long/cau/032.mp3",
"audio_long/cau/033.mp3",
"audio_long/cau/034.mp3",
"audio_long/cau/035.mp3",
"audio_long/cau/036.mp3",
"audio_long/cau/037.mp3",
"audio_long/cau/038.mp3",
"audio_long/cau/039.mp3",
"audio_long/cau/040.mp3",
"audio_long/cau/041.mp3",
"audio_long/cau/042.mp3",
"audio_long/cau/043.mp3",
"audio_long/cau/044.mp3",
"audio_long/cau/045.mp3",
"audio_long/cau/046.mp3",
"audio_long/cau/047.mp3",
"audio_long/cau/048.mp3",
"audio_long/cau/049.mp3",
"audio_long/cau/050.mp3",
"audio_long/cau/051.mp3",
"audio_long/cau/052.mp3",
"audio_long/cau/053.mp3",
"audio_long/cau/054.mp3",
"audio_long/cau/055.mp3",
"audio_long/cau/056.mp3",
"audio_long/cau/057.mp3",
"audio_long/cau/058.mp3",
"audio_long/cau/059.mp3",
"audio_long/cau/060.mp3",
"audio_long/cau/061.mp3",
"audio_long/cau/062.mp3",
"audio_long/cau/063.mp3",
"audio_long/cau/064.mp3",
"audio_long/cau/065.mp3",
"audio_long/cau/066.mp3",
"audio_long/cau/067.mp3",
"audio_long/cau/068.mp3",
"audio_long/cau/069.mp3",
"audio_long/cau/070.mp3",
"audio_long/cau/071.mp3",
"audio_long/cau/072.mp3",
"audio_long/cau/073.mp3",
"audio_long/cau/074.mp3",
"audio_long/cau/075.mp3",
"audio_long/cau/076.mp3",
"audio_long/cau/077.mp3",
"audio_long/cau/078.mp3",
"audio_long/cau/079.mp3",
"audio_long/cau/080.mp3",
"audio_long/cau/081.mp3",
"audio_long/cau/082.mp3",
"audio_long/cau/083.mp3",
"audio_long/cau/084.mp3",
"audio_long/cau/085.mp3",
"audio_long/cau/086.mp3",
"audio_long/cau/087.mp3",
"audio_long/cau/088.mp3",
"audio_long/cau/089.mp3",
"audio_long/cau/090.mp3",
"audio_long/cau/091.mp3",
"audio_long/cau/092.mp3",
"audio_long/cau/093.mp3",
"audio_long/cau/094.mp3",
"audio_long/cau/095.mp3",
"audio_long/cau/096.mp3",
"audio_long/cau/097.mp3",
"audio_long/cau/098.mp3",
"audio_long/cau/099.mp3",
"audio_long/cau/100.mp3",
"audio_long/cau/101.mp3",
"audio_long/cau/102.mp3",
"audio_long/cau/103.mp3",
"audio_long/cau/104.mp3",
"audio_long/tonghop/01.mp3",
"audio_long/tonghop/02.mp3",
"audio_long/tonghop/03.mp3",
"audio_long/tonghop/04.mp3",
"audio_long/tonghop/05.mp3",
"audio_long/tonghop/06.mp3",
"audio_long/tonghop/07.mp3",
"audio_long/tonghop/08.mp3",
"audio_long/tonghop/09.mp3",
"audio_long/tonghop/10.mp3",
"audio_long/tonghop/11.mp3",
"audio_long/tonghop/12.mp3",
"audio_long/tonghop/13.mp3"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: cache on first use so the fonts also work offline afterwards.
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONT_CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }).catch(() => caches.match(req)));
    return;
  }
  if (url.origin !== location.origin) return;
  // Audio: serve from cache; Safari sends Range requests, so answer them from the cached file.
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit && req.headers.has('range') && hit.status === 200) {
      const buf = await hit.arrayBuffer();
      const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range')) || [];
      const start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
          'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
          'Content-Length': String(end - start + 1),
          'Accept-Ranges': 'bytes'
        }
      });
    }
    if (hit) return hit;
    try { return await fetch(req); }
    catch (err) {
      if (req.mode === 'navigate') return caches.match('index.html');
      throw err;
    }
  })());
});
