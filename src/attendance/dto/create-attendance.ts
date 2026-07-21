import { AttendanceStatus } from '../types';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceDTO {
  @ApiProperty({ example: 'MATH101' })
  subject: string;

  @ApiProperty({ examples: [true, false, null] })
  isCancelled?: boolean;

  @ApiProperty({
    example: [
      {
        roll: 'A001',
        status: 'PRESENT',
        comment: 'On time',
      },
      {
        roll: 'A002',
        status: 'ABSENT',
      },
    ],
  })
  attendance: {
    roll: string;
    status: AttendanceStatus;
    comment?: string;
  }[];
}
