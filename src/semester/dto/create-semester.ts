import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSemesterDTO {
  @ApiProperty({ example: 'Semester 1' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  program: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  semNo: number;
}
