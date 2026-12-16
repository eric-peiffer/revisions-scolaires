/** Offer a completed update without interrupting an active lesson. */
export async function registerPwa() {
  if (!window.isSecureContext || !('serviceWorker' in navigator)) return;

  let serviceWorker;
  let registration;
  try {
    serviceWorker = navigator.serviceWorker;
    registration = await serviceWorker.register('service-worker.js', { updateViaCache: 'none' });
  } catch {
    return; // the online app still works if registration is blocked
  }

  let notice;
  let refreshing = false;
  function offerUpdate() {
    if (!serviceWorker.controller || !registration.waiting || notice) return;
    notice = document.createElement('button');
    notice.type = 'button';
    notice.className = 'btn pwa-update';
    notice.textContent = '↻ Nouvelle version — Actualiser';
    notice.onclick = () => {
      if (!registration.waiting) return;
      refreshing = true;
      notice.disabled = true;
      registration.waiting.postMessage('activate-release');
    };
    document.body.appendChild(notice);
  }

  function watchInstall(worker) {
    worker?.addEventListener('statechange', offerUpdate);
  }
  registration.addEventListener('updatefound', () => watchInstall(registration.installing));
  watchInstall(registration.installing);
  serviceWorker.addEventListener('controllerchange', () => {
    // Another tab can activate the update; only reload the tab where it was requested.
    if (refreshing) window.location.reload();
    else {
      notice?.remove();
      notice = null;
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') registration.update().catch(() => {});
  });
  offerUpdate();
  registration.update().catch(() => {});
}
