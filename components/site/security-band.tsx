import { Lock, Inbox, Unplug } from 'lucide-react'

const ITEMS = [
  {
    icon: Lock,
    title: 'No credentials, ever',
    copy: 'We never ask for a bank username or password, so there is nothing of yours sitting on our servers to leak.',
  },
  {
    icon: Inbox,
    title: 'Alerts, not accounts',
    copy: 'FinCoach only ever sees the transaction texts you forward or route to your number. Balances stay on your phone.',
  },
  {
    icon: Unplug,
    title: 'Unlink in one tap',
    copy: 'Remove your number and the history attached to it disappears with it. No retention maze, no phone calls.',
  },
]

export function SecurityBand() {
  return (
    <section id="security" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-primary-foreground/60 uppercase">
            Trust &amp; security
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Built around what we choose not to collect.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-primary-foreground/75">
            Most budgeting tools ask you to hand over your bank. We took the opposite route: work with the
            messages that already land on your phone, and keep the surface area small.
          </p>
        </div>

        <ul className="divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
          {ITEMS.map((item) => (
            <li key={item.title} className="flex gap-5 py-6">
              <item.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary-foreground/80" />
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-primary-foreground/75">{item.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
