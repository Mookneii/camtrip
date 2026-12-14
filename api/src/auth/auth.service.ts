import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { sign } from 'jsonwebtoken';
import * as argon2 from 'argon2';
import { promisify } from 'node:util';
import { scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { PrismaService } from '../prisma.service';

const scrypt = promisify(scryptCallback);

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  private get jwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
      throw new Error('JWT_SECRET must be set to a random value with at least 32 characters.');
    }
    return secret;
  }

  private issueToken(user: { id: number; email: string; role: string }) {
    return sign({ sub: user.id, email: user.email, role: user.role }, this.jwtSecret, {
      algorithm: 'HS256',
      expiresIn: '8h',
    });
  }

  async register(input: { name: string; email: string; password: string }) {
    void this.jwtSecret;
    const email = input.email.trim().toLowerCase();
    if (await this.prisma.user.findUnique({ where: { email } })) {
      throw new ConflictException('An account with this email already exists.');
    }
    const passwordHash = await argon2.hash(input.password, { type: argon2.argon2id });
    const user = await this.prisma.user.create({
      data: { name: input.name.trim(), email, passwordHash },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    return { user, accessToken: this.issueToken(user) };
  }

  async login(input: { email: string; password: string }) {
    void this.jwtSecret;
    const email = input.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid email or password.');

    let valid = false;
    if (user.passwordHash.startsWith('$argon2')) {
      valid = await argon2.verify(user.passwordHash, input.password);
    } else {
      const [scheme, salt, stored] = user.passwordHash.split(':');
      if (scheme === 'scrypt' && salt && stored) {
        const actual = await scrypt(input.password, salt, 64) as Buffer;
        const expected = Buffer.from(stored, 'hex');
        valid = actual.length === expected.length && timingSafeEqual(actual, expected);
        if (valid) await this.prisma.user.update({ where: { id: user.id }, data: { passwordHash: await argon2.hash(input.password, { type: argon2.argon2id }) } });
      }
    }
    if (!valid) throw new UnauthorizedException('Invalid email or password.');

    const profile = { id: user.id, name: user.name, email: user.email, role: user.role };
    return { user: profile, accessToken: this.issueToken(profile) };
  }
}
