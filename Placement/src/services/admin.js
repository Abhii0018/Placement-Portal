import api from './api'

export async function getApplicants(jobId){
  const res = await api.get(`/admin/jobs/${jobId}/applicants`)
  return res.applicants || []
}

export async function updateApplicationStatus(applicationId, status){
  const res = await api.patch(`/admin/applications/${applicationId}/status`, { status })
  return res
}
