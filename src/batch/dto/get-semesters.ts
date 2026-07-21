import { GetBatchDTO } from './get-batch';
import { GetSemesterDTO } from '../../semester/dto/get-semester';

export class GetBatchSemestersDTO {
  batch: GetBatchDTO;
  semesters: GetSemesterDTO[];
}
