import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { SignUpInput } from '../inputTypes/signup.input';
import { AuthService } from '../services/auth.service';
import { LoginInput } from '../inputTypes/login.input';
import { LoginObject } from '../objectTypes/login.object';
import { UserObject } from 'src/user/objectTypes/user.object';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => UserObject, { name: 'signup' })
  signUp(@Args('signUpInput') signUpInput: SignUpInput) {
    return this.authService.signUp(signUpInput);
  }

  @Mutation(() => LoginObject, { name: 'login' })
  login(@Args('loginInput') loginInput: LoginInput) {
    return this.authService.login(loginInput);
  }
}
