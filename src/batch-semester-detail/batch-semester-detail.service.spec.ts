import { Test, TestingModule } from '@nestjs/testing';
import { BatchSemesterDetailService } from './batch-semester-detail.service';

describe('BatchSemesterDetailService', () => {
  let service: BatchSemesterDetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BatchSemesterDetailService],
    }).compile();

    service = module.get<BatchSemesterDetailService>(
      BatchSemesterDetailService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
