import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { and, eq, SQL } from 'drizzle-orm';
import { CreateStudentDTO } from './dto/create-student';
import { studentsTable } from '../db/schema/students.schema';
import { batchesTable } from '../db/schema/batches.schema';
import { UpdateStudentDTO } from './dto/update-student';
import { programsTable } from '../db/schema/programs.schema';
import { subjectsTable } from '../db/schema/subjects.schema';
import { BatchSemesterDetailRepository } from '../batch-semester-detail/batch-semester-detail.repository';
import { GetStudentDTO } from './dto/get-student';

@Injectable()
export class StudentRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(
    @Inject() dbService: DbService,
    @Inject()
    private readonly batchSemesterDetailRepository: BatchSemesterDetailRepository,
  ) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateStudentDTO) {
    const insertedData = await this.dbConnection
      .insert(studentsTable)
      .values(request)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return (
      await this.dbConnection
        .select()
        .from(studentsTable)
        .leftJoin(batchesTable, eq(batchesTable.id, studentsTable.batch))
    )[0];
  }

  async findAll(
    limit: number,
    offset: number,
    program?: number,
    batch: { startYear?: number; endYear?: number } = {},
  ) {
    const whereConditions: Array<SQL> | undefined = [];

    if (batch.startYear) {
      whereConditions.push(eq(batchesTable.startYear, batch.startYear));
    }
    if (batch.endYear) {
      whereConditions.push(eq(batchesTable.endYear, batch.endYear));
    }
    if (program) {
      whereConditions.push(eq(batchesTable.program, program));
    }
    return this.dbConnection
      .select()
      .from(studentsTable)
      .leftJoin(batchesTable, eq(batchesTable.id, studentsTable.batch))
      .leftJoin(programsTable, eq(programsTable.id, batchesTable.program))
      .where(and(...whereConditions))
      .limit(limit)
      .offset(offset);
  }

  async findById(roll: string) {
    const student = await this.dbConnection
      .select()
      .from(studentsTable)
      .where((row) => eq(row.roll, roll))
      .leftJoin(batchesTable, eq(batchesTable.id, studentsTable.batch))
      .limit(1);

    if (student.length === 0) {
      throw new BadRequestException({
        message: `Student with roll number: '${roll}' not found`,
      });
    }

    return student[0];
  }

  async findBySubjectCode(code: string): Promise<GetStudentDTO[]> {
    const subject = await this.dbConnection.query.subjectsTable.findFirst({
      where: eq(subjectsTable.code, code),
      with: {
        semester: true,
      },
    });

    if (!subject) {
      throw new BadRequestException({
        message: `Subject with code '${code}' not found`,
      });
    }

    const batchSearch =
      await this.batchSemesterDetailRepository.getBatchesBySemester(
        subject.semester.id,
        subject.semester.program,
      );

    if (!batchSearch || batchSearch.length === 0) {
      throw new BadRequestException(
        "No batch found for the subject's semester",
      );
    }

    const batch = batchSearch[0];

    const results = await this.dbConnection.query.studentsTable.findMany({
      where: eq(studentsTable.batch, batch.id),
    });

    return results.map((student) => {
      return { name: student.name, roll: student.roll };
    });
  }

  async update(roll: string, request: Partial<UpdateStudentDTO>) {
    await this.dbConnection
      .update(studentsTable)
      .set(request)
      .where(eq(studentsTable.roll, roll))
      .returning();

    return await this.findById(roll);
  }

  async delete(roll: string) {
    const data = await this.findById(roll);
    this.dbConnection
      .delete(studentsTable)
      .where(eq(studentsTable.roll, data.students.roll))
      .returning();

    return data;
  }
}
