import { Inject, Injectable } from '@nestjs/common';
import { BatchSemesterDetailRepository } from './batch-semester-detail.repository';

@Injectable()
export class BatchSemesterDetailService {
  constructor(
    @Inject()
    private readonly batchSemesterDetailRepository: BatchSemesterDetailRepository,
  ) {}

  // async findSemestersByBatchId(batchId: number) {
  //   return this.dbJoinToDTO(
  //     await this.batchSemesterDetailRepository.findAll(batchId),
  //   );
  // }

  async getBatchesBySemester(targetSemester: number, programId: number) {
    return await this.batchSemesterDetailRepository.getBatchesBySemester(
      targetSemester,
      programId,
    );
  }
  //
  // async createBatchSemesterDetail(batch: number, semester: number) {
  //   return this.dbJoinToDTO(
  //     await this.batchSemesterDetailRepository.create(batch, semester),
  //   );
  // }
  //
  // async deleteBatchSemesterDetail(batch: number, semester: number) {
  //   return this.dbJoinToDTO(
  //     await this.batchSemesterDetailRepository.delete(batch, semester),
  //   );
  // }
  //
  // private dbJoinToDTO(data: {
  //   batch: {
  //     id: number;
  //     name: string | null;
  //     program: number;
  //     startYear: number;
  //     endYear: number;
  //   };
  //   semesters: {
  //     batch_semester_details: { batch: number; semester: number };
  //     semesters: { id: number; name: string | null; program: number } | null;
  //   }[];
  // }): GetBatchSemestersDTO {
  //   const { batch, semesters } = data;
  //
  //   return {
  //     batch: plainToInstance(GetBatchDTO, batch),
  //     semesters: plainToInstance(GetSemesterDTO, semesters),
  //   };
  // }
}
