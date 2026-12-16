import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');
const scope = 'https://example.test/revisions-scolaires/';
const prefix = `revisions-scolaires:${scope}:`;
const clip = 'js/audio/emma/sample.mp3';
const assetPaths = ['index.html', 'js/app.js', 'js/read-aloud.js', 'js/content/ce1/index.js', 'manifest.test.webmanifest', clip];
const current = new Map();
const old = `${prefix}previous`;
const other = 'revisions-scolaires:https://example.test/other-app/:previous';
const stores = new Map([[old, new Map()], [other, new Map()]]);
const listeners = new Map();
let brokenInstall = true;
let claimed = false;
let activated = false;

const caches = {
  async open(name) {
    assert.equal(name, `${prefix}under-test`);
    stores.set(name, current);
    return {
      async addAll(requests) {
        assert.deepEqual(Array.from(requests, (r) => r.url), assetPaths.map((path) => scope + path));
        assert.ok(requests.every((r) => r.cache === 'reload'));
        if (brokenInstall) throw new Error('one resource failed');
        for (const { url } of requests) current.set(url, url === scope + clip
          ? new Response(new Uint8Array([0, 1, 2, 3]), { headers: { 'Content-Type': 'audio/mpeg' } })
          : `cached ${url}`);
      },
      async match(url) {
        const asset = current.get(url);
        return asset instanceof Response ? asset.clone() : asset;
      },
    };
  },
  async keys() { return [...stores.keys()]; },
  async delete(name) { stores.delete(name); },
};
const self = {
  registration: { scope },
  clients: { async claim() { claimed = true; } },
  async skipWaiting() { activated = true; },
  addEventListener(type, handler) { listeners.set(type, handler); },
};
runInNewContext(source, {
  self, caches, URL, Request, Response,
  RELEASE: { version: 'under-test', assets: assetPaths },
  fetch: async () => { throw new Error('network unavailable'); },
});

function dispatch(type, data) {
  let result;
  const respond = (promise) => (result = promise);
  listeners.get(type)({ ...data, waitUntil: respond, respondWith: respond });
  return result;
}

await assert.rejects(dispatch('install'), /one resource failed/);
assert.ok(stores.has(old) && current.size === 0);
brokenInstall = false;
await dispatch('install');
assert.ok(stores.has(old) && !activated);
assert.equal(dispatch('message', { data: 'other-message' }), undefined);
await dispatch('message', { data: 'activate-release' });
await dispatch('activate');
assert.ok(activated && claimed && !stores.has(old) && stores.has(other));

const get = (path, mode, method = 'GET') => dispatch('fetch', { request: { url: scope + path, mode, method } });
assert.equal(await get('?test=1', 'navigate'), `cached ${scope}index.html`);
assert.equal(await get('index.html?test=1', 'navigate'), `cached ${scope}index.html`);
assert.equal(await get('js/app.js', 'same-origin'), `cached ${scope}js/app.js`);
assert.equal(await get('js/content/ce1/index.js', 'same-origin'), `cached ${scope}js/content/ce1/index.js`);
const getClip = (range) => dispatch('fetch', { request: new Request(scope + clip, { headers: { Range: range } }) });
const firstBytes = await getClip('bytes=0-1');
assert.equal(firstBytes.status, 206);
assert.equal(firstBytes.headers.get('Content-Range'), 'bytes 0-1/4');
assert.equal(firstBytes.headers.get('Content-Type'), 'audio/mpeg');
assert.deepEqual([...new Uint8Array(await firstBytes.arrayBuffer())], [0, 1]);
assert.equal((await getClip('bytes=2-')).headers.get('Content-Range'), 'bytes 2-3/4');
assert.equal((await getClip('bytes=-1')).headers.get('Content-Range'), 'bytes 3-3/4');
assert.equal((await getClip('bytes=4-')).status, 416);
assert.equal(get('docs/haptique-ios.md', 'navigate'), undefined);
assert.equal(get('index.html', 'navigate', 'POST'), undefined);
console.log('✅ PWA : cache complet, mise à jour explicite, navigation hors ligne et isolation du périmètre');
