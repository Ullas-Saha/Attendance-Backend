import { IsArray, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTeacherDTO {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  program: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  user: number;
}
