import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Post,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import * as types from './types';
import { Public } from './public.decorator';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { RefreshTokenDTO } from './dto/refresh-token';
import { LoginUserDTO } from './dto/login-user';
import { instanceToPlain } from 'class-transformer';

@Controller('auth')
export class AuthController {
  constructor(@Inject() private readonly authService: AuthService) {}

  @Post('/login')
  @Public()
  @ApiOperation({
    summary: 'User login',
    description:
      'Authenticate a user and return a JWT access token upon successful login.',
  })
  @UseGuards(LocalAuthGuard)
  @ApiBody({ type: LoginUserDTO })
  login(@Request() req: types.AuthenticatedRequest) {
    // req.user is already set by the LocalStrategy
    return this.authService.login(req.user!);
  }

  @Post('/refresh')
  @Public()
  @ApiOperation({
    summary: 'Refresh JWT token',
    description: 'Refresh the JWT access token using a valid refresh token.',
  })
  refreshToken(@Body() body: RefreshTokenDTO) {
    if (!body.token) {
      throw new BadRequestException('Token is required');
    }
    return {
      access_token: this.authService.refreshToken(body.token),
    };
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiOperation({
    summary: 'Get user profile',
    description: 'Retrieve the profile information of the authenticated user.',
  })
  getProfile(@Request() req: types.AuthenticatedRequest) {
    if (!req.user)
      throw new BadRequestException(
        'No user in request when trying to retrieve user profile',
      );

    const plainUser = instanceToPlain(req.user) as Record<string, unknown>;

    if ('password' in plainUser) {
      delete plainUser.password;
    }

    return plainUser;
  }
}
