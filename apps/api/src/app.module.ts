import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { randomUUID } from 'node:crypto';

import { AuthModule } from './auth/auth.module';
import { validateEnv } from './config/env';
import { DatabaseModule } from './database/database.module';
import { EnterpriseModule } from './enterprise/enterprise.module';
import { HealthModule } from './health/health.module';
import { KernelModule } from './kernel/kernel.module';
import { RequestLoggingInterceptor } from './logging/request-logging.interceptor';
import { StorageModule } from './storage/storage.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: validateEnv,
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
        genReqId: (req, res) => {
          const incoming = req.headers['x-request-id'];
          const requestId = Array.isArray(incoming) ? incoming[0] : incoming;
          if (requestId) {
            res.setHeader('x-request-id', requestId);
            return requestId;
          }

          const generated = randomUUID();
          res.setHeader('x-request-id', generated);
          return generated;
        },
        customProps: () => ({
          service: 'api',
        }),
      },
    }),
    DatabaseModule,
    StorageModule,
    HealthModule,
    AuthModule,
    EnterpriseModule,
    KernelModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestLoggingInterceptor,
    },
  ],
})
export class AppModule {}
