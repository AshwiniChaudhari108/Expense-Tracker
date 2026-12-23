import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth, isAuthConfigured } from '@/lib/auth'

export async function getSession() {
  if (!isAuthConfigured) return null

  try {
    return await auth.api.getSession({ headers: await headers() })
  } catch (error) {
    console.error('[auth] Session lookup failed', error)
    return null
  }
}

export async function requireSession() {
  const session = await getSession()
  if (!session?.user) redirect('/auth')
  return session
}
