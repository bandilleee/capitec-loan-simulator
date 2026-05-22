'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export function SelectField({
  label,
  value,
  onChange,
  options = [],
  error,
  placeholder = 'Select…',
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const containerRef = useRef(null);

  // Shake on new error
  useEffect(() => {
    if (error) setShakeKey(k => k + 1);
  }, [error]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e) {
      if (!containerRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Keyboard nav
  function handleKeyDown(e) {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(o => !o); }
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = options.findIndex(o => o.value === value);
      const next = options[idx + 1];
      if (next) onChange?.(next.value);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = options.findIndex(o => o.value === value);
      const prev = options[idx - 1];
      if (prev) onChange?.(prev.value);
    }
  }

  const selectedLabel = options.find(o => o.value === value)?.label;
  const hasValue = Boolean(value);

  const isError = Boolean(error);
  const ringColor = isError ? 'ring-red-200' : 'ring-black/5';
  const borderColor = isError
    ? 'border-red-400'
    : focused || open
    ? 'border-gray-900'
    : 'border-gray-200';

  return (
    <motion.div
      key={shakeKey}
      className="flex flex-col gap-1.5"
      animate={error ? { x: [-8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
      transition={{ duration: 0.38 }}
      ref={containerRef}
    >
      {/* Label */}
      {label && (
        <label className="text-xs font-medium text-gray-500 ml-1 select-none">
          {label}
        </label>
      )}

      {/* Trigger */}
      <div className="relative">
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-disabled={disabled}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); }}
          onClick={() => !disabled && setOpen(o => !o)}
          onKeyDown={handleKeyDown}
          className={[
            'w-full h-[52px] pl-4 pr-12 flex items-center text-left',
            'bg-white border rounded-2xl outline-none transition-all duration-150',
            'focus:ring-4',
            ringColor,
            borderColor,
            disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'cursor-pointer hover:border-gray-400',
            isError ? 'bg-red-50/40' : '',
          ].join(' ')}
        >
          <span className={`text-base truncate ${hasValue ? 'text-gray-900' : 'text-gray-400'}`}>
            {selectedLabel ?? placeholder}
          </span>
        </button>

        {/* Chevron */}
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
          >
            <path d="m6 9 6 6 6-6" />
          </motion.svg>
        </span>

        {/* Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.ul
              role="listbox"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute z-50 top-[calc(100%+6px)] left-0 right-0 bg-white border border-gray-200 rounded-2xl shadow-xl shadow-black/[0.08] overflow-hidden py-1.5"
            >
              {options.map((opt, i) => {
                const isSelected = opt.value === value;
                return (
                  <motion.li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.15 }}
                    onClick={() => { onChange?.(opt.value); setOpen(false); }}
                    className={[
                      'flex items-center justify-between px-4 py-3 text-sm cursor-pointer select-none transition-colors',
                      isSelected
                        ? 'bg-gray-900 text-white font-medium'
                        : 'text-gray-700 hover:bg-gray-50',
                    ].join(' ')}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs ml-1 text-red-500 font-medium"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}