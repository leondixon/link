import process from 'node:process'
import { defineConfig } from 'drizzle-kit'
import 'dotenv/config'

export default defineConfig({
  out: './drizzle',
  schema: './server/db/schemas',
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.DB_HOST!,
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: 'linkup',
    ssl: false,
  },
  casing: 'snake_case',
  schemaFilter: ['public', 'clubs'],
})
