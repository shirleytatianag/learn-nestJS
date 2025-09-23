import {IsArray, IsNotEmpty, IsOptional, IsString} from "class-validator";

export class CreatePostDto {

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  content?: string;

  @IsString()
  @IsOptional()
  coverImage?: string;

  @IsString()
  @IsOptional()
  summary?: string;

  @IsString()
  @IsNotEmpty()
  userId: string

  @IsArray()
  @IsString({each: true})
  @IsNotEmpty()
  categoryIds?: string[];

}
