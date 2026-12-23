'use client'

import { useCallback, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LogOut, Plus, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/site/theme-toggle'
import SpendingCard from '@/components/spending-card'
import TransactionModal from '@/components/transaction-modal'
import NotificationCenter, { type BudgetAlert } from '@/components/notification-center'
import { addTransaction } from '@/app/actions/account'
import { authClient } from '@/lib/auth-client'
import { CATEGORY_LABEL, type Category, type Profile, type Spending } from '@/lib/types'
import { cn } from '@/lib/utils'

interface DashboardViewProps {
  profile: Profile
  email: string
  initialSpending: Spending
}

const formatMoney = (value: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function buildAlerts(profile: Profile, spending: Spending): BudgetAlert[] {
  const limits: Record<Category, number> = {
    food: profile.foodLimit,
    shopping: profile.shoppingLimit,
    travel: profile.travelLimit,
  }

  const now = Date.now()
  const alerts: BudgetAlert[] = []

  for (const category of Object.keys(CATEGORY_LABEL) as Category[]) {
    const limit = limits[category]
    const spent = spending[category]
    if (limit <= 0) continue

    const percentage = (spent / limit) * 100
    if (percentage >= 100) {
      alerts.push({
        id: now + alerts.length,
        type: 'error',
        title: 'Budget limit exceeded',
        message: `${CATEGORY_LABEL[category]} is over by $${(spent - limit).toFixed(2)}.`,
        timestamp: new Date(),
      })
    } else if (percentage >= 80) {
      alerts.push({
        id: now + alerts.length,
        type: 'warning',
        title: 'Approaching limit',
        message: `${CATEGORY_LABEL[category]} is at ${Math.round(percentage)}% — $${(limit - spent).toFixed(2)} left.`,
        timestamp: new Date(),
      })
    }
  }

  return alerts
}

export default function DashboardView({ profile, email, initialSpending }: DashboardViewProps) {
  const router = useRouter()
  const [spending, setSpending] = useState<Spending>(initialSpending)
  const [showTransactionModal, setShowTransactionModal] = useState(false)
  const [pendingAmount, setPendingAmount] = useState<number | null>(null)
  const [alerts, setAlerts] = useState<BudgetAlert[]>(() => buildAlerts(profile, initialSpending))
  const [signingOut, setSigningOut] = useState(false)

  const closeModal = useCallback(() => {
    setShowTransactionModal(false)
    setPendingAmount(null)
  }, [])

  const handleLogout = async () => {
    setSigningOut(true)
    try {
      await authClient.signOut()
    } catch (error) {
      console.error('[auth] Sign out failed', error)
    }
    router.push('/')
    router.refresh()
  }

  const handleAddTransaction = useCallback(async (category: Category, amount: number) => {
    const result = await addTransaction({ category, amount })

    if (!result.ok) return result.error

    setSpending(result.spending)

    const { alert } = result
    if (alert) {
      setAlerts((current) => [
        {
          id: Date.now(),
          type: alert.type,
          title: alert.title,
          message: alert.message,
          timestamp: new Date(),
        },
        ...current,
      ])
    }

    setShowTransactionModal(false)
    setPendingAmount(null)
    return null
  }, [])

  const simulateSms = () => {
    const amount = Math.floor(Math.random() * 100) + 10
    setPendingAmount(amount)
    setShowTransactionModal(true)
  }

  const totalSpent = spending.food + spending.shopping + spending.travel
  const totalLimit = profile.foodLimit + profile.shoppingLimit + profile.travelLimit
  const remaining = Math.max(0, totalLimit - totalSpent)
  const spentPercentage = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0
  const isOverTotal = totalSpent > totalLimit

  const today = new Date()
  const daysLeft = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() - today.getDate()
  const monthLabel = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Link
            href="/"
            aria-label="Back to FinCoach home"
            className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Logo />
          </Link>

          <div className="flex items-center gap-1">
            <NotificationCenter alerts={alerts} />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              disabled={signingOut}
              className="gap-2 rounded-full text-muted-foreground hover:text-foreground"
            >
              <LogOut aria-hidden className="size-4" />
              <span className="hidden sm:inline">Sign out</span>
              <span className="sr-only sm:hidden">Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">{monthLabel}</p>
            <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.025em]">
              Hello, {profile.firstName}.
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Signed in as {email}</p>
          </div>
          <Button
            className="h-10 rounded-full"
            onClick={() => {
              setPendingAmount(null)
              setShowTransactionModal(true)
            }}
          >
            <Plus aria-hidden className="size-4" />
            Add transaction
          </Button>
        </div>

        {/* Month summary */}
        <section className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Remaining this month
              </p>
              <p
                className={cn(
                  'text-numeral mt-3 text-5xl font-medium tracking-tight sm:text-6xl',
                  isOverTotal ? 'text-destructive' : 'text-foreground',
                )}
              >
                ${formatMoney(remaining)}
              </p>
              <p className="mt-2.5 text-sm text-muted-foreground">
                of ${formatMoney(totalLimit)} budgeted ·{' '}
                {daysLeft === 0 ? 'resets today' : `${daysLeft} days left`}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  Spent
                </dt>
                <dd className="text-numeral mt-1.5 text-lg">${formatMoney(totalSpent)}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  Planned
                </dt>
                <dd className="text-numeral mt-1.5 text-lg">${formatMoney(totalLimit)}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  Salary
                </dt>
                <dd className="text-numeral mt-1.5 text-lg">${formatMoney(profile.salary)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7">
            <div
              role="progressbar"
              aria-label="Share of the monthly budget spent"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(Math.min(spentPercentage, 100))}
              className="h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className={cn(
                  'h-full rounded-full transition-[width] duration-500',
                  spentPercentage >= 100
                    ? 'bg-destructive'
                    : spentPercentage >= 80
                      ? 'bg-warning'
                      : 'bg-primary',
                )}
                style={{ width: `${Math.min(spentPercentage, 100)}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-muted-foreground">
              {Math.round(spentPercentage)}% of the month used
            </p>
          </div>
        </section>

        {/* Envelopes */}
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold tracking-tight">Envelopes</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <SpendingCard
              category="food"
              title="Food & Dining"
              spent={spending.food}
              limit={profile.foodLimit}
            />
            <SpendingCard
              category="shopping"
              title="Shopping"
              spent={spending.shopping}
              limit={profile.shoppingLimit}
            />
            <SpendingCard
              category="travel"
              title="Travel"
              spent={spending.travel}
              limit={profile.travelLimit}
            />
          </div>
        </section>

        {/* SMS tracking */}
        <section className="mt-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-muted text-primary">
                <Smartphone aria-hidden className="size-4" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  Forward a bank text
                </h2>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  Send any transaction alert to your FinCoach number. We read the amount and ask which
                  envelope it belongs to — usually in one tap.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/60 px-4 py-3">
              <span className="text-sm text-muted-foreground">Forward SMS to</span>
              <span className="text-numeral text-sm font-medium">+1 (555) 346-2622</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-dashed border-border bg-muted/50 p-6 sm:p-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                Try it
              </p>
              <h2 className="mt-3 font-display text-lg font-semibold tracking-tight">
                Drop in a sample alert
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A random amount arrives from a pretend bank, then you file it — the same flow a real
                forwarded text follows.
              </p>
            </div>
            <Button
              variant="outline"
              className="h-10 w-full rounded-full bg-background"
              onClick={simulateSms}
            >
              <Smartphone aria-hidden className="size-4" />
              Simulate an SMS alert
            </Button>
          </div>
        </section>
      </main>

      {showTransactionModal && (
        <TransactionModal
          detectedAmount={pendingAmount}
          onClose={closeModal}
          onSubmit={handleAddTransaction}
        />
      )}
    </div>
  )
}
