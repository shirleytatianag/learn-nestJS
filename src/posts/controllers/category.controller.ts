import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {CreateCategoryDto} from "../dto/create-category.dto";
import {UpdateCategoryDto} from "../dto/update-category.dto";
import {CategoryService} from "../services/category.service";
import {PostsService} from "../services/posts.service";
import {CategoryResponseDto} from "../dto/category-response.dto";

@Controller('category')
export class CategoryController {
  constructor(
    private readonly categoryService: CategoryService,
    private readonly postService: PostsService
  ) {
  }

  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Get()
  findAll(): Promise<CategoryResponseDto[]> {
    return this.categoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',) id: string) {
    return this.categoryService.findOne(id);
  }

  @Get('posts/:id')
  getPostsByCategoryId(@Param('id') id: string){
    return this.postService.getPostsByCategoryId(id)
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoryService.remove(id);
  }
}
