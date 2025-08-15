import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { HashingProvider } from './providers/hashing-provider/hashing-provider';
import { Argon2Provider } from './providers/argon2-provider/argon2-provider';
import { UserModule } from '../user/user.module';
import { AuthResolver } from './resolvers/auth.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { AuthConfig } from 'src/config/auth.config';
import { ConfigModule } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  providers: [
    AuthService,
    AuthResolver,
    JwtStrategy,
    {
      provide: HashingProvider,
      useClass: Argon2Provider,
    },
  ],
  imports: [
    UserModule,
    JwtModule.registerAsync(AuthConfig.asProvider()),
    ConfigModule.forFeature(AuthConfig),
    TypeOrmModule.forFeature([User]),
  ],
})
export class AuthModule {}
