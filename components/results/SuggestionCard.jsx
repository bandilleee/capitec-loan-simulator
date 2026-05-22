'use client'

import { formatCurrency } from '@/lib/formatters'

export function SuggestionCard({ decisionReason, maxAmount, term }) {
  return (
    <div className="bg-amber-50 rounded-[2rem] p-7 border border-amber-100">
      <div className="flex items-start gap-3 mb-4">
        <svg
          className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
        <div>
          <h3 className="text-base font-medium text-amber-900">
            Here&apos;s what held your application back
          </h3>
          <p className="text-sm text-amber-700 mt-1">{decisionReason}</p>
        </div>
      </div>

      {maxAmount > 0 && (
        <div className="mt-4 p-4 bg-white rounded-2xl border border-amber-100">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
            You may qualify for up to
          </p>
          <p className="text-2xl font-semibold text-gray-900 tabular-nums">
            {formatCurrency(maxAmount)}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            over {term} months at 15% p.a.
          </p>
        </div>
      )}
    </div>
  )
}
