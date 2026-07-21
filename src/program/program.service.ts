import { Inject, Injectable } from '@nestjs/common';
import { CreateProgramDTO } from './dto/create-program';
import { GetProgramDTO } from './dto/get-program';
import { ProgramRepository } from './program.repository';
import { validateOrReject } from 'class-validator';
import { UpdateProgramDTO } from './dto/update-program';

@Injectable()
export class ProgramService {
  constructor(
    @Inject() private readonly programRepository: ProgramRepository,
  ) {}

  async createProgram(programData: CreateProgramDTO): Promise<GetProgramDTO> {
    // await validateOrReject(programData);
    return await this.programRepository.create(programData);
  }

  async getProgramById(programId: number): Promise<GetProgramDTO> {
    return await this.programRepository.findById(programId);
  }

  async getAllPrograms(
    limit: number,
    offset: number,
  ): Promise<GetProgramDTO[]> {
    return await this.programRepository.findAll(limit, offset);
  }

  async updateProgram(
    programId: number,
    programData: UpdateProgramDTO,
  ): Promise<GetProgramDTO> {
    await validateOrReject(programData);
    const patch: Partial<UpdateProgramDTO> = {};

    if (programData.name !== null) {
      patch.name = programData.name;
    }

    if (programData.totalSemesters !== null) {
      patch.totalSemesters = programData.totalSemesters;
    }

    return await this.programRepository.update(programId, patch);
  }

  async deleteProgram(programId: number) {
    return await this.programRepository.delete(programId);
  }
}
