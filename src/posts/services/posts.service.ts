import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {CreatePostDto} from '../dto/create-post.dto';
import {UpdatePostDto} from '../dto/update-post.dto';
import {InjectRepository} from "@nestjs/typeorm";
import {Post} from "../entities/post.entity";
import {Repository} from "typeorm";
import {OpenaiService} from "../../ai/services/openai.service";

@Injectable()
export class PostsService {

  constructor(
    @InjectRepository(Post) private postRepository: Repository<Post>,
    private readonly openaiService: OpenaiService
  ) {
  }

  async create(createPostDto: CreatePostDto, userId: string) {
    try {
      const newPost = await this.postRepository.save({
        ...createPostDto,
        user: {id: userId},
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

  async publish(id: string, userId: string) {
    const post = await this.findOne(id);
    if (post.user.id !== userId) {
      throw new BadRequestException('You are not the owner of this post');
    }
    if (!post.content || !post.title || post.categories.length === 0) {
      throw new BadRequestException('Post content, title and at least one category are required to publish' )
    }
    const summary = await this.openaiService.generateText(post.content);
    const image = await this.openaiService.generateImage(summary);
    const updatedPost = this.postRepository.merge(post, {
      isDraft: false,
      summary,
      coverImage: image
    })
    // post.isDraft = false;
    // post.summary = await this.openaiService.generateText(post.content)
    // post.coverImage = await this.openaiService.generateImage(post.summary)
    return await this.postRepository.save(updatedPost);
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
