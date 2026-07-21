import { primaryKey, varchar } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { subjectsTable } from './subjects.schema';
import { teachersTable } from './teachers.schema';

export const teacherSubjectsTable = pgTable(
  'teacher_subjects',
  {
    code: varchar({ length: 255 })
      .notNull()
      .references(() => subjectsTable.code),
    teacher: integer().references(() => teachersTable.id),
  },
  (table) => [primaryKey({ columns: [table.code, table.teacher] })],
);

export const teacherSubjectRelations = relations(
  teacherSubjectsTable,
  ({ one }) => ({
    code: one(subjectsTable, {
      fields: [teacherSubjectsTable.code],
      references: [subjectsTable.code],
    }),
    teacher: one(teachersTable, {
      fields: [teacherSubjectsTable.teacher],
      references: [teachersTable.id],
    }),
  }),
);
