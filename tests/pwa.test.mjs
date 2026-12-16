import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');
const scope = 'https://example.test/revisions-scolaires/';
const prefix = `revisions-scolaires:${scope}:`;
const assetPaths = ['index.html', 'js/app.js', 'js/read-aloud.js', 'js/content/ce1/index.js', 'manifest.test.webmanifest'];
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
        for (const { url } of requests) current.set(url, `cached ${url}`);
      },
      async match(url) { return current.get(url); },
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
  self, caches, URL, Request,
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
assert.equal(get('docs/haptique-ios.md', 'navigate'), undefined);
assert.equal(get('index.html', 'navigate', 'POST'), undefined);
console.log('✅ PWA : cache complet, mise à jour explicite, navigation hors ligne et isolation du périmètre');
