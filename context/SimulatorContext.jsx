'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const initialFormData = {
  age: '',
  employmentStatus: '',
  employmentDuration: '',
  monthlyIncome: '',
  monthlyExpenses: '',
  existingDebt: '',
  creditScore: '',
  loanAmount: 50000,
  loanTerm: 24,
  loanPurpose: '',
  loanType: 'personal_loan',
};

export const SimulatorContext = createContext(null);

export function SimulatorProvider({ children }) {
  const [formData, setFormData] = useState(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const [phase, setPhase] = useState('form');
  const [result, setResult] = useState(null);
  const [validationRules, setValidationRules] = useState(null);

  const updateFormData = useCallback((patch) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSimulator = useCallback(() => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setPhase('form');
    setResult(null);
  }, []);

  return (
    <SimulatorContext.Provider
      value={{
        formData,
        currentStep,
        phase,
        result,
        validationRules,
        updateFormData,
        setCurrentStep,
        setPhase,
        setResult,
        setValidationRules,
        resetSimulator,
      }}
    >
      {children}
    </SimulatorContext.Provider>
  );
}