import React from 'react'

export default function SummaryCard({ title, value, icon, className }) {
  return (
    <div className={`bg-white border border-gray-100 rounded-lg p-4 flex items-center gap-4 shadow-sm ${className || ''}`}>
      <div className="p-3 rounded bg-blue-50 text-blue-600">{icon}</div>
      <div>
        <div className="text-2xl font-semibold text-gray-800">{value}</div>
        <div className="text-sm text-gray-500">{title}</div>
      </div>
    </div>
  )
}
