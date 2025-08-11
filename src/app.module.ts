import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { ProfileModule } from './profile/profile.module';
import { PostModule } from './post/post.module';
import { TagModule } from './tag/tag.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DatabaseConfig } from './config/database.config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloConfig } from './config/apollo.config';
import { ApolloDriverConfig } from '@nestjs/apollo';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    UserModule,
    ProfileModule,
    PostModule,
    TagModule,
    ConfigModule.forRoot({ isGlobal: true, load: [DatabaseConfig] }),
    GraphQLModule.forRoot<ApolloDriverConfig>(ApolloConfig),
    TypeOrmModule.forRootAsync({
      useFactory: DatabaseConfig,
    }),
    AuthModule,
  ],
})
export class AppModule {}
