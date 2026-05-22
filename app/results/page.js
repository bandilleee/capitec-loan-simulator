'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useSimulator } from '@/hooks/useSimulator'
import { EligibilityBadge } from '@/components/results/EligibilityBadge'
import { ApprovalGauge } from '@/components/results/ApprovalGauge'
import { RiskBadge } from '@/components/results/RiskBadge'
import { RepaymentChart } from '@/components/results/RepaymentChart'
import { BreakdownCard } from '@/components/results/BreakdownCard'
import { PaymentScheduleTable } from '@/components/results/PaymentScheduleTable'
import { SuggestionCard } from '@/components/results/SuggestionCard'
import { ActionButtons } from '@/components/results/ActionButtons'
import { formatCurrency, formatPercent } from '@/lib/formatters'
import { CountUp } from '@/components/ui/CountUp'

// ── Icons ───────────────────────────────────────────────────────────────────

function ApexLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.93 4.93l2.83 2.83" />
      <path d="M16.24 16.24l2.83 2.83" />
      <path d="M4.93 19.07l2.83-2.83" />
      <path d="M16.24 7.76l2.83-2.83" />
    </svg>
  )
}

function ArrowLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  )
}

// ── Animation variants ──────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

// ── Micro-components ────────────────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.13em] mb-3 select-none">
      {children}
    </p>
  )
}

function SummaryRow({ label, value, last = false }) {
  return (
    <div className={`flex items-baseline justify-between py-3.5 ${!last ? 'border-b border-white/10' : ''}`}>
      <span className="text-sm text-gray-400">{label}</span>
      <span className="text-sm font-semibold tabular-nums tracking-tight">{value}</span>
    </div>
  )
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function ResultsPage() {
  const { result, formData, resetSimulator } = useSimulator()
  const router = useRouter()

  useEffect(() => {
    if (result === null) router.replace('/simulator')
  }, [result, router])

  if (result === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Redirecting…</p>
      </div>
    )
  }

  const { eligibilityResult, recommendedLoan, paymentSchedule } = result
  const { isEligible, approvalLikelihood, riskCategory, decisionReason } = eligibilityResult
  const enrichedResult = { ...result, loanDetails: { loanTerm: formData.loanTerm } }
  const interestLabel =
    (recommendedLoan.interestRate * 100).toFixed(1).replace(/\.0$/, '') + '% p.a.'

  function handleStartOver() {
    resetSimulator()
    router.push('/simulator')
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Full-width header bar ── */}
      <motion.header
        variants={fadeUp}
        custom={0}
        initial="hidden"
        animate="show"
        className="sticky top-0 z-40 bg-gray-50/80 backdrop-blur-md border-b border-gray-200/60"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center shrink-0">
              <ApexLogo />
            </div>
            <span className="text-base font-semibold tracking-tight text-gray-900">
              Qualify
            </span>
          </div>

          <div className="flex items-center gap-3">
            <RiskBadge riskCategory={riskCategory} />
            <button
              onClick={handleStartOver}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer ml-1"
            >
              <ArrowLeftIcon />
              <span>Start over</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10 pb-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {isEligible
            ? <ApprovedLayout
                formData={formData}
                recommendedLoan={recommendedLoan}
                approvalLikelihood={approvalLikelihood}
                riskCategory={riskCategory}
                enrichedResult={enrichedResult}
                paymentSchedule={paymentSchedule}
                interestLabel={interestLabel}
              />
            : <RejectedLayout
                formData={formData}
                recommendedLoan={recommendedLoan}
                decisionReason={decisionReason}
              />
          }
        </motion.div>
      </div>

    </div>
  )
}

// ── Approved layout ──────────────────────────────────────────────────────────

