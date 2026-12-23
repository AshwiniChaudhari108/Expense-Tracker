import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const PLANS = [
  {
    name: 'Basic',
    price: 'Free',
    cadence: 'forever',
    summary: 'For getting the three envelopes under control.',
    features: ['Up to 3 envelopes', '80% and 100% alerts', 'Monthly summary'],
    featured: false,
  },
  {
    name: 'Standard',
    price: '$4.99',
    cadence: 'per month',
    summary: 'For people who want the whole picture, sorted.',
    features: [
      'Unlimited envelopes',
      'Real-time alerts',
      'Category history & trends',
      'Priority support',
    ],
    featured: true,
  },
  {
    name: 'Premium',
    price: '$9.99',
    cadence: 'per month',
    summary: 'For households sharing one set of rules.',
    features: [
      'Everything in Standard',
      'Custom alert rules',
      'Weekly coaching recap',
      'Family sharing, up to 5 numbers',
    ],
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">Pricing</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Start free. Upgrade when the envelopes fill up.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative flex flex-col rounded-2xl border p-7',
                plan.featured
                  ? 'border-primary bg-card shadow-[0_28px_70px_-42px_rgb(0_0_0/0.5)]'
                  : 'border-border bg-card/60',
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-primary-foreground uppercase">
                  Most popular
                </span>
              )}

              <h3 className="font-display text-lg font-semibold tracking-tight">{plan.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{plan.summary}</p>

              <p className="mt-7 flex items-baseline gap-2">
                <span className="text-numeral text-4xl font-medium tracking-tight">{plan.price}</span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  {plan.cadence}
                </span>
              </p>

              <ul className="mt-7 flex-1 space-y-3 border-t border-border pt-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm leading-relaxed">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={plan.featured ? 'default' : 'outline'}
                className={cn('mt-8 h-10 rounded-full', !plan.featured && 'bg-transparent')}
              >
                <Link href="/auth">{plan.featured ? 'Start with Standard' : `Choose ${plan.name}`}</Link>
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] text-muted-foreground">
          Prices in USD. Cancel from the dashboard at any time.
        </p>
      </div>
    </section>
  )
}
