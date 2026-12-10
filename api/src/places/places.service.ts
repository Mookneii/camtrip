import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma.service';

export interface PlaceFilters { province?: string; categoryId?: number; search?: string }

@Injectable()
export class PlacesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters: PlaceFilters = {}) {
    const where: Prisma.PlaceWhereInput = {};
    if (filters.province) where.province = { contains: filters.province, mode: 'insensitive' };
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { province: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }
    const places = await this.prisma.place.findMany({ where, include: { category: true }, orderBy: { id: 'asc' } });
    return places.map((place) => ({ ...place, estimatedCost: Number(place.estimatedCost) }));
  }

  async findOne(id: number) {
    const place = await this.prisma.place.findUnique({ where: { id }, include: { category: true } });
    if (!place) throw new NotFoundException(`Place ${id} was not found.`);
    return { ...place, estimatedCost: Number(place.estimatedCost) };
  }
}
