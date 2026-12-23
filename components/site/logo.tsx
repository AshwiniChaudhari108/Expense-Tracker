import { cn } from '@/lib/utils'

export function LogoMark({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-xl',
        inverted ? 'bg-primary-foreground' : 'bg-primary',
        className,
      )}
    >
      <span className="flex items-end gap-[3px]">
        <span className={cn('h-2 w-[3px] rounded-full', inverted ? 'bg-primary/50' : 'bg-primary-foreground/55')} />
        <span className={cn('h-3 w-[3px] rounded-full', inverted ? 'bg-primary/75' : 'bg-primary-foreground/80')} />
        <span className={cn('h-4 w-[3px] rounded-full', inverted ? 'bg-primary' : 'bg-primary-foreground')} />
      </span>
    </span>
  )
}

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark inverted={inverted} />
      <span className="font-display text-lg font-semibold tracking-tight">FinCoach</span>
    </span>
  )
}
