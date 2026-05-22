'use client'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  LabelList,
} from 'recharts'

function renderLabel({ x, y, width, value }) {
  return (
    <text
      x={x + width / 2}
      y={y - 8}
      textAnchor="middle"
      fontSize={12}
      fontWeight={600}
      fill="#111827"
      fontFamily="Inter, sans-serif"
    >
      {'R ' + value.toLocaleString('en-ZA')}
    </text>
  )
}

export function RepaymentChart({ monthlyIncome, monthlyExpenses, monthlyPayment }) {
  const data = [
    { name: 'Gross income', value: Math.round(monthlyIncome),   fill: '#111827' },
    { name: 'Expenses',     value: Math.round(monthlyExpenses), fill: '#9CA3AF' },
    { name: 'Repayment',    value: Math.round(monthlyPayment),  fill: '#DFFF00' },
  ]

  return (
    <div className="h-72 -ml-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 28, right: 8, bottom: 4, left: 8 }}>
          <CartesianGrid stroke="#E5E7EB" vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9CA3AF', fontSize: 11 }}
            tickFormatter={v => 'R ' + (v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v)}
          />
          <Tooltip
            cursor={{ fill: 'rgba(0,0,0,0.04)' }}
            contentStyle={{
              background: '#000',
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontSize: 12,
            }}
            formatter={v => ['R ' + Number(v).toLocaleString('en-ZA'), '']}
          />
          <Bar dataKey="value" radius={[10, 10, 4, 4]} maxBarSize={64} animationDuration={900}>
            <LabelList dataKey="value" content={renderLabel} />
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
