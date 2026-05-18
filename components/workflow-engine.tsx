'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Workflow {
  id: string
  title: string
  subtitle: string
  enabled: boolean
  runs: string
  dotColor: string
}

const initialWorkflows: Workflow[] = [
  {
    id: 'intake',
    title: 'Customer Intake Machine',
    subtitle: 'Trigger → AI Parse → Reply → Log Lead',
    enabled: true,
    runs: '847 runs',
    dotColor: '#00FF88',
  },
  {
    id: 'ledger',
    title: 'Owner Voice Ledger',
    subtitle: 'Parse message → Extract sale → Update ledger',
    enabled: true,
    runs: '312 runs',
    dotColor: '#00FF88',
  },
  {
    id: 'recovery',
    title: 'Recovery Campaign',
    subtitle: 'Find COLD leads → Generate message → Send via bot',
    enabled: true,
    runs: '12 runs',
    dotColor: '#F59E0B',
  },
]

function Toggle({
  enabled,
  color,
  onToggle,
}: {
  enabled: boolean
  color: string
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      className="relative h-7 w-12 rounded-full transition-colors duration-300"
      style={{ backgroundColor: enabled ? color : '#333333' }}
      aria-label="Toggle workflow"
    >
      <span
        className="absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-300"
        style={{ transform: enabled ? 'translateX(20px)' : 'translateX(0)' }}
      />
    </button>
  )
}

export function WorkflowEngine() {
  const [workflows, setWorkflows] = useState<Workflow[]>(initialWorkflows)

  const handleToggle = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)),
    )
  }

  return (
    <Card className="bg-[#111111] border-[#1F1F1F] hover:shadow-[0_0_20px_rgba(0,255,136,0.05)] transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#F5F5F5] text-base font-semibold flex items-center gap-2">
            <span>{'⚙️'}</span> Workflow Engine
          </CardTitle>
          <span className="inline-flex items-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 text-xs font-medium text-[#3B82F6]">
            Saasum AI Track
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-0">
        {workflows.map((workflow, index) => (
          <div key={workflow.id}>
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: workflow.enabled ? workflow.dotColor : '#333333' }}
                />
                <div>
                  <p className="text-sm font-medium text-[#F5F5F5]">{workflow.title}</p>
                  <p className="text-xs text-[#666666] mt-0.5">{workflow.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-[#666666] font-mono">{workflow.runs}</span>
                <Toggle
                  enabled={workflow.enabled}
                  color={workflow.dotColor}
                  onToggle={() => handleToggle(workflow.id)}
                />
              </div>
            </div>
            {index < workflows.length - 1 && <div className="h-px bg-[#1F1F1F]" />}
          </div>
        ))}
        <div className="mt-4 pt-4 border-t border-[#1F1F1F]">
          <p className="text-xs text-[#666666]">
            Last execution: <span className="text-[#00FF88]">2 seconds ago</span> — 3 workflows active
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
