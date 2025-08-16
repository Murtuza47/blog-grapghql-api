import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { SignUpInput } from '../inputTypes/signup.input';
import { UserRepository } from '../../user/repository/user.repository';
import { HashingProvider } from '../providers/hashing-provider/hashing-provider';
import { LoginInput } from '../inputTypes/login.input';
import { JwtService } from '@nestjs/jwt';
import { AuthConfig } from 'src/config/auth.config';
import { ConfigType } from '@nestjs/config';
import { IJwtPayload } from '../interface/jwtPayload.interface';
import { TRequestUser } from '../types/requestUser.type';

@Injectable()
export class AuthService {
  constructor(
    @Inject(AuthConfig.KEY)
    private readonly authConfig: ConfigType<typeof AuthConfig>,
    private readonly userRepository: UserRepository,
    private readonly hashingProvider: HashingProvider,
    private readonly jwtService: JwtService,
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

  async login(loginInput: LoginInput) {
    const user = await this.userRepository.findUserByEmail(loginInput.email);

    if (!user) {
      throw new NotFoundException('User not found');
    }
    const password = loginInput.password;
    const hashedPassword = user.password;
    const isPasswordValid = await this.hashingProvider.comparePassword(
      password,
      hashedPassword,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials!');
    }

    const token = this.generateToken({ id: user.id, email: user.email });
    return {
      token,
    };
  }

  private async generateToken(payload: IJwtPayload): Promise<string> {
    return await this.jwtService.signAsync(payload, {
      secret: this.authConfig.secret,
      expiresIn: this.authConfig.signOptions?.expiresIn,
    });
  }

  async validateJwtUser(userId: number): Promise<TRequestUser> {
    const user = await this.userRepository.findUserById(userId);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials!');
    }
    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }
}
