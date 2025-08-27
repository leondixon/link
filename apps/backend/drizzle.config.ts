import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './server/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.DB_HOST!,
    port: 5432,
    database: "postgres",
    user: 'postgres',
    password: "linkup",
    ssl: false
  },
  casing: 'snake_case',
  schemaFilter: ['public', 'clubs']
});
