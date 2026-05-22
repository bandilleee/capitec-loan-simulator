export const MIN_AGE = 18;
export const MAX_AGE = 65;
export const MIN_EMPLOYMENT_DURATION = 3;
export const MIN_INCOME = 5000;
export const MAX_AFFORDABILITY_RATIO = 0.30;

export const LOAN_MIN = 5000;
export const LOAN_MAX = 300000;
export const LOAN_STEP = 1000;

export const MIN_TERM = 6;
export const MAX_TERM = 60;

export const ANNUAL_INTEREST_RATE = 0.15;

export const EMPLOYMENT_OPTIONS = [
  { value: 'employed',      label: 'Employed' },
  { value: 'self-employed', label: 'Self-Employed' },
  { value: 'unemployed',    label: 'Unemployed' },
  { value: 'retired',       label: 'Retired' },
];

export const TERM_OPTIONS = [6, 12, 18, 24, 36, 48, 60];

export const LOAN_PURPOSES = [
  { value: 'debt_consolidation', label: 'Debt Consolidation' },
  { value: 'home_improvement',   label: 'Home Improvement' },
  { value: 'education',          label: 'Education' },
  { value: 'medical',            label: 'Medical' },
  { value: 'other',              label: 'Other' },
];

export const CREDIT_SCORE_RATES = {
  excellent: { min: 750, max: 850, rate: 0.105 },
  good:      { min: 650, max: 749, rate: 0.125 },
  fair:      { min: 550, max: 649, rate: 0.150 },
  poor:      { min: 300, max: 549, rate: 0.185 },
  default:   { rate: 0.15 },
};
