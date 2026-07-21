import { Inject, Injectable } from '@nestjs/common';
import { TeacherSubjectRepository } from './teacher-subject.repository';
import { plainToInstance } from 'class-transformer';
import { GetTeacherDTO } from '../teacher/dto/get-teacher';
import { GetTeacherSubjectsDTO } from '../teacher/dto/get-teacher-subjects';
import { GetSubjectDTO } from '../subject/dto/get-subject';

@Injectable()
export class TeacherSubjectService {
  constructor(
    @Inject()
    private readonly teacherSubjectRepository: TeacherSubjectRepository,
  ) {}

  async addSubjectsToTeacher(teacherId: number, subjects: string[]) {
    const result = await this.teacherSubjectRepository.createMultiple(
      teacherId,
      subjects,
    );
    return this.dbJoinToDTO(result);
  }

  async addSubjectToTeacher(teacherId: number, subjectCode: string) {
    const result = await this.teacherSubjectRepository.create(
      teacherId,
      subjectCode,
    );
    return this.dbJoinToDTO(result);
  }

  async getAllSubjectsUnderTeacher(teacher: number) {
    return this.dbJoinToDTO(
      await this.teacherSubjectRepository.findAll(teacher),
    );
  }

  async removeSubjectFromTeacher(teacher: number, subject: string) {
    return this.dbJoinToDTO(
      await this.teacherSubjectRepository.delete(teacher, subject),
    );
  }

  private dbJoinToDTO(result: {
    teacher: {
      id: number;
      program: number;
      user: number;
    };
    subjects: ({
      code: string;
      name: string | null;
      semester: number;
    } | null)[];
  }): GetTeacherSubjectsDTO {
    const { teacher, subjects } = result;
    return {
      teacher: plainToInstance(GetTeacherDTO, teacher),
      subjects: plainToInstance(GetSubjectDTO, subjects),
    };
  }
}
