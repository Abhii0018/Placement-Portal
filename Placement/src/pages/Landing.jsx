import React from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import ProfessionalStats from '../components/ProfessionalStats'
import hiringImg from '../assets/hiring.png'

const FEATURES = [
  {
    title: 'Smart Resume Matching',
    desc: 'Match candidates to job skills using AI-assisted scoring.',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M20.88 18.09A8.25 8.25 0 1116.5 3.75" />
      </svg>
    ),
  },
  {
    title: 'Application Tracking',
    desc: 'Track applications and statuses in a single dashboard.',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
  },
  {
    title: 'Admin Shortlisting',
    desc: 'Rank and shortlist candidates fast with match scores.',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M12 8c1.657 0 3-1.343 3-3S13.657 2 12 2 9 3.343 9 5s1.343 3 3 3z" />
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M21 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
      </svg>
    ),
  },
  {
    title: 'Secure Login',
    desc: 'Email and Google sign-in with secure tokens.',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M12 11c-1.657 0-3 .895-3 2v3h6v-3c0-1.105-1.343-2-3-2z" />
        <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M17 11V9a5 5 0 10-10 0v2" />
      </svg>
    ),
  },
]

const heroVariants = {
  hidden: { opacity: 0, y: 16 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

export default function Landing(){
  return (
    <div className="w-full min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* decorative background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-10 w-[40vw] h-[40vh] bg-gradient-to-tr from-indigo-300 via-violet-300 to-transparent opacity-30 blur-3xl transform -translate-x-1/4 rounded-full" />
        <div className="absolute right-0 bottom-10 w-[36vw] h-[36vh] bg-gradient-to-br from-blue-300 via-indigo-200 to-transparent opacity-25 blur-3xl transform translate-x-1/6 rounded-full" />
      </div>

      {/* header moved into Hero to avoid duplication */}

      <main className="w-full">
        <Hero />

        {/* Illustration + compact stats (uses your src/assets/hiring.png) — moved below Hero; image slightly smaller */}
        <section className="w-full bg-white py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="flex-1">
                <img src={hiringImg} alt="Hiring illustration" className="w-full max-w-xl mx-auto rounded-lg object-contain shadow-sm" />
              </div>

              <div className="w-full lg:w-64">
                <div className="grid gap-3">
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                    <div className="text-sm text-slate-500">Matches today</div>
                    <div className="mt-2 text-xl font-bold text-slate-900">142</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                    <div className="text-sm text-slate-500">Shortlisted</div>
                    <div className="mt-2 text-xl font-bold text-slate-900">34</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                    <div className="text-sm text-slate-500">Recent activity</div>
                    <svg viewBox="0 0 100 40" className="w-full h-10 mt-1">
                      <rect x="6" y="18" width="10" height="18" rx="2" fill="#7c3aed" />
                      <rect x="26" y="10" width="10" height="26" rx="2" fill="#6d28d9" />
                      <rect x="46" y="6" width="10" height="30" rx="2" fill="#5b21b6" />
                      <rect x="66" y="12" width="10" height="24" rx="2" fill="#4f46e5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="w-full bg-gradient-to-b from-white to-indigo-50 px-6 pb-12">
          <div className="max-w-7xl mx-auto w-full px-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Features</h2>
            <p className="mt-2 text-slate-600">Everything a modern placement cell needs — from intelligent matching to transparent shortlisting workflows.</p>

            <motion.div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {FEATURES.map((f, i) => (
                <FeatureCard key={i} icon={f.icon} title={f.title} desc={f.desc} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* How it works + stats */}
        <section className="w-full px-6 py-10 bg-white">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold text-slate-900">How it works</h3>
              <p className="mt-2 text-slate-600">A simple three-step workflow to manage placements end-to-end.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { s: '1', t: 'Create Jobs', d: 'Define roles and required skills.' },
                  { s: '2', t: 'Students Apply', d: 'Candidates submit resumes.' },
                  { s: '3', t: 'Shortlist', d: 'Use match scores to shortlist.' },
                ].map((it, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">{it.s}</div>
                      <div>
                        <div className="font-medium text-slate-900">{it.t}</div>
                        <div className="text-sm text-slate-600">{it.d}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <ProfessionalStats />
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full px-6 py-12">
          <div className="w-full rounded-2xl bg-gradient-to-r from-indigo-50 to-white border border-slate-100 p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xl md:text-2xl font-semibold text-slate-900">Ready to streamline placements?</div>
              <div className="mt-1 text-slate-600">Sign in to manage jobs, applicants and shortlists — faster and smarter.</div>
            </div>
            <div>
              <a href="/login" className="inline-flex items-center px-6 py-3 rounded-md bg-indigo-600 text-white shadow hover:scale-105 transform transition">Sign In</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-8 px-6 text-sm text-slate-500 border-t border-slate-100">
        <div>© {new Date().getFullYear()} PlaceSmart — Smart Job & Placement Portal</div>
      </footer>
    </div>
  )
}
