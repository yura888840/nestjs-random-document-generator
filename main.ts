import 'reflect-metadata';
import { Controller, Get, Header, Module, NotFoundException, Param } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import documents = require('./documents.json');

@Controller('documents')
class DocumentsController {
  @Get(':id')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  getDocument(@Param('id') id: string): string {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > documents.length) {
      throw new NotFoundException('Document not found');
    }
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
