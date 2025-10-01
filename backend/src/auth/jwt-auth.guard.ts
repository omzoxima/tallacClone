import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const auth = req.headers['authorization'] || '';
    const m = String(auth).match(/Bearer\s+(.+)/i);
    if (!m) throw new UnauthorizedException('No token');
    try {
      const payload = jwt.verify(m[1], process.env.JWT_SECRET || 'changeme') as any;
      req.user = { userId: payload.sub, email: payload.email, role: payload.role };
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
