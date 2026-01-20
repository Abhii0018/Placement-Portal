import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ onToggleSidebar, student, onLogout }) {
  const displayName = (student && student.name) ? student.name : ''
  const initials = displayName ? displayName.split(' ').map(n => n[0] || '').slice(0,2).join('') : ''

  return (
    <header className="w-full bg-white/60 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 rounded hover:bg-gray-100"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-3 py-2 font-semibold shadow">PlaceSmart</div>
          <div className="hidden sm:block text-sm text-slate-700">Placement Portal</div>
        </Link>
      </div>

      <nav className="flex items-center gap-4">
        <Link to="/contact" className="text-sm text-slate-700 hover:text-slate-900">Contact</Link>
        {!displayName ? (
          <>
            <Link to="/login" className="text-sm text-slate-700 hover:text-slate-900">Sign In</Link>
            <Link to="/register" className="hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium shadow">Get Started</Link>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div title={displayName} aria-label={displayName} className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-medium">{initials}</div>
            <button onClick={onLogout} className="text-sm text-red-600">Logout</button>
          </div>
        )}
      </nav>
    </header>
  )
}
