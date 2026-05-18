import 'reflect-metadata';
import path from 'node:path';
import { DataSource } from 'typeorm';

import { BookmarkEntity } from '../auth/entities/bookmark.entity';
import { IntakeSubmissionEntity } from '../auth/entities/intake-submission.entity';
import { SessionTokenEntity } from '../auth/entities/session-token.entity';
import { UserEntity } from '../auth/entities/user.entity';
import { validateEnv } from '../config/env';
import { ContentItemEntity } from '../kernel/entities/content-item.entity';
import { LocaleEntity } from '../kernel/entities/locale.entity';
import { MediaAssetEntity } from '../kernel/entities/media-asset.entity';
import { RecommendationSlotEntity } from '../kernel/entities/recommendation-slot.entity';
import { SiteSettingEntity } from '../kernel/entities/site-setting.entity';
import { TagEntity } from '../kernel/entities/tag.entity';
import { TaxonomyEntity } from '../kernel/entities/taxonomy.entity';
import { WorkflowTransitionEntity } from '../kernel/entities/workflow-transition.entity';
import { OperationLogEntity } from './entities/operation-log.entity';

const env = validateEnv(process.env);

export default new DataSource({
  type: 'postgres',
  host: env.POSTGRES_HOST,
  port: env.POSTGRES_PORT,
  username: env.POSTGRES_USER,
  password: env.POSTGRES_PASSWORD,
  database: env.POSTGRES_DB,
  entities: [
    UserEntity,
    SessionTokenEntity,
    BookmarkEntity,
    IntakeSubmissionEntity,
    OperationLogEntity,
    LocaleEntity,
    TaxonomyEntity,
    TagEntity,
    RecommendationSlotEntity,
    MediaAssetEntity,
    ContentItemEntity,
    WorkflowTransitionEntity,
    SiteSettingEntity,
  ],
  migrations: [
    path.join(__dirname, 'migrations/*.ts'),
    path.join(__dirname, 'migrations/*.js'),
  ],
});
