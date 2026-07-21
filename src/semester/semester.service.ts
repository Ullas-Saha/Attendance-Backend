import { Inject, Injectable } from '@nestjs/common';
import { validateOrReject } from 'class-validator';
import { CreateSemesterDTO } from './dto/create-semester';
import { GetSemesterDTO } from './dto/get-semester';
import { SemesterRepository } from './semester.repository';
import { UpdateSemesterDTO } from './dto/update-semester';
import { ProgramService } from '../program/program.service';

@Injectable()
export class SemesterService {
  constructor(
    @Inject() private readonly semesterRepository: SemesterRepository,
    @Inject() private readonly programService: ProgramService,
  ) {}

  async createSemester(
    semesterData: CreateSemesterDTO,
  ): Promise<GetSemesterDTO> {
    await validateOrReject(semesterData);
    return await this.semesterRepository.create(semesterData);
  }

  async getSemesterById(semesterId: number): Promise<GetSemesterDTO> {
    return await this.semesterRepository.findById(semesterId);
  }

  async getAllSemesters(
    limit: number,
    offset: number,
    programId?: number,
  ): Promise<GetSemesterDTO[]> {
    return await this.semesterRepository.findAll(limit, offset, programId);
  }

  async updateSemester(
    semesterId: number,
    semesterData: UpdateSemesterDTO,
  ): Promise<GetSemesterDTO> {
    // await validateOrReject(semesterData);
    const patch: Partial<UpdateSemesterDTO> = {};

    if (semesterData.name) {
      patch.name = semesterData.name;
    }

    if (semesterData.program) {
      await this.programService.getProgramById(semesterData.program);
      patch.program = semesterData.program;
    }

    return await this.semesterRepository.update(semesterId, patch);
  }

  async deleteSemester(semesterId: number) {
    return await this.semesterRepository.delete(semesterId);
  }
}
