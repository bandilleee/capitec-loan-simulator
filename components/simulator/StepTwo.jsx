'use client';

import { InputField } from '../ui/InputField.jsx';
import { useSimulator } from '../../hooks/useSimulator.js';

export function StepTwo({ errors = {} }) {
  const { formData, updateFormData } = useSimulator();

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-3xl font-medium tracking-tight text-gray-900 leading-[1.1]">
          Now, the money side.
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Your gross income before tax, and what you typically spend each month.
          Honest numbers help us find the right fit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <InputField
          label="Gross monthly income"
          value={formData.monthlyIncome}
          onChange={(v) => updateFormData({ monthlyIncome: v.replace(/\D/g, '') })}
          prefix="R"
          inputMode="numeric"
          placeholder="22,000"
          error={errors.monthlyIncome}
          helper="Minimum R 5,000"
          autoFocus={true}
          maxLength={10}
        />

        <InputField
          label="Monthly expenses"
          value={formData.monthlyExpenses}
          onChange={(v) => updateFormData({ monthlyExpenses: v.replace(/\D/g, '') })}
          prefix="R"
          inputMode="numeric"
          placeholder="9,000"
          error={errors.monthlyExpenses}
          helper="Rent, food, transport, debt"
          maxLength={10}
        />

        <InputField
          label="Existing monthly debt"
          value={formData.existingDebt}
          onChange={(v) => updateFormData({ existingDebt: v.replace(/\D/g, '') })}
          prefix="R"
          inputMode="numeric"
          placeholder="2,000"
          error={errors.existingDebt}
          helper="Car payments, store accounts, etc."
          maxLength={10}
        />

        <InputField
          label="Credit score (optional)"
          value={formData.creditScore}
          onChange={(v) => updateFormData({ creditScore: v.replace(/\D/g, '') })}
          inputMode="numeric"
          placeholder="e.g. 680"
          error={errors.creditScore}
          helper="300 – 850. Leave blank if unknown."
          maxLength={3}
        />
      </div>
    </div>
  );
}
