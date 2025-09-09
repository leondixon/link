import { date, integer, pgEnum, pgSchema, uniqueIndex, varchar } from 'drizzle-orm/pg-core'

export const clubsSchema = pgSchema('clubs')

export const clubRolesEnum = pgEnum('club-roles', ['member', 'owner', 'admin'])
export const clubsTable = clubsSchema.table('clubs', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }).notNull(),
})

export const userRolesEnum = pgEnum('roles', ['user', 'super_admin'])
export const usersTable = clubsSchema.table('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  firstName: varchar({ length: 255 }).notNull(),
  lastName: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  dateOfBirth: date().notNull(),
  passwordHash: varchar({ length: 255 }).notNull(),
  salt: varchar({ length: 255 }).notNull(),
  role: userRolesEnum().notNull().default('user'),
})

export const clubMembersTable = clubsSchema.table('clubs_members', {
  userId: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  clubId: integer('club_id').notNull().references(() => clubsTable.id, { onDelete: 'cascade' }),
  role: clubRolesEnum().notNull().default('member'),
}, table => [
  uniqueIndex('club_user_index').on(table.userId, table.clubId),
])
