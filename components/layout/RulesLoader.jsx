'use client';

import { useEffect } from 'react';
import { getValidationRules } from '../../lib/mockApi.js';
import { useSimulator } from '../../hooks/useSimulator.js';

export function RulesLoader() {
  const { setValidationRules } = useSimulator();

  useEffect(() => {
    getValidationRules().then(rules => {
      setValidationRules(rules);
    });
  }, []);

  return null;
}
