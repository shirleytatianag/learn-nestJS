import {IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, ValidateNested} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';
import {Type} from "class-transformer";
import {CreateProfileDto, UpdateProfileDto} from "./profile.dto";
import {OmitType, PartialType} from "@nestjs/swagger";


export class  CreateUserDto {

  @ApiProperty({ description: 'El password del user'})
  @IsString()
  @IsNotEmpty({ message: 'El password es obligatorio' })
  @MinLength(8)
  password: string;

  @ApiProperty({ description: 'Email del user' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Profile del user' })
  @ValidateNested()
  @Type(()=> CreateProfileDto)
  @IsNotEmpty()
  profile: CreateProfileDto;
}

export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ['profile'])){
  @ValidateNested()
  @Type(()=> UpdateProfileDto)
  @IsOptional()
  profile: UpdateProfileDto;

}
