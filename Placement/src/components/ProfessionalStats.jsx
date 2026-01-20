import React from 'react'

export default function ProfessionalStats(){
  return (
    <div className="rounded-xl p-6 shadow-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white max-w-sm">
      <div className="text-sm opacity-95">Platform stats</div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-white/10 rounded-md p-4 text-center">
          <div className="text-xs opacity-90">Matches today</div>
          <div className="mt-2 text-2xl font-bold">142</div>
        </div>
        <div className="bg-white/10 rounded-md p-4 text-center">
          <div className="text-xs opacity-90">Shortlisted</div>
          <div className="mt-2 text-2xl font-bold">34</div>
        </div>
      </div>
      <div className="mt-4 text-sm opacity-95">Secure · Auditable · Fast</div>
    </div>
  )
}
