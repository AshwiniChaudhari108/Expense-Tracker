'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Category = 'food' | 'shopping' | 'travel'

const ENVELOPES: { id: Category; label: string; limit: number }[] = [
  { id: 'food', label: 'Food & Dining', limit: 250 },
  { id: 'shopping', label: 'Shopping', limit: 400 },
  { id: 'travel', label: 'Travel', limit: 400 },
]

const STARTING: Record<Category, number> = { food: 168, shopping: 232, travel: 96 }

const ALERTS: {
  amount: number
  merchant: string
  category: Category
  chip: string
  time: string
  reply: string
}[] = [
  {
    amount: 42.8,
    merchant: 'Blue Bottle Coffee',
    category: 'food',
    chip: 'Food',
    time: '9:41',
    reply: 'Food just hit 84%. $39.20 left for the week — two packed lunches covers it.',
  },
  {
    amount: 128,
    merchant: 'Zara',
    category: 'shopping',
    chip: 'Shopping',
    time: '12:06',
    reply: 'Shopping is at 90%. Hold the next cart until the 1st and you finish $40 under.',
  },
  {
    amount: 24.5,
    merchant: 'Uber Trip',
    category: 'travel',
    chip: 'Travel',
    time: '18:22',
    reply: 'Travel logged at 30% — still the calmest envelope. Move $20 of it to Food?',
  },
]

export function SmsPanel() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % ALERTS.length)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [])

  const current = ALERTS[step]

  const totals = ENVELOPES.reduce(
    (acc, envelope) => {
      const added = ALERTS.slice(0, step + 1)
        .filter((alert) => alert.category === envelope.id)
        .reduce((sum, alert) => sum + alert.amount, 0)
      acc[envelope.id] = STARTING[envelope.id] + added
      return acc
    },
    { food: 0, shopping: 0, travel: 0 } as Record<Category, number>,
  )

  return (
    <div className="rounded-3xl border border-border bg-card p-4 shadow-[0_28px_70px_-38px_rgb(0_0_0/0.45)] sm:p-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/50" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
            Messages · FinCoach
          </span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">9:41</span>
      </div>

      <ul className="flex flex-col gap-2 pt-4" aria-label="Incoming bank alerts">
        {ALERTS.map((alert, index) => (
          <li
            key={alert.merchant}
            className={cn(
              'flex items-start justify-between gap-3 rounded-2xl rounded-tl-md border px-3.5 py-2.5 transition-colors duration-500',
              index === step ? 'border-primary/50 bg-card' : 'border-border bg-muted',
            )}
          >
            <div className="min-w-0">
              <p className="text-numeral text-sm font-medium">${alert.amount.toFixed(2)}</p>
              <p className="truncate text-xs text-muted-foreground">{alert.merchant}</p>
            </div>
            <span className="mt-0.5 shrink-0 rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              {alert.chip}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex min-h-[5.5rem] justify-end pt-1">
        <p
          key={step}
          className="animate-message-in max-w-[88%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2.5 text-sm leading-relaxed text-primary-foreground"
        >
          {current.reply}
        </p>
      </div>

      <div className="mt-4 space-y-3.5 border-t border-border pt-5">
        {ENVELOPES.map((envelope) => {
          const spent = totals[envelope.id]
          const ratio = (spent / envelope.limit) * 100
          const width = Math.min(ratio, 100)
          const tone =
            ratio >= 100 ? 'bg-destructive' : ratio >= 80 ? 'bg-warning' : 'bg-primary'

          return (
            <div key={envelope.id}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium">{envelope.label}</span>
                <span className="text-numeral text-xs text-muted-foreground">
                  ${spent.toFixed(2)}
                  <span className="opacity-60"> / ${envelope.limit}</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn('h-full rounded-full transition-[width] duration-700 ease-out', tone)}
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
