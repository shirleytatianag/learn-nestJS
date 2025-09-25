import {Test, TestingModule} from '@nestjs/testing';
import {CategoryController} from './category.controller';
import {CategoryService} from '../services/category.service';
import {PostsService} from '../services/posts.service';
import {CreateCategoryDto} from '../dto/create-category.dto';
import {UpdateCategoryDto} from '../dto/update-category.dto';

describe('CategoryController', () => {
  let controller: CategoryController;
  let categoryService: jest.Mocked<CategoryService>;
  let postsService: jest.Mocked<PostsService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryController],
      providers: [
        {
          provide: CategoryService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
        {
          provide: PostsService,
          useValue: {
            getPostsByCategoryId: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<CategoryController>(CategoryController);
    categoryService = module.get(CategoryService);
    postsService = module.get(PostsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call categoryService.create with dto', () => {
      const dto: CreateCategoryDto = {name: 'Tech'};
      const mockResult = {id: '1', ...dto};
      // @ts-ignore
      categoryService.create.mockReturnValue(mockResult);

      const result = controller.create(dto);

      expect(result).toEqual(mockResult);
      expect(categoryService.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should return all categories', () => {
      const mockCategories = [{id: '1', name: 'Tech'}];
      // @ts-ignore
      categoryService.findAll.mockReturnValue(mockCategories);

      const result = controller.findAll();

      expect(result).toEqual(mockCategories);
      expect(categoryService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return one category by id', () => {
      const mockCategory = {id: '1', name: 'Tech'};
      // @ts-ignore
      categoryService.findOne.mockReturnValue(mockCategory);

      const result = controller.findOne('1');

      expect(result).toEqual(mockCategory);
      expect(categoryService.findOne).toHaveBeenCalledWith('1');
    });
  });

  describe('getPostsByCategoryId', () => {
    it('should return posts for a given category id', () => {
      const mockPosts = [{id: '101', title: 'Post 1'}];
      // @ts-ignore
      postsService.getPostsByCategoryId.mockReturnValue(mockPosts);

      const result = controller.getPostsByCategoryId('1');

      expect(result).toEqual(mockPosts);
      expect(postsService.getPostsByCategoryId).toHaveBeenCalledWith('1');
    });
  });

  describe('update', () => {
    it('should update category by id', () => {
      const dto: UpdateCategoryDto = {name: 'Updated'};
      const mockUpdated = {id: '1', ...dto};
      // @ts-ignore
      categoryService.update.mockReturnValue(mockUpdated);

      const result = controller.update('1', dto);

      expect(result).toEqual(mockUpdated);
      expect(categoryService.update).toHaveBeenCalledWith('1', dto);
    });
  });

  describe('remove', () => {
    it('should remove category by id', () => {
      const mockRemoved = {deleted: true};
      // @ts-ignore
      categoryService.remove.mockReturnValue(mockRemoved);

      const result = controller.remove('1');

      expect(result).toEqual(mockRemoved);
      expect(categoryService.remove).toHaveBeenCalledWith('1');
    });
  });
});
