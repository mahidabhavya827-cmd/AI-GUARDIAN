// This tells the device to run the app even when there is no internet
self.addEventListener('fetch', function(event) {
    event.respondWith(fetch(event.request));
});