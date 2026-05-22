'use client';

import { motion, AnimatePresence } from 'framer-motion';

export function Loader({ label = 'Calculating eligibility…' }) {
  return (
    <AnimatePresence>
      <motion.div
        className="flex flex-col items-center justify-center py-24 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Spinner */}
        <div className="relative w-16 h-16">
          {/* Outer static ring */}
          <div className="absolute inset-0 rounded-full border-2 border-gray-200" />

          {/* Spinning arc */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-gray-900 border-t-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, ease: 'linear', repeat: Infinity }}
          />

          {/* Glow ring */}
          <motion.div
            className="absolute -inset-1 rounded-full"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ boxShadow: '0 0 30px rgba(223,255,0,0.45)' }}
          />
        </div>

        {/* Label */}
        <p className="text-base text-gray-500 font-medium">{label}</p>

        {/* Progress bar */}
        <div className="w-64 h-1 bg-gray-200/70 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#DFFF00] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
