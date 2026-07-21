import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BatchService } from './batch.service';
import { CreateBatchDTO } from './dto/create-batch';
import { GetBatchDTO } from './dto/get-batch';
import { UpdateBatchDTO } from './dto/update-batch';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('batch')
export class BatchController {
  constructor(private readonly batchService: BatchService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new batch',
    description: 'Create a new batch with the provided details.',
  })
  async createBatch(@Body() data: CreateBatchDTO): Promise<GetBatchDTO> {
    return await this.batchService.createBatch(data);
  }

  @Get(':programId/:startYear/:endYear')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get batch by start year, end year, and program ID',
    description:
      'Retrieve a batch based on the specified start year, end year, and program ID.',
  })
  @ApiParam({ name: 'programId', required: true, type: Number })
  @ApiParam({ name: 'startYear', required: true, type: Number })
  @ApiParam({ name: 'endYear', required: true, type: Number })
  async getBatchByStartAndEndYearAndProgramId(
    @Param('programId', ParseIntPipe) programId: number,
    @Param('startYear') startYear: number,
    @Param('endYear') endYear: number,
  ): Promise<GetBatchDTO> {
    return await this.batchService.getBatchByStartAndEndYearAndProgramId(
      startYear,
      endYear,
      programId,
    );
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get batches by program ID',
    description: 'Retrieve all batches associated with a specific program ID.',
  })
  @ApiParam({ name: 'programId', required: true, type: Number })
  @Get('program/:programId')
  async getByProgramId(@Param('programId', ParseIntPipe) programId: number) {
    return await this.batchService.getBatchesByProgram(programId);
  }

  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get all batches with optional pagination',
    description: 'Retrieve a list of all batches with support for pagination.',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  getAllBatches(
    @Query('limit') limit: number,
    @Query('offset') offset: number,
  ): object {
    return this.batchService.getAllBatches(limit, offset);
  }

  @Patch(':programId/:startYear/:endYear')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update batch details',
    description:
      'Update the details of a batch identified by start year, end year, and program ID.',
  })
  @ApiParam({ name: 'programId', required: true, type: Number })
  @ApiParam({ name: 'startYear', required: true, type: Number })
  @ApiParam({ name: 'endYear', required: true, type: Number })
  async updateBatch(
    @Param('programId', ParseIntPipe) programId: number,
    @Param('startYear') startYear: number,
    @Param('endYear') endYear: number,
    @Body() data: UpdateBatchDTO,
  ): Promise<GetBatchDTO> {
    return await this.batchService.updateBatch(
      startYear,
      endYear,
      programId,
      data,
    );
  }

  @Delete(':programId/:startYear/:endYear')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete batch',
    description:
      'Delete a batch identified by start year, end year, and program ID.',
  })
  @ApiParam({ name: 'programId', required: true, type: Number })
  @ApiParam({ name: 'startYear', required: true, type: Number })
  @ApiParam({ name: 'endYear', required: true, type: Number })
  async deleteBatch(
    @Param('programId', ParseIntPipe) programId: number,
    @Param('startYear', ParseIntPipe) startYear: number,
    @Param('endYear', ParseIntPipe) endYear: number,
  ): Promise<GetBatchDTO> {
    return await this.batchService.deleteBatch(startYear, endYear, programId);
  }
}
