import React from 'react'

export default function JobCard({ job, onApply, applied, applying }) {
  return (
    <div className="bg-white border border-gray-100 rounded-md p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div className="text-sm text-gray-500">{job.company}</div>
        <div className="text-lg font-semibold text-gray-800">{job.title}</div>
        <div className="text-xs text-gray-500 mt-1">Skills: {job.skills.join(', ')}</div>
        <div className="text-xs text-gray-400 mt-1">Last Date: {job.lastDate}</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm text-gray-500">Match: {job.matchPercent}%</div>
        {applied ? (
          <div className="px-3 py-1 rounded bg-green-50 text-green-600 text-sm">Applied</div>
        ) : (
          <button disabled={applying} onClick={()=>onApply(job.id)} className={`px-3 py-1 rounded text-white text-sm ${applying ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}>{applying ? 'Applying...' : 'Apply'}</button>
        )}
      </div>
    </div>
  )
}
