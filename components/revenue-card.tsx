'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AreaChart, Area, Tooltip, ResponsiveContainer, XAxis } from 'recharts'

const data = [
  { day: 'Mon', revenue: 12000 },
  { day: 'Tue', revenue: 14000 },
  { day: 'Wed', revenue: 9000 },
  { day: 'Thu', revenue: 18000 },
  { day: 'Fri', revenue: 22000 },
  { day: 'Sat', revenue: 16000 },
  { day: 'Sun', revenue: 13300 },
]

export function RevenueCard() {
  return (
    <Card className="bg-[#111111] border-[#1F1F1F] hover:shadow-[0_0_20px_rgba(0,255,136,0.05)] transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-[#666666] text-sm font-medium uppercase tracking-wider">
          Revenue This Week
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl md:text-4xl font-bold text-[#F5F5F5]">
            {'₹1,24,300'}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-[#00FF88]">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2L10 7H2L6 2Z" fill="#00FF88" />
            </svg>
            +18% vs last week
          </span>
        </div>
        <div className="h-40 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FF88" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00FF88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid #1F1F1F',
                  borderRadius: '8px',
                  color: '#F5F5F5',
                  fontSize: '13px',
                }}
                formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Revenue']}
                labelStyle={{ color: '#666666' }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#00FF88"
                strokeWidth={2}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
