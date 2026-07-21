import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { CreateProgramDTO } from './dto/create-program';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { programsTable } from '../db/schema/programs.schema';
import { GetProgramDTO } from './dto/get-program';
import { plainToInstance } from 'class-transformer';
import { eq } from 'drizzle-orm';
import { UpdateProgramDTO } from './dto/update-program';

@Injectable()
export class ProgramRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateProgramDTO): Promise<GetProgramDTO> {
    const insertedData = await this.dbConnection
      .insert(programsTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetProgramDTO, insertedData[0]);
  }

  async findAll(limit: number, offset: number): Promise<GetProgramDTO[]> {
    const results = await this.dbConnection
      .select()
      .from(programsTable)
      .limit(limit)
      .offset(offset);

    return plainToInstance(GetProgramDTO, results);
  }

  async findById(programId: number): Promise<GetProgramDTO> {
    const programs = await this.dbConnection
      .select()
      .from(programsTable)
      .where((row) => eq(row.id, programId))
      .limit(1);

    if (programs.length === 0) {
      throw new BadRequestException({
        message: `Program with id '${programId}' not found`,
      });
    }

    const program = programs[0];
    return plainToInstance(GetProgramDTO, program);
  }

  async update(programId: number, request: Partial<UpdateProgramDTO>) {
    const updatedData = await this.dbConnection
      .update(programsTable)
      .set(request)
      .where(eq(programsTable.id, programId))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetProgramDTO, updatedData[0]);
  }

  async delete(programId: number) {
    const deletedData = await this.dbConnection
      .delete(programsTable)
      .where(eq(programsTable.id, programId))
      .returning();
    return plainToInstance(GetProgramDTO, deletedData);
  }
}
