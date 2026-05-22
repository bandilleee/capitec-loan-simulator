import {
  calculateLoan,
  round2,
  getInterestRate,
  calcMonthlyPayment,
  buildPaymentSchedule,
} from './loanCalculator.js';
import { mockProfiles } from '../data/mockProfiles.js';
import {
  MIN_AGE,
  MAX_AGE,
  MIN_INCOME,
  MIN_EMPLOYMENT_DURATION,
  LOAN_MIN,
  LOAN_MAX,
  MIN_TERM,
  MAX_TERM,
} from '../constants/loanConstants.js';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function checkEligibility(formData) {
  await sleep(1500);
  return calculateLoan(formData);
}


export async function getLoanProducts() {
  await sleep(800);
  return {
    products: [
      {
        id: 'personal_loan',
        name: 'Personal Loan',
        description: 'Flexible personal financing for various needs',
        minAmount: 5000,
        maxAmount: 300000,
        minTerm: 6,
        maxTerm: 60,
        interestRateRange: { min: 10.5, max: 18.5 },
        purposes: ['debt_consolidation', 'home_improvement', 'education', 'medical', 'other'],
      },
      {
        id: 'vehicle_loan',
        name: 'Vehicle Finance',
        description: 'Financing for new and used vehicles',
        minAmount: 50000,
        maxAmount: 1500000,
        minTerm: 12,
        maxTerm: 72,
        interestRateRange: { min: 8.5, max: 15.0 },
        purposes: ['new_vehicle', 'used_vehicle'],
      },
    ],
  };
}

// Not yet wired to UI — in a production build this would
// power a standalone rate calculator allowing users to
// explore rates before starting the full eligibility form.
export async function calculateRate(loanAmount, loanTerm, creditScore, loanType) {
  await sleep(600);
  const annualRate = getInterestRate(creditScore);
  const monthlyPayment = calcMonthlyPayment(loanAmount, annualRate, loanTerm);
  const totalRepayment = round2(monthlyPayment * loanTerm);
  const totalInterest = round2(totalRepayment - loanAmount);
  const paymentSchedule = buildPaymentSchedule(loanAmount, annualRate, loanTerm, monthlyPayment);

  return {
    interestRate: round2(annualRate * 100),
    monthlyPayment,
    totalInterest,
    totalRepayment,
    paymentSchedule,
  };
}

export async function getValidationRules() {
  await sleep(400);
  return {
    personalInfo: {
      age: {
        min: MIN_AGE,
        max: MAX_AGE,
        required: true,
        errorMessage: 'Age must be between 18 and 65',
      },
      employmentStatus: {
        required: true,
        options: ['employed', 'self_employed', 'unemployed', 'retired'],
        errorMessage: 'Please select your employment status',
      },
      employmentDuration: {
        min: MIN_EMPLOYMENT_DURATION,
        required: true,
        errorMessage: 'Minimum 3 months employment required',
      },
    },
    financialInfo: {
      monthlyIncome: {
        min: MIN_INCOME,
        required: true,
        errorMessage: 'Minimum monthly income of R5,000 required',
      },
      monthlyExpenses: {
        min: 0,
        required: true,
        errorMessage: 'Please enter your monthly expenses',
      },
      creditScore: {
        min: 300,
        max: 850,
        required: false,
        errorMessage: 'Credit score must be between 300 and 850',
      },
    },
    loanDetails: {
      requestedAmount: {
        min: LOAN_MIN,
        max: LOAN_MAX,
        required: true,
        errorMessage: 'Loan amount must be between R5,000 and R300,000',
      },
      loanTerm: {
        min: MIN_TERM,
        max: MAX_TERM,
        required: true,
        errorMessage: 'Loan term must be between 6 and 60 months',
      },
    },
  };
}