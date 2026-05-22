import {
  MIN_AGE,
  MAX_AGE,
  MIN_INCOME,
  MAX_AFFORDABILITY_RATIO,
  MIN_EMPLOYMENT_DURATION,
  CREDIT_SCORE_RATES,
} from '../constants/loanConstants.js';

export function round2(n) {
  return Math.round(n * 100) / 100;
}

export function getInterestRate(creditScore) {
  if (creditScore == null || isNaN(creditScore)) return CREDIT_SCORE_RATES.default.rate;
  if (creditScore >= 750) return CREDIT_SCORE_RATES.excellent.rate;
  if (creditScore >= 650) return CREDIT_SCORE_RATES.good.rate;
  if (creditScore >= 550) return CREDIT_SCORE_RATES.fair.rate;
  if (creditScore >= 300) return CREDIT_SCORE_RATES.poor.rate;
  return CREDIT_SCORE_RATES.default.rate;
}

// r meaning it is a MonthlyRate 
// factor means like our growthFactor.
export function calcMonthlyPayment(principal, annualRate, termMonths) {
  const r = annualRate / 12;
  if (r === 0) return round2(principal / termMonths);
  const factor = Math.pow(1 + r, termMonths);
  return round2((principal * r * factor) / (factor - 1));
}

// Solve for P given target monthly payment M: P = M * [(1+r)^n - 1] / [r * (1+r)^n]
// this function exists to calc the max loan a person DO qualify for and show it to them
function calcMaxLoanAmount(monthlyIncome, annualRate, termMonths) {
  const maxPayment = monthlyIncome * MAX_AFFORDABILITY_RATIO;
  const r = annualRate / 12;
  if (r === 0) return round2(maxPayment * termMonths);
  const factor = Math.pow(1 + r, termMonths);
  return round2((maxPayment * (factor - 1)) / (r * factor));
}

export function buildPaymentSchedule(principal, annualRate, termMonths, monthlyPayment) {
  const r = annualRate / 12;
  let balance = principal;
  const schedule = [];

  for (let month = 1; month <= termMonths; month++) {
    const interest = round2(balance * r);
    const isLast = month === termMonths;
    // Final month clears any floating-point residual by paying exact remaining balance
    const principalPaid = isLast ? round2(balance) : round2(monthlyPayment - interest);
    const payment = round2(principalPaid + interest);
    balance = round2(Math.max(0, balance - principalPaid));

    schedule.push({ month, payment, principal: principalPaid, interest, balance });
  }

  return schedule;
}

// how strongly the person qualifies
function calcApprovalLikelihood(affordabilityRatio, creditScore, employmentStatus, disposableIncome, monthlyIncome) {
  let score = 0;

  if (affordabilityRatio <= 0.20)      score += 40;
  else if (affordabilityRatio <= 0.30) score += 20;

  if (creditScore != null) {
    if (creditScore >= 750)      score += 30;
    else if (creditScore >= 650) score += 20;
    else if (creditScore >= 550) score += 10;
  }

  if (employmentStatus === 'employed')           score += 20;
  else if (employmentStatus === 'self-employed') score += 15;

  // After all expenses including the loan, if you still have more than 30% of your income left that you get a bonus. 
  if (disposableIncome > monthlyIncome * 0.3) score += 10;

  return Math.min(100, Math.max(0, score));
}

function getRiskCategory(approvalLikelihood) {
  if (approvalLikelihood >= 70) return 'low';
  if (approvalLikelihood >= 40) return 'medium';
  return 'high';
}

function getAffordabilityScore(disposableRatio) {
  if (disposableRatio >= 0.40) return 'Excellent';
  if (disposableRatio >= 0.25) return 'Good';
  if (disposableRatio >= 0.10) return 'Fair';
  return 'Poor';
}

export function calculateLoan(formData) {
  const {
    age,
    employmentStatus,
    employmentDuration,
    monthlyIncome,
    monthlyExpenses,
    existingDebt,
    creditScore,
    loanAmount,
    loanTerm,
  } = formData;

  const annualRate = getInterestRate(creditScore);

  // Compute requested payment early — needed for gate #6
  const requestedPayment = calcMonthlyPayment(loanAmount, annualRate, loanTerm);
  const requestedAffordabilityRatio = requestedPayment / monthlyIncome;

  // --- Eligibility Gates (evaluated in order, first failure wins) ---
  let decisionReason = null;

  if (age < MIN_AGE || age > MAX_AGE) {
    decisionReason = `Applicant age must be between ${MIN_AGE} and ${MAX_AGE}. Provided age (${age}) does not qualify.`;
  } else if (employmentStatus === 'unemployed') {
    decisionReason = 'Applicants must be employed, self-employed, or retired to qualify.';
  } else if (employmentDuration < MIN_EMPLOYMENT_DURATION) {
    decisionReason = `Minimum employment duration is ${MIN_EMPLOYMENT_DURATION} months. Provided duration (${employmentDuration} months) does not qualify.`;
  } else if (monthlyIncome < MIN_INCOME) {
    decisionReason = `Minimum monthly income is R ${MIN_INCOME.toLocaleString('en-US')}. Provided income does not qualify.`;
  } else if (monthlyExpenses >= monthlyIncome) {
    decisionReason = 'Monthly expenses cannot equal or exceed monthly income.';
  } else if (requestedAffordabilityRatio > MAX_AFFORDABILITY_RATIO) {
    decisionReason =
      `Monthly repayment of R ${requestedPayment.toLocaleString('en-US')} exceeds ` +
      `${MAX_AFFORDABILITY_RATIO * 100}% of monthly income. Consider a smaller loan or longer term.`;
  }

  const isEligible = decisionReason === null;

  // --- Max eligible loan amount ---
  const maxAmount = calcMaxLoanAmount(monthlyIncome, annualRate, loanTerm);

  // All downstream calculations use loanAmount if eligible, otherwise maxAmount
  const calcPrincipal = isEligible ? loanAmount : maxAmount;
  const monthlyPayment = calcMonthlyPayment(calcPrincipal, annualRate, loanTerm);
  const effectiveAffordabilityRatio = monthlyPayment / monthlyIncome;

  // --- Affordability Analysis ---
  const disposableIncome = round2(monthlyIncome - monthlyExpenses - existingDebt - monthlyPayment);
  const debtToIncomeRatio = round2((existingDebt + monthlyPayment) / monthlyIncome);
  const loanToIncomeRatio = round2(loanAmount / (monthlyIncome * 12));
  const affordabilityScore = getAffordabilityScore(disposableIncome / monthlyIncome);

  // --- Approval Likelihood & Risk ---
  const approvalLikelihood = calcApprovalLikelihood(
    effectiveAffordabilityRatio,
    creditScore,
    employmentStatus,
    disposableIncome,
    monthlyIncome,
  );
  const riskCategory = getRiskCategory(approvalLikelihood);

  // --- Payment Schedule ---
  const paymentSchedule = buildPaymentSchedule(calcPrincipal, annualRate, loanTerm, monthlyPayment);

  return {
    eligibilityResult: {
      isEligible,
      approvalLikelihood,
      riskCategory,
      decisionReason: decisionReason ?? 'Applicant meets all eligibility criteria.',
    },
    recommendedLoan: {
      maxAmount,
      recommendedAmount: round2(calcPrincipal),
      interestRate: annualRate,
      monthlyPayment,
      totalRepayment: round2(monthlyPayment * loanTerm),
    },
    affordabilityAnalysis: {
      disposableIncome,
      debtToIncomeRatio,
      loanToIncomeRatio,
      affordabilityScore,
    },
    paymentSchedule,
  };
}
