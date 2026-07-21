import { SQL, sql } from 'drizzle-orm';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { PgTableWithColumns } from 'drizzle-orm/pg-core';

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    totalRecords: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}
export async function paginate(
  db: PostgresJsDatabase,
  table: PgTableWithColumns<any>,
  page: number,
  pageSize: number,
  where:
    | SQL<unknown>
    | ((aliases: { total: SQL<number> }) => SQL | undefined)
    | undefined,
): Promise<PaginatedResponse<any>> {
  const offset = (page - 1) * pageSize;

  const countResult = await db
    .select({
      total: sql<number>`count(*)`,
    })
    .from(table)
    .where(where);

  const totalCount = countResult[0].total;

  const data = await db
    .select()
    .from(table)
    .where(where)
    .limit(pageSize)
    .offset(offset);

  const totalPages = Math.ceil(totalCount / pageSize);

  return {
    data: data,
    meta: {
      totalRecords: totalCount,
      totalPages: totalPages,
      currentPage: page,
      pageSize: pageSize,
    },
  };
}
