import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { User } from 'src/user/user.entity';
import { SignUpInput } from '../inputTypes/signup.input';
import { AuthService } from '../services/auth.service';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User, { name: 'signup' })
  async signUp(@Args('signUpInput') signUpInput: SignUpInput) {
    return await this.authService.signUp(signUpInput);
  }
}
