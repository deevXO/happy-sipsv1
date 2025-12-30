const CACHE_NAME = 'happy-sips-menu-v1'
const RUNTIME_CACHE = 'happy-sips-runtime-v1'
const IMAGE_CACHE = 'happy-sips-images-v1'

// Assets to cache on install
const PRECACHE_ASSETS = [
  '/',
  '/manifest.json',
  '/icon.svg',
  '/apple-icon.png',
  '/icon-light-32x32.png',
  '/icon-dark-32x32.png',
  '/offline.html',
]

// Unsplash image domains to cache
const IMAGE_DOMAINS = [
  'images.unsplash.com',
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS)
    })
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => {
            return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE && cacheName !== IMAGE_CACHE
          })
          .map((cacheName) => caches.delete(cacheName))
      )
    })
  )
  return self.clients.claim()
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip chrome-extension and other non-http requests
  if (!url.protocol.startsWith('http')) {
    return
  }

  // Handle API requests with network-first strategy
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirst(request))
    return
  }

  // Handle images with cache-first strategy
  if (
    request.destination === 'image' ||
    url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg|ico)$/i) ||
    IMAGE_DOMAINS.some(domain => url.hostname.includes(domain))
  ) {
    event.respondWith(cacheImage(request))
    return
  }

  // Handle HTML pages with network-first strategy
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(networkFirst(request))
    return
  }

  // Default: cache-first strategy for other assets
  event.respondWith(cacheFirst(request))
})

// Cache-first strategy: check cache first, fallback to network
async function cacheFirst(request) {
  const cachedResponse = await caches.match(request)
  if (cachedResponse) {
    return cachedResponse
  }

  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(RUNTIME_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    // If network fails and it's a navigation request, return offline page
    if (request.mode === 'navigate') {
      const cache = await caches.open(CACHE_NAME)
      return cache.match('/offline.html') || new Response('Offline', { status: 503 })
    }
    throw error
  }
}

// Network-first strategy: try network first, fallback to cache
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(RUNTIME_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }
    
    // If it's a navigation request and no cache, return offline page
    if (request.mode === 'navigate') {
      const cache = await caches.open(CACHE_NAME)
      return cache.match('/offline.html') || new Response('Offline', { status: 503 })
    }
    throw error
  }
}

// Cache images with longer expiration
async function cacheImage(request) {
  const cachedResponse = await caches.match(request, { cacheName: IMAGE_CACHE })
  if (cachedResponse) {
    return cachedResponse
  }

  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(IMAGE_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    // Return a placeholder image if available
    const cache = await caches.open(CACHE_NAME)
    const placeholder = await cache.match('/icon.svg')
    return placeholder || new Response('Image unavailable', { status: 503 })
  }
}

