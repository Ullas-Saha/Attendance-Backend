import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { and, eq, sql } from 'drizzle-orm';
import { batchSemesterDetailsTable } from '../db/schema/batch-semester-details.schema';
import { semestersTable } from '../db/schema/semesters.schema';
import { batchesTable } from '../db/schema/batches.schema';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import moment from 'moment';

@Injectable()
export class BatchSemesterDetailRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  private SEMESTER_DURATION_MONTHS = 6;
  private ACADEMIC_START_MONTH = 7;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(batch: number, semester: number) {
    const existingBatchSemester = await this.dbConnection
      .select()
      .from(batchSemesterDetailsTable)
      .where(
        and(
          eq(batchSemesterDetailsTable.batch, batch),
          eq(batchSemesterDetailsTable.semester, semester),
        ),
      );

    if (existingBatchSemester.length > 0) {
      throw new BadRequestException('Batch semester already exists');
    }

    const insertedData = await this.dbConnection
      .insert(batchSemesterDetailsTable)
      .values({
        batch: batch,
        semester: semester,
      })
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    return this.findAll(batch);
  }

  async findAll(batchId: number) {
    const batches = await this.dbConnection
      .select()
      .from(batchesTable)
      .where(eq(batchesTable.id, batchId));
    if (batches.length === 0) {
      throw new BadRequestException();
    }

    const batch = batches[0];

    const semesters = await this.dbConnection
      .select()
      .from(batchSemesterDetailsTable)
      .where(eq(batchSemesterDetailsTable.batch, batch.id))
      .leftJoin(
        semestersTable,
        eq(batchSemesterDetailsTable.semester, semestersTable.id),
      );

    return { batch, semesters };
  }

  async delete(batch: number, semester: number) {
    await this.dbConnection
      .delete(batchSemesterDetailsTable)
      .where(
        and(
          eq(batchSemesterDetailsTable.batch, batch),
          eq(batchSemesterDetailsTable.semester, semester),
        ),
      )
      .returning();
    return await this.findAll(batch);
  }

  async getBatchesBySemester(targetSemester: number, programId: number) {
    const semesterStartYear = moment().subtract(
      targetSemester * this.SEMESTER_DURATION_MONTHS,
      'months',
    );

    try {
      return await this.dbConnection
        .select()
        .from(batchesTable)
        .where(
          and(
            eq(batchesTable.startYear, semesterStartYear.year()),
            eq(batchesTable.program, programId),
          ),
        );
    } catch (error) {
      console.error('Error fetching batches by semester:', error);
      throw error;
    }
  }
}
