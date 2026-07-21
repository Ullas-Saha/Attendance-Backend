import { integer, varchar } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { batchesTable } from './batches.schema';
import { relations } from 'drizzle-orm';

export const studentsTable = pgTable('students', {
  name: varchar({ length: 255 }).notNull(),
  batch: integer()
    .notNull()
    .references(() => batchesTable.id),
  roll: varchar({ length: 20 }).primaryKey(),
});

export const studentRelations = relations(studentsTable, ({ one }) => ({
  batch: one(batchesTable, {
    fields: [studentsTable.batch],
    references: [batchesTable.name],
  }),
}));
