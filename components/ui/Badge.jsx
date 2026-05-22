'use client';

import { motion } from 'framer-motion';

const variantClasses = {
  success: 'bg-green-100 text-green-700',
  danger:  'bg-red-100 text-red-700',
  warning: 'bg-amber-100 text-amber-700',
  neutral: 'bg-gray-100 text-gray-700',
};

const sizeClasses = {
  sm: 'text-xs px-2.5 py-1',
  md: 'text-sm px-3 py-1.5',
};

export function Badge({
  variant = 'neutral',
  children,
  size = 'md',
  animate = true,
}) {
  const classes = [
    'inline-flex items-center gap-1.5 font-medium rounded-full',
    variantClasses[variant] ?? variantClasses.neutral,
    sizeClasses[size] ?? sizeClasses.md,
  ].join(' ');

  const pill = <span className={classes}>{children}</span>;

  if (!animate) return pill;

  return (
    <motion.div
      className="inline-flex"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
    >
      {pill}
    </motion.div>
  );
}
