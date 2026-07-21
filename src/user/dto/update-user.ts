import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDTO {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ example: 'johndoe@example.com', required: false })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiProperty({ example: 'some secure aah password', required: false })
  @IsString()
  @IsOptional()
  password?: string;

  @ApiProperty({ example: 'ADMIN', required: false })
  @IsString()
  @IsOptional()
  role?: string;
}
