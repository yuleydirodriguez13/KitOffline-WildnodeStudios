const addResourcesToCache = async (resources) => {
  const cache = await caches.open("wildnodestudiosv1");
  await cache.addAll(resources);
};

self.addEventListener("install", (event) => {
  event.waitUntil(
    addResourcesToCache([
      "/",
      "/dashboard",
      "/css/all.min.css",
      "/css/bootstrap.min.css",
      "/css/bootstrap.min.css.map",
      "/css/stylesdashboard.css",
      "/js/bootstrap.min.js",
      "/js/bootstrap.min.js.map",
      "/js/jquery-4.0.0.min.js",
      "/js/dashboard.js",
      "/sw.js",
      "/manifest.json",
      "/icon-96.png",
      "/icon-192.png",
      "/icon-512.png",
      'vendor/bootstrap-icons/bootstrap-icons.min.css',
      'vendor/bootstrap-icons/fonts/bootstrap-icons.woff2',
      'fonts/fa-brands-400.woff2',  
      'fonts/fa-regular-400.woff2',  
      'fonts/fa-solid-900.woff2',  
      'fonts/fa-v4compatibility.woff2',  

    ]),
  );
});

const cacheFirst = async (request) => {
  const responseFromCache = await caches.match(request);
  if (responseFromCache) {
    console.log('desde cache...'+request.url);
    return responseFromCache;
    }
    console.log('desde servidor...'+request.url);
    return fetch(request);
};

self.addEventListener("fetch", (event) => {
  event.respondWith(cacheFirst(event.request));
});