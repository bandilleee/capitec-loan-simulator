'use client';

import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';

export function RangeSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format = (v) => v,
  error,
}) {
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const trackRef = useRef(null);

  const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0;

  // Spring-animated percentage for the fill and knob
  const springPct = useSpring(percentage, { stiffness: 350, damping: 32, mass: 0.8 });
  const fillWidth = useTransform(springPct, p => `${Math.max(p, 0.5)}%`);
  const knobLeft  = useTransform(springPct, p => `calc(${Math.min(Math.max(p, 0), 100)}% - 14px)`);

  // Update spring target whenever percentage changes
  springPct.set(percentage);

  // Pointer-based drag (works on touch + mouse, more responsive than native range)
  const getValueFromPointer = useCallback((clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return value;
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const raw = min + ratio * (max - min);
    const stepped = Math.round(raw / step) * step;
    return Math.min(Math.max(stepped, min), max);
  }, [min, max, step, value]);

  function onPointerDown(e) {
    e.preventDefault();
    setDragging(true);
    onChange?.(getValueFromPointer(e.clientX));
    const move = (e) => onChange?.(getValueFromPointer(e.clientX));
    const up = () => { setDragging(false); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }

  function handleKeyDown(e) {
    const delta = e.shiftKey ? step * 10 : step;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange?.(Math.min(value + delta, max));
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange?.(Math.max(value - delta, min));
    }
    if (e.key === 'Home') { e.preventDefault(); onChange?.(min); }
    if (e.key === 'End')  { e.preventDefault(); onChange?.(max); }
  }

  const active = dragging || hovering;

  return (
    <div className="flex flex-col gap-3">

      {/* Label + live value */}
      <div className="flex items-end justify-between">
        <span className="text-xs font-medium text-gray-500 ml-1 select-none">{label}</span>
        <motion.span
          key={value}
          initial={{ opacity: 0.6, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="text-2xl font-semibold tracking-tight text-gray-900 tabular-nums"
        >
          {format(value)}
        </motion.span>
      </div>

      {/* Track area */}
      <div
        ref={trackRef}
        className="relative h-12 flex items-center select-none"
        onPointerDown={onPointerDown}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        style={{ touchAction: 'none' }}
      >
        {/* Background track */}
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-[6px] bg-gray-200 rounded-full overflow-hidden">
            {/* Lime fill */}
            <motion.div
              className="h-full bg-[#DFFF00] rounded-full origin-left"
              style={{ width: fillWidth }}
            />
          </div>
        </div>

        {/* Knob */}
        <motion.div
          role="slider"
          tabIndex={0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-label={label}
          onKeyDown={handleKeyDown}
          style={{ position: 'absolute', left: knobLeft, top: '50%', translateY: '-50%', zIndex: 10 }}
          animate={{
            scale: dragging ? 1.18 : active ? 1.08 : 1,
            boxShadow: dragging
              ? '0 0 0 6px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.15)'
              : active
              ? '0 0 0 4px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.12)'
              : '0 1px 4px rgba(0,0,0,0.12)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="w-7 h-7 bg-white rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing outline-none focus-visible:ring-4 focus-visible:ring-black/10"
        >
          {/* Grip lines */}
          <div className="flex gap-[3px]">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-px h-3 bg-gray-300 rounded-full" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Min / max labels */}
      <div className="flex justify-between text-[10px] font-medium text-gray-400 px-1 select-none">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>

      {/* Error */}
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

    </div>
  );
}