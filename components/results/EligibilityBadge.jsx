'use client'

import { motion } from 'framer-motion'

export function EligibilityBadge({ isEligible }) {
  if (isEligible) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-green-100 text-green-700 font-medium"
      >
        <span className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <span className="text-base">You qualify</span>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-red-100 text-red-700 font-medium"
    >
      <span className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </span>
      <span className="text-base">Not eligible</span>
    </motion.div>
  )
}
