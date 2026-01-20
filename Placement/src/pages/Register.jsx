import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { registerStudent, googleLogin } from '../services/auth'

const container = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }

export default function Register({ switchToLogin, onLogin }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const googleBtnRef = useRef(null)
  const [googleAvailable, setGoogleAvailable] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await registerStudent({ name, email, password })
      setMessage(res.message)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
      setMessage(null)
    }
  }

  useEffect(()=>{
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) return
    const handleCredentialResponse = async (resp)=>{
      try{
        const res = await googleLogin(resp.credential)
        onLogin && onLogin(res.user)
      }catch(err){
        setError(err.data?.message || err.message || 'Google login failed')
      }
    }

    let tries = 0
    const maxTries = 50
    const waitForGoogle = () => {
      if (window.google && window.google.accounts) {
        window.google.accounts.id.initialize({ client_id: clientId, callback: handleCredentialResponse })
        if (googleBtnRef.current) window.google.accounts.id.renderButton(googleBtnRef.current, { theme: 'outline', size: 'large' })
        setGoogleAvailable(true)
        return
      }
      tries++
      if (tries < maxTries) setTimeout(waitForGoogle, 200)
      else setGoogleAvailable(false)
    }
    waitForGoogle()
  }, [])

  const handleGoogleClick = () => {
    if (window.google && window.google.accounts && googleAvailable) {
      try { window.google.accounts.id.prompt() } catch (e) { console.warn('Prompt failed', e) }
      return
    }
    alert('Google sign-in not configured. Set VITE_GOOGLE_CLIENT_ID in your .env and restart the dev server.')
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={container} className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg ring-1 ring-slate-100 p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold">Create an account</div>
            <h2 className="mt-4 text-2xl font-extrabold text-slate-900">Get started with PlaceSmart</h2>
            <p className="mt-1 text-sm text-slate-500">Create your student account to apply and track placements.</p>
          </div>

          {message && <div className="mb-3 text-sm text-green-600">{message}</div>}
          {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Full name</label>
              <input name="name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input name="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@university.edu" className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input name="password" autoComplete="new-password" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Create a strong password" className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="flex items-center justify-between">
              <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow hover:scale-[1.02] transform transition">Register</button>
              <Link to="/login" className="text-sm text-indigo-600">Have an account? Login</Link>
            </div>
          </form>

          <div className="mt-6 space-y-3">
            {googleAvailable && <div ref={googleBtnRef}></div>}

            <button type="button" onClick={handleGoogleClick} className="w-full inline-flex items-center justify-center gap-3 px-4 py-2 rounded-md border bg-white hover:shadow">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
                <path fill="#4285F4" d="M21.35 11.1H12v2.8h5.4c-.48 2.62-2.7 4.6-5.4 4.6-2.64 0-4.8-1.1-6.06-2.74l-2.76 2.12C5.04 19.18 8.28 21.5 12 21.5c3.24 0 6-1.9 7.35-4.4.06-.2.12-.4.18-.6z"/>
                <path fill="#34A853" d="M3.9 8.4l2.64.97C7.2 7.86 9.36 6.9 12 6.9c1.7 0 3.24.6 4.44 1.6l2.76-2.76C17.28 3.7 14.76 2.5 12 2.5 8.28 2.5 5.04 4.82 3.9 8.4z"/>
                <path fill="#FBBC05" d="M12 21.5c2.76 0 5.28-1 7.2-2.66l-3.6-2.7c-1 .68-2.24 1.08-3.6 1.08-2.64 0-4.8-1.1-6.06-2.74L3.9 15.1C5.04 18.68 8.28 21.5 12 21.5z"/>
                <path fill="#EA4335" d="M21.35 11.1H12v2.8h9.35c-.12.56-.18 1.14-.18 1.74 0 3.88-1.2 6.8-3.3 8.74h3.6v-2.7c1.18-.76 1.97-1.88 2.22-3.24.12-.56.18-1.14.18-1.74 0-.6-.06-1.18-.18-1.74z"/>
              </svg>
              <span className="text-sm font-medium">Continue with Google</span>
            </button>

            {!googleAvailable && <div className="text-xs text-slate-500">Google sign-in not configured — set <strong>VITE_GOOGLE_CLIENT_ID</strong> in .env to enable the official button.</div>}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
