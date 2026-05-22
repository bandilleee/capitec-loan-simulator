'use client';

import { useMemo } from 'react';
import { useSimulator } from '../../hooks/useSimulator.js';
import { formatCurrency, formatPercent } from '../../lib/formatters.js';
import { MAX_AFFORDABILITY_RATIO, ANNUAL_INTEREST_RATE } from '../../constants/loanConstants.js';

export function LiveRepaymentPreview() {
  const { formData } = useSimulator();

  const { monthlyPayment, totalRepayment, affordabilityRatio } = useMemo(() => {
    const r = ANNUAL_INTEREST_RATE / 12;
    const n = Number(formData.loanTerm);
    const P = Number(formData.loanAmount);

    if (P > 0 && n > 0) {
      const pow = Math.pow(1 + r, n);
      const monthlyPayment = (P * r * pow) / (pow - 1);
      const affordabilityRatio = monthlyPayment / (Number(formData.monthlyIncome) || 1);
      const totalRepayment = monthlyPayment * n;
      return { monthlyPayment, totalRepayment, affordabilityRatio };
    }

    return { monthlyPayment: 0, totalRepayment: 0, affordabilityRatio: 0 };
  }, [formData.loanAmount, formData.loanTerm, formData.monthlyIncome]);

  const isAffordable = affordabilityRatio <= MAX_AFFORDABILITY_RATIO;

  return (
    <div className="mt-4 p-5 bg-gray-50 rounded-2xl border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-700">Live repayment preview</p>
        {isAffordable ? (
          <span className="text-xs font-medium text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
            Within limit
          </span>
        ) : (
          <span className="text-xs font-medium text-red-700 bg-red-100 px-2.5 py-1 rounded-full">
            Exceeds 30% limit
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Monthly payment</p>
          <p className="text-xl font-semibold text-gray-900 tabular-nums">
            {formatCurrency(monthlyPayment)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Total repayment</p>
          <p className="text-xl font-semibold text-gray-900 tabular-nums">
            {formatCurrency(totalRepayment)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Of income</p>
          <p className={`text-xl font-semibold tabular-nums ${isAffordable ? 'text-gray-900' : 'text-red-600'}`}>
            {formatPercent(affordabilityRatio)}
          </p>
        </div>
      </div>
    </div>
  );
}
