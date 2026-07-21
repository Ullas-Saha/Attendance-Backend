import { ApiProperty } from '@nestjs/swagger';

export class UpdateTeacherDTO {
  @ApiProperty({ example: 1, required: false })
  program?: number;
}
