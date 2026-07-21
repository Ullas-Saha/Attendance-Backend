import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { plainToInstance } from 'class-transformer';
import { and, eq, like, SQL } from 'drizzle-orm';
import { CreateUserDTO } from './dto/create-user';
import { GetUserDTO } from './dto/get-user';
import { usersTable } from '../db/schema/users.schema';
import { UpdateUserDTO } from './dto/update-user';
import { GetLoggedInUserDTO } from './dto/get-logged-in-user';
import { teachersTable } from '../db/schema/teachers.schema';

@Injectable()
export class UserRepository {
  private dbConnection: PostgresJsDatabase<typeof import('../db/schema')>;
  constructor(@Inject() dbService: DbService) {
    this.dbConnection = dbService.getConnection();
  }

  async create(request: CreateUserDTO): Promise<GetUserDTO | null> {
    const insertedData = await this.dbConnection
      .insert(usersTable)
      .values(request)
      .onConflictDoNothing({ target: usersTable.email })
      .returning();

    if (insertedData.length === 0) {
      return null; // Conflict occurred, user already exists
    }

    return plainToInstance(GetUserDTO, insertedData[0]);
  }

  async findAll(
    limit: number,
    offset: number,
    role?: string,
    name?: string,
    email?: string,
  ): Promise<GetUserDTO[]> {
    const whereConditions: (SQL | undefined)[] = [];

    if (role) {
      whereConditions.push(eq(usersTable.role, role));
    }

    if (name) {
      whereConditions.push(like(usersTable.name, `${name}%`));
    }

    if (email) {
      whereConditions.push(like(usersTable.email, `${email}%`));
    }

    const results = await this.dbConnection
      .select()
      .from(usersTable)
      .where(and(...whereConditions))
      .limit(limit)
      .offset(offset);

    return plainToInstance(GetUserDTO, results);
  }

  async findById(userId: number): Promise<GetUserDTO> {
    return plainToInstance(
      GetUserDTO,
      await this.findByIdAndGetRawData(userId),
    );
  }

  async findLoggedInUserById(userId: number): Promise<GetLoggedInUserDTO> {
    return plainToInstance(
      GetLoggedInUserDTO,
      await this.findByIdAndGetRawData(userId),
    );
  }

  private async findByIdAndGetRawData(userId: number) {
    const data = await this.dbConnection
      .select()
      .from(usersTable)
      .where((row) => eq(row.id, userId))
      .limit(1);

    if (data.length === 0) {
      throw new BadRequestException({
        message: `User with id '${userId}' not found`,
      });
    }

    return data[0];
  }

  async update(userId: number, request: Partial<UpdateUserDTO>) {
    const updatedData = await this.dbConnection
      .update(usersTable)
      .set(request)
      .where(eq(usersTable.id, userId))
      .returning();

    if (updatedData.length === 0) {
      throw new BadRequestException();
    }

    return plainToInstance(GetUserDTO, updatedData[0]);
  }

  async delete(userId: number) {
    const deletedData = await this.dbConnection
      .delete(usersTable)
      .where(eq(usersTable.id, userId))
      .returning();
    return plainToInstance(GetUserDTO, deletedData[0]);
  }

  async existsByEmail(email: string): Promise<boolean> {
    const exists = await this.dbConnection
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return !!exists;
  }

  async findByEmail(email: string) {
    const user = await this.dbConnection
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        role: usersTable.role,
        active: usersTable.active,
        password: usersTable.password,
        teacher: teachersTable.id,
        program: teachersTable.program,
      })
      .from(usersTable)
      .leftJoin(teachersTable, eq(usersTable.id, teachersTable.user))
      .where(eq(usersTable.email, email));

    if (!user || user.length === 0) {
      return undefined;
    }

    return user[0];
  }
}
