import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateProgramDTO {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  totalSemesters?: number;
}
