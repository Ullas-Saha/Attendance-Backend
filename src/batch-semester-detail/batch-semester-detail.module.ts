import { Module } from '@nestjs/common';
import { BatchSemesterDetailService } from './batch-semester-detail.service';
import { BatchSemesterDetailRepository } from './batch-semester-detail.repository';
import { DbModule } from '../db/db.module';

@Module({
  imports: [DbModule],
  providers: [BatchSemesterDetailService, BatchSemesterDetailRepository],
  exports: [BatchSemesterDetailService, BatchSemesterDetailRepository],
})
export class BatchSemesterDetailModule {}
