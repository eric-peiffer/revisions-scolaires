import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';

// Pass a committed ref (e.g. HEAD) to verify the release manifest without publishing.
const ref = process.argv[2];
const root = fileURLToPath(new URL('../', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const generatedTree = ref && execFileSync('bash', ['scripts/pwa-tree.sh', ref], { cwd: root, encoding: 'utf8' }).trim();
const source = generatedTree
  ? git('show', `${generatedTree}:service-worker.js`)
  : readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');
const scope = 'https://example.test/revisions-scolaires/';
const prefix = `revisions-scolaires:${scope}:`;
const version = ref ? git('rev-parse', `${ref}^{tree}`) : 'under-test';
const ce2Assets = ['index', 'format', 'francais', 'maths', 'qlm', 'emc', 'anglais'].map((file) => `js/content/ce2/${file}.js`);
const entryPoints = ['js/content/ce1/index.js', 'js/content/6e/index.js', 'js/content/5e/index.js'];
const thirdEntry = 'js/content/3e/index.js';
const thirdActivities = [
  'js/content/3e/cartes-geo.js', 'js/content/3e/geographie.js', 'js/content/3e/maths-interactif.js',
  'js/content/6e/hgemc/cartes.js', 'js/engines/trace.js',
];
const mascotAssets = ['js/core.js', 'js/mascots.js', 'js/navigation.js', 'js/progress.js', 'css/ux.css'];
const assetPaths = ref
  ? git('ls-tree', '-r', '--name-only', ref, '--', 'index.html', 'manifest.webmanifest', 'manifest.test.webmanifest', 'favicon.svg', 'icons', 'css', 'js').split('\n')
  : ['index.html', 'js/app.js', 'js/read-aloud.js', ...mascotAssets, ...entryPoints, ...ce2Assets,
    thirdEntry, ...thirdActivities, 'manifest.test.webmanifest', 'js/audio/emma/sample.mp3'];
const clip = assetPaths.find((path) => path.startsWith('js/audio/emma/') && path.endsWith('.mp3'));
const fifthAssets = assetPaths.filter((path) => path.startsWith('js/content/5e/'));
assert.ok(fifthAssets.includes('js/content/5e/index.js'));
const thirdAssets = assetPaths.filter((path) => path.startsWith('js/content/3e/'));
assert.ok(thirdAssets.includes(thirdEntry));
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
    assert.equal(name, prefix + version);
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
  ...(ref ? {} : { RELEASE: { version, assets: assetPaths } }),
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
for (const path of new Set([...mascotAssets, ...entryPoints, ...ce2Assets, ...fifthAssets, ...thirdAssets, ...thirdActivities])) {
  assert.equal(await get(path, 'same-origin'), `cached ${scope}${path}`);
}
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
console.log(`✅ PWA : cache complet (${assetPaths.length} ressources, dont ${ce2Assets.length} pour le CE2, ${fifthAssets.length} pour la 5e et ${thirdAssets.length} pour la 3e), mise à jour explicite, navigation hors ligne et isolation du périmètre`);
