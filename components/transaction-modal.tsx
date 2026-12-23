'use client'

import { useEffect, useState } from 'react'
import { AlertCircle, Loader2, Plane, ShoppingBag, UtensilsCrossed, X, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type Category = 'food' | 'shopping' | 'travel'

interface TransactionModalProps {
  detectedAmount?: number | null
  onClose: () => void
  onSubmit: (category: Category, amount: number) => Promise<string | null>
}

const CATEGORIES: { id: Category; label: string; icon: LucideIcon }[] = [
  { id: 'food', label: 'Food & Dining', icon: UtensilsCrossed },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
  { id: 'travel', label: 'Travel', icon: Plane },
]

export default function TransactionModal({ detectedAmount, onClose, onSubmit }: TransactionModalProps) {
  const [amount, setAmount] = useState(detectedAmount ? String(detectedAmount) : '')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleSubmit = async () => {
    if (submitting) return
    setError('')

    if (!amount || !selectedCategory) {
      setError('Enter an amount and pick an envelope.')
      return
    }

    const parsedAmount = Number.parseFloat(amount)
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than $0.')
      return
    }

    setSubmitting(true)
    try {
      const errorMessage = await onSubmit(selectedCategory, parsedAmount)
      if (errorMessage) setError(errorMessage)
    } catch {
      setError('We could not save that transaction. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-4 backdrop-blur-sm sm:items-center"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="transaction-title" className="font-display text-xl font-semibold tracking-tight">
              {detectedAmount ? 'File this transaction' : 'Add a transaction'}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {detectedAmount ? 'Which envelope should it come out of?' : 'Cash counts too.'}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close"
            onClick={onClose}
            className="-mt-1 -mr-2 rounded-full text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </Button>
        </div>

        {detectedAmount && (
          <div className="mt-5 rounded-xl border border-primary/25 bg-primary/10 p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Detected from bank alert
            </p>
            <p className="text-numeral mt-1.5 text-2xl font-medium">${detectedAmount.toFixed(2)}</p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5"
          >
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
            <p className="text-sm leading-relaxed text-destructive">{error}</p>
          </div>
        )}

        <div className="mt-5 space-y-5">
          {!detectedAmount && (
            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Amount
              </label>
              <div className="relative">
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-muted-foreground"
                >
                  $
                </span>
                <Input
                  id="amount"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  autoFocus
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  disabled={submitting}
                  className="text-numeral h-11 rounded-xl bg-background pr-3.5 pl-8 text-[15px]"
                />
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <p id="category-label" className="text-sm font-medium">
              Envelope
            </p>
            <div role="group" aria-labelledby="category-label" className="grid grid-cols-3 gap-2.5">
              {CATEGORIES.map((category) => {
                const Icon = category.icon
                const isSelected = selectedCategory === category.id

                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={submitting}
                    onClick={() => setSelectedCategory(category.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-xl border px-2 py-4 text-center transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-60',
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-background hover:border-primary/40',
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={cn('size-4', isSelected ? 'text-primary' : 'text-muted-foreground')}
                    />
                    <span className="text-xs font-medium leading-tight">{category.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="h-11 flex-1 rounded-full bg-transparent"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button className="h-11 flex-1 rounded-full" onClick={handleSubmit} disabled={submitting}>
              {submitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
              {submitting
                ? detectedAmount
                  ? 'Filing…'
                  : 'Adding…'
                : detectedAmount
                  ? 'File it'
                  : 'Add transaction'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
