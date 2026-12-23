import { and, eq, gte, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { profile as profileTable, transactions } from '@/lib/db/schema'
import type { Category, Profile, Spending } from '@/lib/types'

export function startOfCurrentMonth(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), 1)
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const [row] = await db
    .select()
    .from(profileTable)
    .where(eq(profileTable.userId, userId))
    .limit(1)

  if (!row) return null

  return {
    firstName: row.firstName,
    lastName: row.lastName,
    phone: row.phone,
    salary: Number(row.salary),
    foodLimit: Number(row.foodLimit),
    shoppingLimit: Number(row.shoppingLimit),
    travelLimit: Number(row.travelLimit),
  }
}

export async function getMonthSpending(userId: string): Promise<Spending> {
  const rows = await db
    .select({
      category: transactions.category,
      total: sql<string>`coalesce(sum(${transactions.amount}), 0)`,
    })
    .from(transactions)
    .where(and(eq(transactions.userId, userId), gte(transactions.createdAt, startOfCurrentMonth())))
    .groupBy(transactions.category)

  const spending: Spending = { food: 0, shopping: 0, travel: 0 }

  for (const row of rows) {
    const category = row.category as Category
    if (category === 'food' || category === 'shopping' || category === 'travel') {
      spending[category] = Number(row.total)
    }
  }

  return spending
}
