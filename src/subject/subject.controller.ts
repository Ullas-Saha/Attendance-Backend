import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SubjectService } from './subject.service';
import { CreateSubjectDTO } from './dto/create-subject';
import { GetSubjectDTO } from './dto/get-subject';
import { UpdateSubjectDTO } from './dto/update-subject';
import { GetStudentDTO } from '../student/dto/get-student';
import { StudentService } from '../student/student.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('subject')
export class SubjectController {
  constructor(
    @Inject() private readonly subjectService: SubjectService,
    @Inject() private readonly studentService: StudentService,
  ) {}

  @Get()
  @ApiBearerAuth()
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'semesterId', required: false, type: Number })
  @ApiQuery({ name: 'name', required: false, type: String })
  @ApiQuery({ name: 'code', required: false, type: String })
  @ApiOperation({
    summary:
      'Get all subjects with pagination and optional filtering by semester, name, or code',
    description:
      'Retrieve a list of all subjects with support for pagination and optional filtering by semester ID, name, or code.',
  })
  async getSubjects(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('semesterId', new ParseIntPipe({ optional: true }))
    semesterId?: number,
    @Query('name') name?: string,
    @Query('code') code?: string,
  ) {
    return await this.subjectService.getAllSubjects(
      limit,
      offset,
      semesterId,
      name,
      code,
    );
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new subject',
    description: 'Create a new subject with the provided details.',
  })
  async createSubject(
    @Body() request: CreateSubjectDTO,
  ): Promise<GetSubjectDTO> {
    return await this.subjectService.createSubject(request);
  }

  @Get(':code')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get subject by code',
    description: 'Retrieve a single subject by its unique code.',
  })
  @ApiParam({ name: 'code', required: true, type: String })
  async getSubjectByCode(@Param('code') code: string): Promise<GetSubjectDTO> {
    return await this.subjectService.getSubjectByCode(code);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get students enrolled in a subject',
    description:
      'Retrieve a list of students enrolled in the specified subject.',
  })
  @ApiParam({ name: 'code', required: true, type: String })
  @Get(':code/students')
  async getStudent(@Param('code') code: string): Promise<GetStudentDTO[]> {
    return await this.studentService.getStudentsBySubject(code);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update subject by code',
    description:
      'Update the details of an existing subject by its unique code.',
  })
  @ApiParam({ name: 'code', required: true, type: String })
  @Patch(':code')
  async updateSubject(
    @Param('code') code: string,
    @Body() request: UpdateSubjectDTO,
  ): Promise<GetSubjectDTO> {
    return await this.subjectService.updateSubject(code, request);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete subject by code',
    description: 'Delete a subject by its unique code.',
  })
  @ApiParam({ name: 'code', required: true, type: String })
  @Delete(':code')
  async deleteSubject(@Param('code') code: string): Promise<GetSubjectDTO> {
    return await this.subjectService.deleteSubject(code);
  }
}
