// Minimal service worker: lets Chrome install the page as an app. Readings are always
// fetched live from the board, never from a cache.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
