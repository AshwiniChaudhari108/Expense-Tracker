'use client'

import type React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/site/theme-toggle'
import { authClient } from '@/lib/auth-client'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AuthForm({ configured }: { configured: boolean }) {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (!configured) {
      setError('Accounts are not connected on this deployment yet.')
      return
    }

    const trimmedEmail = email.trim()

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email address so we know where to send your summary.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      if (isLogin) {
        const { error: signInError } = await authClient.signIn.email({
          email: trimmedEmail,
          password,
        })

        if (signInError) {
          setError(
            signInError.status === 429
              ? 'Too many attempts. Wait a moment and try again.'
              : 'Email or password is incorrect.',
          )
          return
        }
      } else {
        const { error: signUpError } = await authClient.signUp.email({
          name: trimmedEmail.split('@')[0].slice(0, 60) || 'FinCoach member',
          email: trimmedEmail,
          password,
        })

        if (signUpError) {
          setError('We could not create an account with those details. Try signing in instead.')
          return
        }
      }

      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('We could not reach the server. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <Link
          href="/"
          aria-label="Back to FinCoach home"
          className="w-fit rounded-lg focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:outline-none"
        >
          <Logo inverted />
        </Link>

        <div className="max-w-md">
          <h2 className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
            Know before the money moves.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-primary-foreground/75">
            FinCoach works from the alerts your bank already sends. No credentials, no card numbers, no
            connecting an account.
          </p>

          <figure className="mt-10 max-w-sm rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-primary-foreground/60 uppercase">
              FinCoach · 12:06
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Shopping is at 90%. Hold the next cart until the 1st and you finish $40 under.
            </p>
          </figure>
        </div>

        <p className="font-mono text-[11px] tracking-[0.14em] text-primary-foreground/60 uppercase">
          SMS budget coaching
        </p>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="flex h-16 items-center justify-between px-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground lg:hidden"
          >
            <Logo />
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            >
              <ArrowLeft aria-hidden className="size-3.5" />
              Back to site
            </Link>
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-5 pb-16">
          <div className="w-full max-w-sm">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.025em]">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {isLogin
                ? 'Sign in to see where your envelopes stand.'
                : 'One email, one password. You will set your envelopes next.'}
            </p>

            {!configured && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-warning/40 bg-warning/10 p-3.5"
              >
                <p className="text-sm font-medium">Accounts are not connected yet</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Connect the Neon database integration and add a BETTER_AUTH_SECRET of at least 32
                  characters to turn on sign in. Everything on this page is already wired to it.
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-6 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5"
              >
                <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
                <p className="text-sm leading-relaxed text-destructive">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={loading || !configured}
                  aria-invalid={Boolean(error)}
                  className="h-11 rounded-xl bg-card px-3.5 text-[15px]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={loading || !configured}
                  className="h-11 rounded-xl bg-card px-3.5 text-[15px]"
                />
              </div>

              <Button
                type="submit"
                className="h-11 w-full rounded-full text-[15px]"
                disabled={loading || !configured}
              >
                {loading && <Loader2 aria-hidden className="size-4 animate-spin" />}
                {loading ? 'Setting things up…' : isLogin ? 'Sign in' : 'Create account'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isLogin ? 'New to FinCoach?' : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin((value) => !value)
                  setError('')
                }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {isLogin ? 'Create an account' : 'Sign in instead'}
              </button>
            </p>

            <p className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
              Alerts are sent by SMS to the number you confirm during setup. Reply STOP to opt out at any
              time.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
