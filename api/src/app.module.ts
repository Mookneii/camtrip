import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { CategoriesModule } from './categories/categories.module';
import { PlacesModule } from './places/places.module';
import { AuthModule } from './auth/auth.module';
import { TripsModule } from './trips/trips.module';

@Module({
  imports: [PrismaModule, AuthModule, CategoriesModule, PlacesModule, TripsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
