import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module';

function expandLocalOrigins(origins: string[]) {
  const expanded = new Set(origins);

  for (const origin of origins) {
    try {
      const url = new URL(origin);
      if (url.hostname === 'localhost') {
        url.hostname = '127.0.0.1';
        expanded.add(url.toString().replace(/\/$/, ''));
      } else if (url.hostname === '127.0.0.1') {
        url.hostname = 'localhost';
        expanded.add(url.toString().replace(/\/$/, ''));
      }
    } catch {
      expanded.add(origin);
    }
  }

  return Array.from(expanded);
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));
  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: expandLocalOrigins([
      process.env.APP_URL ?? 'http://localhost:3000',
      process.env.ADMIN_URL ?? 'http://localhost:5173',
    ]),
    credentials: false,
  });
  app.enableShutdownHooks();

  const port = process.env.PORT ? Number(process.env.PORT) : 4000;
  await app.listen(port);
}

void bootstrap();
