'use client'

import type React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/site/theme-toggle'
import { saveProfile } from '@/app/actions/account'
import { cn } from '@/lib/utils'

type FormState = {
  firstName: string
  lastName: string
  phone: string
  salary: string
  foodLimit: string
  shoppingLimit: string
  travelLimit: string
}

function MoneyField({
  id,
  label,
  value,
  onChange,
}: {
  id: keyof FormState
  label: string
  value: string
  onChange: (id: keyof FormState, value: string) => void
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-muted-foreground"
        >
          $
        </span>
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          step="1"
          placeholder="0"
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
          className="text-numeral h-11 rounded-xl bg-card pr-3.5 pl-8 text-[15px]"
        />
      </div>
    </div>
  )
}

export default function ProfileSetupForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormState>({
    firstName: '',
    lastName: '',
    phone: '',
    salary: '',
    foodLimit: '',
    shoppingLimit: '',
    travelLimit: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleMoneyChange = (id: keyof FormState, value: string) => {
    setFormData((previous) => ({ ...previous, [id]: value }))
  }

  const planned =
    Number.parseFloat(formData.foodLimit || '0') +
    Number.parseFloat(formData.shoppingLimit || '0') +
    Number.parseFloat(formData.travelLimit || '0')
  const salary = Number.parseFloat(formData.salary || '0')
  const remaining = salary - planned
  const isOverSalary = Boolean(formData.salary) && remaining < 0

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (step === 1) {
      const { firstName, lastName, phone } = formData
      if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
        setError('Please fill in your name and the number your alerts arrive on.')
        return
      }
      setStep(2)
      return
    }

    const limits = [formData.salary, formData.foodLimit, formData.shoppingLimit, formData.travelLimit]
    if (limits.some((value) => !Number.parseFloat(value) || Number.parseFloat(value) <= 0)) {
      setError('Enter a salary and a budget above $0 for each envelope.')
      return
    }

    if (planned > salary) {
      setError('Your envelopes add up to more than your salary. Trim one before continuing.')
      return
    }

    setLoading(true)

    try {
      const result = await saveProfile({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        salary: Number.parseFloat(formData.salary),
        foodLimit: Number.parseFloat(formData.foodLimit),
        shoppingLimit: Number.parseFloat(formData.shoppingLimit),
        travelLimit: Number.parseFloat(formData.travelLimit),
      })

      if (!result.ok) {
        setError(result.error)
        return
      }

      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('We could not save your setup. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
        <Link
          href="/"
          aria-label="Back to FinCoach home"
          className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Logo />
        </Link>
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-lg px-5 pt-4 pb-20">
        <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
          Step {step} of 2
        </p>
        <h1 className="mt-3 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-[2.15rem]">
          {step === 1 ? 'Who are we budgeting for?' : 'Set your three envelopes'}
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
          {step === 1
            ? 'We use your number only to route alerts and to send budget warnings.'
            : 'Pick a monthly limit for each category. FinCoach warns you at 80% and again past 100%.'}
        </p>

        <div className="mt-6 flex gap-1.5" aria-hidden>
          <span className={cn('h-1 flex-1 rounded-full', step >= 1 ? 'bg-primary' : 'bg-border')} />
          <span className={cn('h-1 flex-1 rounded-full', step >= 2 ? 'bg-primary' : 'bg-border')} />
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          {error && (
            <div
              role="alert"
              className="mb-6 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5"
            >
              <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
              <p className="text-sm leading-relaxed text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {step === 1 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">
                      First name
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      placeholder="Sarah"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="h-11 rounded-xl bg-background px-3.5 text-[15px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">
                      Last name
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      placeholder="Johnson"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="h-11 rounded-xl bg-background px-3.5 text-[15px]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Mobile number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    className="text-numeral h-11 rounded-xl bg-background px-3.5 text-[15px]"
                  />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Alerts and warnings arrive here. Reply STOP at any time.
                  </p>
                </div>
              </>
            ) : (
              <>
                <MoneyField
                  id="salary"
                  label="Monthly salary"
                  value={formData.salary}
                  onChange={handleMoneyChange}
                />

                <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-3">
                  <MoneyField
                    id="foodLimit"
                    label="Food"
                    value={formData.foodLimit}
                    onChange={handleMoneyChange}
                  />
                  <MoneyField
                    id="shoppingLimit"
                    label="Shopping"
                    value={formData.shoppingLimit}
                    onChange={handleMoneyChange}
                  />
                  <MoneyField
                    id="travelLimit"
                    label="Travel"
                    value={formData.travelLimit}
                    onChange={handleMoneyChange}
                  />
                </div>

                <div className="rounded-xl border border-dashed border-border bg-muted/60 p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm text-muted-foreground">Planned across envelopes</span>
                    <span className="text-numeral text-sm">${planned.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                      {isOverSalary ? 'Over salary by' : 'Left unallocated'}
                    </span>
                    <span
                      className={cn(
                        'text-numeral text-sm',
                        isOverSalary ? 'text-destructive' : 'text-primary',
                      )}
                    >
                      ${Math.abs(remaining).toFixed(2)}
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-3 pt-2">
              {step === 2 && (
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 flex-1 rounded-full bg-transparent"
                  onClick={() => {
                    setError('')
                    setStep(1)
                  }}
                >
                  Back
                </Button>
              )}
              <Button type="submit" className="h-11 flex-1 rounded-full text-[15px]" disabled={loading}>
                {loading && <Loader2 aria-hidden className="size-4 animate-spin" />}
                {loading ? 'Saving…' : step === 1 ? 'Continue' : 'Finish setup'}
                {!loading && step === 1 && <ArrowRight aria-hidden className="size-4" />}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
