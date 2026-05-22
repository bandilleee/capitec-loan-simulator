'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useSimulator } from '../../hooks/useSimulator.js';
import { ProgressBar } from '../../components/ui/ProgressBar.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { StepOne } from '../../components/simulator/StepOne.jsx';
import { StepTwo } from '../../components/simulator/StepTwo.jsx';
import { StepThree } from '../../components/simulator/StepThree.jsx';
import { StepNavigation } from '../../components/simulator/StepNavigation.jsx';
import { checkEligibility } from '../../lib/mockApi.js';
import { mockProfiles } from '../../data/mockProfiles.js';
import {
  MIN_AGE,
  MAX_AGE,
  MIN_INCOME,
  MIN_EMPLOYMENT_DURATION,
  LOAN_MIN,
  LOAN_MAX,
} from '../../constants/loanConstants.js';

function validateStep(step, formData, rules) {
  const errors = {};

  if (step === 1) {
    const minAge = rules?.personalInfo?.age?.min ?? MIN_AGE;
    const maxAge = rules?.personalInfo?.age?.max ?? MAX_AGE;
    const minDuration = rules?.personalInfo?.employmentDuration?.min ?? MIN_EMPLOYMENT_DURATION;

    if (!formData.age) {
      errors.age = 'Age is required';
    } else if (Number(formData.age) < minAge) {
      errors.age = 'You must be ' + minAge + ' or older';
    } else if (Number(formData.age) > maxAge) {
      errors.age = 'Maximum age is ' + maxAge;
    } else if (formData.age.length > 3) {
      errors.age = 'Please enter a valid age';
    }

    if (!formData.employmentStatus) {
      errors.employmentStatus = 'Select your employment status';
    }

    if (!formData.employmentDuration) {
      errors.employmentDuration = 'Employment duration is required';
    } else if (Number(formData.employmentDuration) < minDuration) {
      errors.employmentDuration = 'Minimum ' + minDuration + ' months required';
    }
  }

  if (step === 2) {
    const minIncome = rules?.financialInfo?.monthlyIncome?.min ?? MIN_INCOME;

    if (!formData.monthlyIncome) {
      errors.monthlyIncome = 'Income is required';
    } else if (Number(formData.monthlyIncome) < minIncome) {
      errors.monthlyIncome = 'Minimum income is R ' + minIncome.toLocaleString('en-ZA');
    } else if (formData.monthlyIncome.length > 10) {
      errors.monthlyIncome = 'Please enter a valid amount';
    }

    if (String(formData.monthlyExpenses).trim() === '') {
      errors.monthlyExpenses = 'Expenses are required';
    } else if (Number(formData.monthlyExpenses) > Number(formData.monthlyIncome)) {
      errors.monthlyExpenses = 'Expenses cannot exceed your income';
    } else if (String(formData.monthlyExpenses).length > 10) {
      errors.monthlyExpenses = 'Please enter a valid amount';
    }

    if (String(formData.existingDebt).trim() === '') {
      errors.existingDebt = 'Enter 0 if you have no existing debt';
    } else if (String(formData.existingDebt).length > 10) {
      errors.existingDebt = 'Please enter a valid amount';
    }
  }

  if (step === 3) {
    const minLoan = rules?.loanDetails?.requestedAmount?.min ?? LOAN_MIN;
    const maxLoan = rules?.loanDetails?.requestedAmount?.max ?? LOAN_MAX;

    if (!formData.loanAmount || Number(formData.loanAmount) < minLoan) {
      errors.loanAmount = 'Minimum loan amount is R ' + minLoan.toLocaleString('en-ZA');
    }

    if (!formData.loanTerm) {
      errors.loanTerm = 'Select a repayment term';
    }

    if (!formData.loanPurpose) {
      errors.loanPurpose = 'Select a loan purpose';
    }
  }

  return errors;
}

export default function SimulatorPage() {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    formData,
    currentStep,
    setCurrentStep,
    phase,
    setPhase,
    setResult,
    resetSimulator,
    updateFormData,
    validationRules,
  } = useSimulator();

  const router = useRouter();

  function handleNext() {
    const stepErrors = validateStep(currentStep, formData, validationRules);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setCurrentStep(currentStep + 1);
  }

  function handleBack() {
    setErrors({});
    setCurrentStep(currentStep - 1);
  }

  function handleTryExample() {
    const profile = mockProfiles[Math.floor(Math.random() * mockProfiles.length)];
    updateFormData({
      age: String(profile.age),
      employmentStatus: profile.employmentStatus,
      employmentDuration: String(profile.employmentDurationMonths),
      monthlyIncome: String(profile.monthlyIncome),
      creditScore: profile.creditScore ? String(profile.creditScore) : '',
      existingDebt: String(profile.existingDebt),
    });
    setErrors({});
  }

  async function handleSubmit() {
    const stepErrors = validateStep(3, formData, validationRules);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    setPhase('loading');
    try {
      const response = await checkEligibility(formData);
      setResult(response);
      setPhase('results');
      router.push('/results');
    } catch (err) {
      console.error(err);
      setPhase('form');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-900"
              >
                <path d="M12 2v4" />
                <path d="M12 18v4" />
                <path d="M2 12h4" />
                <path d="M18 12h4" />
                <path d="M4.93 4.93l2.83 2.83" />
                <path d="M16.24 16.24l2.83 2.83" />
                <path d="M4.93 19.07l2.83-2.83" />
                <path d="M16.24 7.76l2.83-2.83" />
              </svg>
              <span className="text-xl font-medium tracking-tight text-black">Qualify</span>
            </div>
            <Button variant="ghost" onClick={resetSimulator}>
              <span className="text-sm">Start over</span>
            </Button>
          </div>
        </header>

        <main>
          <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100">
            {phase === 'loading' && (
              <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[320px] gap-8">
                {/* Spinner */}
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-2 border-gray-200" />
                  <div className="absolute inset-0 rounded-full border-2 border-gray-900 border-t-transparent animate-spin" />
                </div>

                {/* Label */}
                <div className="flex flex-col items-center gap-2">
                  <p className="text-base font-medium text-gray-700">Calculating eligibility…</p>
                  <p className="text-sm text-gray-400">Checking affordability against NCA guidelines</p>
                </div>

                {/* Progress bar */}
                <div className="w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#DFFF00] rounded-full animate-[load_1.5s_ease-out_forwards]" />
                </div>
              </div>
            )}

            {phase === 'form' && (
              <>
                <ProgressBar currentStep={currentStep} totalSteps={3} />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={'step-' + currentStep}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {currentStep === 1 && <StepOne errors={errors} />}
                    {currentStep === 2 && <StepTwo errors={errors} />}
                    {currentStep === 3 && <StepThree errors={errors} />}
                  </motion.div>
                </AnimatePresence>

                <StepNavigation
                  currentStep={currentStep}
                  totalSteps={3}
                  onBack={handleBack}
                  onNext={handleNext}
                  onSubmit={handleSubmit}
                  onTryExample={handleTryExample}
                  isLoading={isSubmitting}
                />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
