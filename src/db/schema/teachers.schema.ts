import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { usersTable } from './users.schema';
import { programsTable } from './programs.schema';

export const teachersTable = pgTable('teachers', {
  id: integer().primaryKey().generatedByDefaultAsIdentity(),
  program: integer()
    .notNull()
    .references(() => programsTable.id),
  user: integer()
    .notNull()
    .references(() => usersTable.id),
});

export const teacherRelations = relations(teachersTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [teachersTable.user],
    references: [usersTable.id],
  }),
}));
