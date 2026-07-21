import { GetBatchDTO } from '../../batch/dto/get-batch';
import { ApiProperty } from '@nestjs/swagger';

export class GetStudentDTO {
  @ApiProperty({
    type: () => GetBatchDTO,
    required: false,
    example: {
      name: 'Batch 2021',
      program: {
        id: 1,
        name: 'Computer Science',
        totalSemesters: 4,
      },
      startYear: 2021,
      endYear: 2025,
    },
  })
  batch?: GetBatchDTO;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'CS2021001' })
  roll: string;
}
