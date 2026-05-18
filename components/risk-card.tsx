'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function RiskCard() {
  return (
    <Card className="bg-[#1A0008] border-[#FF2D55] shadow-[0_0_30px_rgba(255,45,85,0.15)] hover:shadow-[0_0_40px_rgba(255,45,85,0.25)] transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-[#FF2D55] text-sm font-medium uppercase tracking-wider">
          Revenue At Risk
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <p className="text-5xl font-bold text-[#FF2D55]">
            {'₹31,200'}
          </p>
          <p className="mt-2 text-sm text-[#FF2D55]/60">
            {'8 cold leads — 4 overdue udhar'}
          </p>
        </div>
        <button className="relative w-full rounded-lg bg-gradient-to-r from-[#FF2D55] to-[#CC0033] px-6 py-3.5 text-sm font-bold text-white transition-all hover:brightness-110">
          <span className="absolute inset-0 rounded-lg animate-pulse shadow-[0_0_20px_rgba(255,45,85,0.4)]" />
          <span className="relative z-10">{'🚨 Deploy AI Recovery Campaign'}</span>
        </button>
        <p className="text-xs text-[#666666] text-center">
          Will message 3 COLD leads via Telegram bot instantly
        </p>
      </CardContent>
    </Card>
  )
}
