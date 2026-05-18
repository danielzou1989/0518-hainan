import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';

@Entity({ name: 'taxonomies' })
export class TaxonomyEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 120 })
  slug!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'locale_code', type: 'varchar', length: 16, default: 'zh-CN' })
  localeCode!: string;

  @Column({ name: 'parent_id', type: 'uuid', nullable: true })
  parentId!: string | null;

  @Column({ name: 'sort_order', type: 'integer', default: 0 })
  sortOrder!: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
