import {ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import {CreateUserDto} from './user.dto';
import {UpdateUserDto} from './update.dto';
import {User} from "./entity/user.entity";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>
  ) {
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async getUserById(id: string) {
    const user = await this.findOne(id);
    if (user.id === '1') {
      throw new ForbiddenException('Access to this user is forbidden');
    }
    return user;
  }


  async create(user: CreateUserDto) {
    return await this.userRepository.save(user);
  }

  async update(id: string, user: UpdateUserDto) {
    const userSearched: User = await this.findOne(id);
    const updatedUser: User = this.userRepository.merge(userSearched, user);
    await this.userRepository.save(updatedUser)
    return userSearched;
  }

  async delete(id: string) {
    const user = await this.findOne(id);
    await this.userRepository.delete(user.id)
    return {message: 'User deleted successfully'};
  }

  private async findOne(id: string) {
    const user: User | null = await this.userRepository.findOneBy({id});
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

}
