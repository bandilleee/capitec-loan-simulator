import { calculateLoan } from '../lib/loanCalculator.js';

const baseInput = {
  age: 26,
  employmentStatus: 'employed',
  employmentDuration: 24,
  monthlyIncome: 22000,
  monthlyExpenses: 9000,
  existingDebt: 2000,
  creditScore: 680,
  loanAmount: 50000,
  loanTerm: 24,
  loanPurpose: 'home_improvement',
  loanType: 'personal_loan',
};

describe('Happy path', () => {
  test('returns isEligible true for a valid applicant', () => {
    const result = calculateLoan({ ...baseInput });
    expect(result.eligibilityResult.isEligible).toBe(true);
    expect(result.recommendedLoan.monthlyPayment).toBeGreaterThan(0);
    expect(result.paymentSchedule.length).toBe(24);
    expect(result.paymentSchedule[result.paymentSchedule.length - 1].balance).toBe(0);
  });
});

describe('Eligibility gate failures', () => {
  test('rejects applicant under minimum age', () => {
    const result = calculateLoan({ ...baseInput, age: 17 });
    expect(result.eligibilityResult.isEligible).toBe(false);
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toContain('age');
  });

  test('rejects unemployed applicant', () => {
    const result = calculateLoan({ ...baseInput, employmentStatus: 'unemployed' });
    expect(result.eligibilityResult.isEligible).toBe(false);
    // Gate message: "must be employed, self-employed, or retired to qualify"
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toMatch(/employed/);
  });

  test('rejects applicant with employment duration below minimum', () => {
    const result = calculateLoan({ ...baseInput, employmentDuration: 2 });
    expect(result.eligibilityResult.isEligible).toBe(false);
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toMatch(/3|duration|employment/);
  });

  test('rejects applicant with income below minimum', () => {
    const result = calculateLoan({ ...baseInput, monthlyIncome: 3000 });
    expect(result.eligibilityResult.isEligible).toBe(false);
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toMatch(/5|income/);
  });

  test('rejects applicant whose expenses exceed income', () => {
    const result = calculateLoan({ ...baseInput, monthlyExpenses: 25000 });
    expect(result.eligibilityResult.isEligible).toBe(false);
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toMatch(/expense|exceed/);
  });

  test('rejects applicant where repayment exceeds 30 percent of income', () => {
    const result = calculateLoan({ ...baseInput, loanAmount: 250000, loanTerm: 6 });
    expect(result.eligibilityResult.isEligible).toBe(false);
    expect(result.eligibilityResult.decisionReason.toLowerCase()).toMatch(/30|afford/);
  });
});

describe('Boundary conditions', () => {
  test('accepts applicant at exactly minimum age', () => {
    const result = calculateLoan({ ...baseInput, age: 18 });
    expect(result.eligibilityResult.isEligible).toBe(true);
  });

  test('accepts applicant at exactly maximum age', () => {
    const result = calculateLoan({ ...baseInput, age: 65 });
    expect(result.eligibilityResult.isEligible).toBe(true);
  });

  test('rejects applicant one year over maximum age', () => {
    const result = calculateLoan({ ...baseInput, age: 66 });
    expect(result.eligibilityResult.isEligible).toBe(false);
  });

  test('approvalLikelihood is always between 0 and 100', () => {
    const result = calculateLoan({ ...baseInput });
    expect(result.eligibilityResult.approvalLikelihood).toBeGreaterThanOrEqual(0);
    expect(result.eligibilityResult.approvalLikelihood).toBeLessThanOrEqual(100);
  });
});

describe('Formula and output accuracy', () => {
  test('monthlyPayment matches manual amortisation calculation', () => {
    const result = calculateLoan({ ...baseInput });
    const r = 0.125 / 12;
    const n = 24;
    const P = 50000;
    const factor = Math.pow(1 + r, n);
    const expectedM = Math.round((P * r * factor / (factor - 1)) * 100) / 100;
    expect(result.recommendedLoan.monthlyPayment).toBeCloseTo(expectedM, 1);
  });

  test('higher credit score produces lower interest rate', () => {
    const resultA = calculateLoan({ ...baseInput, creditScore: 480 }); // poor band → 18.5%
    const resultB = calculateLoan({ ...baseInput, creditScore: 780 }); // excellent band → 10.5%
    expect(resultB.recommendedLoan.monthlyPayment).toBeLessThan(resultA.recommendedLoan.monthlyPayment);
  });

  test('paymentSchedule length matches loanTerm', () => {
    const result = calculateLoan({ ...baseInput, loanTerm: 36 });
    expect(result.paymentSchedule.length).toBe(36);
  });
});
