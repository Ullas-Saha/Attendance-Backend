import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserDTO } from './dto/get-user';
import { CreateUserDTO } from './dto/create-user';
import { UpdateUserDTO } from './dto/update-user';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@Controller('user')
export class UserController {
  constructor(@Inject() private readonly userService: UserService) {}
  @Get()
  @ApiOperation({
    summary: 'Get all users with optional pagination and filtering',
    description:
      'Retrieve a list of users with support for pagination and filtering by role, name, or email.',
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'role', required: false, type: String })
  @ApiQuery({ name: 'name', required: false, type: String })
  @ApiQuery({ name: 'email', required: false, type: String })
  async getUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
    limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('role') role?: string,
    @Query('name') name?: string,
    @Query('email') email?: string,
  ): Promise<GetUserDTO[]> {
    return await this.userService.getAllUsers(limit, offset, role, name, email);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get user by ID',
    description: 'Retrieve a single user by their unique ID.',
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  async getUserById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GetUserDTO> {
    return await this.userService.getUserById(id);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete user by ID',
    description:
      'Delete a user by their unique ID and return the deleted user data.',
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<GetUserDTO> {
    return await this.userService.deleteUser(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create a new user',
    description:
      'Create a new user with the provided data and return the created user.',
  })
  @ApiBearerAuth()
  async createUser(@Body() userData: CreateUserDTO): Promise<GetUserDTO> {
    return await this.userService.createUser(userData);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update user by ID',
    description:
      'Update an existing user by their unique ID with the provided data and return the updated user.',
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', required: true, type: Number })
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdateUserDTO,
  ): Promise<GetUserDTO> {
    return await this.userService.updateUser(id, updateData);
  }
}
