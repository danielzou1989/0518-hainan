import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { In, Repository } from 'typeorm';

import { AuthenticatedUser } from '../auth/auth.types';
import { IntakeSubmissionEntity } from '../auth/entities/intake-submission.entity';
import { StorageService } from '../storage/storage.service';
import { CONTENT_MODELS, getContentModelByType } from './content-models';
import { ContentItemEntity } from './entities/content-item.entity';
import { LocaleEntity } from './entities/locale.entity';
import { MediaAssetEntity } from './entities/media-asset.entity';
import { RecommendationSlotEntity } from './entities/recommendation-slot.entity';
import { SiteSettingEntity } from './entities/site-setting.entity';
import { TagEntity } from './entities/tag.entity';
import { TaxonomyEntity } from './entities/taxonomy.entity';
import { WorkflowTransitionEntity } from './entities/workflow-transition.entity';
import { PublicationState, WorkflowAction } from './kernel.types';

const PUBLIC_MODULES = [
  { key: 'policy', title: '政策中枢', path: 'policy' },
  { key: 'service-hall', title: '办事大厅', path: 'service-hall' },
  { key: 'park-collaboration', title: '园对园合作', path: 'park-collaboration' },
  { key: 'project-opportunities', title: '商机项目', path: 'project-opportunities' },
  {
    key: 'professional-services',
    title: '专业服务',
    path: 'professional-services',
  },
  { key: 'training', title: '活动培训', path: 'training' },
  { key: 'risk', title: '风险预警', path: 'risk' },
  { key: 'data', title: '数据资讯', path: 'data' },
  { key: 'enterprise-center', title: '企业中心', path: 'enterprise', nonLocale: true },
  { key: 'consulting-entry', title: '咨询入口', path: 'apply' },
  { key: 'government-enterprise', title: '政企对接', path: 'government-enterprise' },
  { key: 'case', title: '企业案例', path: 'case' },
] as const;

const HOMEPAGE_SLOT_DEFAULTS = [
  {
    key: 'homepage.hero',
    name: '首页焦点轮播',
    description: '用于首页首屏 banner 轮播位',
    maxItems: 5,
  },
  {
    key: 'homepage.quick-entry',
    name: '首页快捷入口',
    description: '用于首页快捷任务入口',
    maxItems: 8,
  },
  {
    key: 'homepage.recommended',
    name: '首页综合推荐',
    description: '用于首页综合推荐内容区',
    maxItems: 12,
  },
  {
    key: 'homepage.info-publishing',
    name: '首页信息发布',
    description: '用于活动、项目、展会、政策动态和研究报告',
    maxItems: 10,
  },
  {
    key: 'homepage.frequent-services',
    name: '首页高频办事',
    description: '用于投资、贸易、数据、资金和通用办事事项',
    maxItems: 10,
  },
  {
    key: 'homepage.park-cooperation',
    name: '首页园对园合作',
    description: '用于园区地图、供需撮合、合作项目和资源库',
    maxItems: 10,
  },
  {
    key: 'homepage.opportunities',
    name: '首页商机项目',
    description: '用于项目库、展会对接、国别指南和合作商机',
    maxItems: 10,
  },
  {
    key: 'homepage.professional-services',
    name: '首页专业服务',
    description: '用于金融、法律财税、合规、海南特色和人才服务',
    maxItems: 10,
  },
  {
    key: 'homepage.training-events',
    name: '首页活动培训',
    description: '用于近期活动、课程、回放和会议展会',
    maxItems: 10,
  },
  {
    key: 'homepage.risk-country',
    name: '首页风险与国别服务',
    description: '用于国别风险、安全指南、合规指引和预警信息',
    maxItems: 10,
  },
  {
    key: 'homepage.data-reports',
    name: '首页数据资讯',
    description: '用于出海数据、行业数据、资讯动态和研究报告',
    maxItems: 10,
  },
  {
    key: 'homepage.government-enterprise',
    name: '首页政企对接',
    description: '用于对接预约、政策解读和对接记录入口',
    maxItems: 8,
  },
  {
    key: 'homepage.enterprise-cases',
    name: '首页企业案例',
    description: '用于成功案例、园区合作案例、服务案例和风险提示案例',
    maxItems: 10,
  },
] as const;

const DEFAULT_HOMEPAGE_SLOT_MAPPING = {
  hero: 'homepage.hero',
  quickEntry: 'homepage.quick-entry',
  recommended: 'homepage.recommended',
  infoPublishing: 'homepage.info-publishing',
  frequentServices: 'homepage.frequent-services',
  parkCooperation: 'homepage.park-cooperation',
  opportunities: 'homepage.opportunities',
  professionalServices: 'homepage.professional-services',
  trainingEvents: 'homepage.training-events',
  riskCountry: 'homepage.risk-country',
  dataReports: 'homepage.data-reports',
  governmentEnterprise: 'homepage.government-enterprise',
  enterpriseCases: 'homepage.enterprise-cases',
} as const;

interface LocaleInput {
  code: string;
  name: string;
  nativeName: string;
  isDefault?: boolean;
  isActive?: boolean;
  sortOrder?: number;
}

interface TaxonomyInput {
  slug?: string;
  name: string;
  description?: string | null;
  localeCode?: string;
  parentId?: string | null;
  sortOrder?: number;
  isActive?: boolean;
}

interface TagInput {
  slug?: string;
  name: string;
  description?: string | null;
  localeCode?: string;
  isActive?: boolean;
}

interface RecommendationSlotInput {
  key?: string;
  name: string;
  description?: string | null;
  placement: string;
  maxItems?: number;
  isActive?: boolean;
}

interface ContentListFilters {
  contentType?: string;
  localeCode?: string;
  publicationState?: PublicationState;
  taxonomyId?: string;
  tagId?: string;
  query?: string;
}

interface ContentItemInput {
  contentType: string;
  title: string;
  slug?: string;
  summary?: string | null;
  body?: string;
  localeCode?: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  canonicalPath?: string | null;
  taxonomyIds?: string[];
  tagIds?: string[];
  attachmentIds?: string[];
  recommendationSlotIds?: string[];
  metadata?: Record<string, unknown>;
}

interface SiteSettingInput {
  key?: string;
  title: string;
  description?: string | null;
  payload: Record<string, unknown>;
}

interface PublicContentFilters {
  localeCode?: string;
  contentType?: string;
  query?: string;
}

interface PublicContentDetailInput {
  localeCode?: string;
  contentType: string;
  slug: string;
}

interface PublicSearchFilters {
  localeCode?: string;
  query: string;
  moduleGroup?: string;
  contentType?: string;
}

@Injectable()
export class KernelService implements OnModuleInit {
  constructor(
    @InjectRepository(LocaleEntity)
    private readonly localeRepository: Repository<LocaleEntity>,
    @InjectRepository(TaxonomyEntity)
    private readonly taxonomyRepository: Repository<TaxonomyEntity>,
    @InjectRepository(TagEntity)
    private readonly tagRepository: Repository<TagEntity>,
    @InjectRepository(RecommendationSlotEntity)
    private readonly recommendationSlotRepository: Repository<RecommendationSlotEntity>,
    @InjectRepository(MediaAssetEntity)
    private readonly mediaAssetRepository: Repository<MediaAssetEntity>,
    @InjectRepository(ContentItemEntity)
    private readonly contentItemRepository: Repository<ContentItemEntity>,
    @InjectRepository(WorkflowTransitionEntity)
    private readonly workflowTransitionRepository: Repository<WorkflowTransitionEntity>,
    @InjectRepository(SiteSettingEntity)
    private readonly siteSettingRepository: Repository<SiteSettingEntity>,
    @InjectRepository(IntakeSubmissionEntity)
    private readonly intakeSubmissionRepository: Repository<IntakeSubmissionEntity>,
    private readonly storageService: StorageService,
  ) {}

