import { Inject, Injectable, Logger } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { plainToInstance } from 'class-transformer';
import { GetUserDTO } from '../user/dto/get-user';
import { PasswordService } from '../password/password.service';
@Injectable()
export class AuthService {
  private readonly logger = new Logger();
  constructor(
    @Inject() private readonly userService: UserService,
    @Inject() private readonly jwtService: JwtService,
    @Inject() private readonly passwordService: PasswordService,
  ) {}

  // In auth.service.ts
  async validateUser(
    email: string,
    pass: string,
  ): Promise<GetUserDTO | undefined> {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      this.logger.log('User not found');
      return undefined;
    }
    const isMatch = await this.passwordService.comparePassword(
      pass,
      user.password!,
    );
    this.logger.log('Password match:', isMatch);
    if (isMatch) {
      return plainToInstance(GetUserDTO, user);
    }
    return undefined;
  }

  login(user: GetUserDTO) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET!,
        algorithm: 'HS256',
      }),
    };
  }

  refreshToken(token: string): string {
    const decoded = this.jwtService.decode(token) as {
      email: string;
      sub: string;
    };
    const payload = { email: decoded.email, sub: decoded.sub };
    return this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET!,
      algorithm: 'HS256',
    });
  }
}