function ApprovedLayout({
  formData,
  recommendedLoan,
  approvalLikelihood,
  riskCategory,
  enrichedResult,
  paymentSchedule,
  interestLabel,
}) {
  return (
    <div className="flex flex-col gap-4">

      {/* Row 1 — hero card + affordability */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Primary hero card — takes 2/3 */}
        <motion.div variants={fadeUp} custom={1} className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] p-8 sm:p-10 shadow-sm border border-gray-100 relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#DFFF00]/10 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-8">
              <EligibilityBadge isEligible={true} />

              <div>
                <SectionLabel>Monthly repayment</SectionLabel>
                <div className="text-6xl sm:text-7xl font-semibold tracking-tight text-gray-900 leading-none tabular-nums">
                  <CountUp value={recommendedLoan.monthlyPayment} format={v => formatCurrency(v)} />
                </div>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                  {formatCurrency(recommendedLoan.recommendedAmount)} over{' '}
                  {formData.loanTerm} months at {interestLabel}
                </p>
              </div>

              <ApprovalGauge likelihood={approvalLikelihood} riskCategory={riskCategory} />

              <ActionButtons isEligible={true} />
            </div>
          </div>
        </motion.div>

        {/* Affordability card — takes 1/3 */}
        <motion.div variants={fadeUp} custom={2} className="lg:col-span-1">
          <div className="bg-[#DFFF00] rounded-[2rem] p-8 relative overflow-hidden h-full min-h-[220px] lg:min-h-0">
            <div className="absolute -right-14 -top-14 w-56 h-56 border border-black/[0.07] rounded-full pointer-events-none" />
            <div className="absolute -right-7  -top-7  w-56 h-56 border border-black/[0.05] rounded-full pointer-events-none" />
            <div className="absolute -right-1  -top-1  w-56 h-56 border border-black/[0.03] rounded-full pointer-events-none" />
            <div className="relative z-10 flex flex-col justify-between h-full gap-10">
              <SectionLabel>Affordability ratio</SectionLabel>
              <div>
                <div className="text-6xl font-semibold tracking-tight tabular-nums text-black leading-none">
                  <CountUp
                    value={recommendedLoan.monthlyPayment / Number(formData.monthlyIncome)}
                    format={v => formatPercent(v)}
                  />
                </div>
                <p className="text-sm text-black/50 mt-3 leading-relaxed">
                  of monthly income — within the NCA 30% limit.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Row 2 — cash flow chart */}
      <motion.div variants={fadeUp} custom={3}>
        <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 mb-7">
            <h3 className="text-base font-semibold text-gray-900">Monthly cash flow</h3>
            <span className="text-xs font-medium text-gray-400">Income · Expenses · Repayment</span>
          </div>
          <RepaymentChart
            monthlyIncome={Number(formData.monthlyIncome)}
            monthlyExpenses={Number(formData.monthlyExpenses)}
            monthlyPayment={recommendedLoan.monthlyPayment}
          />
        </div>
      </motion.div>

      {/* Row 3 — breakdown + schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div variants={fadeUp} custom={4} className="lg:col-span-2">
          <BreakdownCard result={enrichedResult} />
        </motion.div>
        <motion.div variants={fadeUp} custom={5} className="lg:col-span-1">
          <PaymentScheduleTable schedule={paymentSchedule} />
        </motion.div>
      </div>

    </div>
  )
}

// ── Rejected layout ──────────────────────────────────────────────────────────

function RejectedLayout({ formData, recommendedLoan, decisionReason }) {
  const summaryRows = [
    { label: 'Loan amount', value: formatCurrency(recommendedLoan.recommendedAmount) },
    { label: 'Term',        value: `${formData.loanTerm} months` },
    { label: 'Income',      value: formatCurrency(Number(formData.monthlyIncome)) },
    { label: 'Expenses',    value: formatCurrency(Number(formData.monthlyExpenses)) },
  ]

  return (
    <div className="flex flex-col gap-4">

      {/* Row 1 — rejection + summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Primary rejection card — 2/3 */}
        <motion.div variants={fadeUp} custom={1} className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] p-8 sm:p-10 shadow-sm border border-gray-100 relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-100/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-7">
              <EligibilityBadge isEligible={false} />

              <div>
                <SectionLabel>What&apos;s holding things up</SectionLabel>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 leading-snug">
                  {decisionReason}
                </h2>
              </div>

              <SuggestionCard
                decisionReason={decisionReason}
                maxAmount={recommendedLoan.maxAmount}
                term={formData.loanTerm}
              />

              <ActionButtons isEligible={false} />
            </div>
          </div>
        </motion.div>

        {/* Summary card — 1/3 */}
        <motion.div variants={fadeUp} custom={2} className="lg:col-span-1">
          <div className="bg-gray-900 text-white rounded-[2rem] p-8 relative overflow-hidden shadow-xl h-full">
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-56 border border-white/[0.07] rounded-full pointer-events-none" />
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-56 h-56 border border-white/[0.04] rounded-full pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-5 h-full">
              <SectionLabel>What you applied for</SectionLabel>
              <div className="flex flex-col mt-auto">
                {summaryRows.map((row, i) => (
                  <SummaryRow
                    key={row.label}
                    label={row.label}
                    value={row.value}
                    last={i === summaryRows.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Row 2 — what you could qualify for */}
      <motion.div variants={fadeUp} custom={3}>
        <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
          <div className="mb-7">
            <h3 className="text-base font-semibold text-gray-900 mb-1.5">
              What you could qualify for
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
              Based on your income, here is the maximum loan amount you may be eligible for at the same term.
            </p>
          </div>
          <RepaymentChart
            monthlyIncome={Number(formData.monthlyIncome)}
            monthlyExpenses={Number(formData.monthlyExpenses)}
            monthlyPayment={recommendedLoan.monthlyPayment}
          />
        </div>
      </motion.div>

    </div>
  )
}