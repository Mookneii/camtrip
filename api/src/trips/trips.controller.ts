import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthUser } from '../auth/auth.types';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { CreateTripItemDto } from './dto/create-trip-item.dto';
import { TripsService } from './trips.service';

@Controller('trips')
@UseGuards(JwtAuthGuard)
export class TripsController {
  constructor(private readonly trips: TripsService) {}
  @Get() findAll(@CurrentUser() user: AuthUser) { return this.trips.findAll(user); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) { return this.trips.findOne(id, user); }
  @Get(':id/items') listItems(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) { return this.trips.listItems(id, user); }
  @Post(':id/items') createItem(@Param('id', ParseIntPipe) id: number, @Body() body: CreateTripItemDto, @CurrentUser() user: AuthUser) { return this.trips.createItem(id, body, user); }
  @Post() create(@Body() body: CreateTripDto, @CurrentUser() user: AuthUser) { return this.trips.create(body, user); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateTripDto, @CurrentUser() user: AuthUser) { return this.trips.update(id, body, user); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) { return this.trips.remove(id, user); }
}

@Controller('trip-items')
@UseGuards(JwtAuthGuard)
export class TripItemsController {
  constructor(private readonly trips: TripsService) {}
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) { return this.trips.removeItem(id, user); }
}
