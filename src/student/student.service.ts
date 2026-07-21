import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { CreateStudentDTO } from './dto/create-student';
import { GetStudentDTO } from './dto/get-student';
import { plainToInstance } from 'class-transformer';
import { GetBatchDTO } from '../batch/dto/get-batch';
import { validateOrReject } from 'class-validator';
import { UpdateStudentDTO } from './dto/update-student';

@Injectable()
export class StudentService {
  constructor(
    @Inject() private readonly studentRepository: StudentRepository,
  ) {}

  async createStudent(studentData: CreateStudentDTO): Promise<GetStudentDTO> {
    await validateOrReject(studentData);
    return this.dbJoinToDTO(await this.studentRepository.create(studentData));
  }

  async getStudentById(roll: string): Promise<GetStudentDTO> {
    return this.dbJoinToDTO(await this.studentRepository.findById(roll));
  }

  async getStudentsBySubject(code: string): Promise<GetStudentDTO[]> {
    return await this.studentRepository.findBySubjectCode(code);
  }

  async getAllStudents(
    limit: number,
    offset: number,
    startYear?: number,
    endYear?: number,
    program?: number,
  ): Promise<GetStudentDTO[]> {
    const data = await this.studentRepository.findAll(limit, offset, program, {
      startYear,
      endYear,
    });
    return data.map((item) => this.dbJoinToDTO(item));
  }

  async updateStudent(
    roll: string,
    studentData: UpdateStudentDTO,
  ): Promise<GetStudentDTO> {
    const partial: Partial<UpdateStudentDTO> = {};

    if (studentData.name) {
      partial.name = studentData.name;
    }

    if (studentData.roll) {
      partial.roll = studentData.roll;
    }

    return this.dbJoinToDTO(await this.studentRepository.update(roll, partial));
  }

  async deleteStudent(roll: string) {
    return this.dbJoinToDTO(await this.studentRepository.delete(roll));
  }

  private dbJoinToDTO(data: {
    students: { name: string; batch: number; roll: string };
    batches: {
      id: number;
      name: string | null;
      program: number;
      startYear: number;
      endYear: number;
    } | null;
  }): GetStudentDTO {
    const { students, batches } = data;

    if (!students) {
      throw new InternalServerErrorException(
        'Invalid data: Missing teacher information',
      );
    }

    if (!batches) {
      throw new InternalServerErrorException(
        'Invalid data: Missing user information',
      );
    }

    return {
      name: students.name,
      roll: students.roll,
      batch: plainToInstance(GetBatchDTO, batches),
    };
  }
}
