import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from '../../auth/auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | string[] | undefined>;
      user?: unknown;
    }>();
    const token = this.extractToken(request.headers);

    if (!token) {
      throw new UnauthorizedException('Missing session token');
    }

    request.user = await this.authService.authenticate(token);
    return true;
  }

  private extractToken(headers: Record<string, string | string[] | undefined>) {
    const authorization = headers.authorization;
    const headerValue = Array.isArray(authorization)
      ? authorization[0]
      : authorization;

    if (headerValue?.startsWith('Bearer ')) {
      return headerValue.slice('Bearer '.length);
    }

    const sessionToken = headers['x-session-token'];
    return Array.isArray(sessionToken) ? sessionToken[0] : sessionToken;
  }
}
