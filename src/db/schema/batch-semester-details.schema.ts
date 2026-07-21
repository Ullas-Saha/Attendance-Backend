import { integer, primaryKey } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { batchesTable } from './batches.schema';
import { relations } from 'drizzle-orm';
import { semestersTable } from './semesters.schema';

export const batchSemesterDetailsTable = pgTable(
  'batch_semester_details',
  {
    batch: integer()
      .notNull()
      .references(() => batchesTable.id),
    semester: integer()
      .notNull()
      .references(() => semestersTable.id),
  },
  (table) => [primaryKey({ columns: [table.batch, table.semester] })],
);

export const batchSemesterDetailRelations = relations(
  batchSemesterDetailsTable,
  ({ one }) => ({
    batch: one(batchesTable, {
      fields: [batchSemesterDetailsTable.batch],
      references: [batchesTable.name],
    }),
    semester: one(semestersTable, {
      fields: [batchSemesterDetailsTable.semester],
      references: [semestersTable.id],
    }),
  }),
);
