import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { GetUserDTO } from './dto/get-user';
import { UpdateUserDTO } from './dto/update-user';
import { CreateUserDTO } from './dto/create-user';
import { GetLoggedInUserDTO } from './dto/get-logged-in-user';
import { PasswordService } from '../password/password.service';

@Injectable()
export class UserService {
  constructor(
    @Inject() private readonly userRepository: UserRepository,
    @Inject() private readonly passwordService: PasswordService,
  ) {}

  async getAllUsers(
    limit: number,
    offset: number,
    role?: string,
    name?: string,
    email?: string,
  ): Promise<GetUserDTO[]> {
    return await this.userRepository.findAll(limit, offset, role, name, email);
  }

  async getUserById(id: number): Promise<GetUserDTO> {
    return await this.userRepository.findById(id);
  }

  async deleteUser(userId: number): Promise<GetUserDTO> {
    return await this.userRepository.delete(userId);
  }

  async updateUser(
    userId: number,
    userData: UpdateUserDTO,
  ): Promise<GetUserDTO> {
    const partialData: Partial<UpdateUserDTO> = {};

    if (userData.name) {
      partialData.name = userData.name;
    }

    if (userData.email) {
      partialData.email = userData.email;
    }

    if (userData.password) {
      partialData.password = await this.passwordService.hashPassword(
        userData.password,
      );
    }

    if (userData.role) {
      partialData.role = userData.role;
    }
    return await this.userRepository.update(userId, partialData);
  }

  async createUser(request: CreateUserDTO): Promise<GetUserDTO> {
    request.password = await this.passwordService.hashPassword(
      request.password,
    );
    const result = await this.userRepository.create(request);

    if (!result)
      throw new BadRequestException('User with this email already exists');

    return result;
  }

  async userExists(email: string): Promise<boolean> {
    return await this.userRepository.existsByEmail(email);
  }

  async getLoggedInUser(userId: number): Promise<GetLoggedInUserDTO> {
    return await this.userRepository.findLoggedInUserById(userId);
  }

  async getUserByEmail(email: string) {
    return await this.userRepository.findByEmail(email);
  }
}
