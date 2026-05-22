'use client';

import { motion } from 'framer-motion';

const sizeClasses = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-7 text-base',
};

const variantClasses = {
  primary:   'bg-gray-900 text-white shadow-lg hover:bg-gray-800 active:scale-[.98]',
  secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 active:scale-[.98]',
  lime:      'bg-[#DFFF00] text-black hover:bg-[#CCFF00] active:scale-[.98] shadow-[0_0_20px_rgba(223,255,0,0.3)]',
  ghost:     'text-gray-500 hover:text-gray-900 bg-transparent',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  leadingIcon,
  trailingIcon,
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all whitespace-nowrap select-none';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const classes = [base, sizeClasses[size] ?? sizeClasses.md, variantClasses[variant] ?? variantClasses.primary, disabledClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </motion.button>
  );
}
