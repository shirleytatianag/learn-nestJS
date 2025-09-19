import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { CreateUserDto } from './user.dto';
import { UpdateUserDto } from './update.dto';

@Injectable()
export class UsersService {

  private users: User[] = [
    { id: '1', name: 'Alice', email: 'sfs@sdfs.com' },
    { id: '2', name: 'Bob', email: 'sfs@sdfs.com' },
    { id: '3', name: 'Charlie', email: 'sfs@sdfs.com' },
  ];

  findAll(): User[] {
    return this.users;
  }

  getUserById(id: string) {
    const user = this.users[this.findPosition(id)];
    if (user.id === '1') {
      throw new ForbiddenException('Access to this user is forbidden');
    }
    return user;
  }


  create(user: CreateUserDto) {
    const newUser = {
      ...user,
      id: Math.random().toString(36).substring(2, 9)
    }
    this.users.push(newUser);
    return newUser;
  }

   update(id: string, user: UpdateUserDto) {
    const userSearched = this.getUserById(id);
    Object.assign(userSearched, user);
    return userSearched;
  }

  delete(id: string) {
    const index = this.findPosition(id)
    this.users.splice(index, 1);
    return { message: 'User deleted successfully' };
  }

  private findPosition(id: string) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }
    return index;
  }

}
