import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDTO } from './dto/create-teacher';
import { UpdateTeacherDTO } from './dto/update-teacher';
import { TeacherSubjectService } from '../teacher-subject/teacher-subject.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('teacher')
export class TeacherController {
  constructor(
    @Inject() private readonly teacherService: TeacherService,
    @Inject() private readonly teacherSubjectService: TeacherSubjectService,
  ) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Add teacher',
    description:
      'Add a teacher under a specific program. The user must already exist and have the role of teacher.',
  })
  async createTeacher(@Body() request: CreateTeacherDTO) {
    return await this.teacherService.createTeacher(request);
  }

  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get all teachers',
    description:
      'Retrieve a list of all teachers with support for pagination using limit and offset query parameters.',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  async getAllTeachers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ) {
    return await this.teacherService.getAllTeachers(limit, offset);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get teacher by ID',
    description: 'Retrieve the details of a specific teacher by their ID.',
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  async getTeacherById(@Param('id', ParseIntPipe) id: number) {
    return await this.teacherService.getTeacherById(id);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get teachers by program ID',
    description:
      'Retrieve a list of teachers associated with a specific program ID, with support for pagination using limit and offset query parameters.',
  })
  @Get('/program/:programId')
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiParam({ name: 'programId', required: false, type: Number })
  async getTeachersByProgram(
    @Param('programId', ParseIntPipe) programId: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ) {
    return await this.teacherService.getTeachersByProgramId(
      programId,
      limit,
      offset,
    );
  }

  @ApiBearerAuth()
  @Put(':id')
  @ApiOperation({
    summary: 'Update teacher details',
    description:
      'Update the details of an existing teacher by their ID. The request body can contain any subset of the teacher fields to be updated.',
  })
  @ApiParam({ name: 'id', required: false, type: Number })
  async updateTeacher(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateTeacherDTO,
  ) {
    return await this.teacherService.updateTeacher(id, request);
  }

  @ApiBearerAuth()
  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a teacher',
    description:
      'Delete a teacher by their ID. This operation will remove the teacher from the system and return the details of the deleted teacher.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  async deleteTeacher(@Param('id', ParseIntPipe) id: number) {
    return await this.teacherService.deleteTeacher(id);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get subjects under a teacher',
    description:
      'Retrieve a list of all subjects taught by a specific teacher, identified by their ID.',
  })
  @Get(':id/subjects')
  @ApiParam({ name: 'id', required: true, type: Number })
  async getAllSubjectsUnderTeacher(
    @Param('id', ParseIntPipe) teacherId: number,
  ) {
    return await this.teacherSubjectService.getAllSubjectsUnderTeacher(
      teacherId,
    );
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Add multiple subjects to a teacher',
    description:
      'Assign multiple subject to a teacher by providing the teacher ID and the subject codes. This operation will link the specified subjects to the teacher.',
  })
  @ApiParam({ name: 'teacherId', required: true, type: Number })
  @ApiQuery({ name: 'subjectCode', required: true, type: String })
  @Post(':teacherId/subjects')
  async addMultipleSubjects(
    @Param('teacherId', ParseIntPipe) teacherId: number,
    @Query('subjects') subjects: string[],
  ) {
    return await this.teacherSubjectService.addSubjectsToTeacher(
      teacherId,
      subjects,
    );
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Add subject to teacher',
    description:
      'Assign a subject to a teacher by providing the teacher ID and the subject code. This operation will link the specified subject to the teacher.',
  })
  @ApiParam({ name: 'teacherId', required: true, type: Number })
  @ApiParam({ name: 'subjectCode', required: true, type: String })
  @Post(':teacherId/subjects/:subjectCode')
  async createSubjects(
    @Param('teacherId', ParseIntPipe) teacherId: number,
    @Param('subjectCode') subjectCode: string,
  ) {
    return await this.teacherSubjectService.addSubjectToTeacher(
      teacherId,
      subjectCode,
    );
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Remove subject from teacher',
    description:
      'Unassign a subject from a teacher by providing the teacher ID and the subject code. This operation will remove the association between the specified subject and the teacher.',
  })
  @ApiParam({ name: 'teacherId', required: true, type: Number })
  @ApiParam({ name: 'subjectCode', required: true, type: String })
  @Delete(':teacherId/subjects/:subjectCode')
  async deleteSubject(
    @Param('teacherId', ParseIntPipe) teacherId: number,
    @Param('subjectCode') subjectCode: string,
  ) {
    return await this.teacherSubjectService.removeSubjectFromTeacher(
      teacherId,
      subjectCode,
    );
  }
}
