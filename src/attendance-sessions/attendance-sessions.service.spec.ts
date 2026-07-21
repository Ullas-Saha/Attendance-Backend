import { Test, TestingModule } from '@nestjs/testing';
import { AttendanceSessionsService } from './attendance-sessions.service';

describe('AttendanceSessionsService', () => {
  let service: AttendanceSessionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AttendanceSessionsService],
    }).compile();

    service = module.get<AttendanceSessionsService>(AttendanceSessionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
