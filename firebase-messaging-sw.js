// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

const firebaseConfig = {
    apiKey: "AIzaSyDnsn8x4znK7LStPqiG4fuBFY_kw4ESBQQ",
    authDomain: "nxra-coin.firebaseapp.com",
    projectId: "nxra-coin",
    storageBucket: "nxra-coin.firebasestorage.app",
    messagingSenderId: "714294981644",
    appId: "1:714294981644:web:65eb7f8d3d08a81ab76a29"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
    console.log('Received background message: ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: 'nxra.png'
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});