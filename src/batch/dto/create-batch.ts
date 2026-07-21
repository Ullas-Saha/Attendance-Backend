import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBatchDTO {
  @ApiProperty({ example: '2021-2025 Computer Science' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  program: number;

  @ApiProperty({ example: 2021 })
  @IsNumber()
  @IsNotEmpty()
  startYear: number;

  @ApiProperty({ example: 2025 })
  @IsNumber()
  @IsNotEmpty()
  endYear: number;
}
