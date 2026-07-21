import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStudentDTO {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'CS202101', required: false })
  @IsOptional()
  @IsString()
  roll?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  batchId?: number;
}
