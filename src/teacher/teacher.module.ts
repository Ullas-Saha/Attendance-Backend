import { forwardRef, Module } from '@nestjs/common';
import { TeacherController } from './teacher.controller';
import { TeacherService } from './teacher.service';
import { TeacherRepository } from './teacher.repository';
import { DbModule } from '../db/db.module';
import { UserModule } from '../user/user.module';
import { TeacherSubjectModule } from '../teacher-subject/teacher-subject.module';

@Module({
  imports: [DbModule, UserModule, forwardRef(() => TeacherSubjectModule)],
  controllers: [TeacherController],
  providers: [TeacherService, TeacherRepository],
  exports: [TeacherService],
})
export class TeacherModule {}