  async onModuleInit() {
    await this.ensureDefaults();
  }

  async listLocales() {
    const locales = await this.localeRepository.find({
      order: { sortOrder: 'ASC', name: 'ASC' },
    });

    return locales.map((locale) => this.serializeLocale(locale));
  }

  async createLocale(input: LocaleInput) {
    if (input.isDefault) {
      await this.clearDefaultLocale();
    }

    const locale = await this.localeRepository.save(
      this.localeRepository.create({
        code: input.code.trim(),
        name: input.name.trim(),
        nativeName: input.nativeName.trim(),
        isDefault: input.isDefault ?? false,
        isActive: input.isActive ?? true,
        sortOrder: input.sortOrder ?? 0,
      }),
    );

    return this.serializeLocale(locale);
  }

  async updateLocale(localeId: string, input: Partial<LocaleInput>) {
    const locale = await this.requireLocale(localeId);

    if (input.isDefault) {
      await this.clearDefaultLocale(locale.id);
    }

    if (input.code !== undefined) {
      locale.code = input.code.trim();
    }
    if (input.name !== undefined) {
      locale.name = input.name.trim();
    }
    if (input.nativeName !== undefined) {
      locale.nativeName = input.nativeName.trim();
    }
    if (input.isDefault !== undefined) {
      locale.isDefault = input.isDefault;
    }
    if (input.isActive !== undefined) {
      locale.isActive = input.isActive;
    }
    if (input.sortOrder !== undefined) {
      locale.sortOrder = input.sortOrder;
    }

    await this.localeRepository.save(locale);
    return this.serializeLocale(locale);
  }

  async deleteLocale(localeId: string) {
    await this.localeRepository.delete({ id: localeId });
    return { success: true };
  }

