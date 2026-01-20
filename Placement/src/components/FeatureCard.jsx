import React from 'react'
import { motion } from 'framer-motion'

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  hover: { y: -8, scale: 1.02, boxShadow: '0 18px 40px rgba(15,23,42,0.08)', transition: { type: 'spring', stiffness: 220, damping: 18 } },
}

const iconVariants = {
  initial: { scale: 1, rotate: 0 },
  hover: { scale: 1.08, rotate: 6, transition: { type: 'spring', stiffness: 260, damping: 20 } },
}

export default function FeatureCard({ icon, title, desc }){
  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-label={title}
      initial="hidden"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.995 }}
      variants={cardVariants}
      className="bg-white rounded-2xl p-6 border border-slate-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-200"
    >
      <div className="flex items-start gap-4">
        <motion.div variants={iconVariants} className="p-2 sm:p-3 bg-indigo-50 rounded-lg flex items-center justify-center">
          {icon}
        </motion.div>

        <div>
          <h4 className="font-semibold text-slate-900">{title}</h4>
          <p className="mt-1 text-sm text-slate-600">{desc}</p>
        </div>
      </div>
    </motion.article>
  )
}
