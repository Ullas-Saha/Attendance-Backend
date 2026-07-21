import { unique, varchar } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { programsTable } from './programs.schema';

export const semestersTable = pgTable(
  'semesters',
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    semNo: integer().notNull(),
    program: integer()
      .references(() => programsTable.id)
      .notNull(),
  },
  (table) => ({
    uniqueProgSemNo: unique().on(table.semNo, table.program),
  }),
);

export const semestersRelations = relations(semestersTable, ({ one }) => ({
  program: one(programsTable, {
    fields: [semestersTable.program],
    references: [programsTable.id],
  }),
}));
