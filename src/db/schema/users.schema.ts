import { boolean, index, varchar } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { teachersTable } from './teachers.schema';

export const usersTable = pgTable(
  'users',
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
    role: varchar({ length: 255 }).notNull(),
    active: boolean().default(true),
    teacher: integer(),
  },
  (table) => {
    return {
      userNameIdx: index('user_name_idx').on(table.name),
      userEmailIdx: index('user_email_idx').on(table.email),
    };
  },
);

export const userRelations = relations(usersTable, ({ one }) => ({
  teacher: one(teachersTable, {
    fields: [usersTable.teacher],
    references: [teachersTable.id],
  }),
}));
