import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {CreateUserDto, UpdateUserDto} from './dto/user.dto';
import {UsersService} from './users.service';
import {ApiOperation} from "@nestjs/swagger";


@Controller('users')
export class UsersController {

  constructor(
    private userService: UsersService
  ) {
  }

  @ApiOperation({summary: 'Get all users'})
  @Get()
  getUsers() {
    return this.userService.findAll();
  }

  @ApiOperation({summary: 'Get user by id'})
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userService.getUserById(id);
  }

  @ApiOperation({summary: 'Create user'})
  @Post()
  createUser(@Body() request: CreateUserDto) {
    return this.userService.create(request);
  }

  @ApiOperation({summary: 'Delete user'})
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.userService.delete(id)
  }

  @ApiOperation({summary: 'Update user'})
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() request: UpdateUserDto) {
    return this.userService.update(id, request);
  }
}
