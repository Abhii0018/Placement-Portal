import React, { useState } from 'react'
import { motion } from 'framer-motion'

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const subVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.6 } },
}

const btnVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.24, duration: 0.5 } },
}

const illVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 6 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { delay: 0.28, duration: 0.8, ease: 'easeOut' } },
}

export default function Hero(){
  const [showFallback, setShowFallback] = useState(false)
  const [hiringMissing, setHiringMissing] = useState(false)

  function ImageFallback(){
    const imgSrc = '/src/assets/dashboard.png'
    if (!showFallback){
      return (
        // eslint-disable-next-line jsx-a11y/alt-text
        <img src={imgSrc} alt="Dashboard screenshot" className="w-full h-auto rounded-2xl object-cover" onError={()=>setShowFallback(true)} />
      )
    }

    return (
      <svg viewBox="0 0 900 520" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dashboard illustration">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#eef2ff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="bar" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="18" floodColor="#0f172a" floodOpacity="0.06" />
          </filter>
        </defs>

        {/* card background */}
        <rect x="6" y="6" rx="18" ry="18" width="888" height="508" fill="#ffffff" stroke="#eef2ff" strokeWidth="1" filter="url(#soft)" />

        {/* header pill */}
        <rect x="34" y="34" rx="8" ry="8" width="140" height="12" fill="#7c3aed" opacity="0.95" />

        {/* large chart area */}
        <rect x="34" y="64" rx="12" ry="12" width="560" height="260" fill="url(#g1)" stroke="#e6e9ff" />

        {/* grid lines */}
        { /* vertical grid */ }
        <g opacity="0.35" stroke="#e9eefc" strokeWidth="1">
          <line x1="120" y1="64" x2="120" y2="324" />
          <line x1="200" y1="64" x2="200" y2="324" />
          <line x1="280" y1="64" x2="280" y2="324" />
          <line x1="360" y1="64" x2="360" y2="324" />
          <line x1="440" y1="64" x2="440" y2="324" />
        </g>

        {/* bars */}
        <g>
          <rect x="92" y="200" width="26" height="124" rx="6" fill="url(#bar)" />
          <rect x="172" y="160" width="26" height="164" rx="6" fill="url(#bar)" />
          <rect x="252" y="120" width="26" height="204" rx="6" fill="url(#bar)" />
          <rect x="332" y="140" width="26" height="184" rx="6" fill="url(#bar)" />
          <rect x="412" y="180" width="26" height="144" rx="6" fill="url(#bar)" />
        </g>

        {/* line graph */}
        <polyline points="60,230 140,200 220,160 300,180 380,150 460,170" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
        <g fill="#4f46e5">
          <circle cx="60" cy="230" r="5" />
          <circle cx="140" cy="200" r="5" />
          <circle cx="220" cy="160" r="5" />
          <circle cx="300" cy="180" r="5" />
          <circle cx="380" cy="150" r="5" />
          <circle cx="460" cy="170" r="5" />
        </g>

        {/* small cards to right of chart */}
        <rect x="610" y="64" rx="10" ry="10" width="240" height="96" fill="#fbfbff" stroke="#eef2ff" />
        <text x="636" y="92" fill="#0f172a" fontSize="14" fontWeight="600">Applicants</text>
        <text x="636" y="116" fill="#6b7280" fontSize="12">1,248 total</text>

        <rect x="610" y="176" rx="10" ry="10" width="240" height="96" fill="#fbfbff" stroke="#eef2ff" />
        <text x="636" y="204" fill="#0f172a" fontSize="14" fontWeight="600">Shortlisted</text>
        <text x="636" y="228" fill="#6b7280" fontSize="12">142 shortlisted</text>

        {/* bottom small stats */}
        <rect x="34" y="340" rx="10" ry="10" width="200" height="112" fill="#fff" stroke="#eef2ff" />
        <text x="54" y="370" fill="#0f172a" fontSize="12" fontWeight="600">Top candidate</text>
        <text x="54" y="392" fill="#6b7280" fontSize="12">A. Sharma — 92% match</text>

        <rect x="246" y="340" rx="10" ry="10" width="200" height="112" fill="#fff" stroke="#eef2ff" />
        <text x="266" y="370" fill="#0f172a" fontSize="12" fontWeight="600">Recent activity</text>
        <text x="266" y="392" fill="#6b7280" fontSize="12">3 new applications</text>
      </svg>
    )
  }
  return (
    <section className="w-full min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-50 via-indigo-100 to-white">
      {/* floating background blobs */}
      <motion.div aria-hidden className="absolute -left-32 -top-20 w-[48vw] h-[48vh] rounded-full bg-gradient-to-tr from-indigo-300 via-violet-300 to-transparent opacity-40 blur-3xl transform" animate={{ x: [0, 12, 0], y: [0, -6, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
      <motion.div aria-hidden className="absolute -right-32 -bottom-24 w-[42vw] h-[42vh] rounded-full bg-gradient-to-br from-blue-300 via-indigo-200 to-transparent opacity-30 blur-3xl transform" animate={{ x: [0, -10, 0], y: [0, 6, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />

      {/* header is rendered by global Navbar to avoid duplicates */}

      {/* content - center with max width to align with Features */}
      <div className="relative z-20 min-h-screen px-0 py-28 lg:py-32">
        <div className="max-w-7xl mx-auto w-full px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between">
        {/* left: text & CTA */}
        <motion.div className="w-full lg:w-1/2 text-white max-w-3xl" initial="hidden" animate="visible">
          <motion.h1 variants={headingVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">Smart placement decisions, powered by intelligent matching</motion.h1>

          <motion.p variants={subVariants} className="mt-6 text-lg sm:text-xl text-white/90">Reduce time-to-hire and make confident shortlisting decisions with AI-assisted resume matching and transparent application tracking.</motion.p>

          <motion.div variants={btnVariants} className="mt-8 flex flex-wrap gap-4">
            <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="/register" aria-label="Get Started" className="inline-flex items-center px-6 py-3 rounded-md bg-indigo-600 text-white font-semibold shadow">Get Started</motion.a>
            <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/login" aria-label="Sign In" className="inline-flex items-center px-5 py-3 rounded-md bg-white text-indigo-700 border border-white/20">Sign In</motion.a>
          </motion.div>

          <motion.div className="mt-6 text-sm text-white/80" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.9 } }}>Trusted by universities & recruiters — secure, auditable, and fast.</motion.div>
        </motion.div>

        {/* right: illustration / mockup */}
        <motion.div className="w-full lg:w-1/2 mt-12 lg:mt-0 flex items-center justify-center" initial="hidden" animate="visible">
          <motion.div variants={illVariants} className="w-[92%] max-w-[760px] bg-white rounded-2xl shadow-2xl border border-white/20 p-6 overflow-hidden">
                {/** main mockup (dashboard) or inline SVG fallback */}
                <ImageFallback />

                {/** small graph / stats shown below the mockup */}
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 bg-indigo-50 rounded-md p-3 border border-indigo-100">
                      <div className="text-xs text-indigo-700">Top candidates</div>
                      <div className="mt-2 text-sm text-slate-700">A. Sharma — 92% match</div>
                    </div>

                    <div className="w-40 bg-white rounded-md p-3 border border-slate-100 shadow-sm">
                      <svg viewBox="0 0 100 40" className="w-full h-10">
                        <rect x="6" y="18" width="10" height="18" rx="2" fill="#7c3aed" />
                        <rect x="26" y="10" width="10" height="26" rx="2" fill="#6d28d9" />
                        <rect x="46" y="6" width="10" height="30" rx="2" fill="#5b21b6" />
                        <rect x="66" y="12" width="10" height="24" rx="2" fill="#4f46e5" />
                      </svg>
                      <div className="mt-2 text-xs text-slate-500">Recent activity</div>
                    </div>
                  </div>
                </div>
              </motion.div>
        </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
