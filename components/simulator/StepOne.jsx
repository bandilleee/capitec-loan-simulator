'use client';

import { InputField } from '../ui/InputField.jsx';
import { SelectField } from '../ui/SelectField.jsx';
import { useSimulator } from '../../hooks/useSimulator.js';
import { EMPLOYMENT_OPTIONS } from '../../constants/loanConstants.js';

export function StepOne({ errors = {} }) {
  const { formData, updateFormData } = useSimulator();

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-3xl font-medium tracking-tight text-gray-900 leading-[1.1]">
          Hi there — let&apos;s get to know you.
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Just a couple of quick details to start. We&apos;ll keep it short, promise.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <InputField
          label="Age"
          value={formData.age}
          onChange={(v) => updateFormData({ age: v.replace(/\D/g, '') })}
          type="text"
          inputMode="numeric"
          placeholder="e.g. 28"
          error={errors.age}
          helper="18 or older"
          autoFocus={true}
          maxLength={3}
        />

        <SelectField
          label="Employment status"
          value={formData.employmentStatus}
          onChange={(v) => updateFormData({ employmentStatus: v })}
          options={EMPLOYMENT_OPTIONS}
          error={errors.employmentStatus}
          placeholder="Select status"
        />

        <InputField
          label="Employment duration"
          value={formData.employmentDuration}
          onChange={(v) => updateFormData({ employmentDuration: v.replace(/\D/g, '') })}
          type="text"
          inputMode="numeric"
          placeholder="e.g. 24"
          error={errors.employmentDuration}
          helper="Months in current job (min 3)"
        />
      </div>
    </div>
  );
}
