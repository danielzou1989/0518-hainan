import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OperationLogEntity } from './entities/operation-log.entity';

export interface OperationLogPayload {
  requestId: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  actorId?: string | null;
  actorType?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  errorMessage?: string | null;
}

@Injectable()
export class OperationLogService {
  constructor(
    @InjectRepository(OperationLogEntity)
    private readonly operationLogRepository: Repository<OperationLogEntity>,
  ) {}

  async record(payload: OperationLogPayload) {
    try {
      await this.operationLogRepository.save(
        this.operationLogRepository.create({
          ...payload,
          actorId: payload.actorId ?? null,
          actorType: payload.actorType ?? null,
          ipAddress: payload.ipAddress ?? null,
          userAgent: payload.userAgent ?? null,
          errorMessage: payload.errorMessage ?? null,
        }),
      );
    } catch {
      // Logging persistence must not break API availability.
    }
  }
}
