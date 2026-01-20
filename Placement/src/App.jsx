import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'
import ApplicationsList from './components/ApplicationsList'
import Profile from './components/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import { fetchMe, logout } from './services/auth'
import { getJobs, applyJob, getMyApplications } from './services/jobs'
import Landing from './pages/Landing'
import Contact from './pages/Contact'
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

function AppInner(){
  const [selected, setSelected] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [student, setStudent] = useState(null)
  const [jobs, setJobs] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
  const [applyingIds, setApplyingIds] = useState([])

  const navigate = useNavigate()

  const handleApply = async (jobId) => {
    if (appliedIds.includes(jobId) || applyingIds.includes(jobId)) return
    try {
      setApplyingIds(prev=>[...prev, jobId])
      await applyJob(jobId)
      setAppliedIds(prev=>[...prev, jobId])
    } catch (err) {
      console.error('Apply error', err)
      alert(err?.data?.message || err?.message || 'Failed to apply')
    } finally {
      setApplyingIds(prev=>prev.filter(id=>id !== jobId))
    }
  }

  const applications = jobs.filter(j=> appliedIds.includes(j.id)).map(j=>({ id: j.id, title: j.title, company: j.company, status: j.shortlisted ? 'Shortlisted' : 'Applied', matchPercent: j.matchPercent }))

  const onLogin = (user) => {
    setStudent(user)
    setSelected('dashboard')
    navigate('/app')
  }

  const onLogout = () => {
    logout()
    setStudent(null)
    setJobs([])
    setAppliedIds([])
    navigate('/login')
  }

  useEffect(()=>{
    const load = async ()=>{
      if (!student) return
      try{
        const jobList = await getJobs()
        const mapped = jobList.map(j=>({ id: String(j.id), company: j.companyName, title: j.jobTitle, skills: j.requiredSkills || [], lastDate: j.lastDate ? new Date(j.lastDate).toLocaleDateString() : '' }))
        setJobs(mapped)
        const apps = await getMyApplications()
        const ids = apps.map(a=> String(a.jobId))
        setAppliedIds(ids)
      }catch(err){
        console.error('Failed to load jobs/apps', err)
      }
    }
    load()
  }, [student])

  return (
    <div className="min-h-screen">
      <Navbar onToggleSidebar={()=>setSidebarOpen(v=>!v)} student={student || null} onLogout={onLogout} />

      <RoutesWrapper
        selected={selected}
        setSelected={setSelected}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        student={student}
        setStudent={setStudent}
        jobs={jobs}
        appliedIds={appliedIds}
        applyingIds={applyingIds}
        onApply={handleApply}
        onLogin={onLogin}
        onLogout={onLogout}
        applications={applications}
        setAppliedIds={setAppliedIds}
      />
    </div>
  )
}

function RoutesWrapper(props){
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
        <Routes location={location}>
          <Route path="/" element={<Landing/>} />

          <Route path="/login" element={<div className="min-h-screen bg-gray-50"><div className="max-w-3xl mx-auto p-6"><Login onLogin={props.onLogin} switchToRegister={()=>{}} /></div></div>} />

          <Route path="/contact" element={<div className="min-h-screen bg-gray-50"><div className="max-w-4xl mx-auto p-6"><Contact /></div></div>} />

          <Route path="/register" element={<div className="min-h-screen bg-gray-50"><div className="max-w-3xl mx-auto p-6"><Register switchToLogin={()=>{}} onLogin={props.onLogin} /></div></div>} />

          <Route path="/app" element={(
            <div className="min-h-screen bg-gray-50">
              <div className="flex">
                <Sidebar selected={props.selected} onSelect={(s)=>{ props.setSelected(s); props.setSidebarOpen(false) }} isOpen={props.sidebarOpen} onLogout={props.onLogout} />

                <main className="flex-1 p-6 md:ml-64">
                  <ProtectedRoute onUnauthorized={()=>props.onLogout()} onAuthSuccess={(user)=>{ props.setStudent(user); }}>
                    {props.selected === 'dashboard' && (
                      <DashboardPage student={props.student} jobs={props.jobs} appliedIds={props.appliedIds} onApply={props.onApply} applyingIds={props.applyingIds} />
                    )}

                    {props.selected === 'jobs' && (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h2 className="text-2xl font-semibold">Jobs</h2>
                          <button onClick={props.onLogout} className="text-sm text-red-600">Logout</button>
                        </div>
                        <div className="flex flex-col gap-3">
                          {props.jobs.map(j => (
                            <div key={j.id} className="bg-white border p-4 rounded">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-semibold">{j.title}</div>
                                  <div className="text-sm text-gray-500">{j.company} • Skills: {j.skills.join(', ')}</div>
                                </div>
                                <div>
                                  {props.appliedIds.includes(j.id) ? (
                                    <div className="px-3 py-1 rounded bg-green-50 text-green-700">Applied</div>
                                  ) : (
                                    <button disabled={props.applyingIds.includes(j.id)} onClick={()=>props.onApply(j.id)} className={`px-3 py-1 rounded text-white ${props.applyingIds.includes(j.id) ? 'bg-gray-400' : 'bg-blue-600'}`}>{props.applyingIds.includes(j.id) ? 'Applying...' : 'Apply'}</button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {props.selected === 'applications' && (
                      <ApplicationsList applications={props.applications} />
                    )}

                    {props.selected === 'profile' && (
                      <Profile student={props.student} onEdit={()=>alert('Edit profile (placeholder)')} onProfileUpdate={(u)=>props.setStudent(u)} />
                    )}
                  </ProtectedRoute>
                </main>
              </div>
            </div>
          )} />

        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App(){
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
