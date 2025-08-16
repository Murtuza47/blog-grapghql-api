import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserService } from '../services/user.service';
import { UpdateUserInput } from '../inputTypes/update-user.input';
import { UserObject } from '../objectTypes/user.object';
import { UseGuards } from '@nestjs/common';
import { AuthJwtGuard } from 'src/auth/guards/authJwt.guard';
import { RequestUser } from 'src/common/decorators/request_user.decorator';
import { TRequestUser } from 'src/auth/types/requestUser.type';
import { RoleGuard } from 'src/auth/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorator';
import { Role } from 'src/common/enums/role.enum';

@Resolver(() => UserObject)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Roles(Role.ADMIN)
  @UseGuards(RoleGuard)
  @UseGuards(AuthJwtGuard)
  @Query(() => [UserObject], { name: 'users' })
  findUsers(@RequestUser() user: TRequestUser) {
    console.log(user);
    return this.userService.findUsers();
  }

  @Query(() => UserObject, { name: 'user' })
  findUser(@Args('id', { type: () => Number }) id: number) {
    return this.userService.findUser(id);
  }

  @Mutation(() => UserObject, { name: 'updateUse' })
  async updateUser(
    @Args('id', { type: () => Number }) id: number,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ) {
    return await this.userService.updateUser(id, updateUserInput);
  }
}
