import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthConfig } from 'src/config/auth.config';
import { IJwtPayload } from '../interface/jwtPayload.interface';
import { AuthService } from '../services/auth.service';
import { TUserRequest } from '../types/userRequest.type';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject(AuthConfig.KEY)
    private readonly authConfig: ConfigType<typeof AuthConfig>,
    private readonly authService: AuthService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: authConfig.secret!,
      ignoreExpiration: false,
    });
  }

  validate(payload: IJwtPayload): Promise<TUserRequest> {
    const { id } = payload;
    return this.authService.validateJwtUser(id);
  }
}
