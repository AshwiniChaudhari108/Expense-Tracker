export function Quote() {
  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <figure className="max-w-3xl">
          <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">From a member</p>
          <blockquote className="mt-6 font-display text-2xl leading-[1.25] font-medium tracking-[-0.02em] text-balance sm:text-3xl">
            &ldquo;I knew my budget was blown the second it happened, not on the 30th when the statement
            arrived. Twelve weeks in and I have not looked at a spreadsheet once.&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3">
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-full border border-border bg-card font-mono text-xs text-muted-foreground"
            >
              SJ
            </span>
            <div>
              <p className="text-sm font-medium">Sarah Johnson</p>
              <p className="text-xs text-muted-foreground">Standard plan · member since 2024</p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
