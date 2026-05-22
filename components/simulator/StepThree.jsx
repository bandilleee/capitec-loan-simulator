'use client';

import { useState, useEffect } from 'react';
import { RangeSlider } from '../ui/RangeSlider.jsx';
import { SelectField } from '../ui/SelectField.jsx';
import { useSimulator } from '../../hooks/useSimulator.js';
import { LiveRepaymentPreview } from './LiveRepaymentPreview.jsx';
import {
  LOAN_MIN,
  LOAN_MAX,
  LOAN_STEP,
  TERM_OPTIONS,
  LOAN_PURPOSES,
  MIN_TERM,
  MAX_TERM,
} from '../../constants/loanConstants.js';
import { formatCurrency } from '../../lib/formatters.js';
import { getLoanProducts } from '../../lib/mockApi.js';

export function StepThree({ errors = {} }) {
  const { formData, updateFormData } = useSimulator();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    getLoanProducts().then(data => {
      setProducts(data.products);
      setLoadingProducts(false);
    });
  }, []);

  const selectedProduct = products.find(p => p.id === formData.loanType) || null;

  const loanMin = selectedProduct?.minAmount ?? LOAN_MIN;
  const loanMax = selectedProduct?.maxAmount ?? LOAN_MAX;
  const termMin = selectedProduct?.minTerm ?? MIN_TERM;
  const termMax = selectedProduct?.maxTerm ?? MAX_TERM;

  useEffect(() => {
    if (selectedProduct) {
      updateFormData({ loanAmount: selectedProduct.minAmount });
    }
  }, [formData.loanType]);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-3xl font-medium tracking-tight text-gray-900 leading-[1.1]">
          How much do you need?
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Slide to explore what fits your budget.
        </p>
      </div>

      <div className="flex flex-col gap-6 mt-2">
        <div>
          {loadingProducts ? (
            <p className="text-sm text-gray-400 animate-pulse">Loading products…</p>
          ) : (
            <SelectField
              label="Loan type"
              value={formData.loanType}
              onChange={(v) => updateFormData({ loanType: v })}
              options={products.map(p => ({ value: p.id, label: p.name }))}
              placeholder="Select loan type"
            />
          )}
        </div>

        <div className="w-full">
          <RangeSlider
            label="Desired loan amount"
            value={Number(formData.loanAmount) || loanMin}
            onChange={(v) => updateFormData({ loanAmount: v })}
            min={loanMin}
            max={loanMax}
            step={LOAN_STEP}
            format={formatCurrency}
            error={errors.loanAmount}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            label="Repayment term"
            value={String(formData.loanTerm)}
            onChange={(v) => updateFormData({ loanTerm: Number(v) })}
            options={TERM_OPTIONS
              .filter(t => t >= termMin && t <= termMax)
              .map(t => ({ value: String(t), label: `${t} months` }))}
            error={errors.loanTerm}
          />

          <SelectField
            label="Loan purpose"
            value={formData.loanPurpose}
            onChange={(v) => updateFormData({ loanPurpose: v })}
            options={LOAN_PURPOSES}
            error={errors.loanPurpose}
            placeholder="Select purpose"
          />
        </div>

        <LiveRepaymentPreview />
      </div>
    </div>
  );
}
