import { GetProgramDTO } from '../../program/dto/get-program';
import { Type } from 'class-transformer';

export class GetBatchDTO {
  name: string;
  @Type(() => GetProgramDTO)
  program: GetProgramDTO;
  startYear: number;
  endYear: number;
}
