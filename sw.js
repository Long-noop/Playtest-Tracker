// Generated from sw.template.js by build_sw.py — edit the template, not sw.js.
const VERSION = '67a3d45c83';
const CACHE = 'nisso-' + VERSION;
const FONT_CACHE = 'nisso-fonts';
const FILES = [
"./",
"index.html",
"manifest.webmanifest",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/apple-touch-icon.png",
"audio_qa/a_001.mp3",
"audio_qa/a_002.mp3",
"audio_qa/a_003.mp3",
"audio_qa/a_004.mp3",
"audio_qa/a_005.mp3",
"audio_qa/a_006.mp3",
"audio_qa/a_007.mp3",
"audio_qa/a_008.mp3",
"audio_qa/a_009.mp3",
"audio_qa/a_010.mp3",
"audio_qa/a_011.mp3",
"audio_qa/a_012.mp3",
"audio_qa/a_013.mp3",
"audio_qa/a_014.mp3",
"audio_qa/a_016.mp3",
"audio_qa/a_017.mp3",
"audio_qa/a_018.mp3",
"audio_qa/a_019.mp3",
"audio_qa/a_020.mp3",
"audio_qa/a_021.mp3",
"audio_qa/a_023.mp3",
"audio_qa/a_024.mp3",
"audio_qa/a_025.mp3",
"audio_qa/a_027.mp3",
"audio_qa/a_028.mp3",
"audio_qa/a_030.mp3",
"audio_qa/a_031.mp3",
"audio_qa/a_032.mp3",
"audio_qa/a_033.mp3",
"audio_qa/a_034.mp3",
"audio_qa/a_035.mp3",
"audio_qa/a_037.mp3",
"audio_qa/a_038.mp3",
"audio_qa/a_039.mp3",
"audio_qa/a_040.mp3",
"audio_qa/a_041.mp3",
"audio_qa/a_043.mp3",
"audio_qa/a_044.mp3",
"audio_qa/a_045.mp3",
"audio_qa/a_046.mp3",
"audio_qa/a_047.mp3",
"audio_qa/a_048.mp3",
"audio_qa/a_049.mp3",
"audio_qa/a_050.mp3",
"audio_qa/a_052.mp3",
"audio_qa/a_053.mp3",
"audio_qa/a_054.mp3",
"audio_qa/a_056.mp3",
"audio_qa/a_057.mp3",
"audio_qa/a_058.mp3",
"audio_qa/a_059.mp3",
"audio_qa/a_060.mp3",
"audio_qa/a_061.mp3",
"audio_qa/a_062.mp3",
"audio_qa/a_063.mp3",
"audio_qa/a_064.mp3",
"audio_qa/a_065.mp3",
"audio_qa/a_066.mp3",
"audio_qa/a_068.mp3",
"audio_qa/a_069.mp3",
"audio_qa/a_071.mp3",
"audio_qa/a_072.mp3",
"audio_qa/a_073.mp3",
"audio_qa/a_075.mp3",
"audio_qa/a_076.mp3",
"audio_qa/a_077.mp3",
"audio_qa/a_078.mp3",
"audio_qa/a_079.mp3",
"audio_qa/a_080.mp3",
"audio_qa/a_081.mp3",
"audio_qa/a_082.mp3",
"audio_qa/a_085.mp3",
"audio_qa/a_086.mp3",
"audio_qa/a_088.mp3",
"audio_qa/a_090.mp3",
"audio_qa/a_091.mp3",
"audio_qa/a_092.mp3",
"audio_qa/a_093.mp3",
"audio_qa/a_094.mp3",
"audio_qa/a_095.mp3",
"audio_qa/a_096.mp3",
"audio_qa/a_097.mp3",
"audio_qa/a_099.mp3",
"audio_qa/a_101.mp3",
"audio_qa/a_102.mp3",
"audio_qa/a_103.mp3",
"audio_qa/a_104.mp3",
"audio_qa/q_001.mp3",
"audio_qa/q_002.mp3",
"audio_qa/q_003.mp3",
"audio_qa/q_004.mp3",
"audio_qa/q_005.mp3",
"audio_qa/q_006.mp3",
"audio_qa/q_007.mp3",
"audio_qa/q_008.mp3",
"audio_qa/q_009.mp3",
"audio_qa/q_010.mp3",
"audio_qa/q_011.mp3",
"audio_qa/q_012.mp3",
"audio_qa/q_013.mp3",
"audio_qa/q_014.mp3",
"audio_qa/q_016.mp3",
"audio_qa/q_017.mp3",
"audio_qa/q_018.mp3",
"audio_qa/q_019.mp3",
"audio_qa/q_020.mp3",
"audio_qa/q_021.mp3",
"audio_qa/q_023.mp3",
"audio_qa/q_024.mp3",
"audio_qa/q_025.mp3",
"audio_qa/q_027.mp3",
"audio_qa/q_028.mp3",
"audio_qa/q_030.mp3",
"audio_qa/q_031.mp3",
"audio_qa/q_032.mp3",
"audio_qa/q_033.mp3",
"audio_qa/q_034.mp3",
"audio_qa/q_035.mp3",
"audio_qa/q_037.mp3",
"audio_qa/q_038.mp3",
"audio_qa/q_039.mp3",
"audio_qa/q_040.mp3",
"audio_qa/q_041.mp3",
"audio_qa/q_043.mp3",
"audio_qa/q_044.mp3",
"audio_qa/q_045.mp3",
"audio_qa/q_046.mp3",
"audio_qa/q_047.mp3",
"audio_qa/q_048.mp3",
"audio_qa/q_049.mp3",
"audio_qa/q_050.mp3",
"audio_qa/q_052.mp3",
"audio_qa/q_053.mp3",
"audio_qa/q_054.mp3",
"audio_qa/q_056.mp3",
"audio_qa/q_057.mp3",
"audio_qa/q_058.mp3",
"audio_qa/q_059.mp3",
"audio_qa/q_060.mp3",
"audio_qa/q_061.mp3",
"audio_qa/q_062.mp3",
"audio_qa/q_063.mp3",
"audio_qa/q_064.mp3",
"audio_qa/q_065.mp3",
"audio_qa/q_066.mp3",
"audio_qa/q_068.mp3",
"audio_qa/q_069.mp3",
"audio_qa/q_071.mp3",
"audio_qa/q_072.mp3",
"audio_qa/q_073.mp3",
"audio_qa/q_075.mp3",
"audio_qa/q_076.mp3",
"audio_qa/q_077.mp3",
"audio_qa/q_078.mp3",
"audio_qa/q_079.mp3",
"audio_qa/q_080.mp3",
"audio_qa/q_081.mp3",
"audio_qa/q_082.mp3",
"audio_qa/q_085.mp3",
"audio_qa/q_086.mp3",
"audio_qa/q_088.mp3",
"audio_qa/q_090.mp3",
"audio_qa/q_091.mp3",
"audio_qa/q_092.mp3",
"audio_qa/q_093.mp3",
"audio_qa/q_094.mp3",
"audio_qa/q_095.mp3",
"audio_qa/q_096.mp3",
"audio_qa/q_097.mp3",
"audio_qa/q_099.mp3",
"audio_qa/q_101.mp3",
"audio_qa/q_102.mp3",
"audio_qa/q_103.mp3",
"audio_qa/q_104.mp3"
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
