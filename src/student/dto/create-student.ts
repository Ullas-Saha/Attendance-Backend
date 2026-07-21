import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentDTO {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'CS2021001' })
  @IsString()
  @IsNotEmpty()
  roll: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  batch: number;
}
