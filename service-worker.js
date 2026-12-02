const CACHE_NAME = "deadline-shell-v20";
const APP_SHELL = [
  "/",
  "/login",
  "/dashboard",
  "/settings",
  "/install-app",
  "/about",
  "/contact",
  "/faq",
  "/privacy",
  "/style.css",
  "/auth.js",
  "/script.js",
  "/navbar-scroll.js",
  "/settings.js",
  "/theme.js",
  "/i18n.js",
  "/pwa.js",
  "/manifest.webmanifest",
  "/assets/deadline-icon-192.png",
  "/assets/deadline-icon-512.png",
  "/assets/deadline-share.png",
  "/assets/Deadline-black.png",
  "/assets/Deadline-white.png",
  "/assets/icons/bell.svg",
  "/assets/icons/calendar.svg",
  "/assets/icons/settings.svg",
  "/assets/icons/search.svg",
  "/assets/icons/arrow-down-wide-narrow.svg",
  "/assets/icons/ellipsis-vertical.svg",
  "/assets/icons/chevron-left.svg",
  "/assets/icons/sun.svg",
  "/assets/icons/languages.svg",
  "/assets/icons/chevron-right.svg",
  "/assets/icons/download.svg",
  "/assets/icons/circle-help.svg",
  "/assets/icons/circle-alert.svg",
  "/assets/icons/message-square.svg",
  "/assets/icons/shield-check.svg",
  "/assets/icons/menu.svg",
  "/assets/icons/check.svg",
  "/assets/icons/check-bold.svg",
  "/assets/icons/pencil.svg",
  "/assets/icons/trash-2.svg",
  "/assets/icons/rotate-ccw.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("deadline-shell-") && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) {
    return;
  }

  // 1. สำหรับการเปิดหน้าเว็บ (HTML) วิ่งไปดึงจากเน็ตก่อน ถ้าไม่มีเน็ตค่อยดึงจาก Cache
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request.url, {
        credentials: "same-origin",
        headers: request.headers,
        redirect: "follow",
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Navigation request failed: ${response.status}`);
          }

          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/")))
    );
    return;
  }

  // 2. สำหรับไฟล์ CSS, JS และรูปภาพ: วิ่งไปดึงไฟล์ใหม่ล่าสุดจาก Cloudflare ก่อนเสมอ
  event.respondWith(
    fetch(request)
      .then((response) => {
        // ถ้าโหลดสำเร็จ ให้นำไฟล์ใหม่ไปอัปเดตทับใน Cache ทันที
        if (response.ok) {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy));
        } else {
          throw new Error(`Asset request failed: ${response.status}`);
        }
        return response;
      })
      .catch(() => {
        // ถ้าไม่มีอินเทอร์เน็ต ค่อยดึงไฟล์สำรองจาก Cache มาแสดง
        return caches.match(request);
      })
  );
});
