import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class GetSemesterDTO {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  program: number;

  @IsNumber()
  @IsNotEmpty()
  semNo: number;
}
