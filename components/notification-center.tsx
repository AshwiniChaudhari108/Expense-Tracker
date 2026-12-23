'use client'

import { useEffect, useRef, useState } from 'react'
import { Bell, CircleAlert, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface BudgetAlert {
  id: number
  type: 'error' | 'warning'
  title: string
  message: string
  timestamp: Date
}

export default function NotificationCenter({ alerts }: { alerts: BudgetAlert[] }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="ghost"
        size="icon"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={alerts.length > 0 ? `Budget alerts, ${alerts.length} new` : 'Budget alerts'}
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-full text-muted-foreground hover:text-foreground"
      >
        <Bell className="size-4" />
        {alerts.length > 0 && (
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground"
          >
            {alerts.length}
          </span>
        )}
      </Button>

      {open && (
        <div
          role="dialog"
          aria-label="Budget alerts"
          className="fixed inset-x-4 top-[4.25rem] z-50 overflow-hidden rounded-2xl border border-border bg-popover shadow-xl sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:mt-2 sm:w-80"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-display text-sm font-semibold tracking-tight">Budget alerts</h2>
            <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              {alerts.length === 0 ? 'All clear' : `${alerts.length} new`}
            </span>
          </div>

          {alerts.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Nothing to report. Your envelopes are breathing easy.
              </p>
            </div>
          ) : (
            <ul className="max-h-80 divide-y divide-border overflow-y-auto">
              {alerts.map((alert) => (
                <li key={alert.id} className="flex gap-3 px-4 py-3.5">
                  {alert.type === 'error' ? (
                    <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
                  ) : (
                    <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{alert.message}</p>
                    <p className="mt-2 font-mono text-[10px] text-muted-foreground">
                      {new Date(alert.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
