import { Module } from '@nestjs/common';
import { ProgramModule } from '../program/program.module';
import { BatchService } from './batch.service';
import { BatchController } from './batch.controller';
import { BatchRepository } from './batch.repository';
import { DbModule } from '../db/db.module';

@Module({
  imports: [ProgramModule, DbModule],
  providers: [BatchService, BatchRepository],
  controllers: [BatchController],
})
export class BatchModule {}
