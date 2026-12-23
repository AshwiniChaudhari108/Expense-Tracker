const STEPS = [
  {
    number: '01',
    title: 'Set the envelope',
    copy: 'Create your account, add the number your alerts arrive on, and type in a monthly salary with three limits.',
    sample: 'salary $4,200 · envelopes $1,050',
  },
  {
    number: '02',
    title: 'Forward or sync',
    copy: 'Send a bank text our way, or let FinCoach watch the alerts already landing on your phone. Each one becomes a transaction.',
    sample: 'ALERT: $42.80 at BLUE BOTTLE → Food',
  },
  {
    number: '03',
    title: 'Get nudged early',
    copy: 'At 80% of a limit you get a heads-up. Past 100% we tell you exactly how far over you are, and for how long.',
    sample: 'Food — 84% used · $39.20 left',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">How it works</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Three steps, then it mostly runs itself.
          </h2>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step) => (
            <li key={step.number} className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="text-numeral text-xs text-primary">{step.number}</span>
                <span aria-hidden className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{step.copy}</p>
              <p className="mt-5 rounded-xl border border-dashed border-border bg-card px-3.5 py-2.5 font-mono text-[11px] break-words text-muted-foreground">
                {step.sample}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
