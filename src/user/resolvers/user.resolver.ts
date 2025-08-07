import { Query, Resolver } from '@nestjs/graphql';
import { User } from '../user.entity';

@Resolver(() => User)
export class UserResolver {
  @Query(() => [User], { name: 'users' })
  findAllUsers() {
    return [] as User[];
  }
}
