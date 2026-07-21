import { Inject, Injectable } from '@nestjs/common';
import { BatchRepository } from './batch.repository';
import { CreateBatchDTO } from './dto/create-batch';
import { GetBatchDTO } from './dto/get-batch';
import { validateOrReject } from 'class-validator';
import { UpdateBatchDTO } from './dto/update-batch';
import { ProgramService } from '../program/program.service';

@Injectable()
export class BatchService {
  constructor(
    @Inject() private readonly batchRepository: BatchRepository,
    @Inject() private readonly programService: ProgramService,
  ) {}

  async createBatch(batchData: CreateBatchDTO): Promise<GetBatchDTO> {
    await validateOrReject(batchData);
    await this.programService.getProgramById(batchData.program);
    return await this.batchRepository.create(batchData);
  }

  async getBatchByStartAndEndYearAndProgramId(
    startYear: number,
    endYear: number,
    programId: number,
  ): Promise<GetBatchDTO> {
    return await this.batchRepository.findByStartAndEndYearAndProgramId(
      startYear,
      endYear,
      programId,
    );
  }

  async getBatchesByProgram(programId: number): Promise<GetBatchDTO[]> {
    return await this.batchRepository.findByProgramId(programId);
  }

  async getAllBatches(limit: number, offset: number): Promise<GetBatchDTO[]> {
    return await this.batchRepository.findAll(limit, offset);
  }

  async updateBatch(
    startYear: number,
    endYear: number,
    programId: number,
    data: UpdateBatchDTO,
  ): Promise<GetBatchDTO> {
    await validateOrReject(data);
    await this.programService.getProgramById(programId);
    if (data.programId) {
      await this.programService.getProgramById(data.programId);
    }
    return await this.batchRepository.update(
      startYear,
      endYear,
      programId,
      data,
    );
  }

  async deleteBatch(
    startYear: number,
    endYear: number,
    programId: number,
  ): Promise<GetBatchDTO> {
    return await this.batchRepository.delete(startYear, endYear, programId);
  }
}
