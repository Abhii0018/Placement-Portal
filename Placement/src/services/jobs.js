import api from './api'

export async function getJobs(){
  const res = await api.get('/jobs')
  // backend returns { jobs: [...] }
  return res.jobs || []
}

export async function applyJob(jobId){
  const res = await api.post('/applications/apply', { jobId })
  return res
}

export async function getMyApplications(){
  const res = await api.get('/applications/my')
  return res.applications || []
}