  async listTaxonomies() {
    const items = await this.taxonomyRepository.find({
      order: { sortOrder: 'ASC', name: 'ASC' },
    });

    return items.map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      localeCode: item.localeCode,
      parentId: item.parentId,
      sortOrder: item.sortOrder,
      isActive: item.isActive,
    }));
  }

  async createTaxonomy(input: TaxonomyInput) {
    const taxonomy = await this.taxonomyRepository.save(
      this.taxonomyRepository.create({
        name: input.name.trim(),
        slug: this.ensureSlug(input.slug, input.name),
        description: input.description?.trim() || null,
        localeCode: input.localeCode?.trim() || 'zh-CN',
        parentId: input.parentId || null,
        sortOrder: input.sortOrder ?? 0,
        isActive: input.isActive ?? true,
      }),
    );

    return {
      id: taxonomy.id,
      name: taxonomy.name,
      slug: taxonomy.slug,
      description: taxonomy.description,
      localeCode: taxonomy.localeCode,
      parentId: taxonomy.parentId,
      sortOrder: taxonomy.sortOrder,
      isActive: taxonomy.isActive,
    };
  }

  async updateTaxonomy(taxonomyId: string, input: Partial<TaxonomyInput>) {
    const taxonomy = await this.requireTaxonomy(taxonomyId);

    if (input.name !== undefined) {
      taxonomy.name = input.name.trim();
    }
    if (input.slug !== undefined || input.name !== undefined) {
      taxonomy.slug = this.ensureSlug(input.slug, input.name ?? taxonomy.name);
    }
    if (input.description !== undefined) {
      taxonomy.description = input.description?.trim() || null;
    }
    if (input.localeCode !== undefined) {
      taxonomy.localeCode = input.localeCode.trim();
    }
    if (input.parentId !== undefined) {
      taxonomy.parentId = input.parentId || null;
    }
    if (input.sortOrder !== undefined) {
      taxonomy.sortOrder = input.sortOrder;
    }
    if (input.isActive !== undefined) {
      taxonomy.isActive = input.isActive;
    }

    await this.taxonomyRepository.save(taxonomy);
    return {
      id: taxonomy.id,
      name: taxonomy.name,
      slug: taxonomy.slug,
      description: taxonomy.description,
      localeCode: taxonomy.localeCode,
      parentId: taxonomy.parentId,
      sortOrder: taxonomy.sortOrder,
      isActive: taxonomy.isActive,
    };
  }

  async deleteTaxonomy(taxonomyId: string) {
    await this.taxonomyRepository.delete({ id: taxonomyId });
    return { success: true };
  }

  async listTags() {
    const items = await this.tagRepository.find({
      order: { name: 'ASC' },
    });

    return items.map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      localeCode: item.localeCode,
      isActive: item.isActive,
    }));
  }

  async createTag(input: TagInput) {
    const tag = await this.tagRepository.save(
      this.tagRepository.create({
        name: input.name.trim(),
        slug: this.ensureSlug(input.slug, input.name),
        description: input.description?.trim() || null,
        localeCode: input.localeCode?.trim() || 'zh-CN',
        isActive: input.isActive ?? true,
      }),
    );

    return {
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      localeCode: tag.localeCode,
      isActive: tag.isActive,
    };
  }

  async updateTag(tagId: string, input: Partial<TagInput>) {
    const tag = await this.requireTag(tagId);

    if (input.name !== undefined) {
      tag.name = input.name.trim();
    }
    if (input.slug !== undefined || input.name !== undefined) {
      tag.slug = this.ensureSlug(input.slug, input.name ?? tag.name);
    }
    if (input.description !== undefined) {
      tag.description = input.description?.trim() || null;
    }
    if (input.localeCode !== undefined) {
      tag.localeCode = input.localeCode.trim();
    }
    if (input.isActive !== undefined) {
      tag.isActive = input.isActive;
    }

    await this.tagRepository.save(tag);
    return {
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      localeCode: tag.localeCode,
      isActive: tag.isActive,
    };
  }

  async deleteTag(tagId: string) {
    await this.tagRepository.delete({ id: tagId });
    return { success: true };
  }

  async listRecommendationSlots() {
    const slots = await this.recommendationSlotRepository.find({
      order: { placement: 'ASC', name: 'ASC' },
    });

    return slots.map((slot) => ({
      id: slot.id,
      key: slot.key,
      name: slot.name,
      description: slot.description,
      placement: slot.placement,
      maxItems: slot.maxItems,
      isActive: slot.isActive,
    }));
  }

  async createRecommendationSlot(input: RecommendationSlotInput) {
    const slot = await this.recommendationSlotRepository.save(
      this.recommendationSlotRepository.create({
        key: this.ensureSlug(input.key, input.name),
        name: input.name.trim(),
        description: input.description?.trim() || null,
        placement: input.placement.trim(),
        maxItems: input.maxItems ?? 8,
        isActive: input.isActive ?? true,
      }),
    );

    return {
      id: slot.id,
      key: slot.key,
      name: slot.name,
      description: slot.description,
      placement: slot.placement,
      maxItems: slot.maxItems,
      isActive: slot.isActive,
    };
  }

  async updateRecommendationSlot(
    slotId: string,
    input: Partial<RecommendationSlotInput>,
  ) {
    const slot = await this.requireRecommendationSlot(slotId);

    if (input.name !== undefined) {
      slot.name = input.name.trim();
    }
    if (input.key !== undefined || input.name !== undefined) {
      slot.key = this.ensureSlug(input.key, input.name ?? slot.name);
    }
    if (input.description !== undefined) {
      slot.description = input.description?.trim() || null;
    }
    if (input.placement !== undefined) {
      slot.placement = input.placement.trim();
    }
    if (input.maxItems !== undefined) {
      slot.maxItems = input.maxItems;
    }
    if (input.isActive !== undefined) {
      slot.isActive = input.isActive;
    }

    await this.recommendationSlotRepository.save(slot);
    return {
      id: slot.id,
      key: slot.key,
      name: slot.name,
      description: slot.description,
      placement: slot.placement,
      maxItems: slot.maxItems,
      isActive: slot.isActive,
    };
  }

  async deleteRecommendationSlot(slotId: string) {
    await this.recommendationSlotRepository.delete({ id: slotId });
    return { success: true };
  }

  async listMediaAssets() {
    const items = await this.mediaAssetRepository.find({
      order: { createdAt: 'DESC' },
    });

    return items.map((item) => ({
      id: item.id,
      fileName: item.fileName,
      originalName: item.originalName,
      contentType: item.contentType,
      sizeBytes: item.sizeBytes,
      storageKey: item.storageKey,
      publicUrl: item.publicUrl,
      altText: item.altText,
      uploadedById: item.uploadedById,
      createdAt: item.createdAt,
    }));
  }

  async uploadMediaAsset(
    user: AuthenticatedUser,
    file:
      | {
          originalname: string;
          mimetype: string;
          size: number;
          buffer: Buffer;
        }
      | undefined,
    altText?: string,
  ) {
    if (!file) {
      throw new BadRequestException('Missing upload file');
    }

    const originalName = file.originalname.trim();
    const extension = extname(originalName);
    const baseName = originalName.replace(extension, '') || 'asset';
    const safeBaseName = this.ensureSlug(baseName, 'asset').slice(0, 80);
    const storageKey = `uploads/${new Date().toISOString().slice(0, 10)}/${safeBaseName}-${randomUUID()}${extension}`;

    await this.storageService.putObject(
      storageKey,
      file.buffer,
      file.mimetype || 'application/octet-stream',
    );

    const asset = await this.mediaAssetRepository.save(
      this.mediaAssetRepository.create({
        fileName: `${safeBaseName}${extension}`,
        originalName,
        contentType: file.mimetype || 'application/octet-stream',
        sizeBytes: file.size,
        storageKey,
        publicUrl: this.storageService.getPublicUrl(storageKey),
        altText: altText?.trim() || null,
        uploadedById: user.id,
      }),
    );

    return {
      id: asset.id,
      fileName: asset.fileName,
      originalName: asset.originalName,
      contentType: asset.contentType,
      sizeBytes: asset.sizeBytes,
      storageKey: asset.storageKey,
      publicUrl: asset.publicUrl,
      altText: asset.altText,
      uploadedById: asset.uploadedById,
      createdAt: asset.createdAt,
    };
  }

  async deleteMediaAsset(assetId: string) {
    const asset = await this.mediaAssetRepository.findOne({ where: { id: assetId } });
    if (!asset) {
      throw new NotFoundException('Media asset not found');
    }

    await this.storageService.deleteObject(asset.storageKey);
    await this.mediaAssetRepository.delete({ id: assetId });
    return { success: true };
  }

  async listContentItems(filters: ContentListFilters) {
    const builder = this.contentItemRepository.createQueryBuilder('content');

    if (filters.contentType) {
      builder.andWhere('content.content_type = :contentType', {
        contentType: filters.contentType.trim(),
      });
    }
    if (filters.localeCode) {
      builder.andWhere('content.locale_code = :localeCode', {
        localeCode: filters.localeCode.trim(),
      });
    }
    if (filters.publicationState) {
      builder.andWhere('content.publication_state = :publicationState', {
        publicationState: filters.publicationState,
      });
    }
    if (filters.taxonomyId) {
      builder.andWhere(':taxonomyId = ANY(content.taxonomy_ids)', {
        taxonomyId: filters.taxonomyId,
      });
    }
    if (filters.tagId) {
      builder.andWhere(':tagId = ANY(content.tag_ids)', {
        tagId: filters.tagId,
      });
    }
    if (filters.query) {
      builder.andWhere(
        '(content.title ILIKE :query OR COALESCE(content.summary, \'\') ILIKE :query)',
        { query: `%${filters.query.trim()}%` },
      );
    }

    const items = await builder
      .orderBy('content.updated_at', 'DESC')
      .addOrderBy('content.created_at', 'DESC')
      .getMany();

    return items.map((item) => this.serializeContentItem(item));
  }

  async getContentItem(contentItemId: string) {
    const contentItem = await this.requireContentItem(contentItemId);
    return this.serializeContentItem(contentItem);
  }

  async createContentItem(user: AuthenticatedUser, input: ContentItemInput) {
    const contentItem = await this.contentItemRepository.save(
      this.contentItemRepository.create({
        contentType: input.contentType.trim(),
        title: input.title.trim(),
        slug: this.ensureSlug(input.slug, input.title),
        summary: input.summary?.trim() || null,
        body: input.body?.trim() || '',
        localeCode: input.localeCode?.trim() || 'zh-CN',
        seoTitle: input.seoTitle?.trim() || null,
        seoDescription: input.seoDescription?.trim() || null,
        canonicalPath: input.canonicalPath?.trim() || null,
        taxonomyIds: this.normalizeStringArray(input.taxonomyIds),
        tagIds: this.normalizeStringArray(input.tagIds),
        attachmentIds: this.normalizeStringArray(input.attachmentIds),
        recommendationSlotIds: this.normalizeStringArray(input.recommendationSlotIds),
        metadata: input.metadata ?? {},
        createdById: user.id,
        updatedById: user.id,
        publicationState: 'draft',
      }),
    );

    return this.serializeContentItem(contentItem);
  }

  async updateContentItem(
    user: AuthenticatedUser,
    contentItemId: string,
    input: Partial<ContentItemInput>,
  ) {
    const contentItem = await this.requireContentItem(contentItemId);

    if (input.contentType !== undefined) {
      contentItem.contentType = input.contentType.trim();
    }
    if (input.title !== undefined) {
      contentItem.title = input.title.trim();
    }
    if (input.slug !== undefined || input.title !== undefined) {
      contentItem.slug = this.ensureSlug(
        input.slug,
        input.title ?? contentItem.title,
      );
    }
    if (input.summary !== undefined) {
      contentItem.summary = input.summary?.trim() || null;
    }
    if (input.body !== undefined) {
      contentItem.body = input.body?.trim() || '';
    }
    if (input.localeCode !== undefined) {
      contentItem.localeCode = input.localeCode.trim();
    }
    if (input.seoTitle !== undefined) {
      contentItem.seoTitle = input.seoTitle?.trim() || null;
    }
    if (input.seoDescription !== undefined) {
      contentItem.seoDescription = input.seoDescription?.trim() || null;
    }
    if (input.canonicalPath !== undefined) {
      contentItem.canonicalPath = input.canonicalPath?.trim() || null;
    }
    if (input.taxonomyIds !== undefined) {
      contentItem.taxonomyIds = this.normalizeStringArray(input.taxonomyIds);
    }
    if (input.tagIds !== undefined) {
      contentItem.tagIds = this.normalizeStringArray(input.tagIds);
    }
    if (input.attachmentIds !== undefined) {
      contentItem.attachmentIds = this.normalizeStringArray(input.attachmentIds);
    }
    if (input.recommendationSlotIds !== undefined) {
      contentItem.recommendationSlotIds = this.normalizeStringArray(
        input.recommendationSlotIds,
      );
    }
    if (input.metadata !== undefined) {
      contentItem.metadata = input.metadata;
    }

    contentItem.updatedById = user.id;
    await this.contentItemRepository.save(contentItem);
    return this.serializeContentItem(contentItem);
  }

  async deleteContentItem(contentItemId: string) {
    await this.contentItemRepository.delete({ id: contentItemId });
    return { success: true };
  }

  async transitionContentItem(
    user: AuthenticatedUser,
    contentItemId: string,
    action: WorkflowAction,
    comment?: string,
  ) {
    const contentItem = await this.requireContentItem(contentItemId);
    const targetState = this.resolveWorkflowTarget(contentItem.publicationState, action);
    const fromState = contentItem.publicationState;

    contentItem.publicationState = targetState;
    contentItem.updatedById = user.id;
    contentItem.lastWorkflowComment = comment?.trim() || null;

    const now = new Date();
    if (action === 'submit_review') {
      contentItem.submittedAt = now;
    }
    if (action === 'approve') {
      contentItem.approvedAt = now;
    }
    if (action === 'reject') {
      contentItem.rejectedAt = now;
    }
    if (action === 'publish') {
      contentItem.publishedAt = now;
    }
    if (action === 'reset_draft') {
      contentItem.submittedAt = null;
      contentItem.approvedAt = null;
      contentItem.rejectedAt = null;
      contentItem.publishedAt = null;
    }

    await this.contentItemRepository.save(contentItem);
    await this.workflowTransitionRepository.save(
      this.workflowTransitionRepository.create({
        contentItemId: contentItem.id,
        fromState,
        toState: targetState,
        action,
        comment: comment?.trim() || null,
        actorId: user.id,
        actorName: user.displayName,
      }),
    );

    return this.serializeContentItem(contentItem);
  }

  async listWorkflowHistory(contentItemId: string) {
    const history = await this.workflowTransitionRepository.find({
      where: { contentItemId },
      order: { createdAt: 'DESC' },
    });

    return history.map((item) => ({
      id: item.id,
      fromState: item.fromState,
      toState: item.toState,
      action: item.action,
      comment: item.comment,
      actorId: item.actorId,
      actorName: item.actorName,
      createdAt: item.createdAt,
    }));
  }

  async listSiteSettings() {
    const items = await this.siteSettingRepository.find({
      order: { key: 'ASC' },
    });

    return items.map((item) => ({
      id: item.id,
      key: item.key,
      title: item.title,
      description: item.description,
      payload: item.payload,
      updatedById: item.updatedById,
      updatedAt: item.updatedAt,
    }));
  }

  async upsertSiteSetting(user: AuthenticatedUser, input: SiteSettingInput) {
    const key = this.ensureSlug(input.key, input.title);
    let siteSetting = await this.siteSettingRepository.findOne({ where: { key } });

    if (!siteSetting) {
      siteSetting = this.siteSettingRepository.create({
        key,
        title: input.title.trim(),
        description: input.description?.trim() || null,
        payload: input.payload,
        updatedById: user.id,
      });
    } else {
      siteSetting.title = input.title.trim();
      siteSetting.description = input.description?.trim() || null;
      siteSetting.payload = input.payload;
      siteSetting.updatedById = user.id;
    }

    await this.siteSettingRepository.save(siteSetting);
    return {
      id: siteSetting.id,
      key: siteSetting.key,
      title: siteSetting.title,
      description: siteSetting.description,
      payload: siteSetting.payload,
      updatedById: siteSetting.updatedById,
      updatedAt: siteSetting.updatedAt,
    };
  }

  listContentModels(group?: string) {
    return CONTENT_MODELS.filter((model) => !group || model.moduleGroup === group).map(
      (model) => ({
        key: model.key,
        title: model.title,
        description: model.description,
        contentType: model.contentType,
        moduleGroup: model.moduleGroup,
        listPath: model.listPath,
        detailBasePath: model.detailBasePath,
        metadataFields: model.metadataFields,
      }),
    );
  }

  async getPublicBootstrap(requestedLocale?: string) {
    const { currentLocale, defaultLocale, fallbackUsed, locales } =
      await this.resolveLocaleContext(requestedLocale);
    const settings = await this.getSiteSettingMap();
    const homepageSlotSetting = {
      ...DEFAULT_HOMEPAGE_SLOT_MAPPING,
      ...(settings['homepage.slots'] ?? {}),
    };
    const slotKeys = Object.values(homepageSlotSetting)
      .map((value) => String(value))
      .filter((value) => value.length > 0);
    const slots =
      slotKeys.length > 0
        ? await this.recommendationSlotRepository.find({
            where: { key: In(slotKeys) },
          })
        : [];
    const slotIdByKey = new Map(slots.map((slot) => [slot.key, slot.id]));

    const homepageContent = await this.getPublishedContentForLocale(currentLocale.code, 160);
    const localizedContent =
      homepageContent.length > 0 || currentLocale.code === defaultLocale.code
        ? homepageContent
        : await this.getPublishedContentForLocale(defaultLocale.code, 160);
    const resolvedLocale =
      homepageContent.length > 0 || currentLocale.code === defaultLocale.code
        ? currentLocale.code
        : defaultLocale.code;

    const bySlot = {
      hero: this.filterBySlot(
        localizedContent,
        slotIdByKey.get(String(homepageSlotSetting.hero)),
      ),
      quickEntry: this.filterBySlot(
        localizedContent,
        slotIdByKey.get(String(homepageSlotSetting.quickEntry)),
      ),
      recommended: this.filterBySlot(
        localizedContent,
        slotIdByKey.get(String(homepageSlotSetting.recommended)),
      ),
    };

    const recentByTypes = (contentTypes: string[], limit: number) =>
      localizedContent
        .filter((item) => contentTypes.includes(item.contentType))
        .slice(0, limit)
        .map((item) => this.serializePublicContentSummary(item));

    const sectionBySlotOrTypes = (
      slotKey: keyof typeof DEFAULT_HOMEPAGE_SLOT_MAPPING,
      contentTypes: string[],
      limit: number,
    ) => {
      const slotItems = this.filterBySlot(
        localizedContent,
        slotIdByKey.get(String(homepageSlotSetting[slotKey])),
      )
        .filter((item) => contentTypes.length === 0 || contentTypes.includes(item.contentType))
        .slice(0, limit);

      if (slotItems.length > 0) {
        return slotItems.map((item) => this.serializePublicContentSummary(item));
      }

      return recentByTypes(contentTypes, limit);
    };

    const navigation = PUBLIC_MODULES.map((module) => ({
      key: module.key,
      title: module.title,
      href: this.getPublicModuleHref(module, resolvedLocale),
    }));

    const quickEntries =
      bySlot.quickEntry.length > 0
        ? bySlot.quickEntry.map((item) => this.serializePublicContentSummary(item))
        : PUBLIC_MODULES.map((module) => ({
            id: module.key,
            title: module.title,
            slug: module.key,
            contentType: module.key,
            summary: `进入${module.title}频道`,
            localeCode: resolvedLocale,
            href: this.getPublicModuleHref(module, resolvedLocale),
            seoTitle: null,
            seoDescription: null,
            publishedAt: null,
          }));

    return {
      currentLocale: currentLocale.code,
      resolvedLocale,
      defaultLocale: defaultLocale.code,
      fallbackUsed:
        fallbackUsed || (requestedLocale && requestedLocale !== resolvedLocale) || false,
      locales: locales.map((locale) => this.serializeLocale(locale)),
      navigation,
      contentModels: this.listContentModels(),
      site: {
        identity: settings['site.identity'] ?? {},
        seo: settings['site.seo'] ?? {},
        footer: settings['site.footer'] ?? {},
        homepageSlots: homepageSlotSetting,
        intakeForms: settings['site.intakeForms'] ?? { forms: [] },
      },
      homepage: {
        hero: bySlot.hero.map((item) => this.serializePublicContentSummary(item)),
        quickEntry: quickEntries,
        recommended: bySlot.recommended.map((item) =>
          this.serializePublicContentSummary(item),
        ),
        policy: recentByTypes(
          [
            'policy-library',
            'policy-interpretation',
            'declaration-guide',
            'free-trade-port-topic',
          ],
          4,
        ),
        service: recentByTypes(
          [
            'service-hall-matter',
            'service-template',
            'professional-service-organization',
            'service-alliance-member',
            'government-enterprise-resource',
          ],
          4,
        ),
        risk: recentByTypes(
          [
            'country-risk-record',
            'risk-alert-news',
            'safety-guide',
            'compliance-guide',
            'overseas-security-resource',
          ],
          4,
        ),
        data: recentByTypes(['data-insight', 'news-article', 'monthly-briefing'], 4),
        infoPublishing: sectionBySlotOrTypes(
          'infoPublishing',
          [
            'training-event',
            'opportunity-project',
            'exhibition-event',
            'policy-library',
            'policy-interpretation',
            'monthly-briefing',
            'news-article',
          ],
          8,
        ),
        frequentServices: sectionBySlotOrTypes(
          'frequentServices',
          ['service-hall-matter', 'service-template', 'declaration-guide'],
          8,
        ),
        parkCooperation: sectionBySlotOrTypes(
          'parkCooperation',
          [
            'park-profile',
            'park-map-marker',
            'park-demand-record',
            'park-supply-record',
            'park-cooperation-project',
            'park-resource-library',
          ],
          8,
        ),
        opportunities: sectionBySlotOrTypes(
          'opportunities',
          [
            'opportunity-project',
            'exhibition-event',
            'country-guide',
            'cooperation-opportunity',
            'opportunity-publishing-guidance',
          ],
          8,
        ),
        professionalServices: sectionBySlotOrTypes(
          'professionalServices',
          ['professional-service-organization', 'service-alliance-member'],
          8,
        ),
        trainingEvents: sectionBySlotOrTypes(
          'trainingEvents',
          [
            'training-event',
            'training-course',
            'training-retrospective',
            'training-material',
            'exhibition-event',
          ],
          8,
        ),
        riskCountry: sectionBySlotOrTypes(
          'riskCountry',
          [
            'country-risk-record',
            'risk-alert-news',
            'safety-guide',
            'compliance-guide',
            'overseas-security-resource',
            'country-guide',
          ],
          8,
        ),
        dataReports: sectionBySlotOrTypes(
          'dataReports',
          ['data-insight', 'news-article', 'monthly-briefing'],
          8,
        ),
        governmentEnterprise: sectionBySlotOrTypes(
          'governmentEnterprise',
          ['government-enterprise-resource', 'policy-interpretation', 'declaration-guide'],
          6,
        ),
        enterpriseCases: sectionBySlotOrTypes(
          'enterpriseCases',
          ['enterprise-case', 'hainan-local-case', 'case-recommendation'],
          8,
        ),
      },
    };
  }

  async listPublicContent(filters: PublicContentFilters) {
    const { currentLocale, defaultLocale } = await this.resolveLocaleContext(
      filters.localeCode,
    );
    const exactItems = await this.findPublicContent({
      localeCode: currentLocale.code,
      contentType: filters.contentType,
      query: filters.query,
    });
    const items =
      exactItems.length > 0 || currentLocale.code === defaultLocale.code
        ? exactItems
        : await this.findPublicContent({
            localeCode: defaultLocale.code,
            contentType: filters.contentType,
            query: filters.query,
          });
    const resolvedLocale =
      exactItems.length > 0 || currentLocale.code === defaultLocale.code
        ? currentLocale.code
        : defaultLocale.code;

    return {
      currentLocale: currentLocale.code,
      resolvedLocale,
      defaultLocale: defaultLocale.code,
      fallbackUsed: resolvedLocale !== currentLocale.code,
      items: items.map((item) => this.serializePublicContentSummary(item)),
    };
  }

  async getPublicContentDetail(input: PublicContentDetailInput) {
    const { currentLocale, defaultLocale } = await this.resolveLocaleContext(
      input.localeCode,
    );
    let contentItem = await this.contentItemRepository.findOne({
      where: {
        contentType: input.contentType.trim(),
        slug: input.slug.trim(),
        localeCode: currentLocale.code,
        publicationState: 'published',
      },
    });
    let resolvedLocale = currentLocale.code;

    if (!contentItem && currentLocale.code !== defaultLocale.code) {
      contentItem = await this.contentItemRepository.findOne({
        where: {
          contentType: input.contentType.trim(),
          slug: input.slug.trim(),
          localeCode: defaultLocale.code,
          publicationState: 'published',
        },
      });
      resolvedLocale = defaultLocale.code;
    }

    if (!contentItem) {
      throw new NotFoundException('Published content not found');
    }

    const related = await this.contentItemRepository.find({
      where: {
        contentType: contentItem.contentType,
        localeCode: resolvedLocale,
        publicationState: 'published',
      },
      order: {
        publishedAt: 'DESC',
        updatedAt: 'DESC',
      },
      take: 4,
    });

    return {
      currentLocale: currentLocale.code,
      resolvedLocale,
      defaultLocale: defaultLocale.code,
      fallbackUsed: resolvedLocale !== currentLocale.code,
      item: this.serializePublicContentDetail(contentItem),
      related: related
        .filter((item) => item.id !== contentItem.id)
        .slice(0, 3)
        .map((item) => this.serializePublicContentSummary(item)),
    };
  }

  async searchPublicContent(filters: PublicSearchFilters) {
    const query = filters.query.trim();
    if (query.length === 0) {
      throw new BadRequestException('Search query is required');
    }

    const { currentLocale, defaultLocale } = await this.resolveLocaleContext(
      filters.localeCode,
    );
    const exactItems = await this.getPublishedContentForLocale(currentLocale.code, 400);
    const localizedItems =
      exactItems.length > 0 || currentLocale.code === defaultLocale.code
        ? exactItems
        : await this.getPublishedContentForLocale(defaultLocale.code, 400);
    const resolvedLocale =
      exactItems.length > 0 || currentLocale.code === defaultLocale.code
        ? currentLocale.code
        : defaultLocale.code;

    const ranked = localizedItems
      .map((item) => ({
        item,
        model: getContentModelByType(item.contentType) ?? null,
        score: this.computeSearchScore(item, query),
      }))
      .filter(({ item, model, score }) => {
        if (score <= 0) {
          return false;
        }
        if (filters.contentType && item.contentType !== filters.contentType) {
          return false;
        }
        if (filters.moduleGroup && model?.moduleGroup !== filters.moduleGroup) {
          return false;
        }
        return true;
      })
      .sort((left, right) => {
        if (right.score !== left.score) {
          return right.score - left.score;
        }
        return (
          new Date(right.item.publishedAt ?? right.item.updatedAt).getTime() -
          new Date(left.item.publishedAt ?? left.item.updatedAt).getTime()
        );
      });

    const facets = {
      moduleGroups: this.aggregateFacetCounts(
        ranked.map(({ model }) => model?.moduleGroup).filter(Boolean) as string[],
      ),
      contentTypes: this.aggregateFacetCounts(
        ranked.map(({ item }) => item.contentType),
      ),
    };

    return {
      currentLocale: currentLocale.code,
      resolvedLocale,
      defaultLocale: defaultLocale.code,
      fallbackUsed: resolvedLocale !== currentLocale.code,
      query,
      filters: {
        moduleGroup: filters.moduleGroup ?? null,
        contentType: filters.contentType ?? null,
      },
      facets,
      results: ranked.slice(0, 50).map(({ item, model, score }) => ({
        ...this.serializePublicContentSummary(item),
        moduleGroup: model?.moduleGroup ?? null,
        modelTitle: model?.title ?? null,
        score,
      })),
    };
  }

  async createPublicIntakeSubmission(input: {
    localeCode?: string;
    formKey: string;
    applicantName: string;
    applicantEmail?: string;
    applicantPhone?: string;
    organizationName?: string;
    summary: string;
    payload?: Record<string, unknown>;
  }) {
    const form = await this.requireIntakeForm(input.formKey);
    const payload = input.payload ?? {};

    for (const field of form.fields ?? []) {
      if (field.required) {
        const value = payload[field.key];
        const isEmpty =
          value === undefined ||
          value === null ||
          (typeof value === 'string' && value.trim().length === 0) ||
          (Array.isArray(value) && value.length === 0);
        if (isEmpty) {
          throw new BadRequestException(`Missing required field: ${field.label}`);
        }
      }
    }

    const submission = await this.intakeSubmissionRepository.save(
      this.intakeSubmissionRepository.create({
        userId: null,
        submissionType: form.key,
        status: 'submitted',
        summary: input.summary.trim(),
        payload: {
          localeCode: input.localeCode ?? 'zh-CN',
          applicantName: input.applicantName.trim(),
          applicantEmail: input.applicantEmail?.trim() || '',
          applicantPhone: input.applicantPhone?.trim() || '',
          organizationName: input.organizationName?.trim() || '',
          formTitle: form.title,
          data: payload,
        },
      }),
    );

    return {
      id: submission.id,
      submissionType: submission.submissionType,
      status: submission.status,
      summary: submission.summary,
      createdAt: submission.createdAt,
      successMessage:
        form.successMessage || '提交成功，平台运营人员会根据表单类型进行后续跟进。',
    };
  }

  async listIntakeSubmissions(filters: {
    status?: IntakeSubmissionEntity['status'];
    submissionType?: string;
    query?: string;
  }) {
    const builder = this.intakeSubmissionRepository
      .createQueryBuilder('submission')
      .leftJoinAndSelect('submission.user', 'user')
      .orderBy('submission.createdAt', 'DESC');

    if (filters.status) {
      builder.andWhere('submission.status = :status', { status: filters.status });
    }
    if (filters.submissionType) {
      builder.andWhere('submission.submissionType = :submissionType', {
        submissionType: filters.submissionType,
      });
    }
    if (filters.query?.trim()) {
      builder.andWhere(
        '(submission.summary ILIKE :query OR CAST(submission.payload AS text) ILIKE :query)',
        { query: `%${filters.query.trim()}%` },
      );
    }

    const submissions = await builder.getMany();
    return submissions.map((submission) => this.serializeIntakeSubmission(submission));
  }

  async updateIntakeSubmission(
    user: AuthenticatedUser,
    submissionId: string,
    input: {
      status?: IntakeSubmissionEntity['status'];
      adminNote?: string | null;
    },
  ) {
    const submission = await this.intakeSubmissionRepository.findOne({
      where: { id: submissionId },
      relations: ['user'],
    });
    if (!submission) {
      throw new NotFoundException('Intake submission not found');
    }

    if (input.status !== undefined) {
      submission.status = input.status;
      submission.handledAt = new Date();
      submission.handledById = user.id;
    }
    if (input.adminNote !== undefined) {
      submission.adminNote = input.adminNote?.trim() || null;
      submission.handledAt = new Date();
      submission.handledById = user.id;
    }

    await this.intakeSubmissionRepository.save(submission);
    return this.serializeIntakeSubmission(submission);
  }

  private async ensureDefaults() {
    const existingDefaultLocale = await this.localeRepository.findOne({
      where: { code: 'zh-CN' },
    });

    if (!existingDefaultLocale) {
      await this.localeRepository.save(
        this.localeRepository.create({
          code: 'zh-CN',
          name: 'Simplified Chinese',
          nativeName: '简体中文',
          isDefault: true,
          isActive: true,
          sortOrder: 0,
        }),
      );
    }

    const slotDefaults = HOMEPAGE_SLOT_DEFAULTS.map((slot) => ({
      ...slot,
      placement: 'homepage',
    }));

    for (const slotDefault of slotDefaults) {
      const existingSlot = await this.recommendationSlotRepository.findOne({
        where: { key: slotDefault.key },
      });
      if (!existingSlot) {
        await this.recommendationSlotRepository.save(
          this.recommendationSlotRepository.create({
            ...slotDefault,
            isActive: true,
          }),
        );
      }
    }

    const siteSettingDefaults: SiteSettingInput[] = [
      {
        key: 'site.identity',
        title: '站点标识',
        description: '站点名称、Logo、导航副标题等基础信息',
        payload: {
          siteName: '三亚出海服务平台',
          siteSubtitle: '政策、办事、服务、风险一体化门户',
          logoUrl: '',
        },
      },
      {
        key: 'site.seo',
        title: '站点 SEO',
        description: '门户默认 title、description、keywords 与 canonical host',
        payload: {
          defaultTitle: '三亚出海服务平台',
          defaultDescription: '面向企业出海的政策、办事与服务综合平台',
          keywords: ['三亚', '出海服务', '政策', '办事', '专业服务'],
          canonicalHost: 'https://example.com',
        },
      },
      {
        key: 'site.footer',
        title: '页脚配置',
        description: '底部联系方式、地址和备案展示',
        payload: {
          contactName: '平台运营中心',
          phone: '',
          email: '',
          address: '',
          icp: '',
        },
      },
      {
        key: 'homepage.slots',
        title: '首页槽位映射',
        description: '首页各内容区绑定的推荐位 key',
        payload: DEFAULT_HOMEPAGE_SLOT_MAPPING,
      },
      {
        key: 'site.intakeForms',
        title: '公开表单配置',
        description: '联盟入驻、服务申请、案例征集等表单的字段和文案配置',
        payload: {
          forms: [
            {
              key: 'alliance-enrollment',
              title: '联盟入驻申请',
              description: '用于服务联盟成员入驻和合作单位申请。',
              successMessage: '联盟入驻申请已提交，平台将在审核后联系您。',
              fields: [
                { key: 'organizationProfile', label: '机构简介', type: 'textarea', required: true },
                { key: 'serviceDirection', label: '服务方向', type: 'text', required: true },
                { key: 'website', label: '官网地址', type: 'text', required: false },
              ],
            },
            {
              key: 'service-request',
              title: '服务需求申请',
              description: '用于企业提交出海服务需求和对接诉求。',
              successMessage: '服务需求已提交，平台会安排专人跟进。',
              fields: [
                { key: 'targetCountry', label: '目标国家/地区', type: 'text', required: true },
                { key: 'serviceType', label: '需求类型', type: 'text', required: true },
                { key: 'requestDetails', label: '需求说明', type: 'textarea', required: true },
              ],
            },
            {
              key: 'case-collection',
              title: '案例征集',
              description: '用于企业案例征集和材料提交。',
              successMessage: '案例征集材料已接收，审核通过后会进入案例库。',
              fields: [
                { key: 'caseTitle', label: '案例标题', type: 'text', required: true },
                { key: 'businessType', label: '业务类型', type: 'text', required: true },
                { key: 'caseSummary', label: '案例摘要', type: 'textarea', required: true },
              ],
            },
          ],
        },
      },
    ];

    for (const siteSettingDefault of siteSettingDefaults) {
      const existing = await this.siteSettingRepository.findOne({
        where: { key: siteSettingDefault.key! },
      });
      if (!existing) {
        await this.siteSettingRepository.save(
          this.siteSettingRepository.create({
            key: siteSettingDefault.key!,
            title: siteSettingDefault.title,
            description: siteSettingDefault.description ?? null,
            payload: siteSettingDefault.payload,
            updatedById: null,
          }),
        );
      }
    }
  }

  private async clearDefaultLocale(excludeLocaleId?: string) {
    const builder = this.localeRepository
      .createQueryBuilder()
      .update(LocaleEntity)
      .set({ isDefault: false });

    if (excludeLocaleId) {
      builder.where('id != :excludeLocaleId', { excludeLocaleId });
    }

    await builder.execute();
  }

  private async requireLocale(localeId: string) {
    const locale = await this.localeRepository.findOne({ where: { id: localeId } });
    if (!locale) {
      throw new NotFoundException('Locale not found');
    }
    return locale;
  }

  private async requireTaxonomy(taxonomyId: string) {
    const taxonomy = await this.taxonomyRepository.findOne({
      where: { id: taxonomyId },
    });
    if (!taxonomy) {
      throw new NotFoundException('Taxonomy not found');
    }
    return taxonomy;
  }

  private async requireTag(tagId: string) {
    const tag = await this.tagRepository.findOne({ where: { id: tagId } });
    if (!tag) {
      throw new NotFoundException('Tag not found');
    }
    return tag;
  }

  private async requireIntakeForm(formKey: string) {
    const setting = await this.siteSettingRepository.findOne({
      where: { key: 'site.intakeForms' },
    });
    const forms = Array.isArray(setting?.payload?.forms)
      ? (setting?.payload?.forms as Array<Record<string, unknown>>)
      : [];
    const form =
      forms.find((item) => String(item.key) === formKey.trim()) ??
      null;
    if (!form) {
      throw new NotFoundException('Configured intake form not found');
    }
    return {
      key: String(form.key),
      title: String(form.title ?? form.key),
      successMessage:
        typeof form.successMessage === 'string' ? form.successMessage : '',
      fields: Array.isArray(form.fields)
        ? (form.fields as Array<Record<string, unknown>>).map((field) => ({
            key: String(field.key),
            label: String(field.label ?? field.key),
            required: Boolean(field.required),
          }))
        : [],
    };
  }

  private computeSearchScore(contentItem: ContentItemEntity, query: string) {
    const normalized = query.trim().toLowerCase();
    const title = contentItem.title.toLowerCase();
    const summary = (contentItem.summary ?? '').toLowerCase();
    const body = contentItem.body.toLowerCase();
    const metadata = JSON.stringify(contentItem.metadata ?? {}).toLowerCase();

    let score = 0;
    if (title === normalized) {
      score += 120;
    }
    if (title.includes(normalized)) {
      score += 60;
    }
    if (summary.includes(normalized)) {
      score += 25;
    }
    if (body.includes(normalized)) {
      score += 15;
    }
    if (metadata.includes(normalized)) {
      score += 10;
    }
    return score;
  }

  private aggregateFacetCounts(values: string[]) {
    const counts = new Map<string, number>();
    for (const value of values) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }

    return [...counts.entries()]
      .map(([key, count]) => ({ key, count }))
      .sort((left, right) => right.count - left.count || left.key.localeCompare(right.key));
  }

  private serializeIntakeSubmission(submission: IntakeSubmissionEntity) {
    const payload = submission.payload ?? {};
    return {
      id: submission.id,
      submissionType: submission.submissionType,
      status: submission.status,
      summary: submission.summary,
      payload,
      applicantName:
        typeof payload.applicantName === 'string' ? payload.applicantName : '',
      applicantEmail:
        typeof payload.applicantEmail === 'string' ? payload.applicantEmail : '',
      applicantPhone:
        typeof payload.applicantPhone === 'string' ? payload.applicantPhone : '',
      organizationName:
        typeof payload.organizationName === 'string' ? payload.organizationName : '',
      enterpriseUser:
        submission.user && submission.user.userType === 'enterprise'
          ? {
              id: submission.user.id,
              displayName: submission.user.displayName,
              email: submission.user.email,
            }
          : null,
      handledById: submission.handledById,
      handledAt: submission.handledAt,
      adminNote: submission.adminNote,
      createdAt: submission.createdAt,
      updatedAt: submission.updatedAt,
    };
  }

  private async requireRecommendationSlot(slotId: string) {
    const slot = await this.recommendationSlotRepository.findOne({
      where: { id: slotId },
    });
    if (!slot) {
      throw new NotFoundException('Recommendation slot not found');
    }
    return slot;
  }

  private async requireContentItem(contentItemId: string) {
    const contentItem = await this.contentItemRepository.findOne({
      where: { id: contentItemId },
    });
    if (!contentItem) {
      throw new NotFoundException('Content item not found');
    }
    return contentItem;
  }

  private serializeLocale(locale: LocaleEntity) {
    return {
      id: locale.id,
      code: locale.code,
      name: locale.name,
      nativeName: locale.nativeName,
      isDefault: locale.isDefault,
      isActive: locale.isActive,
      sortOrder: locale.sortOrder,
    };
  }

  private serializeContentItem(contentItem: ContentItemEntity) {
    return {
      id: contentItem.id,
      contentType: contentItem.contentType,
      title: contentItem.title,
      slug: contentItem.slug,
      summary: contentItem.summary,
      body: contentItem.body,
      localeCode: contentItem.localeCode,
      publicationState: contentItem.publicationState,
      seoTitle: contentItem.seoTitle,
      seoDescription: contentItem.seoDescription,
      canonicalPath: contentItem.canonicalPath,
      taxonomyIds: contentItem.taxonomyIds,
      tagIds: contentItem.tagIds,
      attachmentIds: contentItem.attachmentIds,
      recommendationSlotIds: contentItem.recommendationSlotIds,
      metadata: contentItem.metadata,
      createdById: contentItem.createdById,
      updatedById: contentItem.updatedById,
      submittedAt: contentItem.submittedAt,
      approvedAt: contentItem.approvedAt,
      rejectedAt: contentItem.rejectedAt,
      publishedAt: contentItem.publishedAt,
      lastWorkflowComment: contentItem.lastWorkflowComment,
      createdAt: contentItem.createdAt,
      updatedAt: contentItem.updatedAt,
    };
  }

  private ensureSlug(slug: string | undefined, fallback: string) {
    const source = (slug || fallback || 'item').trim().toLowerCase();
    const normalized = source
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-+/g, '-');

    return normalized || 'item';
  }

  private normalizeStringArray(value: string[] | undefined) {
    return (value ?? [])
      .map((item) => item.trim())
      .filter((item, index, array) => item.length > 0 && array.indexOf(item) === index);
  }

  private resolveWorkflowTarget(
    currentState: PublicationState,
    action: WorkflowAction,
  ): PublicationState {
    const transitions: Record<
      WorkflowAction,
      Partial<Record<PublicationState, PublicationState>>
    > = {
      submit_review: {
        draft: 'in_review',
        rejected: 'in_review',
      },
      approve: {
        in_review: 'approved',
      },
      reject: {
        in_review: 'rejected',
      },
      publish: {
        approved: 'published',
      },
      reset_draft: {
        draft: 'draft',
        in_review: 'draft',
        approved: 'draft',
        rejected: 'draft',
        published: 'draft',
      },
    };

    const targetState = transitions[action][currentState];
    if (!targetState) {
      throw new BadRequestException(
        `Cannot perform ${action} from state ${currentState}`,
      );
    }

    return targetState;
  }

  private async resolveLocaleContext(requestedLocale?: string) {
    const locales = await this.localeRepository.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
    const defaultLocale =
      locales.find((locale) => locale.isDefault) ??
      locales[0] ??
      this.localeRepository.create({
        code: 'zh-CN',
        name: 'Simplified Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      });
    const currentLocale =
      locales.find((locale) => locale.code === requestedLocale) ?? defaultLocale;

    return {
      currentLocale,
      defaultLocale,
      locales: locales.length > 0 ? locales : [defaultLocale],
      fallbackUsed:
        Boolean(requestedLocale) && requestedLocale !== currentLocale.code,
    };
  }

  private async getSiteSettingMap() {
    const settings = await this.siteSettingRepository.find();
    return Object.fromEntries(settings.map((setting) => [setting.key, setting.payload]));
  }

  private getPublicModuleHref(
    module: (typeof PUBLIC_MODULES)[number],
    localeCode: string,
  ) {
    return 'nonLocale' in module && module.nonLocale
      ? `/${module.path}`
      : `/${localeCode}/${module.path}`;
  }

  private async getPublishedContentForLocale(localeCode: string, limit: number) {
    return this.contentItemRepository.find({
      where: {
        localeCode,
        publicationState: 'published',
      },
      order: {
        publishedAt: 'DESC',
        updatedAt: 'DESC',
      },
      take: limit,
    });
  }

  private filterBySlot(items: ContentItemEntity[], slotId: string | undefined) {
    if (!slotId) {
      return items.slice(0, 6);
    }

    return items
      .filter((item) => item.recommendationSlotIds.includes(slotId))
      .slice(0, 8);
  }

  private async findPublicContent(filters: PublicContentFilters) {
    const builder = this.contentItemRepository.createQueryBuilder('content');
    builder.where('content.publication_state = :publicationState', {
      publicationState: 'published',
    });

    if (filters.localeCode) {
      builder.andWhere('content.locale_code = :localeCode', {
        localeCode: filters.localeCode.trim(),
      });
    }
    if (filters.contentType) {
      builder.andWhere('content.content_type = :contentType', {
        contentType: filters.contentType.trim(),
      });
    }
    if (filters.query) {
      builder.andWhere(
        '(content.title ILIKE :query OR COALESCE(content.summary, \'\') ILIKE :query OR content.body ILIKE :query)',
        { query: `%${filters.query.trim()}%` },
      );
    }

    return builder
      .orderBy('content.published_at', 'DESC', 'NULLS LAST')
      .addOrderBy('content.updated_at', 'DESC')
      .getMany();
  }

  private serializePublicContentSummary(contentItem: ContentItemEntity) {
    const model = getContentModelByType(contentItem.contentType);
    const detailBasePath = model?.detailBasePath ?? contentItem.contentType;

    return {
      id: contentItem.id,
      title: contentItem.title,
      slug: contentItem.slug,
      contentType: contentItem.contentType,
      summary: contentItem.summary,
      localeCode: contentItem.localeCode,
      metadata: contentItem.metadata,
      href: `/${contentItem.localeCode}/${detailBasePath}/${contentItem.slug}`,
      seoTitle: contentItem.seoTitle,
      seoDescription: contentItem.seoDescription,
      publishedAt: contentItem.publishedAt,
    };
  }

  private serializePublicContentDetail(contentItem: ContentItemEntity) {
    const model = getContentModelByType(contentItem.contentType);

    return {
      id: contentItem.id,
      title: contentItem.title,
      slug: contentItem.slug,
      contentType: contentItem.contentType,
      summary: contentItem.summary,
      body: contentItem.body,
      localeCode: contentItem.localeCode,
      seoTitle: contentItem.seoTitle,
      seoDescription: contentItem.seoDescription,
      canonicalPath: contentItem.canonicalPath,
      taxonomyIds: contentItem.taxonomyIds,
      tagIds: contentItem.tagIds,
      attachmentIds: contentItem.attachmentIds,
      recommendationSlotIds: contentItem.recommendationSlotIds,
      metadata: contentItem.metadata,
      contentModel: model
        ? {
            key: model.key,
            title: model.title,
            description: model.description,
            contentType: model.contentType,
            moduleGroup: model.moduleGroup,
            listPath: model.listPath,
            detailBasePath: model.detailBasePath,
            metadataFields: model.metadataFields,
          }
        : null,
      publishedAt: contentItem.publishedAt,
      updatedAt: contentItem.updatedAt,
    };
  }
}
