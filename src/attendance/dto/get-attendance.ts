import { AttendanceStatus } from '../types';

export class GetAttendanceDTO {
  subject: string;
  date: string;
  attendance: {
    roll: string;
    status: AttendanceStatus;
    comment?: string;
  }[];
}
