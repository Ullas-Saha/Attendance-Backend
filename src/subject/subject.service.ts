import { Inject, Injectable } from '@nestjs/common';
import { CreateSubjectDTO } from './dto/create-subject';
import { GetSubjectDTO } from './dto/get-subject';
import { SubjectRepository } from './subject.repository';
import { UpdateSubjectDTO } from './dto/update-subject';
import { SemesterService } from '../semester/semester.service';

@Injectable()
export class SubjectService {
  constructor(
    @Inject() private readonly subjectRepository: SubjectRepository,
    @Inject() private readonly semesterService: SemesterService,
  ) {}

  async createSubject(data: CreateSubjectDTO): Promise<GetSubjectDTO> {
    await this.semesterService.getSemesterById(data.semester);
    return await this.subjectRepository.create(data);
  }

  async getAllSubjects(
    limit: number,
    offset: number,
    semesterId?: number,
    name?: string,
    code?: string,
  ): Promise<GetSubjectDTO[]> {
    return await this.subjectRepository.findAll(
      limit,
      offset,
      semesterId,
      name,
      code,
    );
  }

  async getSubjectByCode(subjectCode: string): Promise<GetSubjectDTO> {
    return await this.subjectRepository.findByCode(subjectCode);
  }

  async updateSubject(
    subjectCode: string,
    data: UpdateSubjectDTO,
  ): Promise<GetSubjectDTO> {
    return await this.subjectRepository.update(subjectCode, data);
  }

  async deleteSubject(subjectCode: string): Promise<GetSubjectDTO> {
    return await this.subjectRepository.delete(subjectCode);
  }
}
