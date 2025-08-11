import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user.entity';
import { CreateUserInput } from '../inputTypes/create-user.input';
import { UpdateUserInput } from '../inputTypes/update-user.input';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  async findUsers() {
    return await this.userRepository.find();
  }

  async findUser(id: number) {
    return await this.userRepository.findOneByOrFail({ id });
  }

  async createUser(createUserInput: CreateUserInput) {
    const user = this.userRepository.create(createUserInput);
    return await this.userRepository.save(user);
  }

  async updateUser(id: number, updateUserInput: UpdateUserInput) {
    const user = await this.userRepository.findOneByOrFail({ id });

    return await this.userRepository.save(
      new User({ ...user, ...updateUserInput }),
    );
  }
}
