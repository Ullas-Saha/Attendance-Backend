import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { plainToInstance } from 'class-transformer';
import { and, eq } from 'drizzle-orm';
import { CreateBatchDTO } from './dto/create-batch';
import { GetBatchDTO } from './dto/get-batch';
import { batchesTable } from '../db/schema/batches.schema';
import { UpdateBatchDTO } from './dto/update-batch';

@Injectable()
export class BatchRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateBatchDTO): Promise<GetBatchDTO> {
    const insertedData = await this.dbConnection
      .insert(batchesTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetBatchDTO, insertedData[0]);
  }

  async findAll(limit: number, offset: number): Promise<GetBatchDTO[]> {
    const results = await this.dbConnection
      .select()
      .from(batchesTable)
      .limit(limit)
      .offset(offset);

    return plainToInstance(GetBatchDTO, results);
  }

  async findByStartAndEndYearAndProgramId(
    startYear: number,
    endYear: number,
    programId: number,
  ): Promise<GetBatchDTO> {
    const programs = await this.dbConnection
      .select()
      .from(batchesTable)
      .where((row) =>
        and(
          eq(row.startYear, startYear),
          eq(row.endYear, endYear),
          eq(row.program, programId),
        ),
      )
      .limit(1);

    if (programs.length === 0) {
      throw new BadRequestException();
    }

    const program = programs[0];
    return plainToInstance(GetBatchDTO, program);
  }

  async findByProgramId(programId: number): Promise<GetBatchDTO[]> {
    const results = await this.dbConnection
      .select()
      .from(batchesTable)
      .where(eq(batchesTable.program, programId));

    return plainToInstance(GetBatchDTO, results);
  }

  async update(
    startYear: number,
    endYear: number,
    programId: number,
    request: Partial<UpdateBatchDTO>,
  ) {
    const updatedData = await this.dbConnection
      .update(batchesTable)
      .set(request)
      .where(
        and(
          eq(batchesTable.startYear, startYear),
          eq(batchesTable.endYear, endYear),
          eq(batchesTable.program, programId),
        ),
      )
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetBatchDTO, updatedData[0]);
  }

  async delete(startYear: number, endYear: number, programId: number) {
    const deletedData = await this.dbConnection
      .delete(batchesTable)
      .where(
        and(
          eq(batchesTable.startYear, startYear),
          eq(batchesTable.endYear, endYear),
          eq(batchesTable.program, programId),
        ),
      )
      .returning();

    return plainToInstance(GetBatchDTO, deletedData[0]);
  }
}
