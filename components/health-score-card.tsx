'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const metrics = [
  { label: 'Revenue', score: 21, max: 25 },
  { label: 'Conversion', score: 17, max: 25 },
  { label: 'Response', score: 22, max: 25 },
  { label: 'Collection', score: 18, max: 25 },
]

function CircularGauge({ score, maxScore }: { score: number; maxScore: number }) {
  const radius = 70
  const stroke = 10
  const normalizedRadius = radius - stroke / 2
  const circumference = normalizedRadius * 2 * Math.PI
  const percent = score / maxScore
  const strokeDashoffset = circumference - percent * circumference

  return (
    <svg height={radius * 2} width={radius * 2} className="mx-auto">
      {/* Background circle */}
      <circle
        stroke="#1F1F1F"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      {/* Foreground arc */}
      <circle
        stroke="#00FF88"
        fill="transparent"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={strokeDashoffset}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        className="transition-all duration-1000"
        style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
      />
      {/* Center text */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-[#F5F5F5] text-4xl font-bold"
        fontSize="42"
        fontWeight="bold"
      >
        {score}
      </text>
    </svg>
  )
}

export function HealthScoreCard() {
  return (
    <Card className="bg-[#111111] border-[#1F1F1F] hover:shadow-[0_0_20px_rgba(0,255,136,0.05)] transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-[#666666] text-sm font-medium uppercase tracking-wider">
          Business Health Score
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <CircularGauge score={78} maxScore={100} />
        <div className="w-full space-y-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex items-center justify-between text-sm">
              <span className="text-[#999999]">{metric.label}</span>
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-24 rounded-full bg-[#1F1F1F] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#00FF88] transition-all duration-700"
                    style={{ width: `${(metric.score / metric.max) * 100}%` }}
                  />
                </div>
                <span className="text-[#F5F5F5] font-mono text-xs w-10 text-right">
                  {metric.score}/{metric.max}
                </span>
              </div>
            </div>
          ))}
        </div>
        <span className="text-[#00FF88] font-bold text-xs uppercase tracking-widest">
          Healthy
        </span>
      </CardContent>
    </Card>
  )
}
