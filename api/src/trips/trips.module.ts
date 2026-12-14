import { Module } from '@nestjs/common';
import { TripsController, TripItemsController } from './trips.controller';
import { TripsService } from './trips.service';

@Module({ controllers: [TripsController, TripItemsController], providers: [TripsService] })
export class TripsModule {}
