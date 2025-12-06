// Register a Service Worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}
// NOTE: For full PWA functionality, you would also need to create a 'sw.js'
// file to define caching strategies for your assets (index.html, style.css, images, etc.).