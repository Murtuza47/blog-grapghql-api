import * as path from 'path';
import { registerAs } from '@nestjs/config';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';

export const DatabaseConfig = registerAs(
  'database',
  (): PostgresConnectionOptions => ({
    type:
      (process.env.DB_TYPE as PostgresConnectionOptions['type']) ?? 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
    entities: [path.resolve(__dirname, '..') + '/**/*.entity{.ts,.js}'],
  }),
);
