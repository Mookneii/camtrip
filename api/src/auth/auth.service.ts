import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { PrismaService } from '../prisma.service';

const scrypt = promisify(scryptCallback);

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(input: { name: string; email: string; password: string }) {
    const email = input.email.trim().toLowerCase();
    if (await this.prisma.user.findUnique({ where: { email } })) {
      throw new ConflictException('An account with this email already exists.');
    }
    const salt = randomBytes(16).toString('hex');
    const hash = (await scrypt(input.password, salt, 64)) as Buffer;
    const user = await this.prisma.user.create({
      data: { name: input.name.trim(), email, passwordHash: `scrypt:${salt}:${hash.toString('hex')}` },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    return user;
  }

  async login(input: { email: string; password: string }) {
    const email = input.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });
    const [scheme, salt, stored] = user?.passwordHash.split(':') ?? [];
    if (!user || scheme !== 'scrypt' || !salt || !stored) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    const actual = (await scrypt(input.password, salt, 64)) as Buffer;
    const expected = Buffer.from(stored, 'hex');
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }
}
