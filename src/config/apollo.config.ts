import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

export const ApolloConfig: ApolloDriverConfig = {
  driver: ApolloDriver,
  autoSchemaFile: true,
  debug: true,
  playground: true,
};
