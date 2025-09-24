import {IsNotEmpty, IsOptional, IsString, IsUrl} from "class-validator";
import {PartialType} from "@nestjs/swagger";
import {ApiProperty} from "@nestjs/swagger";

export class CreateProfileDto {

  @ApiProperty({description: 'Nombre del usuario'})
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({description: 'Apellido del usuario'})
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({description: 'Avatar del usuario'})
  @IsString()
  @IsUrl()
  @IsOptional()
  avatar: string;
}

export class UpdateProfileDto extends PartialType(CreateProfileDto) {
}
