import process from 'node:process'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

const dbpool = new Pool({
  connectionString: process.env.DB_URL!,
  ssl: false,
})

export const db = drizzle({ client: dbpool, casing: 'snake_case' })
