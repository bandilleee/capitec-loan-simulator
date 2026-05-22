'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function InputField({
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  placeholder,
  prefix,
  helper,
  autoFocus = false,
  inputMode = 'text',
  disabled = false,
  maxLength,
}) {
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    if (error) {
      setShakeKey((k) => k + 1);
    }
  }, [error]);

  const shakeVariants = {
    shake: {
      x: [-8, 8, -6, 6, 0],
      transition: { duration: 0.35 },
    },
  };

  const inputClasses = [
    'w-full h-[52px] py-3.5 pr-4 bg-white border rounded-2xl',
    'text-base text-gray-900 placeholder-gray-400 outline-none',
    'transition-all focus:ring-4 focus:ring-black/5',
    prefix ? 'pl-9' : 'pl-4',
    error
      ? 'border-red-500 bg-red-50/50'
      : 'border-gray-200 focus:border-gray-900',
  ].join(' ');

  return (
    <motion.div
      key={shakeKey}
      className="flex flex-col gap-1.5"
      variants={shakeVariants}
      animate={error ? 'shake' : undefined}
    >
      {label && (
        <label className="text-xs font-medium text-gray-500 ml-1">{label}</label>
      )}
      <div className="relative">
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          autoFocus={autoFocus}
          inputMode={inputMode}
          disabled={disabled}
          maxLength={maxLength}
          className={inputClasses}
        />
      </div>
      {(error || helper) && (
        <p className={`text-xs ml-1 ${error ? 'text-red-600' : 'text-gray-400'}`}>
          {error ?? helper}
        </p>
      )}
    </motion.div>
  );
}
