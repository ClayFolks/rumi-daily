const CACHE = "rumi-daily-shell-v2";

function asset(path) {
  return new URL(path, self.location).href;
}

const PRECACHE = [
  asset("./index.html"),
  asset("./manifest.webmanifest"),
  asset("./favicon.svg"),
  asset("./icons/icon-192.png"),
  asset("./icons/icon-512.png"),
  asset("./icons/icon-maskable.png"),
  asset("./icons/apple-touch-icon.png"),
];

const SCOPE_PATH = new URL("./", self.location).pathname;

function isDevAsset(pathname) {
  const relative = pathname.startsWith(SCOPE_PATH)
    ? pathname.slice(SCOPE_PATH.length)
    : pathname.replace(/^\//, "");
  return (
    relative.startsWith("@") ||
    relative.startsWith("src/") ||
    relative.startsWith("node_modules/")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE_PATH)) return;
  if (isDevAsset(url.pathname)) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const shell = await caches.match(asset("./index.html"));
          if (shell) return shell;
        }
        return new Response("Offline, and this page is not cached yet.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }),
  );
});
