import { Module } from '@nestjs/common';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';
import { StudentRepository } from './student.repository';
import { DbModule } from '../db/db.module';
import { BatchModule } from '../batch/batch.module';
import { BatchSemesterDetailModule } from '../batch-semester-detail/batch-semester-detail.module';

@Module({
  imports: [DbModule, BatchModule, BatchSemesterDetailModule],
  controllers: [StudentController],
  providers: [StudentService, StudentRepository],
  exports: [StudentService],
})
export class StudentModule {}
