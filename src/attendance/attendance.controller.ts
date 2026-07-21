import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Request,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import * as types from './types';
import { CreateAttendanceDTO } from './dto/create-attendance';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { AttendanceStatus } from '../enums/attendance_status';
import { AuthenticatedRequest } from '../auth/types';
import { GetAttendanceDTO } from './dto/get-attendance';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new attendance record',
    description: 'Create a new attendance record for a student in a subject.',
  })
  @ApiBearerAuth()
  createAttendance(
    @Body() attendanceData: CreateAttendanceDTO,
    @Request() req: AuthenticatedRequest,
  ): object {
    return this.attendanceService.createAttendance(
      attendanceData,
      req.user!.id,
    );
  }

  @Get()
  @ApiOperation({
    description:
      'Retrieve a list of attendance records with optional filters and pagination.',
    summary: 'Get all attendance records',
  })
  @ApiResponse({
    status: 200,
    description: 'List of attendance records retrieved successfully.',
    type: Array<GetAttendanceDTO>,
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'student', required: false, type: String })
  @ApiQuery({ name: 'subject', required: false, type: String })
  @ApiQuery({ name: 'dateFrom', required: false, type: String })
  @ApiQuery({ name: 'dateTo', required: false, type: String })
  @ApiQuery({ name: 'date', required: false, type: String })
  @ApiQuery({ name: 'status', required: false, enum: AttendanceStatus })
  @ApiQuery({ name: 'sessionId', required: false, type: String })
  getAllAttendance(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('student') student?: string,
    @Query('subject') subject?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('date') date?: string,
    @Query('status') status?: types.AttendanceStatus,
    @Query('sessionId') sessionId?: number,
  ) {
    return this.attendanceService.getAllAttendances(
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
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiOperation({
    summary: 'Get attendance record by ID',
    description: 'Retrieve a single attendance record by its unique ID.',
  })
  @ApiResponse({
    status: 200,
    description: 'Attendance record retrieved successfully.',
    type: GetAttendanceDTO,
  })
  getAttendanceById(@Param('id') id: number) {
    return this.attendanceService.getAttendanceById(id);
  }

  // @Patch(':id')
  // @ApiBearerAuth()
  // @ApiParam({ name: 'id', required: true, type: Number })
  // @ApiOperation({
  //   summary: 'Update attendance record by ID',
  //   description: 'Update an existing attendance record by its unique ID.',
  // })
  // updateAttendance(@Param('id') id: number) {
  //   return this.attendanceService.updateAttendance(id, {});
  // }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiOperation({
    summary: 'Delete attendance record by ID',
    description: 'Delete an attendance record by its unique ID.',
  })
  deleteAttendance(@Param('id') id: number) {
    return this.attendanceService.deleteAttendance(id);
  }
}
