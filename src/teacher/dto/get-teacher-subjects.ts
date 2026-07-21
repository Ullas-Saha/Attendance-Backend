import { GetTeacherDTO } from './get-teacher';
import { GetSubjectDTO } from '../../subject/dto/get-subject';
import { ApiProperty } from '@nestjs/swagger';

export class GetTeacherSubjectsDTO {
  @ApiProperty({
    type: GetTeacherDTO,
    example: {
      id: 1,
      user: {
        id: 1,
        name: 'Alice Smith',
        email: 'alice@example.com',
      },
      program: {
        id: 1,
        name: 'Computer Science',
        totalSemesters: 8,
      },
    },
  })
  teacher: GetTeacherDTO;
  subjects: GetSubjectDTO[];
}
