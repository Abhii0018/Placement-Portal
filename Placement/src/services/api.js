const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

async function request(method, path, body) {
  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token')
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(API_BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  let data
  try { data = await res.json() } catch (e) { data = null }

  if (!res.ok) {
    const err = new Error(data?.message || res.statusText)
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

export default {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  patch: (path, body) => request('PATCH', path, body),
  delete: (path) => request('DELETE', path),
}
