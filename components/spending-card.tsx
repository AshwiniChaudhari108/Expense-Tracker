'use client'

import { Plane, ShoppingBag, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SpendingCardProps {
  category: 'food' | 'shopping' | 'travel'
  title: string
  spent: number
  limit: number
}

const ICONS: Record<SpendingCardProps['category'], LucideIcon> = {
  food: UtensilsCrossed,
  shopping: ShoppingBag,
  travel: Plane,
}

export default function SpendingCard({ category, title, spent, limit }: SpendingCardProps) {
  const percentage = limit > 0 ? (spent / limit) * 100 : 0
  const width = Math.min(percentage, 100)
  const isOverBudget = spent > limit
  const isWarning = !isOverBudget && percentage >= 80
  const Icon = ICONS[category]

  return (
    <article
      className={cn(
        'rounded-2xl border bg-card p-5 transition-colors',
        isOverBudget
          ? 'border-destructive/45'
          : isWarning
            ? 'border-warning/45'
            : 'border-border',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'grid size-9 place-items-center rounded-xl border',
              isOverBudget
                ? 'border-destructive/30 bg-destructive/10 text-destructive'
                : isWarning
                  ? 'border-warning/30 bg-warning/10 text-warning'
                  : 'border-border bg-muted text-primary',
            )}
          >
            <Icon aria-hidden className="size-4" />
          </span>
          <div>
            <h3 className="text-sm font-medium">{title}</h3>
            <p className="text-numeral text-xs text-muted-foreground">
              ${spent.toFixed(2)}
              <span className="opacity-60"> of ${limit.toFixed(2)}</span>
            </p>
          </div>
        </div>
        <span className="text-numeral text-sm">{Math.round(percentage)}%</span>
      </div>

      <div
        role="progressbar"
        aria-label={`${title} budget used`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(width)}
        className="mt-5 h-2 overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-500',
            isOverBudget ? 'bg-destructive' : isWarning ? 'bg-warning' : 'bg-primary',
          )}
          style={{ width: `${width}%` }}
        />
      </div>

      <p className={cn('mt-3 text-xs', isOverBudget ? 'text-destructive' : 'text-muted-foreground')}>
        {isOverBudget
          ? `Over budget by $${(spent - limit).toFixed(2)}`
          : `$${(limit - spent).toFixed(2)} left this month`}
      </p>
    </article>
  )
}
