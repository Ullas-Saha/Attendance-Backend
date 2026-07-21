import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Jane Doe' })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'admin@gmail.com' })
  email: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Super Secure aah password' })
  password: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'ADMIN' })
  role: string;
}
