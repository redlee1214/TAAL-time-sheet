importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyBYzd-EHqqKxGevxzAfN8t4rlY8lFXrx3k", "authDomain": "taal-taalryeok.firebaseapp.com", "projectId": "taal-taalryeok", "storageBucket": "taal-taalryeok.firebasestorage.app", "messagingSenderId": "119123213009", "appId": "1:119123213009:web:ac10ce04c9ed2b4e6123f0"});
firebase.messaging();   // 알림(notification) 메시지는 SDK가 표시하고, 누르면 fcm_options.link(앱)로 엶
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate')
    e.respondWith(fetch(e.request.url, { cache: 'no-store' }).catch(() => fetch(e.request)));
});
