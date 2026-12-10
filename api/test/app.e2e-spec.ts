import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../src/prisma.service';

const category = { id: 1, name: 'Temple', description: 'Historic sites' };
const place = {
  id: 1,
  categoryId: 1,
  name: 'Angkor Wat',
  province: 'Siem Reap',
  description: 'A temple complex',
  estimatedCost: 37,
  imageUrl: 'https://example.com/angkor.jpg',
  category,
};
const prismaMock = {
  category: {
    findMany: jest.fn().mockResolvedValue([category]),
    findUnique: jest.fn(({ where }: { where: { id: number } }) => Promise.resolve(where.id === 1 ? category : null)),
  },
  place: {
    findMany: jest.fn().mockResolvedValue([place]),
    findUnique: jest.fn(({ where }: { where: { id: number } }) => Promise.resolve(where.id === 1 ? place : null)),
  },
};

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).overrideProvider(PrismaService).useValue(prismaMock).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/api')
      .expect(200)
      .expect('Hello World!');
  });

  it('GET /api/categories returns all categories', () => request(app.getHttpServer()).get('/api/categories').expect(200).expect([category]));
  it('GET /api/categories/1 returns a category', () => request(app.getHttpServer()).get('/api/categories/1').expect(200).expect(category));
  it('GET /api/categories/999 returns 404', () => request(app.getHttpServer()).get('/api/categories/999').expect(404));
  it('GET /api/places returns places with category information', () => request(app.getHttpServer()).get('/api/places').expect(200).expect([place]));
  it('GET /api/places/1 returns a place with category information', () => request(app.getHttpServer()).get('/api/places/1').expect(200).expect(place));
  it('GET /api/places/999 returns 404', () => request(app.getHttpServer()).get('/api/places/999').expect(404));

  afterEach(async () => {
    await app.close();
  });
});
