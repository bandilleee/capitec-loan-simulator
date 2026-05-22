'use client'

import { useEffect, useState } from 'react'

const RADIUS = 60
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const strokeColors = {
  low:    '#16a34a',
  medium: '#d97706',
  high:   '#dc2626',
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export function ApprovalGauge({ likelihood, riskCategory }) {
  const [displayedLikelihood, setDisplayedLikelihood] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1200

    function tick(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      setDisplayedLikelihood(easeOutCubic(progress) * likelihood)
      if (progress < 1) requestAnimationFrame(tick)
    }

    const raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [likelihood])

  const strokeColor = strokeColors[riskCategory] ?? strokeColors.medium
  const offset = CIRCUMFERENCE - (displayedLikelihood / 100) * CIRCUMFERENCE

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r={RADIUS}
          stroke="#E5E7EB"
          strokeWidth="10"
          fill="none"
        />
        <g style={{ transform: 'rotate(-90deg)', transformOrigin: '80px 80px' }}>
          <circle
            cx="80"
            cy="80"
            r={RADIUS}
            stroke={strokeColor}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </g>
        <text textAnchor="middle" x="80" y="80">
          <tspan
            x="80"
            dy="0"
            fontSize="28"
            fontWeight="600"
            fill="#111827"
            dominantBaseline="middle"
          >
            {Math.round(displayedLikelihood)}%
          </tspan>
          <tspan
            x="80"
            dy="24"
            fontSize="12"
            fill="#6B7280"
          >
            {riskCategory} risk
          </tspan>
        </text>
      </svg>
      <p className="text-sm text-gray-500 font-medium">Approval likelihood</p>
    </div>
  )
}
