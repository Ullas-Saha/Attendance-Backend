import { Module } from '@nestjs/common';
import { SemesterController } from './semester.controller';
import { SemesterService } from './semester.service';
import { SemesterRepository } from './semester.repository';
import { DbModule } from '../db/db.module';
import { ProgramModule } from '../program/program.module';

@Module({
  imports: [DbModule, ProgramModule],
  controllers: [SemesterController],
  providers: [SemesterService, SemesterRepository],
  exports: [SemesterService],
})
export class SemesterModule {}
