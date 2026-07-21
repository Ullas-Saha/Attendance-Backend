import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DbService } from '../db/db.service';
import { and, eq, SQL } from 'drizzle-orm';
import { between } from 'drizzle-orm/sql/expressions/conditions';
import { attendanceSessionTable } from '../db/schema/attendance-session.schema';
import { DbClient } from '../types';

@Injectable()
export class AttendanceSessionsRepository {
  private readonly dbConnection: DbClient;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async createSession(
    subjectCode: string,
    teacherId: number,
    isCancelled: boolean,
    tx?: DbClient,
  ) {
    const connection = tx ?? this.dbConnection;
    const result = await connection
      .insert(attendanceSessionTable)
      .values({
        subject: subjectCode,
        teacher: teacherId,
        is_cancelled: isCancelled,
      })
      .returning();

    if (result.length === 0 || result.length > 1) {
      throw new InternalServerErrorException(
        'more than a single session was created',
      );
    }

    return result[0];
  }

  async deleteSession(sessionId: number) {
    return this.dbConnection
      .delete(attendanceSessionTable)
      .where(eq(attendanceSessionTable.id, sessionId))
      .returning();
  }

  async getSessions(
    teacherId?: number,
    date?: Date,
    startDate?: Date,
    endDate?: Date,
    subjectCode?: string,
    cancelled?: boolean,
  ) {
    const whereConditions: Array<SQL> = [];

    if (teacherId !== undefined) {
      whereConditions.push(eq(attendanceSessionTable.teacher, teacherId));
    }

    if (date !== undefined && startDate !== undefined) {
      throw new BadRequestException('Cannot specify both date and date range');
    }

    if (startDate !== undefined) {
      whereConditions.push(
        between(
          attendanceSessionTable.createdAt,
          startDate,
          endDate ? endDate : new Date(),
        ),
      );
    }

    if (date !== undefined) {
      whereConditions.push(eq(attendanceSessionTable.createdAt, date));
    }

    if (subjectCode !== undefined) {
      whereConditions.push(eq(attendanceSessionTable.subject, subjectCode));
    }

    if (cancelled !== undefined) {
      whereConditions.push(eq(attendanceSessionTable.is_cancelled, cancelled));
    }

    return this.dbConnection
      .select()
      .from(attendanceSessionTable)
      .where(and(...whereConditions));
  }
}
