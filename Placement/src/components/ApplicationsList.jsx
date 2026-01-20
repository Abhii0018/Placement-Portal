import React from 'react'

export default function ApplicationsList({ applications }) {
  return (
    <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
      <div className="text-lg font-semibold mb-3">My Applications</div>
      <div className="flex flex-col gap-3">
        {applications.map((a) => (
          <div key={a.id} className="flex items-center justify-between border rounded p-3">
            <div>
              <div className="font-medium text-gray-800">{a.title}</div>
              <div className="text-sm text-gray-500">{a.company}</div>
            </div>
            <div className="text-right">
              <div className={`inline-block px-2 py-1 rounded text-sm ${a.status==='Shortlisted' ? 'bg-yellow-50 text-yellow-700' : a.status==='Rejected' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>{a.status}</div>
              <div className="text-xs text-gray-500 mt-1">Match: {a.matchPercent}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
