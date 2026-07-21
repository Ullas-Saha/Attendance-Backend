import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { plainToInstance } from 'class-transformer';
import { and, eq, like, SQL } from 'drizzle-orm';
import { CreateSubjectDTO } from './dto/create-subject';
import { GetSubjectDTO } from './dto/get-subject';
import { subjectsTable } from '../db/schema/subjects.schema';
import { UpdateSubjectDTO } from './dto/update-subject';

@Injectable()
export class SubjectRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateSubjectDTO): Promise<GetSubjectDTO> {
    const insertedData = await this.dbConnection
      .insert(subjectsTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetSubjectDTO, insertedData[0]);
  }

  async findAll(
    limit: number,
    offset: number,
    semesterId?: number,
    name?: string,
    code?: string,
  ): Promise<GetSubjectDTO[]> {
    const whereConditions: Array<SQL | undefined> = [];

    if (semesterId !== undefined) {
      whereConditions.push(eq(subjectsTable.semester, semesterId));
    }

    if (name !== undefined) {
      whereConditions.push(like(subjectsTable.name, `${name}%`));
    }

    if (code !== undefined) {
      whereConditions.push(eq(subjectsTable.code, code));
    }

    const results = await this.dbConnection
      .select()
      .from(subjectsTable)
      .where(and(...whereConditions))
      .limit(limit)
      .offset(offset);

    return plainToInstance(GetSubjectDTO, results);
  }

  async findByCode(subjectCode: string): Promise<GetSubjectDTO> {
    const programs = await this.dbConnection
      .select()
      .from(subjectsTable)
      .where((row) => eq(row.code, subjectCode))
      .limit(1);

    if (programs.length === 0) {
      throw new BadRequestException({
        message: `Program with id '${subjectCode}' not found`,
      });
    }

    const subject = programs[0];
    return plainToInstance(GetSubjectDTO, subject);
  }

  async update(subjectCode: string, request: Partial<UpdateSubjectDTO>) {
    const updatedData = await this.dbConnection
      .update(subjectsTable)
      .set(request)
      .where(eq(subjectsTable.code, subjectCode))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetSubjectDTO, updatedData[0]);
  }

  async delete(subjectCode: string) {
    const deletedData = await this.dbConnection
      .delete(subjectsTable)
      .where(eq(subjectsTable.code, subjectCode))
      .returning();
    return plainToInstance(GetSubjectDTO, deletedData[0]);
  }
}
