import { Module } from '@nestjs/common';
import { TeacherSubjectService } from './teacher-subject.service';
import { TeacherSubjectRepository } from './teacher-subject.repository';
import { DbModule } from '../db/db.module';
import { SubjectModule } from '../subject/subject.module';

@Module({
  imports: [DbModule, SubjectModule],
  providers: [TeacherSubjectService, TeacherSubjectRepository],
  exports: [TeacherSubjectService, TeacherSubjectRepository],
})
export class TeacherSubjectModule {}
