'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { profile as profileTable, transactions } from '@/lib/db/schema'
import { getMonthSpending, getProfile } from '@/lib/data'
import { CATEGORY_LABEL, type Category, type Spending } from '@/lib/types'

const money = z
  .number()
  .finite()
  .gt(0)
  .max(1_000_000_000)
  .transform((value) => Math.round(value * 100) / 100)
  .refine((value) => value > 0)

const profileSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Enter your first name.').max(60),
    lastName: z.string().trim().min(1, 'Enter your last name.').max(60),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+()\-.\s]{7,24}$/, 'Enter a valid mobile number.'),
    salary: money,
    foodLimit: money,
    shoppingLimit: money,
    travelLimit: money,
  })
  .refine(
    (data) =>
      Math.round(data.foodLimit * 100) + Math.round(data.shoppingLimit * 100) + Math.round(data.travelLimit * 100) <=
      Math.round(data.salary * 100),
    {
      message: 'Your envelopes add up to more than your salary. Trim one before continuing.',
      path: ['foodLimit'],
    },
  )

const transactionSchema = z.object({
  category: z.enum(['food', 'shopping', 'travel']),
  amount: money,
})

export type ProfileInput = z.input<typeof profileSchema>

export type SaveProfileResult = { ok: true } | { ok: false; error: string }

export type AddTransactionResult =
  | {
      ok: true
      spending: Spending
      alert: { type: 'warning' | 'error'; title: string; message: string } | null
    }
  | { ok: false; error: string }

async function requireUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user?.id ?? null
}

const SESSION_EXPIRED = 'Your session has expired. Sign in again to continue.'

export async function saveProfile(input: ProfileInput): Promise<SaveProfileResult> {
  const userId = await requireUserId()
  if (!userId) return { ok: false, error: SESSION_EXPIRED }

  const parsed = profileSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check the details above and try again.' }
  }

  const data = parsed.data
  const values = {
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    salary: data.salary.toFixed(2),
    foodLimit: data.foodLimit.toFixed(2),
    shoppingLimit: data.shoppingLimit.toFixed(2),
    travelLimit: data.travelLimit.toFixed(2),
  }

  const now = new Date()

  await db
    .insert(profileTable)
    .values({ userId, ...values, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({
      target: profileTable.userId,
      set: { ...values, updatedAt: now },
    })

  revalidatePath('/dashboard')
  return { ok: true }
}

export async function addTransaction(input: {
  category: Category
  amount: number
}): Promise<AddTransactionResult> {
  const userId = await requireUserId()
  if (!userId) return { ok: false, error: SESSION_EXPIRED }

  const parsed = transactionSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Enter an amount greater than $0.' }
  }

  const { category, amount } = parsed.data

  await db.insert(transactions).values({
    userId,
    category,
    amount: amount.toFixed(2),
  })

  const [spending, profile] = await Promise.all([getMonthSpending(userId), getProfile(userId)])

  let alert: { type: 'warning' | 'error'; title: string; message: string } | null = null

  if (profile) {
    const limits: Record<Category, number> = {
      food: profile.foodLimit,
      shopping: profile.shoppingLimit,
      travel: profile.travelLimit,
    }
    const limit = limits[category]
    const spent = spending[category]

    if (limit > 0) {
      const percentage = (spent / limit) * 100
      if (percentage >= 100) {
        alert = {
          type: 'error',
          title: 'Budget limit exceeded',
          message: `${CATEGORY_LABEL[category]} is over by $${(spent - limit).toFixed(2)}.`,
        }
      } else if (percentage >= 80) {
        alert = {
          type: 'warning',
          title: 'Approaching limit',
          message: `${CATEGORY_LABEL[category]} is at ${Math.round(percentage)}% — $${(limit - spent).toFixed(2)} left.`,
        }
      }
    }
  }

  revalidatePath('/dashboard')
  return { ok: true, spending, alert }
}
