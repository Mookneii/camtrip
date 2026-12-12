import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { PlacesService } from './places.service';
import { CreatePlaceDto } from './dto/create-place.dto';

@Controller('places')
export class PlacesController {
  constructor(private readonly placesService: PlacesService) {}

  @Post() create(@Body() body: CreatePlaceDto) { return this.placesService.create(body); }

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
