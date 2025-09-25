import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Category} from "../entities/category.entity";
import {Repository} from "typeorm";
import {CreateCategoryDto} from "../dto/create-category.dto";
import {UpdateCategoryDto} from "../dto/update-category.dto";
import {CategoryResponseDto} from "../dto/category-response.dto";

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async findAll(): Promise<CategoryResponseDto[]> {
    const categories = await this.categoriesRepository.find();
    return categories.map((category) => ({
      id: category.id,
      name: category.name,
      description: category.description,
    }));
  }

  async findOne(id: string) {
    const category = await this.categoriesRepository.findOne({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  async create(body: CreateCategoryDto) {
    try {
      const newCategory = await this.categoriesRepository.save(body);
      return this.findOne(newCategory.id);
    } catch {
      throw new BadRequestException('Error creating category');
    }
  }

  async update(id: string, changes: UpdateCategoryDto) {
    try {
      const category = await this.findOne(id);
      const updatedCategory = this.categoriesRepository.merge(category, changes);
      return await this.categoriesRepository.save(updatedCategory);
    } catch {
      throw new BadRequestException('Error updating category');
    }
  }

  async remove(id: string) {
    try {
      await this.categoriesRepository.delete(id);
      return { message: 'Category deleted' };
    } catch {
      throw new BadRequestException('Error deleting category');
    }
  }
}
