import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');
  console.log('JWT_SECRET =', process.env.JWT_SECRET);

  await app.listen(3000);
}
bootstrap();
