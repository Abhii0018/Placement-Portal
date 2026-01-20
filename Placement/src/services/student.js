// Upload resume using FormData; api.post cannot be used because it sets JSON headers.
export async function uploadResume(file){
  const token = localStorage.getItem('token')
  const form = new FormData()
  form.append('resume', file)

  const res = await fetch((import.meta.env.VITE_API_BASE || 'http://localhost:5000') + '/student/resume', {
    method: 'POST',
    headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    body: form
  })
  let data
  try { data = await res.json() } catch (e) { data = null }
  if (!res.ok) {
    const err = new Error(data?.message || res.statusText)
    err.data = data
    throw err
  }
  return data.user
}
