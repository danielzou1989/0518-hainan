import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';
import { UserEntity } from './user.entity';

export type IntakeSubmissionStatus =
  | 'submitted'
  | 'in_review'
  | 'completed'
  | 'rejected';

@Entity({ name: 'intake_submissions' })
export class IntakeSubmissionEntity extends BaseEntity {
  @Index()
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId!: string | null;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity | null;

  @Column({ name: 'submission_type', type: 'varchar', length: 64 })
  submissionType!: string;

  @Column({ name: 'status', type: 'varchar', length: 32, default: 'submitted' })
  status!: IntakeSubmissionStatus;

  @Column({ name: 'summary', type: 'varchar', length: 255 })
  summary!: string;

  @Column({ name: 'payload', type: 'jsonb', default: {} })
  payload!: Record<string, unknown>;

  @Column({ name: 'handled_by_id', type: 'uuid', nullable: true })
  handledById!: string | null;

  @Column({ name: 'handled_at', type: 'timestamptz', nullable: true })
  handledAt!: Date | null;

  @Column({ name: 'admin_note', type: 'text', nullable: true })
  adminNote!: string | null;
}
