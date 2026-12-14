import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get() findAll() { return this.categoriesService.findAll(); }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('ADMIN') create(@Body() body: CreateCategoryDto) { return this.categoriesService.create(body); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.categoriesService.findOne(id); }
}
