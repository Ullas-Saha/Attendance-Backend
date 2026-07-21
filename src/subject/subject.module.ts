import { Module } from '@nestjs/common';
import { SubjectController } from './subject.controller';
import { SubjectService } from './subject.service';
import { SubjectRepository } from './subject.repository';
import { DbModule } from '../db/db.module';
import { SemesterModule } from '../semester/semester.module';
import { StudentModule } from '../student/student.module';

@Module({
  imports: [DbModule, SemesterModule, StudentModule],
  controllers: [SubjectController],
  providers: [SubjectService, SubjectRepository],
  exports: [SubjectService],
})
export class SubjectModule {}
