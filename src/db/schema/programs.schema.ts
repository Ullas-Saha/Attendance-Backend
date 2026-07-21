import { varchar } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { semestersTable } from './semesters.schema';

export const programsTable = pgTable('programs', {
  id: integer().primaryKey().generatedByDefaultAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  totalSemesters: integer().notNull(),
});

export const programRelations = relations(programsTable, ({ many }) => ({
  semesters: many(semestersTable),
}));
