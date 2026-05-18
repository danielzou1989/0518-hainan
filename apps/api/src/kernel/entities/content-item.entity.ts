import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';
import { PublicationState } from '../kernel.types';

@Entity({ name: 'content_items' })
@Index(['contentType', 'localeCode', 'slug'], { unique: true })
export class ContentItemEntity extends BaseEntity {
  @Column({ name: 'content_type', type: 'varchar', length: 64 })
  contentType!: string;

  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ type: 'varchar', length: 255 })
  slug!: string;

  @Column({ type: 'text', nullable: true })
  summary!: string | null;

  @Column({ type: 'text', default: '' })
  body!: string;

  @Column({ name: 'locale_code', type: 'varchar', length: 16, default: 'zh-CN' })
  localeCode!: string;

  @Column({ name: 'publication_state', type: 'varchar', length: 32, default: 'draft' })
  publicationState!: PublicationState;

  @Column({ name: 'seo_title', type: 'varchar', length: 255, nullable: true })
  seoTitle!: string | null;

  @Column({ name: 'seo_description', type: 'text', nullable: true })
  seoDescription!: string | null;

  @Column({
    name: 'canonical_path',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  canonicalPath!: string | null;

  @Column({
    name: 'taxonomy_ids',
    type: 'text',
    array: true,
    default: () => "'{}'",
  })
  taxonomyIds!: string[];

  @Column({
    name: 'tag_ids',
    type: 'text',
    array: true,
    default: () => "'{}'",
  })
  tagIds!: string[];

  @Column({
    name: 'attachment_ids',
    type: 'text',
    array: true,
    default: () => "'{}'",
  })
  attachmentIds!: string[];

  @Column({
    name: 'recommendation_slot_ids',
    type: 'text',
    array: true,
    default: () => "'{}'",
  })
  recommendationSlotIds!: string[];

  @Column({ name: 'metadata', type: 'jsonb', default: () => "'{}'::jsonb" })
  metadata!: Record<string, unknown>;

  @Column({ name: 'created_by_id', type: 'uuid', nullable: true })
  createdById!: string | null;

  @Column({ name: 'updated_by_id', type: 'uuid', nullable: true })
  updatedById!: string | null;

  @Column({ name: 'submitted_at', type: 'timestamptz', nullable: true })
  submittedAt!: Date | null;

  @Column({ name: 'approved_at', type: 'timestamptz', nullable: true })
  approvedAt!: Date | null;

  @Column({ name: 'rejected_at', type: 'timestamptz', nullable: true })
  rejectedAt!: Date | null;

  @Column({ name: 'published_at', type: 'timestamptz', nullable: true })
  publishedAt!: Date | null;

  @Column({ name: 'last_workflow_comment', type: 'text', nullable: true })
  lastWorkflowComment!: string | null;
}
