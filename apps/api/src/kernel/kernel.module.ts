import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from '../auth/auth.module';
import { StorageModule } from '../storage/storage.module';
import { ContentItemEntity } from './entities/content-item.entity';
import { LocaleEntity } from './entities/locale.entity';
import { MediaAssetEntity } from './entities/media-asset.entity';
import { RecommendationSlotEntity } from './entities/recommendation-slot.entity';
import { SiteSettingEntity } from './entities/site-setting.entity';
import { TagEntity } from './entities/tag.entity';
import { TaxonomyEntity } from './entities/taxonomy.entity';
import { WorkflowTransitionEntity } from './entities/workflow-transition.entity';
import { KernelController } from './kernel.controller';
import { KernelService } from './kernel.service';
import { PublicController } from './public.controller';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      LocaleEntity,
      TaxonomyEntity,
      TagEntity,
      RecommendationSlotEntity,
      MediaAssetEntity,
      ContentItemEntity,
      WorkflowTransitionEntity,
      SiteSettingEntity,
    ]),
    StorageModule,
  ],
  controllers: [KernelController, PublicController],
  providers: [KernelService],
  exports: [KernelService],
})
export class KernelModule {}
