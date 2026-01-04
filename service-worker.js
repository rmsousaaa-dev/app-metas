self.addEventListener("install", e => {
      e.waitUntil(
          caches.open("metas-cache").then(cache => {
                return cache.addAll([
                        "index.html",
                                "style.css",
                                        "app.js"
                                              ]);
                                                  })
                                                    );
                                                    });
})