import { ConflictException, Injectable } from '@nestjs/common';
import { SignUpInput } from '../inputTypes/signup.input';
import { UserRepository } from '../../user/repository/user.repository';
import { HashingProvider } from '../providers/hashing-provider/hashing-provider';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashingProvider: HashingProvider,
  ) {}

  async signUp(signUpInput: SignUpInput) {
    const user = await this.userRepository.findUserByEmail(signUpInput.email);

    if (user) {
      throw new ConflictException('User already exists');
    }

    // Hash password before saving
    signUpInput.password = await this.hashingProvider.hashPassword(
      signUpInput.password,
    );

    return this.userRepository.createUser(signUpInput);
  }
}
