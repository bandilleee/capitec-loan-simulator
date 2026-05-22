'use client';

import { motion } from 'framer-motion';

export function ProgressBar({ currentStep, totalSteps }) {
  const percentage = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

  return (
    <div className="flex items-center gap-4 mb-8">
      <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
        Step {currentStep} of {totalSteps}
      </span>

      <div className="flex-1 h-1.5 bg-gray-200/70 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gray-900 rounded-full"
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <span className="text-xs font-medium text-gray-400 tabular-nums">
        {Math.round(percentage)}%
      </span>
    </div>
  );
}
