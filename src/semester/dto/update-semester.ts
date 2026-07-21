import { ApiProperty } from '@nestjs/swagger';

export class UpdateSemesterDTO {
  @ApiProperty({ example: 'Semester 2' })
  name?: string;

  @ApiProperty({ example: 2 })
  program?: number;
}
