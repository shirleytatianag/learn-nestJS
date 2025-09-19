import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {

  @ApiProperty({ description: 'User ID' })
  @IsString()
  @IsNotEmpty({ message: 'El ID es obligatorio' })
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}
