import React, { useState } from 'react'
import { uploadResume } from '../services/student'

export default function Profile({ student, onEdit, onProfileUpdate }) {
  if (!student) {
    return (
      <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm max-w-xl">
        <div className="text-sm text-gray-500">Loading profile...</div>
      </div>
    )
  }

  const name = student.name || 'Student'
  const email = student.email || ''
  const branch = student.branch || '—'
  const cgpa = student.cgpa || '—'
  const skills = Array.isArray(student.skills) ? student.skills.join(', ') : (student.skills || '—')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  return (
    <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm max-w-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-2xl font-semibold">{name}</div>
          <div className="text-sm text-gray-500">{email}</div>
        </div>
        <button onClick={onEdit} className="px-3 py-1 rounded bg-blue-600 text-white text-sm">Edit Profile</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-gray-500">Branch</div>
          <div className="text-sm text-gray-800">{branch}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">CGPA</div>
          <div className="text-sm text-gray-800">{cgpa}</div>
        </div>
        <div className="sm:col-span-2">
          <div className="text-xs text-gray-500">Skills</div>
          <div className="text-sm text-gray-800">{skills}</div>
        </div>
        <div className="sm:col-span-2 mt-4">
          <div className="text-xs text-gray-500">Resume</div>
          <div className="mt-2 flex items-center gap-3">
            <input type="file" accept=".pdf,.doc,.docx" onChange={(e)=>{ setFile(e.target.files[0]); setMessage(null) }} />
            <button disabled={loading || !file} onClick={async ()=>{
              if (!file) return
              setLoading(true); setMessage(null)
              try {
                const updated = await uploadResume(file)
                setMessage('Resume uploaded successfully')
                onProfileUpdate && onProfileUpdate(updated)
              } catch (err) {
                setMessage(err?.data?.message || err?.message || 'Upload failed')
              } finally { setLoading(false) }
            }} className="px-3 py-1 rounded bg-blue-600 text-white text-sm">{loading ? 'Uploading...' : 'Upload'}</button>
          </div>
          <div className="text-sm text-gray-600 mt-2">{student.resumeUrl ? 'Resume uploaded' : 'No resume uploaded'}</div>
          {student.resumeUrl && <div className="text-sm mt-1"><a href={student.resumeUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">View resume</a></div>}
          {message && <div className="text-sm mt-2 text-red-600">{message}</div>}
        </div>
      </div>
    </div>
  )
}
