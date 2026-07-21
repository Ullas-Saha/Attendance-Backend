import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PassportModule } from '@nestjs/passport';
import { UserRepository } from './user.repository';
import { DbModule } from '../db/db.module';
import { PasswordModule } from '../password/password.module';

@Module({
  imports: [PassportModule, DbModule, PasswordModule],
  providers: [UserService, UserRepository],
  controllers: [UserController],
  exports: [UserService],
})
export class UserModule {}
