import {IsNotEmpty, IsString, MaxLength} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";

export class CreateCategoryDto {

  @ApiProperty({ description: 'Name of the category' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;
}
