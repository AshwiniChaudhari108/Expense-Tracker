import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL)

// One pool shared by Drizzle and Better Auth so there is a single connection source.
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
})

export const db = drizzle(pool, { schema })
