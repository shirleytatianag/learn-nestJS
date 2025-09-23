import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {CreatePostDto} from '../dto/create-post.dto';
import {UpdatePostDto} from '../dto/update-post.dto';
import {InjectRepository} from "@nestjs/typeorm";
import {Post} from "../entities/post.entity";
import {Repository} from "typeorm";

@Injectable()
export class PostsService {

  constructor(
    @InjectRepository(Post) private postRepository: Repository<Post>
  ) {
  }

  async create(createPostDto: CreatePostDto) {
    try {
      const newPost = await this.postRepository.save({
        ...createPostDto,
        user: {id: createPostDto.userId},
        categories: createPostDto.categoryIds?.map((id) => ({id}))
      });
      return this.findOne(newPost.id)
    } catch (e) {
      console.log('error', e)
      throw new BadRequestException('Error creating post')
    }
  }

  async findAll() {
    return await this.postRepository.find({
      relations: ['user.profile', 'categories']
    })
  }

  async findOne(id: string) {
    const post = await this.postRepository.findOne({
      where: {id},
      relations: ['user.profile', 'categories']
    })
    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`)
    }
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    try {
      const post = await this.findOne(id);
      const updatedPost = this.postRepository.merge(post, updatePostDto)
      return await this.postRepository.save(updatedPost);
    } catch (e) {
      console.log('error: ', e)
      throw new BadRequestException('Error updating post')
    }
  }

  async remove(id: string) {
    try {
      await this.postRepository.delete(id);
      return {message: 'Post Deleted'}
    } catch {
      throw new BadRequestException('Error delteing post')
    }
  }

  async getPostsByCategoryId(categoryId: string){
    return await this.postRepository.find({
      where: { categories : { id : categoryId}},
      relations: ['user.profile']
    })
  }
}
