import { Inject, Injectable } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { DbService } from '../db/db.service';

@Injectable()
export class AdminService {
  private readonly dbConnection: PostgresJsDatabase<
    typeof import('../db/schema')
  >;
  constructor(@Inject() private readonly dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }
}
