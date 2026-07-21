import { Module } from '@nestjs/common';
import { DbModule } from '../db/db.module';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { AttendanceRepository } from './attendance.repository';
import { UserModule } from '../user/user.module';
import { AttendanceSessionsModule } from '../attendance-sessions/attendance-sessions.module';

@Module({
  imports: [DbModule, UserModule, AttendanceSessionsModule],
  providers: [AttendanceService, AttendanceRepository],
  controllers: [AttendanceController],
})
export class AttendanceModule {}
