import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';
import { PublicationState, WorkflowAction } from '../kernel.types';

@Entity({ name: 'workflow_transitions' })
export class WorkflowTransitionEntity extends BaseEntity {
  @Index()
  @Column({ name: 'content_item_id', type: 'uuid' })
  contentItemId!: string;

  @Column({ name: 'from_state', type: 'varchar', length: 32 })
  fromState!: PublicationState;

  @Column({ name: 'to_state', type: 'varchar', length: 32 })
  toState!: PublicationState;

  @Column({ type: 'varchar', length: 32 })
  action!: WorkflowAction;

  @Column({ name: 'comment', type: 'text', nullable: true })
  comment!: string | null;

  @Column({ name: 'actor_id', type: 'uuid' })
  actorId!: string;

  @Column({ name: 'actor_name', type: 'varchar', length: 120 })
  actorName!: string;
}
