import { BadRequestException, Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { PlacesService } from './places.service';

@Controller('places')
export class PlacesController {
  constructor(private readonly placesService: PlacesService) {}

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
