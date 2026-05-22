'use client';

import { Button } from '../ui/Button.jsx';

const ArrowRightIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const ArrowLeftIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </svg>
);

const SparklesIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v3" />
    <path d="M12 18v3" />
    <path d="M3 12h3" />
    <path d="M18 12h3" />
    <path d="M5.6 5.6l2.1 2.1" />
    <path d="M16.3 16.3l2.1 2.1" />
    <path d="M5.6 18.4l2.1-2.1" />
    <path d="M16.3 7.7l2.1-2.1" />
  </svg>
);

export function StepNavigation({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onSubmit,
  onTryExample,
  isLoading = false,
}) {
  return (
    <div className="flex flex-col-reverse md:flex-row items-stretch md:items-center justify-between gap-3 mt-8 pt-6 border-t border-gray-200/60">
      <div>
        {currentStep === 1 ? (
          <Button variant="ghost" onClick={onTryExample} leadingIcon={SparklesIcon}>
            Try an example
          </Button>
        ) : (
          <Button variant="secondary" onClick={onBack} leadingIcon={ArrowLeftIcon}>
            Back
          </Button>
        )}
      </div>

      <div>
        {currentStep < totalSteps && (
          <Button variant="primary" onClick={onNext} trailingIcon={ArrowRightIcon}>
            Continue
          </Button>
        )}
        {currentStep === totalSteps && (
          <Button variant="lime" onClick={onSubmit} disabled={isLoading} trailingIcon={ArrowRightIcon}>
            Show me what I qualify for
          </Button>
        )}
      </div>
    </div>
  );
}
