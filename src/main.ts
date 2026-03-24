import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { validationOptions } from './common/pipes/validation-options';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe(validationOptions))
  app.setGlobalPrefix("api")

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1'
  })
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
