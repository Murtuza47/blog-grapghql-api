import { Query, Resolver } from '@nestjs/graphql';
import { User } from '../user.entity';
import { UserService } from '../services/user.service';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User], { name: 'users' })
  findAllUsers() {
    return this.userService.findAllUsers();
  }
}
