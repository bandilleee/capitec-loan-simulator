function isInvalid(n) {
  return n === null || n === undefined || isNaN(n);
}

export function formatCurrency(n) {
  if (isInvalid(n)) return 'R —';
  return 'R ' + Number(n).toLocaleString('en-ZA', { maximumFractionDigits: 0 });
}

export function formatCurrencyDecimal(n) {
  if (isInvalid(n)) return 'R —';
  return 'R ' + Number(n).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatPercent(ratio) {
  if (isInvalid(ratio)) return '—%';
  const percentage = Number(ratio) * 100;
  // strip trailing zeros after decimal, e.g. 28.50 → "28.5", 30.00 → "30"
  return parseFloat(percentage.toFixed(2)) + '%';
}

export function formatMonths(n) {
  if (isInvalid(n)) return '— months';
  return `${Number(n)} months`;
}
