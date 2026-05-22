'use client'

const variantStyles = {
  low:    { badge: 'bg-green-100 text-green-700',  dot: 'bg-green-500' },
  medium: { badge: 'bg-amber-100 text-amber-700',  dot: 'bg-amber-500' },
  high:   { badge: 'bg-red-100 text-red-700',      dot: 'bg-red-500' },
}

export function RiskBadge({ riskCategory }) {
  const styles = variantStyles[riskCategory] ?? variantStyles.medium

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${styles.badge}`}>
      <span className={`w-2 h-2 rounded-full ${styles.dot}`} />
      {riskCategory.charAt(0).toUpperCase() + riskCategory.slice(1)} risk
    </span>
  )
}
