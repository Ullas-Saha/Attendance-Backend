import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateBatchDTO {
  @IsNumber()
  @IsOptional()
  startYear?: number;

  @IsNumber()
  @IsOptional()
  endYear?: number;

  @IsNumber()
  @IsOptional()
  programId?: number;

  @IsString()
  @IsOptional()
  name?: string;
}
