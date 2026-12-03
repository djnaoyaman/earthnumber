
const scope = new URL(self.registration.scope);
const paths = new Map(Object.entries(expected).map(([name, sha]) => [new URL(name, scope).href, sha]));
const entry = new URL('index.html', scope).href;
const toHex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
async function hasDigest(response, sha) {
  return response?.ok && toHex(await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())) === sha;
}
self.addEventListener('install', event => {
  // Fetch and hash every file before writing any. Failed fetches or staggered
  // deployments must not promote a mixed package to active.
  event.waitUntil((async () => {
    const bundle = await Promise.all(Array.from(paths, async ([url, sha]) => {
      const response = await fetch(url, {cache:'reload'});
      if (!(await hasDigest(response, sha))) throw new Error('Invalid exhibition asset: '+url);
      return [url, response];
    }));
    const cache = await caches.open(cacheName);
    await Promise.all(bundle.map(([url,response]) => cache.put(url,response)));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const old = (await caches.keys()).filter(name => name.startsWith('earthnumber-signage-') && name !== cacheName);
    await Promise.all(old.map(name => caches.delete(name)));
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin) return;
  url.search = ''; url.hash = '';
  const key = url.href === scope.href ? entry : url.href;
  if (!paths.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(key);
    if (cached) return cached;
    const response = await fetch(key, {cache:'reload'});
    if (!(await hasDigest(response,paths.get(key)))) throw new Error('Mismatched signage asset');
    await cache.put(key,response.clone());
    return response;
  })());
});
self.addEventListener('message', event => {
  const port = event.ports[0];
  if (!port || event.data?.type !== 'signage-preload') return;
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const checks = await Promise.all(Array.from(paths, async ([url, sha])=> hasDigest(await cache.match(url),sha)));
    port.postMessage({type:'signage-preload',verified:checks.every(Boolean)});
  })().catch(() => port.postMessage({type:'signage-preload',verified:false})));
});
