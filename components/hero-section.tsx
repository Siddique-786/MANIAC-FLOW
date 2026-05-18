'use client'

import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'
import { SplineScene } from '@/components/ui/spline-scene'

export function HeroSection() {
  return (
    <Card className="w-full h-[500px] bg-[#0A0A0A]/[0.96] border-[#1F1F1F] relative overflow-hidden rounded-none shadow-none py-0">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
      <div className="flex h-full">
        {/* Left half */}
        <div className="flex flex-1 flex-col justify-center px-8 md:px-12 z-10 relative">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#F5F5F5] to-[#a3a3a3] leading-tight">
            AutoKhata
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[#999999] max-w-md text-pretty">
            Zero-Entry Business OS for 63M Indian MSMEs
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00FF88]/30 bg-[#00FF88]/10 px-4 py-1.5 text-sm font-medium text-[#00FF88]">
              <span className="h-2 w-2 rounded-full bg-[#00FF88] animate-pulse" />
              2 Bots Active
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-4 py-1.5 text-sm font-medium text-[#3B82F6]">
              Vriddhi + Saasum AI Tracks
            </span>
          </div>
        </div>
        {/* Right half */}
        <div className="flex-1 relative hidden md:block">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
