import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {CreateUserDto} from './user.dto';
import {UpdateUserDto} from './update.dto';
import {UsersService} from './users.service';


@Controller('users')
export class UsersController {

  constructor(
    private userService: UsersService
  ) {
  }

  @Get()
  getUsers(){
    // const myVar = this.configService.get('MY_VAR', { infer: true });
    // console.log('MY_VAR:', myVar);
    return this.userService.findAll();
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userService.getUserById(id);
  }

  @Post()
  createUser( @Body() request: CreateUserDto) {
    return this.userService.create(request);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string)  {
    this.userService.delete(id)
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() request: UpdateUserDto)  {
    return this.userService.update(id, request);
  }
}
