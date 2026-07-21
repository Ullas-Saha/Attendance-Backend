import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class GetProgramDTO {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  totalSemesters: number;
}
