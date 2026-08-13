// Client API — point d'entrée unique vers le backend Spring Boot.
// En dev, Vite redirige déjà /api vers http://localhost:8080 (voir vite.config.js).
// En production, servez le build React depuis Spring Boot ou définissez VITE_API_URL.

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API ${res.status} — ${res.statusText}`)
  }
  return res.status === 204 ? null : res.json()
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
}

// Exemples d'endpoints à implémenter côté Spring Boot :
//   api.get('/documents?query=facture')   -> GET  /api/documents
//   api.post('/documents', dto)           -> POST /api/documents
//   api.get('/audit?page=0&size=50')      -> GET  /api/audit
