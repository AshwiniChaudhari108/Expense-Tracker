import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SmsPanel } from './sms-panel'

const PROOF = ['No bank login', 'Uses the alerts you already get', 'Free starter plan']

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="bg-ledger-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="animate-rise-in">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            SMS budget coaching
          </p>

          <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.15rem]">
            Budgets that <span className="text-primary">text&nbsp;back</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            FinCoach reads the alerts your bank already sends, files every purchase into Food, Shopping, or
            Travel, and warns you before an envelope runs dry — without ever asking for your bank login.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className="h-11 rounded-full px-6 text-[15px]">
              <Link href="/auth">
                Create a free account
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full bg-transparent px-6 text-[15px]"
            >
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {PROOF.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-3.5 text-primary" strokeWidth={2.75} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-rise-in [animation-delay:140ms]">
          <SmsPanel />
        </div>
      </div>
    </section>
  )
}
