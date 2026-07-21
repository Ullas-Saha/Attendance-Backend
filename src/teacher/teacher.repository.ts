import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { eq } from 'drizzle-orm';
import { teachersTable } from '../db/schema/teachers.schema';
import { usersTable } from '../db/schema/users.schema';
import { programsTable } from '../db/schema/programs.schema';
import { CreateTeacherDTO } from './dto/create-teacher';
import { UpdateTeacherDTO } from './dto/update-teacher';

@Injectable()
export class TeacherRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateTeacherDTO) {
    const insertedData = await this.dbConnection
      .insert(teachersTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    const userUpdate = await this.dbConnection
      .update(usersTable)
      .set({ role: 'TEACHER', teacher: insertedData[0].id })
      .where(eq(usersTable.id, request.user))
      .returning();

    if (userUpdate[0].teacher !== insertedData[0].id) {
      console.error('Failed to update user role to TEACHER');
      throw new InternalServerErrorException();
    }

    const data = await this.dbConnection
      .select()
      .from(usersTable)
      .leftJoin(teachersTable, eq(teachersTable.user, usersTable.id))
      .leftJoin(programsTable, eq(teachersTable.program, programsTable.id))
      .where(eq(teachersTable.id, insertedData[0].id));

    if (data.length === 0) {
      console.error('Failed to retrieve inserted program data');
      throw new InternalServerErrorException();
    }

    return data[0];
  }

  async findAll(limit: number, offset: number) {
    const results = await this.dbConnection
      .select()
      .from(teachersTable)
      .leftJoin(usersTable, eq(teachersTable.user, usersTable.id))
      .leftJoin(programsTable, eq(teachersTable.program, programsTable.id))
      .limit(limit)
      .offset(offset);

    if (results.length === 0) return [];

    return results;
  }

  async findById(teacherId: number) {
    const results = await this.dbConnection
      .select()
      .from(teachersTable)
      .leftJoin(usersTable, eq(teachersTable.user, usersTable.id))
      .leftJoin(programsTable, eq(teachersTable.program, programsTable.id))
      .where(eq(teachersTable.id, teacherId));

    if (results.length === 0) {
      throw new BadRequestException({
        message: `Teacher with id '${teacherId}' not found`,
      });
    }

    return results[0];
  }

  async update(teacherId: number, request: Partial<UpdateTeacherDTO>) {
    const updatedData = await this.dbConnection
      .update(teachersTable)
      .set(request)
      .where(eq(teachersTable.id, teacherId))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return await this.findById(updatedData[0].id);
  }

  async delete(teacherID: number) {
    const teacher = await this.findById(teacherID);
    await this.dbConnection
      .delete(teachersTable)
      .where(eq(teachersTable.id, teacherID));
    return teacher;
  }

  async findByProgramId(programId: number, limit: number, offset: number) {
    const results = await this.dbConnection
      .select()
      .from(teachersTable)
      .leftJoin(usersTable, eq(teachersTable.user, usersTable.id))
      .leftJoin(programsTable, eq(teachersTable.program, programsTable.id))
      .where(eq(teachersTable.program, programId))
      .limit(limit)
      .offset(offset);

    if (results.length === 0) return [];

    return results;
  }
}
