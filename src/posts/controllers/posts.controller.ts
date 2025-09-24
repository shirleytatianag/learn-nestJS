import {Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards} from '@nestjs/common';
import {AuthGuard} from "@nestjs/passport";
import {ApiOperation, ApiResponse} from "@nestjs/swagger";
import type {Request} from "express";
import {PostsService} from '../services/posts.service';
import {CreatePostDto} from '../dto/create-post.dto';
import {UpdatePostDto} from '../dto/update-post.dto';
import {Payload} from "../../auth/models/payload.model";
import {Post as PostEntity} from "../entities/post.entity";

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {
  }

  @ApiOperation({ summary:'Create a new post'})
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    const payload = req.user as Payload;
    return this.postsService.create(createPostDto, payload.sub);
  }

  @ApiOperation({ summary:'Get all posts'})
  @ApiResponse({ status: 200, description: 'List of all posts' ,type: [PostEntity]})
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @ApiOperation({ summary:'Get a post by ID'})
  @ApiResponse({ status: 200, description: 'The post with the given ID' , type: PostEntity},)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @ApiOperation({ summary:'Update a post by ID'})
  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(id, updatePostDto);
  }

  @ApiOperation({ summary:'Publish a post by ID'})
  @UseGuards(AuthGuard('jwt'))
  @Put(':id/publish')
  publish(@Param('id') id: string, @Req() req: Request) {
    const payload = req.user as Payload;
    return this.postsService.publish(id, payload.sub);
  }

  @ApiOperation({ summary:'Delete a post by ID'})
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }
}
