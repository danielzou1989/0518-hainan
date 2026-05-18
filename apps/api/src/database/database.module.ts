import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppConfig } from '../config/env';
import { OperationLogEntity } from './entities/operation-log.entity';
import { OperationLogModule } from './operation-log.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<AppConfig, true>) => ({
        type: 'postgres',
        host: configService.get('POSTGRES_HOST', { infer: true }),
        port: configService.get('POSTGRES_PORT', { infer: true }),
        username: configService.get('POSTGRES_USER', { infer: true }),
        password: configService.get('POSTGRES_PASSWORD', { infer: true }),
        database: configService.get('POSTGRES_DB', { infer: true }),
        autoLoadEntities: true,
        synchronize: false,
        migrationsRun: false,
        entities: [OperationLogEntity],
        migrations: ['dist/database/migrations/*.js'],
      }),
    }),
    OperationLogModule,
  ],
  exports: [TypeOrmModule, OperationLogModule],
})
export class DatabaseModule {}
