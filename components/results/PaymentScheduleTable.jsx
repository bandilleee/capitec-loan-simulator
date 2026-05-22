'use client'

import { useState } from 'react'
import { formatCurrencyDecimal } from '@/lib/formatters'

export function PaymentScheduleTable({ schedule }) {
  const [showAll, setShowAll] = useState(false)

  if (!schedule || schedule.length === 0) return null

  const visible = showAll ? schedule : schedule.slice(0, 6)

  return (
    <div className="overflow-hidden">
      <h3 className="text-base font-medium text-gray-900 mb-4">Payment schedule</h3>

      <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-gray-50">
          <tr>
            {['Month', 'Payment', 'Principal', 'Interest', 'Balance'].map(col => (
              <th
                key={col}
                className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-4"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map(row => (
            <tr key={row.month} className="hover:bg-gray-50 border-b border-gray-100">
              <td className="py-3 px-4 text-gray-500 font-medium">{row.month}</td>
              <td className="py-3 px-4 text-gray-900 tabular-nums font-medium">{formatCurrencyDecimal(row.payment)}</td>
              <td className="py-3 px-4 text-green-700 tabular-nums">{formatCurrencyDecimal(row.principal)}</td>
              <td className="py-3 px-4 text-red-600 tabular-nums">{formatCurrencyDecimal(row.interest)}</td>
              <td className="py-3 px-4 text-gray-900 tabular-nums font-medium">{formatCurrencyDecimal(row.balance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {schedule.length > 6 && (
        <button
          className="text-sm font-medium text-gray-600 hover:text-gray-900 mt-4 underline underline-offset-2 cursor-pointer bg-transparent border-none"
          onClick={() => setShowAll(prev => !prev)}
        >
          {showAll ? 'Show less' : `Show all ${schedule.length} months`}
        </button>
      )}
    </div>
  )
}
