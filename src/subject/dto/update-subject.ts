import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateSubjectDTO {
  @ApiProperty({ example: 1, required: false })
  @IsNumber()
  semester?: number;

  @ApiProperty({ example: 'Mathematics', required: false })
  @IsString()
  name?: string;

  @ApiProperty({ example: 'MATH101', required: false })
  @IsString()
  code?: string;
}
