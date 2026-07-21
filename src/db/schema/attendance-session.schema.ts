import {
  boolean,
  timestamp,
  integer,
  pgTable,
  varchar,
} from 'drizzle-orm/pg-core';
import { teachersTable } from './teachers.schema';
import { subjectsTable } from './subjects.schema';
import { relations } from 'drizzle-orm';

export const attendanceSessionTable = pgTable('attendance_sessions', {
  id: integer().primaryKey().generatedByDefaultAsIdentity(),
  teacher: integer()
    .notNull()
    .references(() => teachersTable.id),
  subject: varchar()
    .notNull()
    .references(() => subjectsTable.code),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  is_cancelled: boolean().notNull().default(false),
});

export const attendanceSessionRelations = relations(
  attendanceSessionTable,
  ({ one }) => ({
    teacher: one(teachersTable, {
      fields: [attendanceSessionTable.teacher],
      references: [teachersTable.id],
    }),
    subject: one(subjectsTable, {
      fields: [attendanceSessionTable.subject],
      references: [subjectsTable.code],
    }),
  }),
);
