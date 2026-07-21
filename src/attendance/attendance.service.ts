import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { AttendanceRepository } from './attendance.repository';
import { GetAttendanceDTO } from './dto/get-attendance';
import { AttendanceStatus } from './types';
import { plainToInstance } from 'class-transformer';
import { CreateAttendanceDTO } from './dto/create-attendance';
import { UpdateAttendanceDTO } from './dto/update-attendance';
import { UserService } from '../user/user.service';
import { DbService } from '../db/db.service';
import { AttendanceSessionsService } from '../attendance-sessions/attendance-sessions.service';

@Injectable()
export class AttendanceService {
  constructor(
    @Inject() private readonly attendanceRepository: AttendanceRepository,
    @Inject() private readonly userService: UserService,
    @Inject() private readonly dbService: DbService,
    @Inject()
    private readonly attendanceSessionsService: AttendanceSessionsService,
  ) {}

  async getAttendanceById(attendanceId: number) {
    const data = await this.attendanceRepository.findById(attendanceId);

    return plainToInstance(GetAttendanceDTO, data);
  }

  async getAllAttendances(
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
    const data = await this.attendanceRepository.findAll(
      limit,
      offset,
      student,
      subject,
      dateFrom,
      dateTo,
      date,
      status,
      sessionId,
    );

    return plainToInstance(GetAttendanceDTO, data);
  }

  async createAttendance(attendanceData: CreateAttendanceDTO, userId: number) {
    const user = await this.userService.getUserById(userId);
    if (!user.teacher) throw new BadRequestException('User is not a teacher');
    return await this.dbService.getConnection().transaction(async (trx) => {
      const session = await this.attendanceSessionsService.createSession(
        attendanceData.subject,
        user.teacher!,
        attendanceData.isCancelled,
        trx,
      );

      return await this.attendanceRepository.create(
        attendanceData,
        user.teacher!,
        session.id,
        trx,
      );
    });
  }

  async updateAttendance(
    attendanceId: number,
    attendanceData: UpdateAttendanceDTO,
  ) {
    return await this.attendanceRepository.update(attendanceId, attendanceData);
  }

  deleteAttendance(attendanceId: number) {
    return this.attendanceRepository.delete(attendanceId);
  }
}
