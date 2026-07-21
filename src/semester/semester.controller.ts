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
import { SemesterService } from './semester.service';
import { CreateSemesterDTO } from './dto/create-semester';
import { GetSemesterDTO } from './dto/get-semester';
import { UpdateSemesterDTO } from './dto/update-semester';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('semester')
export class SemesterController {
  constructor(@Inject() private readonly semesterService: SemesterService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new semester',
    description: 'Create a new semester with the provided details.',
  })
  async createSemester(
    @Body() request: CreateSemesterDTO,
  ): Promise<GetSemesterDTO> {
    return await this.semesterService.createSemester(request);
  }

  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get all semesters with pagination and optional program filtering',
    description:
      'Retrieve a list of all semesters with support for pagination and optional filtering by program ID.',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'program', required: false, type: Number })
  async getAllSemesters(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('program') programId?: number,
  ): Promise<GetSemesterDTO[]> {
    return await this.semesterService.getAllSemesters(limit, offset, programId);
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get semester by ID',
    description: 'Retrieve a single semester by its unique ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  async getProgramById(@Param('id', ParseIntPipe) id: number) {
    return await this.semesterService.getSemesterById(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update semester by ID',
    description: 'Update the details of an existing semester by its unique ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  async updateProgram(
    @Param('id', ParseIntPipe) id: number,
    @Body() program: UpdateSemesterDTO,
  ) {
    return await this.semesterService.updateSemester(id, program);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete semester by ID',
    description: 'Delete a semester by its unique ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  async deleteProgram(@Param('id', ParseIntPipe) id: number) {
    return this.semesterService.deleteSemester(id);
  }
}
