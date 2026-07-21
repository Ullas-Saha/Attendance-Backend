import { Module } from '@nestjs/common';
import { AttendanceSessionsService } from './attendance-sessions.service';
import { AttendanceSessionsController } from './attendance-sessions.controller';
import { DbModule } from '../db/db.module';
import { AttendanceSessionsRepository } from './attendance-sessions.repository';

@Module({
  imports: [DbModule],
  providers: [AttendanceSessionsService, AttendanceSessionsRepository],
  controllers: [AttendanceSessionsController],
  exports: [AttendanceSessionsService],
})
export class AttendanceSessionsModule {}
