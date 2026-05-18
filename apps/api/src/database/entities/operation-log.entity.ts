import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from './base.entity';

@Entity({ name: 'operation_logs' })
export class OperationLogEntity extends BaseEntity {
  @Index()
  @Column({ name: 'request_id', length: 128 })
  requestId!: string;

  @Column({ name: 'method', length: 16 })
  method!: string;

  @Column({ name: 'path', length: 512 })
  path!: string;

  @Column({ name: 'status_code', type: 'int' })
  statusCode!: number;

  @Column({ name: 'duration_ms', type: 'int' })
  durationMs!: number;

  @Column({ name: 'actor_id', type: 'varchar', length: 128, nullable: true })
  actorId!: string | null;

  @Column({ name: 'actor_type', type: 'varchar', length: 64, nullable: true })
  actorType!: string | null;

  @Column({ name: 'ip_address', type: 'varchar', length: 128, nullable: true })
  ipAddress!: string | null;

  @Column({ name: 'user_agent', type: 'varchar', length: 512, nullable: true })
  userAgent!: string | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage!: string | null;
}
