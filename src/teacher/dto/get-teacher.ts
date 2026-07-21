import { GetUserDTO } from '../../user/dto/get-user';
import { GetProgramDTO } from '../../program/dto/get-program';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetTeacherDTO {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @ApiProperty({
    type: () => typeof GetProgramDTO,
    example: {
      id: 1,
      name: 'Computer Science',
      totalSemesters: 8,
    },
  })
  @IsNotEmpty()
  program: GetProgramDTO;

  @ApiProperty({
    type: () => typeof GetUserDTO,
    example: {
      id: 1,
      name: 'Alice Smith',
      email: 'alice@example.com',
    },
  })
  @IsNotEmpty()
  user: GetUserDTO;
}
