import React, { useEffect, useState } from 'react'
import { fetchMe } from '../services/auth'

export default function ProtectedRoute({ children, onUnauthorized, onAuthSuccess }){
  const [checking, setChecking] = useState(true)

  useEffect(()=>{
    const check = async ()=>{
      const token = localStorage.getItem('token')
      if (!token) {
        setChecking(false)
        onUnauthorized && onUnauthorized()
        return
      }
      try {
        const res = await fetchMe()
        // fetchMe result received
        // `fetchMe()` returns the user object (not { user }), so pass it through
        onAuthSuccess && onAuthSuccess(res)
        setChecking(false)
      } catch (err) {
        localStorage.removeItem('token')
        setChecking(false)
        onUnauthorized && onUnauthorized()
      }
    }
    check()
  }, [])

  if (checking) return <div className="p-6">Checking authentication...</div>
  return <>{children}</>
}
