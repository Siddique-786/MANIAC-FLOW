'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface LogEntry {
  id: number
  timestamp: string
  status: 'SUCCESS' | 'FAILED' | 'RUNNING'
  message: string
}

const initialLogs: Omit<LogEntry, 'id'>[] = [
  { timestamp: '14:23:01', status: 'SUCCESS', message: 'customerIntake → LEAD_LOGGED → Cement inquiry (HOT)' },
  { timestamp: '14:23:00', status: 'SUCCESS', message: 'customerIntake → REPLY_SENT → Telugu customer replied' },
  { timestamp: '14:22:58', status: 'SUCCESS', message: 'customerIntake → AI_PARSED → isNegotiating: false' },
  { timestamp: '14:22:57', status: 'SUCCESS', message: 'customerIntake → TRIGGER_FIRED → New message received' },
  { timestamp: '14:21:33', status: 'SUCCESS', message: 'ownerLedger → SALE_LOGGED → Raju Bhai ₹9,000 received' },
  { timestamp: '14:21:31', status: 'SUCCESS', message: 'ownerLedger → AI_PARSED → Pending ₹10,000 noted' },
  { timestamp: '14:21:30', status: 'SUCCESS', message: 'ownerLedger → TRIGGER_FIRED → Owner message received' },
  { timestamp: '14:19:45', status: 'SUCCESS', message: 'customerIntake → LEAD_LOGGED → Steel Rod inquiry (HOT)' },
  { timestamp: '14:18:22', status: 'SUCCESS', message: 'recoveryEngine → RECOVERY_SENT → Priya Traders messaged' },
  { timestamp: '14:18:20', status: 'SUCCESS', message: 'recoveryEngine → RECOVERY_SENT → Mohammed Contractors messaged' },
  { timestamp: '14:18:18', status: 'SUCCESS', message: 'recoveryEngine → TRIGGER_FIRED → 3 COLD leads found' },
  { timestamp: '14:15:00', status: 'SUCCESS', message: 'ownerLedger → SALE_LOGGED → Sharma Ji ₹23,400 received' },
]

const cycleLogs: Omit<LogEntry, 'id'>[] = [
  { timestamp: '', status: 'SUCCESS', message: 'customerIntake → LEAD_LOGGED → Paint inquiry (WARM)' },
  { timestamp: '', status: 'SUCCESS', message: 'ownerLedger → SALE_LOGGED → Gupta Ji ₹15,200 received' },
  { timestamp: '', status: 'RUNNING', message: 'recoveryEngine → GENERATING_MSG → AI composing...' },
  { timestamp: '', status: 'SUCCESS', message: 'customerIntake → REPLY_SENT → Hindi customer replied' },
  { timestamp: '', status: 'SUCCESS', message: 'ownerLedger → AI_PARSED → Credit ₹5,000 logged' },
  { timestamp: '', status: 'SUCCESS', message: 'customerIntake → TRIGGER_FIRED → WhatsApp message' },
  { timestamp: '', status: 'SUCCESS', message: 'recoveryEngine → RECOVERY_SENT → Agarwal Stores messaged' },
  { timestamp: '', status: 'SUCCESS', message: 'ownerLedger → SALE_LOGGED → Khan Bhai ₹7,800 received' },
]

function getStatusColor(status: LogEntry['status']) {
  switch (status) {
    case 'SUCCESS':
      return '#00FF88'
    case 'FAILED':
      return '#FF2D55'
    case 'RUNNING':
      return '#F59E0B'
  }
}

function getCurrentTimestamp(): string {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
}

export function LiveTerminal() {
  const [logs, setLogs] = useState<LogEntry[]>(
    initialLogs.map((log, i) => ({ ...log, id: i })),
  )
  const cycleIndex = useRef(0)
  const idCounter = useRef(initialLogs.length)

  useEffect(() => {
    const interval = setInterval(() => {
      const cycleLog = cycleLogs[cycleIndex.current % cycleLogs.length]
      const newLog: LogEntry = {
        ...cycleLog,
        id: idCounter.current++,
        timestamp: getCurrentTimestamp(),
      }
      setLogs((prev) => [newLog, ...prev].slice(0, 20))
      cycleIndex.current++
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="bg-[#000000] border-[#1F1F1F] shadow-[0_-1px_20px_rgba(0,255,136,0.08)] hover:shadow-[0_-1px_30px_rgba(0,255,136,0.12)] transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#F5F5F5] text-base font-semibold flex items-center gap-2">
            <span>{'⚡'}</span> Live Execution Terminal
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00FF88] animate-pulse" />
            <span className="text-xs font-bold text-[#00FF88] uppercase tracking-wider">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1 max-h-[380px] overflow-y-auto scrollbar-thin">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-2 font-mono text-xs leading-relaxed">
              <span className="text-[#00FF88]/50 shrink-0">
                [{log.timestamp}]
              </span>
              <span
                className="shrink-0 font-bold px-1 rounded text-xs"
                style={{ color: getStatusColor(log.status) }}
              >
                {log.status}
              </span>
              <span className="text-[#999999] break-all">{log.message}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
