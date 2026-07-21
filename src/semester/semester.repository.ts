import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { plainToInstance } from 'class-transformer';
import { and, eq, SQL } from 'drizzle-orm';
import { CreateSemesterDTO } from './dto/create-semester';
import { GetSemesterDTO } from './dto/get-semester';
import { semestersTable } from '../db/schema/semesters.schema';
import { UpdateSemesterDTO } from './dto/update-semester';

@Injectable()
export class SemesterRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateSemesterDTO): Promise<GetSemesterDTO> {
    const insertedData = await this.dbConnection
      .insert(semestersTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetSemesterDTO, insertedData[0]);
  }

  async findAll(
    limit: number,
    offset: number,
    programId?: number,
  ): Promise<GetSemesterDTO[]> {
    const whereConditions: Array<SQL | undefined> = [];

    if (programId) {
      whereConditions.push(eq(semestersTable.program, programId));
    }
    const results = await this.dbConnection
      .select()
      .from(semestersTable)
      .limit(limit)
      .offset(offset)
      .where(and(...whereConditions));

    return plainToInstance(GetSemesterDTO, results);
  }

  async findById(semesterId: number): Promise<GetSemesterDTO> {
    const programs = await this.dbConnection
      .select()
      .from(semestersTable)
      .where((row) => eq(row.id, semesterId))
      .limit(1);

    if (programs.length === 0) {
      throw new BadRequestException({
        message: `Program with id '${semesterId}' not found`,
      });
    }

    const program = programs[0];
    return plainToInstance(GetSemesterDTO, program);
  }

  async update(semesterId: number, request: Partial<UpdateSemesterDTO>) {
    const updatedData = await this.dbConnection
      .update(semestersTable)
      .set(request)
      .where(eq(semestersTable.id, semesterId))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetSemesterDTO, updatedData[0]);
  }

  async delete(semesterId: number) {
    const deletedData = await this.dbConnection
      .delete(semestersTable)
      .where(eq(semestersTable.id, semesterId))
      .returning();
    return plainToInstance(GetSemesterDTO, deletedData);
  }
}
