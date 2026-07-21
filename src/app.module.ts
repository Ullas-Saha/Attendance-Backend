import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminModule } from './admin/admin.module';
import { UserModule } from './user/user.module';
import { BatchModule } from './batch/batch.module';
import { AuthModule } from './auth/auth.module';
import { DbModule } from './db/db.module';
import { AttendanceModule } from './attendance/attendance.module';
import { ProgramModule } from './program/program.module';
import { SemesterModule } from './semester/semester.module';
import { StudentModule } from './student/student.module';
import { SubjectModule } from './subject/subject.module';
import { TeacherModule } from './teacher/teacher.module';
import { TeacherSubjectModule } from './teacher-subject/teacher-subject.module';
import { BatchSemesterDetailModule } from './batch-semester-detail/batch-semester-detail.module';
import { PasswordModule } from './password/password.module';
import { SeedModule } from './seed/seed.module';
import { AttendanceSessionsModule } from './attendance-sessions/attendance-sessions.module';

@Module({
  imports: [
    AdminModule,
    AttendanceModule,
    AttendanceSessionsModule,
    AuthModule,
    BatchModule,
    BatchSemesterDetailModule,
    DbModule,
    ProgramModule,
    SemesterModule,
    StudentModule,
    SubjectModule,
    TeacherModule,
    TeacherSubjectModule,
    PasswordModule,
    SeedModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
