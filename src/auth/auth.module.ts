import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { HashingProvider } from './providers/hashing-provider/hashing-provider';
import { Argon2Provider } from './providers/argon2-provider/argon2-provider';
import { UserModule } from '../user/user.module';
import { AuthResolver } from './resolvers/auth.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/user.entity';

@Module({
  providers: [
    AuthService,
    AuthResolver,
    {
      provide: HashingProvider,
      useClass: Argon2Provider,
    },
  ],
  imports: [TypeOrmModule.forFeature([User]), UserModule],
})
export class AuthModule {}
