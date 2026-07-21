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
import { StudentService } from './student.service';
import { GetStudentDTO } from './dto/get-student';
import { CreateStudentDTO } from './dto/create-student';
import { UpdateStudentDTO } from './dto/update-student';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('student')
export class StudentController {
  constructor(@Inject() private readonly studentService: StudentService) {}

  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get student details',
    description: 'Get student details',
  })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'endYear', required: false, type: Number })
  @ApiQuery({ name: 'startYear', required: false, type: Number })
  @ApiQuery({ name: 'program', required: false, type: Number })
  async getStudents(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('startYear', new ParseIntPipe({ optional: true }))
    startYear?: number,
    @Query('endYear', new ParseIntPipe({ optional: true })) endYear?: number,
    @Query('program', new ParseIntPipe({ optional: true })) programId?: number,
  ): Promise<GetStudentDTO[]> {
    return await this.studentService.getAllStudents(
      limit,
      offset,
      startYear,
      endYear,
      programId,
    );
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Add student',
    description: 'Add student',
  })
  async createStudent(@Body() request: CreateStudentDTO) {
    return await this.studentService.createStudent(request);
  }

  @Get(':roll')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get student',
    description: 'Get student by roll',
  })
  @ApiParam({ name: 'roll', required: false, type: String })
  async getStudentById(@Param('roll') roll: string) {
    return await this.studentService.getStudentById(roll);
  }

  @ApiOperation({
    summary: 'Update student',
    description: 'Update student by roll',
  })
  @ApiBearerAuth()
  @Patch(':roll')
  @ApiParam({ name: 'roll', required: false, type: String })
  async updateStudent(
    @Param('roll') roll: string,
    @Body() request: Partial<UpdateStudentDTO>,
  ) {
    return await this.studentService.updateStudent(roll, request);
  }

  @Delete(':roll')
  @ApiOperation({
    summary: 'Delete student',
    description: 'Delete student by roll',
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'roll', required: false, type: String })
  async deleteStudent(@Param('roll') roll: string) {
    return await this.studentService.deleteStudent(roll);
  }
}
