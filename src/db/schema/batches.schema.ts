import { relations } from 'drizzle-orm';
import { varchar, pgTable, integer, unique } from 'drizzle-orm/pg-core';
import { studentsTable } from './students.schema';
import { programsTable } from './programs.schema';

export const batchesTable = pgTable(
  'batches',
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    name: varchar({ length: 255 }),
    program: integer()
      .references(() => programsTable.id)
      .notNull(),
    startYear: integer().notNull(),
    endYear: integer().notNull(),
  },
  (table) => ({
    uniqueBatch: unique().on(table.startYear, table.endYear, table.program),
  }),
);

export const batchRelations = relations(batchesTable, ({ one, many }) => ({
  program: one(programsTable, {
    fields: [batchesTable.program],
    references: [programsTable.id],
  }),
  students: many(studentsTable),
}));
