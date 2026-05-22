'use client'

import { useEffect, useRef, useState } from 'react'

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export function CountUp({
  value,
  format = v => Math.round(v).toString(),
  duration = 1200,
}) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef(null)
  const prevValueRef = useRef(0)

  useEffect(() => {
    const startValue = prevValueRef.current
    let startTime = null

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutCubic(progress)
      const current = startValue + (value - startValue) * eased
      setDisplay(current)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        prevValueRef.current = value
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafRef.current)
  }, [value, duration])

  return <span className="tabular-nums">{format(display)}</span>
}
