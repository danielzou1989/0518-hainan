import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';

@Entity({ name: 'recommendation_slots' })
export class RecommendationSlotEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 120 })
  key!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'varchar', length: 64 })
  placement!: string;

  @Column({ name: 'max_items', type: 'integer', default: 8 })
  maxItems!: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
