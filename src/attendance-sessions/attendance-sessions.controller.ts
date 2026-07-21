import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { AttendanceSessionsService } from './attendance-sessions.service';

@Controller('attendance-sessions')
export class AttendanceSessionsController {
  constructor(
    private readonly attendanceSessionService: AttendanceSessionsService,
  ) {}
  @Get()
  @ApiBearerAuth()
  @ApiQuery({ name: 'teacherId', required: false, type: Number })
  @ApiQuery({
    name: 'date',
    required: false,
    type: String,
    description: 'Format: YYYY-MM-DD',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    type: String,
    description: 'Format: YYYY-MM-DD',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    type: String,
    description: 'Format: YYYY-MM-DD',
  })
  @ApiQuery({ name: 'subjectCode', required: false, type: String })
  @ApiQuery({ name: 'cancelled', required: false, type: Boolean })
  getAttendanceSessions(
    @Query('teacherId') teacherId?: number,
    @Query('date') date?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('subjectCode') subjectCode?: string,
    @Query('cancelled') cancelled?: boolean,
  ) {
    return this.attendanceSessionService.getSessions(
      teacherId,
      date ? new Date(date) : undefined,
      startDate ? new Date(startDate) : undefined,
      endDate ? new Date(endDate) : undefined,
      subjectCode,
      cancelled,
    );
  }
}
