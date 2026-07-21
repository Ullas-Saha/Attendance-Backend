import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { teacherSubjectsTable } from '../db/schema/teacher-subjects.schema';
import { subjectsTable } from '../db/schema/subjects.schema';
import { and, eq } from 'drizzle-orm';
import { teachersTable } from '../db/schema/teachers.schema';

@Injectable()
export class TeacherSubjectRepository {
  private db: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() private readonly dbConn: DbService) {
    this.db = dbConn.getConnection();
  }

  async findAll(teacherID: number) {
    const foundTeacher = await this.db
      .select()
      .from(teachersTable)
      .where(eq(teachersTable.id, teacherID));

    if (foundTeacher.length === 0) {
      throw new NotFoundException('Teacher not found');
    }

    const teacher = foundTeacher[0];

    const data = await this.db
      .select()
      .from(teacherSubjectsTable)
      .where(eq(teacherSubjectsTable.teacher, teacher.id))
      .leftJoin(
        subjectsTable,
        eq(subjectsTable.code, teacherSubjectsTable.code),
      );
    const subjects = data.map((row) => row.subjects);

    return { teacher, subjects };
  }

  async create(teacherId: number, subject: string) {
    await this.db
      .insert(teacherSubjectsTable)
      .values({ teacher: teacherId, code: subject })
      .returning();
    return await this.findAll(teacherId);
  }

  async createMultiple(teacherId: number, subjects: string[]) {
    await this.db
      .insert(teacherSubjectsTable)
      .values(
        subjects.map((x) => {
          return { teacher: teacherId, code: x };
        }),
      )
      .returning();
    return await this.findAll(teacherId);
  }

  async delete(teacherId: number, subject: string) {
    await this.db
      .delete(teacherSubjectsTable)
      .where(
        and(
          eq(teacherSubjectsTable.teacher, teacherId),
          eq(subjectsTable.code, subject),
        ),
      );

    return await this.findAll(teacherId);
  }
}
