import { ApiProperty } from '@nestjs/swagger';

export class GetUserDTO {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'John Doe' })
  name: string;
  @ApiProperty({ example: 'johndoe@example.com' })
  email: string;

  @ApiProperty({ examples: [1, null] })
  teacher: number | undefined;
}
