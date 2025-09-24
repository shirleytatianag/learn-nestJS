import {IsArray, IsNotEmpty, IsOptional, IsString} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";

export class CreatePostDto {

  @ApiProperty({ description: 'Title of the post' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Content of the post', required: false })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty({ description: 'Cover image URL of the post', required: false })
  @IsString()
  @IsOptional()
  coverImage?: string;

  @ApiProperty({ description: 'Summary of the post', required: false })
  @IsString()
  @IsOptional()
  summary?: string;

  @ApiProperty({ description: 'Category IDs associated with the post', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({each: true})
  @IsNotEmpty()
  categoryIds?: string[];

}
