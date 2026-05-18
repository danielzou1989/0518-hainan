import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

import { AppConfig } from '../config/env';

@Injectable()
export class HealthService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly configService: ConfigService<AppConfig, true>,
  ) {}

  async getHealth() {
    let database: 'up' | 'down' = 'down';

    try {
      await this.dataSource.query('SELECT 1');
      database = 'up';
    } catch {
      database = 'down';
    }

    return {
      status: database === 'up' ? 'ok' : 'degraded',
      app: this.configService.get('APP_NAME', { infer: true }),
      timestamp: new Date().toISOString(),
      services: {
        database,
        storageBucket: this.configService.get('S3_BUCKET', { infer: true }),
      },
    };
  }
}
