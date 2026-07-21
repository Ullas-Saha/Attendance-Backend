import { Module } from '@nestjs/common';
import { ProgramController } from './program.controller';
import { ProgramService } from './program.service';
import { ProgramRepository } from './program.repository';
import { DbModule } from '../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [ProgramController],
  providers: [ProgramService, ProgramRepository],
  exports: [ProgramService],
})
export class ProgramModule {}
