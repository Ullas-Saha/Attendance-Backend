import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { plainToInstance } from 'class-transformer';
import { and, eq, SQL } from 'drizzle-orm';
import { CreateAttendanceDTO } from './dto/create-attendance';
import { attendanceTable } from '../db/schema/attendance.schema';
import { AttendanceStatus } from './types';
import { between } from 'drizzle-orm/sql/expressions/conditions';
import { GetAttendanceDTO } from './dto/get-attendance';
import { UpdateAttendanceDTO } from './dto/update-attendance';
import { DbClient } from '../types';
import { studentsTable } from '../db/schema/students.schema';

@Injectable()
export class AttendanceRepository {
  private readonly dbConnection: DbClient;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(
    request: CreateAttendanceDTO,
    teacherId: number,
    sessionId: number,
    tx?: DbClient,
  ) {
    const connection = tx ?? this.dbConnection;
    const values = request.attendance.map((x) => {
      return {
        student: x.roll,
        subject: request.subject,
        date: new Date(),
        status: x.status.toLowerCase() as AttendanceStatus,
        comment: x.comment,
        teacher: teacherId,
        session: sessionId,
      };
    });

    const insertedData = await connection
      .insert(attendanceTable)
      .values(values)
      .returning();

    if (insertedData.length === 0) {
      throw new BadRequestException();
    }

    const subject = insertedData[0].subject;
    const date = insertedData[0].date.toISOString();

    return {
      subject,
      date,
      attendance: insertedData.map((x) => {
        return {
          roll: x.student,
          status: x.status,
          comment: x.comment,
        };
      }),
    } as GetAttendanceDTO;
  }

  async findAll(
    limit: number,
    offset: number,
    student?: string,
    subject?: string,
    dateFrom?: string,
    dateTo?: string,
    date?: string,
    status?: AttendanceStatus,
    sessionId?: number,
  ) {
    const whereConditions: Array<SQL | undefined> = [];

    if (student) {
      whereConditions.push(eq(attendanceTable.student, student));
    }

    if (subject) {
      whereConditions.push(eq(attendanceTable.subject, subject));
    }

    if (dateFrom && dateTo) {
      whereConditions.push(
        between(attendanceTable.date, new Date(dateFrom), new Date(dateTo)),
      );
    } else if (date) {
      const targetDate = new Date(date);
      const nextDate = new Date(date);
      nextDate.setDate(targetDate.getDate() + 1);
      whereConditions.push(between(attendanceTable.date, targetDate, nextDate));
    }

    if (status) {
      whereConditions.push(eq(attendanceTable.status, status));
    }

    if (sessionId) {
      whereConditions.push(eq(attendanceTable.session, sessionId));
    }

    const data = await this.dbConnection
      .select()
      .from(attendanceTable)
      .leftJoin(studentsTable, eq(attendanceTable.student, studentsTable.roll))
      .where(and(...whereConditions))
      .limit(limit)
      .offset(offset);

    return data.map((x) => {
      return {
        attendance: {
          status: x.attendance.status,
          comment: x.attendance.comment,
        },
        student: {
          roll: x.students!.roll,
          name: x.students!.name,
        },
      };
    });
  }

  async findById(attendanceId: number) {
    const attendance = await this.dbConnection
      .select()
      .from(attendanceTable)
      .where((row) => eq(row.id, attendanceId))
      .limit(1);

    if (attendance.length === 0) {
      throw new BadRequestException({
        message: `Attendance with id '${attendanceId}' not found`,
      });
    }

    return attendance[0];
  }

  async update(attendanceId: number, request: Partial<UpdateAttendanceDTO>) {
    const data: Partial<UpdateAttendanceDTO> = {};
    if (request.status) {
      data.status = request.status;
    }
    if (request.comment) {
      data.comment = request.comment;
    }

    if (!data.status && !data.comment) {
      throw new BadRequestException({
        message: 'No valid fields to update',
      });
    }

    const updatedData = await this.dbConnection
      .update(attendanceTable)
      .set(request)
      .where(eq(attendanceTable.id, attendanceId))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetAttendanceDTO, updatedData[0]);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  delete(programId: number) {
    throw new BadRequestException(
      'Delete operation not supported for attendance records',
    );
  }
}
