import 'reflect-metadata';
import { Controller, Get, Header, Module, NotFoundException, Param, ServiceUnavailableException } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import documents = require('./documents.json');

@Controller('documents')
class DocumentsController {
  @Get(':id')
  @Header('Cache-Control', 'no-store')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  getDocument(@Param('id') id: string): string {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > documents.length) {
      throw new NotFoundException('Document not found');
    }
    const roll = Math.random();
    if (roll < 0.05) return '';
    if (roll < 0.10) throw new ServiceUnavailableException();

    return documents[Number(id) - 1];
  }
}

@Module({ controllers: [DocumentsController] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000, 'localhost');
}

void bootstrap();
