import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { PlacesService } from './places.service';
import { CreatePlaceDto } from './dto/create-place.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('places')
export class PlacesController {
  constructor(private readonly placesService: PlacesService) {}

  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('ADMIN') create(@Body() body: CreatePlaceDto) { return this.placesService.create(body); }

  @Get()
  findAll(@Query('province') province?: string, @Query('categoryId') categoryId?: string, @Query('search') search?: string) {
    let parsedCategoryId: number | undefined;
    if (categoryId !== undefined) {
      parsedCategoryId = Number(categoryId);
      if (!Number.isInteger(parsedCategoryId) || parsedCategoryId < 1) {
        throw new BadRequestException('categoryId must be a positive integer.');
      }
    }
    return this.placesService.findAll({ province, categoryId: parsedCategoryId, search });
  }

  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.placesService.findOne(id); }
}
