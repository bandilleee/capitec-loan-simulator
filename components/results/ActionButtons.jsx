'use client'

import { Button } from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useSimulator } from '@/hooks/useSimulator'

export function ActionButtons({ isEligible }) {
  const { resetSimulator } = useSimulator()
  const router = useRouter()

  function handleRecalculate() {
    resetSimulator()
    router.push('/simulator')
  }

  return (
    <div className="flex items-center gap-3 mt-6 flex-wrap">
      <Button
        variant="secondary"
        onClick={handleRecalculate}
        leadingIcon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
        }
      >
        Recalculate
      </Button>

      {isEligible && (
        <Button
          variant="lime"
          onClick={() => alert('This would navigate to the real application in production.')}
          trailingIcon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          }
        >
          Apply now
        </Button>
      )}
    </div>
  )
}
