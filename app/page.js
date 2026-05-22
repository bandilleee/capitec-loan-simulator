'use client'

import { useRouter } from 'next/navigation'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/Button'

// ── Data ───────────────────────────────────────────────────────────────────

const steps = [
  {
    number: '01',
    title: 'Tell us about you',
    description: 'Share your age and employment status. Takes less than 30 seconds.',
    icon: 'user',
  },
  {
    number: '02',
    title: 'Share your finances',
    description: 'Your income, expenses, and any existing debt obligations.',
    icon: 'wallet',
  },
  {
    number: '03',
    title: 'Get your result',
    description: 'See exactly what you qualify for and why — with a full breakdown.',
    icon: 'chart',
  },
]

const trustIndicators = ['No credit check', 'Results in 2 minutes', 'NCA compliant']

// ── Icons ──────────────────────────────────────────────────────────────────

function UserIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function WalletIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 7H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
      <path d="M3 9V7a2 2 0 0 1 2-2h11" />
      <circle cx="16" cy="13" r="1" fill="currentColor" />
    </svg>
  )
}

function ChartIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
      <path d="M22 12A10 10 0 0 0 12 2v10z" />
    </svg>
  )
}

function StepIcon({ icon }) {
  if (icon === 'user') return <UserIcon />
  if (icon === 'wallet') return <WalletIcon />
  return <ChartIcon />
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ApexLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function InfoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#DFFF00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  )
}

function SunburstIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </svg>
  )
}

// ── Brand ──────────────────────────────────────────────────────────────────

function Brand({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className={`flex items-center justify-center rounded-lg bg-gray-900 text-white ${compact ? 'w-7 h-7' : 'w-8 h-8'}`}>
        <ApexLogo size={compact ? 13 : 16} />
      </div>
      <span className={`font-semibold tracking-tight text-gray-900 ${compact ? 'text-sm' : 'text-base'}`}>
        Qualify
      </span>
    </div>
  )
}

// ── Dynamic Island Navbar ──────────────────────────────────────────────────

function DynamicIslandNav({ onGetStarted, onSignIn }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      const close = () => setMobileMenuOpen(false)
      window.addEventListener('scroll', close, { once: true, passive: true })
      return () => window.removeEventListener('scroll', close)
    }
  }, [mobileMenuOpen])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-5xl px-4 pt-4 pointer-events-none">
        <motion.div
          layout
          animate={scrolled ? 'scrolled' : 'top'}
          variants={{
            top: {
              borderRadius: '1rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
              backgroundColor: 'rgba(255,255,255,0.85)',
            },
            scrolled: {
              borderRadius: '2rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
              backgroundColor: 'rgba(255,255,255,0.96)',
            },
          }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="relative backdrop-blur-xl border border-gray-200/60 pointer-events-auto overflow-hidden"
          style={{ willChange: 'border-radius, box-shadow' }}
        >
          {/* Main bar */}
          <div className="flex items-center justify-between px-4 py-3">
            <Brand compact={scrolled} />

            {/* Desktop nav */}
            <div className="hidden sm:flex items-center gap-2">
              <motion.button
                onClick={onSignIn}
                whileTap={{ scale: 0.97 }}
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors px-3 py-1.5 rounded-xl hover:bg-gray-50 cursor-pointer"
              >
                Sign in
              </motion.button>
              <motion.button
                onClick={onGetStarted}
                whileTap={{ scale: 0.97 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
                className="text-sm font-semibold bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                Get started
                <ArrowRightIcon />
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="sm:hidden flex flex-col gap-1.5 p-2 -mr-1 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => setMobileMenuOpen(v => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                className="block w-5 h-0.5 bg-gray-700 rounded-full origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.18 }}
                className="block w-5 h-0.5 bg-gray-700 rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                className="block w-5 h-0.5 bg-gray-700 rounded-full origin-center"
              />
            </button>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-2 px-4 pb-4 pt-1 border-t border-gray-100">
                  <button
                    onClick={() => { onSignIn(); setMobileMenuOpen(false) }}
                    className="text-sm font-medium text-gray-600 hover:text-gray-900 py-2.5 text-left transition-colors cursor-pointer w-full"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => { onGetStarted(); setMobileMenuOpen(false) }}
                    className="text-sm font-semibold bg-gray-900 text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Get started
                    <ArrowRightIcon />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

// ── Step Card ──────────────────────────────────────────────────────────────

function StepCard({ step, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="bg-white rounded-[1.75rem] p-7 sm:p-8 border border-gray-100 shadow-sm flex flex-col gap-5 cursor-default"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-300 tabular-nums tracking-widest">{step.number}</span>
        <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100">
          <StepIcon icon={step.icon} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
      </div>
    </motion.article>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────

export default function HomePage() {
  const router = useRouter()
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  function goToSimulator() {
    router.push('/simulator')
  }

  function scrollToHowItWorks() {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Dynamic Island Navbar ── */}
      <DynamicIslandNav onGetStarted={goToSimulator} onSignIn={goToSimulator} />

      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative max-w-5xl mx-auto px-5 sm:px-6 pt-32 sm:pt-36 pb-20 overflow-hidden"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-[#DFFF00]/20 to-transparent blur-3xl opacity-60" />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center gap-7"
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DFFF00] text-black text-xs font-semibold tracking-wide shadow-sm"
          >
            <SunburstIcon />
            Powered by NCA guidelines
          </motion.span>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-gray-900 leading-[1.05] max-w-3xl">
            Find out if you qualify{' '}
            <span className="text-gray-400">for a loan.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-gray-500 max-w-lg leading-relaxed">
            Answer a few quick questions about your income and loan needs. Get a clear eligibility result based on real affordability principles — no credit check, no commitment.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <motion.button
              onClick={goToSimulator}
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
              className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-6 py-3.5 rounded-2xl hover:bg-gray-800 active:scale-[0.98] transition-all shadow-lg shadow-gray-900/10 cursor-pointer"
            >
              Check my eligibility
              <ArrowRightIcon />
            </motion.button>
            <motion.button
              onClick={scrollToHowItWorks}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-white text-gray-700 text-sm font-medium px-6 py-3.5 rounded-2xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98] transition-all cursor-pointer"
            >
              How it works
            </motion.button>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center gap-5 sm:gap-7 flex-wrap justify-center mt-1">
            {trustIndicators.map(label => (
              <span key={label} className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckIcon />
                <span className="text-xs font-medium text-gray-500">{label}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="max-w-5xl mx-auto px-5 sm:px-6 py-20 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-[0.15em]">
            How it works
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mt-3">
            Three steps to your answer.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </section>

      {/* ── NCA Disclaimer ── */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 rounded-[1.75rem] p-8 sm:p-10 text-white"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <InfoIcon />
              <span className="text-xs font-semibold text-[#DFFF00] uppercase tracking-[0.12em]">
                Important notice
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
              This is a simulation, not a credit application.
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Results are indicative only and based on National Credit Act (NCA) affordability guidelines. Actual loan eligibility is subject to full credit assessment, verification of income and expenses, and Qualify&apos;s lending criteria. This tool does not perform a credit bureau check and will not affect your credit score.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <Brand />
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-xs text-gray-400 text-center sm:text-left">
            <span>© 2026 Qualify</span>
            <span className="hidden sm:block text-gray-300">·</span>
            <span>Simulation only — not financial advice</span>
            <span className="hidden sm:block text-gray-300">·</span>
            <button
              onClick={goToSimulator}
              className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            >
              Check eligibility →
            </button>
          </div>
        </div>
      </footer>

    </div>
  )
}