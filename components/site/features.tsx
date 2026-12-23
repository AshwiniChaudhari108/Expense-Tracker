import { BellRing, Receipt, Wallet, Gauge } from 'lucide-react'
import { cn } from '@/lib/utils'

const LEDGER = [
  { merchant: 'Blue Bottle Coffee', category: 'Food', amount: 4.8, time: '9:41' },
  { merchant: "Trader Joe's", category: 'Food', amount: 61.12, time: '11:08' },
  { merchant: 'Zara', category: 'Shopping', amount: 128, time: '12:06' },
  { merchant: 'Uber Trip', category: 'Travel', amount: 24.5, time: '18:22' },
]

const ALERTS = [
  {
    tone: 'warning',
    title: 'Food is at 84%',
    copy: '$39.20 left for 6 days.',
  },
  {
    tone: 'destructive',
    title: 'Shopping is over by $18.40',
    copy: 'Two weeks until the envelope resets.',
  },
  {
    tone: 'primary',
    title: 'Travel is on pace',
    copy: '30% used with 12 days to go.',
  },
] as const

const MONTH = [
  { label: 'Food', spent: 210.8, color: 'bg-primary' },
  { label: 'Shopping', spent: 360, color: 'bg-chart-2' },
  { label: 'Travel', spent: 120.5, color: 'bg-chart-4' },
]

const MONTH_LIMIT = 1650

export function Features() {
  const monthTotal = MONTH.reduce((sum, item) => sum + item.spent, 0)

  return (
    <section id="features" className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Inside the app</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Less spreadsheet. More signal.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Four things FinCoach does well, and nothing else competing for your attention.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-6">
          {/* Ledger */}
          <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8 md:col-span-4">
            <Receipt aria-hidden className="size-5 text-primary" />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
              Every alert becomes a line item
            </h3>
            <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Amount, merchant, category, time. Sorted the moment the text lands, searchable when you need to
              settle an argument about where the money went.
            </p>

            <div className="mt-6 divide-y divide-border border-t border-border">
              {LEDGER.map((row) => (
                <div key={row.merchant} className="flex items-center justify-between gap-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="font-mono text-[10px] text-muted-foreground">{row.time}</span>
                    <span className="truncate text-sm">{row.merchant}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {row.category}
                    </span>
                    <span className="text-numeral w-16 text-right text-sm">-${row.amount.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Alerts */}
          <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8 md:col-span-2">
            <BellRing aria-hidden className="size-5 text-primary" />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">Warnings arrive early</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              You hear about a limit at 80%, not after the overdraft.
            </p>

            <div className="mt-6 space-y-2.5">
              {ALERTS.map((alert) => (
                <div
                  key={alert.title}
                  className={cn(
                    'rounded-xl border px-3.5 py-3',
                    alert.tone === 'warning'
                      ? 'border-warning/35 bg-warning/10'
                      : alert.tone === 'destructive'
                        ? 'border-destructive/35 bg-destructive/10'
                        : 'border-primary/30 bg-primary/10',
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        'size-1.5 rounded-full',
                        alert.tone === 'warning'
                          ? 'bg-warning'
                          : alert.tone === 'destructive'
                            ? 'bg-destructive'
                            : 'bg-primary',
                      )}
                    />
                    <p className="text-sm font-medium">{alert.title}</p>
                  </div>
                  <p className="mt-1 pl-3.5 text-xs text-muted-foreground">{alert.copy}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Manual entry */}
          <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8 md:col-span-2">
            <Wallet aria-hidden className="size-5 text-primary" />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">Cash counts too</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              No bank alert for the coffee you paid for with notes? Log it in a couple of taps.
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted px-3.5 py-3">
              <div>
                <p className="text-numeral text-sm font-medium">$12.00</p>
                <p className="text-xs text-muted-foreground">Cash · Food</p>
              </div>
              <span className="rounded-full bg-primary/12 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-[0.12em]">
                Logged
              </span>
            </div>
          </article>

          {/* Month bar */}
          <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8 md:col-span-4">
            <Gauge aria-hidden className="size-5 text-primary" />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
              The whole month in one bar
            </h3>
            <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              One glance on the dashboard tells you what is left across every envelope. No drilling into
              statements.
            </p>

            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-numeral text-2xl font-medium">${monthTotal.toFixed(2)}</p>
                <p className="text-numeral text-xs text-muted-foreground">
                  of ${MONTH_LIMIT.toLocaleString('en-US', { minimumFractionDigits: 2 })} planned
                </p>
              </div>
              <div className="mt-3 flex h-2.5 gap-1 overflow-hidden rounded-full bg-muted">
                {MONTH.map((item) => (
                  <div
                    key={item.label}
                    className={cn('h-full rounded-full', item.color)}
                    style={{ width: `${(item.spent / MONTH_LIMIT) * 100}%` }}
                  />
                ))}
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {MONTH.map((item) => (
                  <li key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span aria-hidden className={cn('size-2 rounded-full', item.color)} />
                    {item.label}
                    <span className="text-numeral text-foreground">${item.spent.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
