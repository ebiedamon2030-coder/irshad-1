importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyANNRCglbE6MjP-zH4emyxcnl1YBqKtong',authDomain:'irshad-luxor.firebaseapp.com',projectId:'irshad-luxor',storageBucket:'irshad-luxor.firebasestorage.app',messagingSenderId:'787928927333',appId:'1:787928927333:web:32ddec6462bd9fd1d04a8c'});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(p=>{const d=p.data||{};
  return self.registration.showNotification(d.title||'قسم الإرشاد السياحي',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar',tag:d.tag||'irshad',data:{url:'./'}});
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}));
});
