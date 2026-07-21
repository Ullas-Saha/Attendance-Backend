import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateTeacherDTO } from './dto/create-teacher';
import { validateOrReject } from 'class-validator';
import { GetTeacherDTO } from './dto/get-teacher';
import { GetUserDTO } from '../user/dto/get-user';
import { plainToInstance } from 'class-transformer';
import { GetProgramDTO } from '../program/dto/get-program';
import { TeacherRepository } from './teacher.repository';
import { UpdateTeacherDTO } from './dto/update-teacher';
import request from 'supertest';

@Injectable()
export class TeacherService {
  constructor(
    @Inject() private readonly teacherRepository: TeacherRepository,
  ) {}

  async createTeacher(request: CreateTeacherDTO): Promise<GetTeacherDTO> {
    await validateOrReject(request);
    const data = await this.teacherRepository.create(request);
    return this.dbJoinToDTO(data);
  }

  async getTeacherById(teacherId: number): Promise<GetTeacherDTO> {
    const data = await this.teacherRepository.findById(teacherId);

    return this.dbJoinToDTO(data);
  }

  async getAllTeachers(
    limit: number,
    offset: number,
  ): Promise<GetTeacherDTO[]> {
    const data = await this.teacherRepository.findAll(limit, offset);
    return data.map((item) => this.dbJoinToDTO(item));
  }

  async updateTeacher(
    teacherId: number,
    teacherData: UpdateTeacherDTO,
  ): Promise<GetTeacherDTO> {
    await validateOrReject(request);
    const data = await this.teacherRepository.update(teacherId, teacherData);
    return this.dbJoinToDTO(data);
  }

  async deleteTeacher(teacherId: number): Promise<GetTeacherDTO> {
    const data = await this.teacherRepository.delete(teacherId);
    return this.dbJoinToDTO(data);
  }

  async getTeacherByUserId(userId: number): Promise<GetTeacherDTO> {
    const data = await this.teacherRepository.findById(userId);
    return this.dbJoinToDTO(data);
  }

  async getTeachersByProgramId(
    programId: number,
    limit: number,
    offset: number,
  ): Promise<GetTeacherDTO[]> {
    const data = await this.teacherRepository.findByProgramId(
      programId,
      limit,
      offset,
    );

    return data.map((item) => this.dbJoinToDTO(item));
  }

  private dbJoinToDTO(data: {
    teachers: {
      id: number;
      program: number | null;
      user: number | null;
    } | null;
    users: {
      id: number;
      name: string | null;
      email: string;
      password: string | null;
      role: string | null;
      active: boolean | null;
      teacher: number | null;
    } | null;
    programs: {
      id: number;
      name: string;
      totalSemesters: number;
    } | null;
  }): GetTeacherDTO {
    const { teachers, users, programs } = data;

    if (!teachers) {
      throw new InternalServerErrorException(
        'Invalid data: Missing teacher information',
      );
    }

    if (!users) {
      throw new InternalServerErrorException(
        'Invalid data: Missing user information',
      );
    }

    if (!programs) {
      throw new InternalServerErrorException(
        'Invalid data: Missing program information',
      );
    }

    return {
      id: teachers.id,
      program: plainToInstance(GetProgramDTO, data.programs),
      user: plainToInstance(GetUserDTO, data.users),
    };
  }
}
