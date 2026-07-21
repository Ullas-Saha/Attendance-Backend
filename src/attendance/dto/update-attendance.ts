import { AttendanceStatus } from '../types';

export class UpdateAttendanceDTO {
  status?: AttendanceStatus;
  comment?: string;
}
