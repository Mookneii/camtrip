import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { verify } from 'jsonwebtoken';
import type { Request } from 'express';
import type { AuthUser } from './auth.types';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request & { user?: AuthUser }>();
    const authorization = request.headers.authorization;
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : undefined;
    if (!token) throw new UnauthorizedException('A bearer token is required.');

    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) throw new UnauthorizedException('Authentication is not configured.');
    try {
      const payload = verify(token, secret, { algorithms: ['HS256'] });
      if (typeof payload === 'string' || typeof payload.sub !== 'number' || typeof payload.email !== 'string' || (payload.role !== 'TRAVELER' && payload.role !== 'ADMIN')) {
        throw new Error('Invalid token payload');
      }
      request.user = { id: payload.sub, email: payload.email, role: payload.role };
      return true;
    } catch {
      throw new UnauthorizedException('The bearer token is invalid or expired.');
    }
  }
}
