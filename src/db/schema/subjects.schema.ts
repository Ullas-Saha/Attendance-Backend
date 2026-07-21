import { integer, varchar } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { semestersTable } from './semesters.schema';

export const subjectsTable = pgTable('subjects', {
  code: varchar({ length: 255 }).primaryKey(),
  name: varchar({ length: 255 }),
  semester: integer()
    .references(() => semestersTable.id)
    .notNull(),
});

export const subjectRelations = relations(subjectsTable, ({ one }) => ({
  semester: one(semestersTable, {
    fields: [subjectsTable.semester],
    references: [semestersTable.id],
  }),
}));
