import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from '../user.entity';
import { UserService } from '../services/user.service';
import { CreateUserInput } from '../inputTypes/create-user.input';
import { UpdateUserInput } from '../inputTypes/update-user.input';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User], { name: 'users' })
  findUsers() {
    return this.userService.findUsers();
  }

  @Query(() => User, { name: 'user' })
  findUser(@Args('id', { type: () => Number }) id: number) {
    return this.userService.findUser(id);
  }

  @Mutation(() => User, { name: 'createUser' })
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.createUser(createUserInput);
  }

  @Mutation(() => User, { name: 'updateUse' })
  async updateUser(
    @Args('id', { type: () => Number }) id: number,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ) {
    return await this.userService.updateUser(id, updateUserInput);
  }
}
