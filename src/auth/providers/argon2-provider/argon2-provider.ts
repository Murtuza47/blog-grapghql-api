import { Injectable } from '@nestjs/common';
import { HashingProvider } from '../hashing-provider/hashing-provider';
import * as argon2 from 'argon2';

@Injectable()
export class Argon2Provider implements HashingProvider {
  async hashPassword(password: string): Promise<string> {
    return await argon2.hash(password);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return await argon2.verify(hash, password);
  }
}
