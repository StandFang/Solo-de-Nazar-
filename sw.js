const CACHE_NAME = 'solo-nazare-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './img/logo.png',
  './audios/faixa01.mp3', './audios/faixa02.mp3', './audios/faixa03.mp3',
  './audios/faixa04.mp3', './audios/faixa05.mp3', './audios/faixa06.mp3',
  './audios/faixa07.mp3', './audios/faixa08.mp3', './audios/faixa09.mp3',
  './audios/faixa10.mp3', './audios/faixa11.mp3', './audios/faixa12.mp3',
  './audios/faixa13.mp3', './audios/faixa14.mp3', './audios/faixa15.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});