import React from 'react'

const MenuItem = ({ label, icon, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-2 rounded ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}>
    <span className="w-5 h-5 text-gray-500">{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </button>
)

export default function Sidebar({ selected, onSelect, isOpen, onLogout }) {
  return (
    <aside className={`bg-white border-r border-gray-200 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} transform top-0 left-0 w-64 fixed md:static h-full z-20 transition-transform`}>
      <div className="px-4 py-6">
        <nav className="flex flex-col gap-1">
          <MenuItem label="Dashboard" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6"/></svg>} active={selected==='dashboard'} onClick={()=>onSelect('dashboard')} />
          <MenuItem label="My Profile" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 15c2.761 0 5.303.835 7.379 2.227M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>} active={selected==='profile'} onClick={()=>onSelect('profile')} />
          <MenuItem label="Jobs" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m18 0v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6M7 21h10"/></svg>} active={selected==='jobs'} onClick={()=>onSelect('jobs')} />
          <MenuItem label="My Applications" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7 7h.01M7 11h.01M7 15h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z"/></svg>} active={selected==='applications'} onClick={()=>onSelect('applications')} />
          <div className="mt-4">
            <button onClick={onLogout} className="w-full text-left px-4 py-2 rounded text-red-600 hover:bg-red-50">Logout</button>
          </div>
        </nav>
      </div>
    </aside>
  )
}
