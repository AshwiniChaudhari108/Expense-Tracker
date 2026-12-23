import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'

export function ClosingCta() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="bg-ledger-dots relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center sm:px-12 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-card/40 via-card/80 to-card"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
              Your bank already texts you. <span className="text-primary">Make it useful.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-pretty text-muted-foreground">
              Set three envelopes in about two minutes, then let the alerts do the bookkeeping.
            </p>
            <Button asChild className="mt-8 h-11 rounded-full px-6 text-[15px]">
              <Link href="/auth">
                Create a free account
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <p className="mt-4 font-mono text-[11px] text-muted-foreground">
              Free to start · No bank credentials · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Budget coaching that works from the texts your bank already sends.
          </p>
        </div>

        <nav aria-label="Product">
          <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Product</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="#how-it-works" className="text-muted-foreground transition-colors hover:text-foreground">
                How it works
              </a>
            </li>
            <li>
              <a href="#features" className="text-muted-foreground transition-colors hover:text-foreground">
                Features
              </a>
            </li>
            <li>
              <a href="#security" className="text-muted-foreground transition-colors hover:text-foreground">
                Security
              </a>
            </li>
            <li>
              <a href="#pricing" className="text-muted-foreground transition-colors hover:text-foreground">
                Pricing
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Account">
          <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Account</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/auth" className="text-muted-foreground transition-colors hover:text-foreground">
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/auth" className="text-muted-foreground transition-colors hover:text-foreground">
                Create an account
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="text-muted-foreground transition-colors hover:text-foreground">
                Open dashboard
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FinCoach</p>
          <p>Made for people who would rather not think about budgeting apps.</p>
        </div>
      </div>
    </footer>
  )
}
