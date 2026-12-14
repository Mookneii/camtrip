import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import type { AuthUser } from '../auth/auth.types';
import type { CreateTripDto } from './dto/create-trip.dto';
import type { UpdateTripDto } from './dto/update-trip.dto';
import type { CreateTripItemDto } from './dto/create-trip-item.dto';

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(user: AuthUser) {
    const trips = await this.prisma.trip.findMany({ where: user.role === 'ADMIN' ? {} : { userId: user.id }, orderBy: { startDate: 'asc' } });
    return trips.map((trip) => ({ ...trip, budget: Number(trip.budget) }));
  }

  async findOne(id: number, user: AuthUser) {
    const trip = await this.prisma.trip.findUnique({ where: { id }, include: { items: { include: { place: true }, orderBy: { visitOrder: 'asc' } } } });
    if (!trip) throw new NotFoundException(`Trip ${id} was not found.`);
    this.assertOwner(trip.userId, user);
    return { ...trip, budget: Number(trip.budget), items: trip.items.map((item) => ({ ...item, estimatedCost: Number(item.estimatedCost), place: { ...item.place, estimatedCost: Number(item.place.estimatedCost) } })) };
  }

  async create(input: CreateTripDto, user: AuthUser) {
    if (input.endDate < input.startDate) throw new BadRequestException('End date must not be before start date.');
    const trip = await this.prisma.trip.create({ data: { ...input, startDate: new Date(input.startDate), endDate: new Date(input.endDate), userId: user.id } });
    return { ...trip, budget: Number(trip.budget) };
  }

  async update(id: number, input: UpdateTripDto, user: AuthUser) {
    const trip = await this.prisma.trip.findUnique({ where: { id }, select: { userId: true } });
    if (!trip) throw new NotFoundException(`Trip ${id} was not found.`);
    this.assertOwner(trip.userId, user);
    const startDate = input.startDate ? new Date(input.startDate) : undefined;
    const endDate = input.endDate ? new Date(input.endDate) : undefined;
    const existing = await this.prisma.trip.findUniqueOrThrow({ where: { id }, select: { startDate: true, endDate: true } });
    if ((endDate ?? existing.endDate) < (startDate ?? existing.startDate)) throw new BadRequestException('End date must not be before start date.');
    const updated = await this.prisma.trip.update({ where: { id }, data: { ...input, startDate, endDate } });
    return { ...updated, budget: Number(updated.budget) };
  }

  async remove(id: number, user: AuthUser) {
    const trip = await this.prisma.trip.findUnique({ where: { id }, select: { userId: true } });
    if (!trip) throw new NotFoundException(`Trip ${id} was not found.`);
    this.assertOwner(trip.userId, user);
    await this.prisma.trip.delete({ where: { id } });
    return { deleted: true };
  }

  async assertTripOwner(id: number, user: AuthUser) {
    const trip = await this.prisma.trip.findUnique({ where: { id }, select: { userId: true } });
    if (!trip) throw new NotFoundException(`Trip ${id} was not found.`);
    this.assertOwner(trip.userId, user);
  }

  async listItems(id: number, user: AuthUser) {
    await this.assertTripOwner(id, user);
    const items = await this.prisma.tripItem.findMany({ where: { tripId: id }, include: { place: true }, orderBy: { visitOrder: 'asc' } });
    return items.map((item) => ({ ...item, estimatedCost: Number(item.estimatedCost), place: { ...item.place, estimatedCost: Number(item.place.estimatedCost) } }));
  }

  async createItem(id: number, input: CreateTripItemDto, user: AuthUser) {
    await this.assertTripOwner(id, user);
    const item = await this.prisma.tripItem.create({ data: { ...input, tripId: id, visitDate: new Date(input.visitDate) }, include: { place: true } });
    return { ...item, estimatedCost: Number(item.estimatedCost), place: { ...item.place, estimatedCost: Number(item.place.estimatedCost) } };
  }

  async removeItem(itemId: number, user: AuthUser) {
    const item = await this.prisma.tripItem.findUnique({ where: { id: itemId }, include: { trip: { select: { userId: true } } } });
    if (!item) throw new NotFoundException(`Trip item ${itemId} was not found.`);
    this.assertOwner(item.trip.userId, user);
    await this.prisma.tripItem.delete({ where: { id: itemId } });
    return { deleted: true };
  }

  private assertOwner(ownerId: number, user: AuthUser) {
    if (user.role !== 'ADMIN' && ownerId !== user.id) throw new ForbiddenException('You do not own this resource.');
  }
}
