import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() { return this.prisma.category.findMany({ orderBy: { id: 'asc' } }); }

  create(data: CreateCategoryDto) { return this.prisma.category.create({ data }); }

  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException(`Category ${id} was not found.`);
    return category;
  }
}
