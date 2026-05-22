'use client'

import { formatCurrency, formatPercent } from '@/lib/formatters'
import { CountUp } from '@/components/ui/CountUp'

// interestRate and debtToIncomeRatio are stored as decimals (e.g. 0.15 = 15%)

function BreakdownRow({ label, value, helper, accent }) {
  return (
    <div className="flex items-baseline justify-between py-3 border-b border-gray-200/70 last:border-0">
      <div>
        <div className="text-sm text-gray-500 font-medium">{label}</div>
        {helper && <div className="text-xs text-gray-400 mt-0.5">{helper}</div>}
      </div>
      <div className={`text-lg font-semibold tracking-tight tabular-nums ${accent ? 'text-black' : 'text-gray-900'}`}>
        {value}
      </div>
    </div>
  )
}

export function BreakdownCard({ result }) {
  return (
    <div className="bg-gray-50 rounded-[2rem] p-7 border border-gray-100">
      <h3 className="text-base text-gray-600 font-medium mb-2">Breakdown</h3>

      <BreakdownRow
        label="Disposable income"
        helper="after expenses & repayment"
        value={
          <CountUp
            value={result?.affordabilityAnalysis?.disposableIncome ?? 0}
            format={v => formatCurrency(v)}
          />
        }
      />

      <BreakdownRow
        label="Affordability ratio"
        helper="repayment ÷ gross income"
        value={formatPercent(result?.affordabilityAnalysis?.debtToIncomeRatio ?? 0)}
      />

      <BreakdownRow
        label="Interest rate"
        helper="annual, reducing balance"
        value={formatPercent(result?.recommendedLoan?.interestRate ?? 0)}
      />

      <BreakdownRow
        label={`Total repayment · ${result?.loanDetails?.loanTerm ?? '—'} months`}
        helper="principal + interest"
        value={
          <CountUp
            value={result?.recommendedLoan?.totalRepayment ?? 0}
            format={v => formatCurrency(v)}
          />
        }
        accent={true}
      />
    </div>
  )
}
