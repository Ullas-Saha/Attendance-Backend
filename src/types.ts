import {
  PostgresJsDatabase,
  PostgresJsQueryResultHKT,
} from 'drizzle-orm/postgres-js';
import { PgTransaction } from 'drizzle-orm/pg-core';
import { ExtractTablesWithRelations } from 'drizzle-orm';

export type AppDatabase = PostgresJsDatabase<typeof import('./db/schema')>;

export type DbClient =
  | AppDatabase
  | PgTransaction<
      PostgresJsQueryResultHKT,
      typeof import('./db/schema'),
      ExtractTablesWithRelations<typeof import('./db/schema')>
    >;
