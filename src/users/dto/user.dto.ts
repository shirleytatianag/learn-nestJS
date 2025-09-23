import {IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, ValidateNested} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';
import {Type} from "class-transformer";
import {CreateProfileDto, UpdateProfileDto} from "./profile.dto";
import {OmitType, PartialType} from "@nestjs/mapped-types";


export class  CreateUserDto {

  @ApiProperty({ description: 'User ID' })
  @IsString()
  @IsNotEmpty({ message: 'El password es obligatorio' })
  @MinLength(8)
  password: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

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
