import { Injectable } from '@nestjs/common';
import { drizzle, PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import * as process from 'node:process';
import postgres from 'postgres';
import * as schema from './schema';

@Injectable()
export class DbService {
  private readonly dbConnection: PostgresJsDatabase<typeof schema>;
  constructor() {
    const client = postgres(process.env.DATABASE_URL as string);
    this.dbConnection = drizzle(client, { schema });
  }

  getConnection() {
    return this.dbConnection;
  }
}
