import {BadRequestException, ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import {CreateUserDto, UpdateUserDto} from './dto/user.dto';
import {User} from "./entities/user.entity";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>
  ) {
  }

  async findAll() {
    return await this.userRepository.find({
      relations: ['profile']
    });
  }

  async getUserById(id: string) {
    const user = await this.findOne(id);
    if (user.id === '1') {
      throw new ForbiddenException('Access to this user is forbidden');
    }
    return user;
  }


  async create(user: CreateUserDto) {
    try {
      return await this.userRepository.save(this.userRepository.create(user))
    } catch (e){
      console.log('Error creating user', e)
      throw new BadRequestException("Error creating user")
    }
  }

  async update(id: string, user: UpdateUserDto) {
    try {
      const userSearched: User = await this.findOne(id);
      const updatedUser: User = this.userRepository.merge(userSearched, user);
      await this.userRepository.save(updatedUser)
    } catch (e) {
      console.log('Error updating user', e)
      throw new BadRequestException('Error updating user')
    }

  }

  async delete(id: string) {
    try {
      await this.userRepository.delete(id)
      return {message: 'User deleted successfully'};
    } catch {
      throw new BadRequestException('Error deleting user')
    }

  }

  private async findOne(id: string) {
    const user: User | null = await this.userRepository.findOne({
      where: {id},
      relations: ['profile']
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({where: {email: email}});
  }

}
