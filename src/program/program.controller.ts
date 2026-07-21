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
import { ProgramService } from './program.service';
import { CreateProgramDTO } from './dto/create-program';
import { GetProgramDTO } from './dto/get-program';
import { UpdateProgramDTO } from './dto/update-program';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('program')
export class ProgramController {
  constructor(@Inject() private readonly programService: ProgramService) {}

  @ApiOperation({
    summary: 'Create a new program',
    description: 'Create a new academic program with the provided details.',
  })
  @ApiBearerAuth()
  @Post()
  async createProgram(
    @Body() request: CreateProgramDTO,
  ): Promise<GetProgramDTO> {
    return await this.programService.createProgram(request);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all programs with pagination',
    description:
      'Retrieve a list of all academic programs with support for pagination.',
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  async getAllPrograms(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ): Promise<GetProgramDTO[]> {
    return await this.programService.getAllPrograms(limit, offset);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get program by ID',
    description: 'Retrieve a single academic program by its unique ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @Get(':id')
  async getProgramById(@Param('id', ParseIntPipe) id: number) {
    return await this.programService.getProgramById(id);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update program by ID',
    description: 'Update the details of an existing academic program by ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @Patch(':id')
  async updateProgram(
    @Param('id', ParseIntPipe) id: number,
    @Body() program: UpdateProgramDTO,
  ) {
    return await this.programService.updateProgram(id, program);
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete program by ID',
    description: 'Delete an academic program by its unique ID.',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @Delete(':id')
  deleteProgram(@Param('id', ParseIntPipe) id: number) {
    return this.programService.deleteProgram(id);
  }
}
