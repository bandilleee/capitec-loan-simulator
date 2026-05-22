'use client';

import { useContext } from 'react';
import { SimulatorContext } from '../context/SimulatorContext.jsx';

export function useSimulator() {
  const context = useContext(SimulatorContext);
  if (context === null) {
    throw new Error('useSimulator must be used within a SimulatorProvider');
  }
  return context;
}
