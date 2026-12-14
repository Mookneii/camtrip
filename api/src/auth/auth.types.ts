import type { Role } from '../generated/prisma/client';

export interface AuthUser {
  id: number;
  email: string;
  role: Role;
}
