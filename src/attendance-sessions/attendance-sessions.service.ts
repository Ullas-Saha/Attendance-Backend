import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { attendanceSessionTable } from '../db/schema/attendance-session.schema';
import { and, eq, SQL } from 'drizzle-orm';
import { between } from 'drizzle-orm/sql/expressions/conditions';
import { AttendanceSessionsRepository } from './attendance-sessions.repository';
import { DbClient } from '../types';
import moment from 'moment';
import { AttendanceService } from '../attendance/attendance.service';

@Injectable()
export class AttendanceSessionsService {
  private readonly dbConnection: DbClient;

  constructor(
    @Inject() dbService: DbService,
    @Inject()
    private readonly attendanceSessionRepository: AttendanceSessionsRepository,
  ) {
    this.dbConnection = dbService.getConnection();
  }

  async createSession(
    subjectCode: string,
    teacherId: number,
    is_cancelled?: boolean,
    tx?: DbClient,
  ) {
    const connection = tx ?? this.dbConnection;
    return this.attendanceSessionRepository.createSession(
      subjectCode,
      teacherId,
      is_cancelled ?? false,
      connection,
    );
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
          moment(startDate).set({ hours: 0, minutes: 0, seconds: 0 }).toDate(),
          moment(startDate)
            .set({ hours: 23, minutes: 59, seconds: 59 })
            .toDate(),
        ),
      );
    }

    if (date !== undefined) {
      const fromDate = moment(date)
        .set({ hours: 0, minutes: 0, seconds: 0 })
        .toDate();
      const toDate = moment(date)
        .set({ hours: 23, minutes: 59, seconds: 59 })
        .toDate();
      whereConditions.push(
        between(attendanceSessionTable.createdAt, fromDate, toDate),
      );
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

  async getSessionById(sessionId: number) {
    const result = await this.dbConnection
      .select()
      .from(attendanceSessionTable)
      .where(eq(attendanceSessionTable.id, sessionId));

    if (result.length === 0) {
      throw new BadRequestException('Session not found');
    }

    return result[0];
  }
}
