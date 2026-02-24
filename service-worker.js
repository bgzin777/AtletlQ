self.addEventListener('install', function(event) {
  console.log('AtletIQ Service Worker instalado');
});

self.addEventListener('fetch', function(event) {
  // Você pode adicionar cache aqui se quiser
});