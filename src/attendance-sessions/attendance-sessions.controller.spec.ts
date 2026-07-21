import { Test, TestingModule } from '@nestjs/testing';
import { AttendanceSessionsController } from './attendance-sessions.controller';

describe('AttendanceSessionsController', () => {
  let controller: AttendanceSessionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttendanceSessionsController],
    }).compile();

    controller = module.get<AttendanceSessionsController>(AttendanceSessionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
