import { pgEnum, varchar, text, timestamp, integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { studentsTable } from './students.schema';
import { subjectsTable } from './subjects.schema';
import { teachersTable } from './teachers.schema';
import { attendanceSessionTable } from './attendance-session.schema';

export const attendanceStatus = pgEnum('attendance_status', [
  'present',
  'absent',
  'late',
  'misconduct',
]);

export const attendanceTable = pgTable('attendance', {
  id: integer().generatedByDefaultAsIdentity().primaryKey(),
  session: integer()
    .notNull()
    .references(() => attendanceSessionTable.id, { onDelete: 'cascade' }),
  student: varchar({ length: 255 })
    .references(() => studentsTable.roll)
    .notNull(),
  subject: varchar({ length: 50 })
    .notNull()
    .references(() => subjectsTable.code),
  date: timestamp({
    withTimezone: true,
    mode: 'date',
  })
    .defaultNow()
    .notNull(),
  status: attendanceStatus().notNull(),
  comment: text(),
  teacher: integer()
    .notNull()
    .references(() => teachersTable.id),
});

export const attendanceRelations = relations(attendanceTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [attendanceTable.student],
    references: [studentsTable.roll],
  }),
  subject: one(subjectsTable, {
    fields: [attendanceTable.subject],
    references: [subjectsTable.code],
  }),
  teacher: one(teachersTable, {
    fields: [attendanceTable.teacher],
    references: [teachersTable.id],
  }),
  session: one(attendanceSessionTable, {
    fields: [attendanceTable.session],
    references: [attendanceSessionTable.id],
  }),
}));
