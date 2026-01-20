import api from './api'

export async function registerStudent({ name, email, password }){
  const res = await api.post('/auth/register', { name, email, password })
  return res
}

// Login with email/password. Stores token and returns user object.
export async function loginStudent({ email, password }){
  const res = await api.post('/auth/login', { email, password })
  if (res.token) localStorage.setItem('token', res.token)
  return res.user
}

// Login with Google credential (ID token). Stores token and returns user object.
export async function googleLogin(googleCredential){
  const res = await api.post('/auth/google', { credential: googleCredential })
  if (res.token) localStorage.setItem('token', res.token)
  return res.user
}

// Fetch current authenticated user (uses token from localStorage)
export async function fetchMe(){
  const res = await api.get('/auth/me')
  return res.user
}

export function logout(){
  localStorage.removeItem('token')
}
