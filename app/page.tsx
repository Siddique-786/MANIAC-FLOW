import { HeroSection } from '@/components/hero-section'
import { HealthScoreCard } from '@/components/health-score-card'
import { RevenueCard } from '@/components/revenue-card'
import { RiskCard } from '@/components/risk-card'
import { WorkflowEngine } from '@/components/workflow-engine'
import { LiveTerminal } from '@/components/live-terminal'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* SECTION 1 — Hero */}
      <HeroSection />

      {/* SECTION 2 — CFO Data Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
        <HealthScoreCard />
        <RevenueCard />
        <RiskCard />
      </section>

      {/* SECTION 3 — Engine Split */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 px-6 pb-6">
        <WorkflowEngine />
        <LiveTerminal />
      </section>
    </main>
  )
}
