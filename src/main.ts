import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import dotenv from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { SeedService } from './seed/seed.service';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

dotenv.config();
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.set('query parser', 'extended');
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  app.enableCors({
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT'],
    origin: [
      'http://localhost:5173',
      'http://localhost:3000',
      'https://attendance-system-frontend-puce.vercel.app/',
    ],
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Attendance Management System')
    .setDescription(
      'The Attendance Management System API for managing attendance',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
  const seeder = app.get(SeedService);

  await seeder.ensureAdmin();
}

void bootstrap();
