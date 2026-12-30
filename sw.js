/* DRINKLAB service worker
   - precaches the shell and both data files so the app opens with no connection
   - navigation is network-first, so a new deploy is picked up the next time the app opens online
   - assets are stale-while-revalidate: served instantly from cache, refreshed in the background
   - every network read here bypasses the HTTP cache (cache: 'no-cache' / 'reload'), so a deploy
     lands on the next open instead of being re-cached from GitHub Pages' 10-minute CDN cache
   - the cache is versioned and the previous one is deleted on activate
   Bump VERSION whenever you ship a change you want every phone to pick up immediately. */

const VERSION = 'drinklab-v378';
const SHELL = [
  './',
  './index.html',
  './styles.css?v=378',
  './thvocab.js?v=378',
  './techniques.js?v=378',
  './app.js?v=378',
  './app2.js?v=378',
  './app3.js?v=378',
  './invent.js?v=378',
  './recipes.js?v=378',
  './data/pool-en.json',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

/* a version bump changes every asset URL, so a failed network read must still be able to fall
   back to the copy cached under an older ?v= for the same path */
function matchIgnoringQuery(req) {
  return caches.match(req, { ignoreSearch: true }).then(hit => hit || Response.error());
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Bottle images come from producer CDNs; let the network handle them.
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(cache => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  /* network first for every file: a phone that is online always gets the build that is
     live, and the cache only answers when the network does not. Cache-first was why a fix
     could ship and never reach the phone. */
  event.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(VERSION).then(cache => cache.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || matchIgnoringQuery(req)))
  );
});
