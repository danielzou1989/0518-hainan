import 'reflect-metadata';

import { DataSource } from 'typeorm';
import type {
  DeepPartial,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';

import { UserEntity } from '../auth/entities/user.entity';
import { ContentItemEntity } from '../kernel/entities/content-item.entity';
import { LocaleEntity } from '../kernel/entities/locale.entity';
import { RecommendationSlotEntity } from '../kernel/entities/recommendation-slot.entity';
import { SiteSettingEntity } from '../kernel/entities/site-setting.entity';
import { TagEntity } from '../kernel/entities/tag.entity';
import { TaxonomyEntity } from '../kernel/entities/taxonomy.entity';
import {
  CONTENT_MODELS,
  type ContentModelDefinition,
} from '../kernel/content-models';

export type SeedContent = {
  contentType: string;
  localeCode: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  taxonomySlugs: string[];
  tagSlugs: string[];
  metadata: Record<string, unknown>;
  slotKeys?: string[];
  publishedAt?: string;
};

type RepositoryLike<T extends ObjectLiteral> = Pick<
  Repository<T>,
  'findOne' | 'create' | 'save'
>;

async function upsertBy<T extends ObjectLiteral & { id?: string }>(
  repository: RepositoryLike<T>,
  where: FindOptionsWhere<T>,
  payload: DeepPartial<T>,
) {
  const existing = await repository.findOne({ where });
  const entity = existing
    ? Object.assign(existing, payload)
    : repository.create({ ...(where as DeepPartial<T>), ...payload });
  return repository.save(entity);
}

const moduleTaxonomySlug: Record<
  ContentModelDefinition['moduleGroup'],
  string
> = {
  policy: 'policy',
  service: 'service',
  cooperation: 'cooperation',
  opportunity: 'opportunity',
  training: 'training',
  risk: 'risk',
  data: 'data',
  case: 'case',
};

const moduleTagSlugs: Record<ContentModelDefinition['moduleGroup'], string[]> =
  {
    policy: ['featured', 'hainan'],
    service: ['legal', 'finance'],
    cooperation: ['park', 'logistics'],
    opportunity: ['asean', 'featured'],
    training: ['training', 'featured'],
    risk: ['risk', 'legal'],
    data: ['data', 'asean'],
    case: ['case', 'hainan'],
  };

const homepageSlotDefaults = [
  ['homepage.hero', '首页焦点轮播', '用于首页首屏 banner 轮播位', 5],
  ['homepage.quick-entry', '首页快捷入口', '用于首页快捷任务入口', 8],
  ['homepage.recommended', '首页综合推荐', '用于首页综合推荐内容区', 12],
  ['homepage.info-publishing', '首页信息发布', '用于活动、项目、展会、政策动态和研究报告', 10],
  ['homepage.frequent-services', '首页高频办事', '用于投资、贸易、数据、资金和通用办事事项', 10],
  ['homepage.park-cooperation', '首页园对园合作', '用于园区地图、供需撮合、合作项目和资源库', 10],
  ['homepage.opportunities', '首页商机项目', '用于项目库、展会对接、国别指南和合作商机', 10],
  ['homepage.professional-services', '首页专业服务', '用于金融、法律财税、合规、海南特色和人才服务', 10],
  ['homepage.training-events', '首页活动培训', '用于近期活动、课程、回放和会议展会', 10],
  ['homepage.risk-country', '首页风险与国别服务', '用于国别风险、安全指南、合规指引和预警信息', 10],
  ['homepage.data-reports', '首页数据资讯', '用于出海数据、行业数据、资讯动态和研究报告', 10],
  ['homepage.government-enterprise', '首页政企对接', '用于对接预约、政策解读和对接记录入口', 8],
  ['homepage.enterprise-cases', '首页企业案例', '用于成功案例、园区合作案例、服务案例和风险提示案例', 10],
] as const;

const homepageSlotMapping = {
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

const seedMarkets = [
  '新加坡',
  '越南',
  '印尼',
  '马来西亚',
  '泰国',
  '阿联酋',
  '沙特',
  '德国',
  '澳大利亚',
  '卡塔尔',
  '肯尼亚',
  '南非',
  '匈牙利',
  '法国',
];
const seedIndustries = [
  '热带农产品',
  '跨境电商',
  '康养服务',
  '游艇装备',
  '冷链物流',
  '数字服务',
  '医疗器械',
  '文旅消费',
  '新能源装备',
  '数字贸易',
  '现代金融',
  '专业服务',
  '海洋装备',
];
const seedScenarios = [
  '市场准入',
  '渠道验证',
  '合同审查',
  '资金结算',
  '认证检测',
  '园区落地',
  '售后服务',
  '风险复盘',
  '供应链重组',
  '知识产权保护',
  '本地用工',
  '数据合规',
  '售后体系',
  '认证注册',
  '渠道拓展',
];

const relationshipFieldTargets: Record<string, string[]> = {
  sourcePolicySlug: ['policy-library'],
  linkedPolicySlug: ['policy-library'],
  referenceCaseSlug: ['enterprise-case', 'hainan-local-case'],
  linkedParkSlug: ['park-profile'],
  recommendedCaseSlug: ['enterprise-case', 'hainan-local-case'],
};

const relationshipSlugCandidates: Record<string, string[]> = {
  sourcePolicySlug: [
    'cross-border-support-policy',
    'rcep-origin-rules-hainan-export',
    'hainan-zero-tariff-equipment-import-2025',
    'cross-border-settlement-facilitation-pilot',
  ],
  linkedPolicySlug: [
    'cross-border-support-policy',
    'rcep-origin-rules-hainan-export',
    'hainan-zero-tariff-equipment-import-2025',
    'cross-border-settlement-facilitation-pilot',
  ],
  referenceCaseSlug: [
    'sanya-agri-export-case',
    'hainan-cold-chain-vietnam-case',
    'sanya-healthcare-singapore-case',
  ],
  linkedParkSlug: ['yazhou-bay-park', 'sanya-cbd-cross-border-service-park'],
  recommendedCaseSlug: [
    'sanya-agri-export-case',
    'hainan-cold-chain-vietnam-case',
    'sanya-healthcare-singapore-case',
  ],
};

function pickRelationshipSlug(
  key: string,
  modelIndex: number,
  itemIndex: number,
) {
  const candidates = relationshipSlugCandidates[key];
  if (!candidates?.length) {
    return '';
  }

  return (
    candidates[(modelIndex + itemIndex) % candidates.length] ??
    candidates[0] ??
    ''
  );
}

function getDefaultHomepageSlotKeys(contentType: string) {
  const slots: string[] = [];

  if (
    [
      'training-event',
      'opportunity-project',
      'exhibition-event',
      'policy-library',
      'policy-interpretation',
      'monthly-briefing',
      'news-article',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.infoPublishing);
  }
  if (
    ['service-hall-matter', 'service-template', 'declaration-guide'].includes(
      contentType,
    )
  ) {
    slots.push(homepageSlotMapping.frequentServices);
  }
  if (
    [
      'park-profile',
      'park-map-marker',
      'park-demand-record',
      'park-supply-record',
      'park-cooperation-project',
      'park-resource-library',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.parkCooperation);
  }
  if (
    [
      'opportunity-project',
      'exhibition-event',
      'country-guide',
      'cooperation-opportunity',
      'opportunity-publishing-guidance',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.opportunities);
  }
  if (
    ['professional-service-organization', 'service-alliance-member'].includes(
      contentType,
    )
  ) {
    slots.push(homepageSlotMapping.professionalServices);
  }
  if (
    [
      'training-event',
      'training-course',
      'training-retrospective',
      'training-material',
      'exhibition-event',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.trainingEvents);
  }
  if (
    [
      'country-risk-record',
      'risk-alert-news',
      'safety-guide',
      'compliance-guide',
      'overseas-security-resource',
      'country-guide',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.riskCountry);
  }
  if (['data-insight', 'news-article', 'monthly-briefing'].includes(contentType)) {
    slots.push(homepageSlotMapping.dataReports);
  }
  if (
    [
      'government-enterprise-resource',
      'policy-interpretation',
      'declaration-guide',
    ].includes(contentType)
  ) {
    slots.push(homepageSlotMapping.governmentEnterprise);
  }
  if (
    ['enterprise-case', 'hainan-local-case', 'case-recommendation'].includes(
      contentType,
    )
  ) {
    slots.push(homepageSlotMapping.enterpriseCases);
  }

  return slots;
}

export function pickSeedDate(modelIndex: number, itemIndex: number) {
  const oneDayMs = 24 * 60 * 60 * 1000;
  const startMs = Date.UTC(2022, 0, 10, 9, 0, 0);
  const fixedCapMs = Date.UTC(2026, 3, 30, 9, 0, 0);
  const runtimeCapMs = Date.now() - 7 * oneDayMs;
  const capMs = Math.max(startMs, Math.min(fixedCapMs, runtimeCapMs));
  const windowDays = Math.max(1, Math.floor((capMs - startMs) / oneDayMs));
  const offsetDays = (modelIndex * 53 + itemIndex * 29) % windowDays;

  return new Date(startMs + offsetDays * oneDayMs).toISOString();
}

function buildSeedTitle(
  model: ContentModelDefinition,
  modelIndex: number,
  itemIndex: number,
) {
  const market = seedMarkets[(modelIndex + itemIndex) % seedMarkets.length];
  const industry =
    seedIndustries[(modelIndex * 2 + itemIndex) % seedIndustries.length];
  const scenario =
    seedScenarios[(modelIndex + itemIndex * 2) % seedScenarios.length];

  const templates: Record<ContentModelDefinition['moduleGroup'], string[]> = {
    policy: [
      `海南${industry}企业适用${model.title}操作清单`,
      `${market}${scenario}相关${model.title}更新`,
      `${industry}出海${model.title}常见问题汇编`,
    ],
    service: [
      `${market}${scenario}服务办理指南`,
      `${industry}企业出海${model.title}材料清单`,
      `三亚企业${scenario}${model.title}协同指引`,
    ],
    cooperation: [
      `${market}园区${industry}合作资源专页`,
      `${industry}企业${scenario}园区对接项目`,
      `海南与${market}${model.title}运营信息`,
    ],
    opportunity: [
      `${market}${industry}渠道合作机会`,
      `${industry}企业${scenario}商机项目`,
      `${market}市场${model.title}滚动更新`,
    ],
    training: [
      `${market}市场进入实务培训`,
      `${industry}${scenario}专题课程`,
      `企业出海${model.title}复盘资料`,
    ],
    risk: [
      `${market}${scenario}风险提示`,
      `${industry}企业海外合规操作指引`,
      `${market}市场${model.title}更新`,
    ],
    data: [
      `${market}${industry}出海热度观察`,
      `${industry}企业服务需求月度简报`,
      `${market}市场${model.title}数据快报`,
    ],
    case: [
      `海南${industry}企业进入${market}案例`,
      `${industry}${scenario}完整链路案例`,
      `三亚企业${model.title}运营推荐`,
    ],
  };

  const candidates = templates[model.moduleGroup];
  return (
    candidates[itemIndex % candidates.length] ??
    `${market}${industry}${model.title}运营内容`
  );
}

function buildSeedMetadata(
  model: ContentModelDefinition,
  modelIndex: number,
  itemIndex: number,
) {
  const market = seedMarkets[(modelIndex + itemIndex) % seedMarkets.length];
  const industry =
    seedIndustries[(modelIndex * 2 + itemIndex) % seedIndustries.length];
  const scenario =
    seedScenarios[(modelIndex + itemIndex * 2) % seedScenarios.length];
  const date = pickSeedDate(modelIndex, itemIndex).slice(0, 10);

  return Object.fromEntries(
    model.metadataFields.map((field, fieldIndex) => {
      if (field.type === 'select' && field.options?.length) {
        return [
          field.key,
          field.options[
            (modelIndex + itemIndex + fieldIndex) % field.options.length
          ],
        ];
      }

      if (field.type === 'multiselect' && field.options?.length) {
        return [
          field.key,
          [
            field.options[(modelIndex + itemIndex) % field.options.length],
            field.options[(modelIndex + itemIndex + 2) % field.options.length],
          ].filter((value, index, array) => array.indexOf(value) === index),
        ];
      }

      if (field.type === 'date') {
        return [field.key, date];
      }

      if (relationshipFieldTargets[field.key]) {
        return [
          field.key,
          pickRelationshipSlug(field.key, modelIndex, itemIndex),
        ];
      }

      if (field.key.toLowerCase().includes('slug')) {
        return [field.key, ''];
      }

      if (field.key.toLowerCase().includes('contact')) {
        return [
          field.key,
          `service-${model.contentType}@sanya-outbound.local / 0898-8888${String(6600 + itemIndex).slice(-4)}`,
        ];
      }

      if (field.key.toLowerCase().includes('timeline')) {
        return [
          field.key,
          `${5 + ((modelIndex + itemIndex) % 15)} 个工作日内反馈`,
        ];
      }

      if (
        field.key.toLowerCase().includes('country') ||
        field.key.toLowerCase().includes('region')
      ) {
        return [field.key, market];
      }

      if (field.key.toLowerCase().includes('industry')) {
        return [field.key, industry];
      }

      return [
        field.key,
        `${market}${industry}${scenario}场景下的${field.label}，已按平台长期运营口径整理。`,
      ];
    }),
  );
}

export function buildGeneratedOperatedContent(): SeedContent[] {
  return CONTENT_MODELS.flatMap((model, modelIndex) =>
    Array.from({ length: 24 }, (_, itemIndex): SeedContent => {
      const market = seedMarkets[(modelIndex + itemIndex) % seedMarkets.length];
      const industry =
        seedIndustries[(modelIndex * 2 + itemIndex) % seedIndustries.length];
      const scenario =
        seedScenarios[(modelIndex + itemIndex * 2) % seedScenarios.length];
      const title = buildSeedTitle(model, modelIndex, itemIndex);
      const publishedAt = pickSeedDate(modelIndex, itemIndex);
      const serviceCases = 120 + ((modelIndex * 19 + itemIndex * 13) % 860);
      const partnerCount = 8 + ((modelIndex * 7 + itemIndex * 5) % 46);
      const cycleDays = 6 + ((modelIndex + itemIndex) % 18);

      return {
        contentType: model.contentType,
        localeCode: 'zh-CN',
        slug: `operated-${model.contentType}-${String(itemIndex + 1).padStart(2, '0')}`,
        title,
        summary: `围绕${market}${industry}${scenario}需求，结合近年 ${serviceCases} 条企业服务记录、${partnerCount} 个协作机构反馈和公开资料整理，便于企业快速判断下一步动作。`,
        body: `本内容由平台运营中心根据 2022-2026 年企业咨询记录、服务联盟反馈、园区转办台账和公开资料持续整理。\n\n适用场景：${industry}企业计划进入${market}市场，正在处理${scenario}、资源对接和合规确认。\n\n运营观察：同类需求平均在 ${cycleDays} 个工作日内完成首次响应，常见阻塞点集中在主体资质、合同边界、税务口径、资金结算、数据合规和境外应急联络机制。\n\n建议动作：先完成主体资质和业务模式核验，再对照材料清单补齐合同、单证、授权、税务和风险控制文件。涉及境外合作方时，应同步完成合同条款、数据合规、付款安排和应急联络机制确认。\n\n平台服务：企业可通过在线需求入口提交具体问题，由政策、法律、财税、金融、物流和园区资源协同响应；平台会按照问题类型分派给对应专员，并沉淀为后续企业可复用的操作清单。`,
        taxonomySlugs: [moduleTaxonomySlug[model.moduleGroup]],
        tagSlugs: Array.from(
          new Set([
            ...moduleTagSlugs[model.moduleGroup],
            itemIndex % 2 === 0 ? 'asean' : 'featured',
          ]),
        ).slice(0, 3),
        slotKeys:
          itemIndex === 0
            ? ['homepage.recommended']
            : itemIndex === 1 &&
                ['policy', 'data', 'case'].includes(model.moduleGroup)
              ? ['homepage.quick-entry']
              : undefined,
        publishedAt,
        metadata: buildSeedMetadata(model, modelIndex, itemIndex),
      };
    }),
  );
}

export function assertSeedContentIntegrity(contents: SeedContent[]) {
  const contentKeys = new Set<string>();

  for (const entry of contents) {
    const key = `${entry.localeCode}:${entry.contentType}:${entry.slug}`;
    if (contentKeys.has(key)) {
      throw new Error(`Duplicate seed content key: ${key}`);
    }
    contentKeys.add(key);
  }

  for (const entry of contents) {
    for (const [fieldKey, rawValue] of Object.entries(entry.metadata)) {
      const targetContentTypes = relationshipFieldTargets[fieldKey];
      if (
        !targetContentTypes ||
        typeof rawValue !== 'string' ||
        !rawValue.trim()
      ) {
        continue;
      }

      const exists = targetContentTypes.some((contentType) =>
        contentKeys.has(`${entry.localeCode}:${contentType}:${rawValue}`),
      );

      if (!exists) {
        throw new Error(
          `Missing relationship target for ${entry.contentType}/${entry.slug} metadata.${fieldKey}: ${rawValue}`,
        );
      }
    }
  }
}

function resolveRequiredIds(
  lookup: Map<string, string>,
  values: string[],
  context: string,
) {
  return values.map((value) => {
    const id = lookup.get(value);
    if (!id) {
      throw new Error(`Missing ${context}: ${value}`);
    }
    return id;
  });
}

async function main(source: DataSource) {
  await source.initialize();

  const localeRepository = source.getRepository(LocaleEntity);
  const taxonomyRepository = source.getRepository(TaxonomyEntity);
  const tagRepository = source.getRepository(TagEntity);
  const slotRepository = source.getRepository(RecommendationSlotEntity);
  const siteSettingRepository = source.getRepository(SiteSettingEntity);
  const contentRepository = source.getRepository(ContentItemEntity);
  const userRepository = source.getRepository(UserEntity);

  await upsertBy(
    localeRepository,
    { code: 'zh-CN' },
    {
      name: 'Simplified Chinese',
      nativeName: '简体中文',
      isDefault: true,
      isActive: true,
      sortOrder: 0,
    },
  );
  await upsertBy(
    localeRepository,
    { code: 'en-US' },
    {
      name: 'English',
      nativeName: 'English',
      isDefault: false,
      isActive: true,
      sortOrder: 1,
    },
  );

  const taxonomies = [
    ['policy', '政策中枢'],
    ['service', '办事与服务'],
    ['cooperation', '园对园合作'],
    ['opportunity', '商机项目'],
    ['risk', '风险预警'],
    ['training', '活动培训'],
    ['data', '数据资讯'],
    ['case', '企业案例'],
  ] as const;

  for (const [slug, name] of taxonomies) {
    await upsertBy(
      taxonomyRepository,
      { slug },
      {
        name,
        localeCode: 'zh-CN',
        description: `${name} staging 分类`,
        parentId: null,
        sortOrder: 0,
        isActive: true,
      },
    );
  }

  const tags = [
    ['featured', '重点推荐'],
    ['asean', '东盟市场'],
    ['tax', '税务合规'],
    ['park', '园区合作'],
    ['case', '案例精选'],
    ['finance', '金融支持'],
    ['legal', '法律合规'],
    ['logistics', '跨境物流'],
    ['training', '培训活动'],
    ['risk', '风险预警'],
    ['data', '数据洞察'],
    ['hainan', '海南企业'],
  ] as const;

  for (const [slug, name] of tags) {
    await upsertBy(
      tagRepository,
      { slug },
      {
        name,
        localeCode: 'zh-CN',
        description: `${name} staging 标签`,
        isActive: true,
      },
    );
  }

  const admin = await userRepository.findOne({
    where: { email: 'admin@sanya-platform.local' },
  });

  const slotDefaults = homepageSlotDefaults.map(
    ([key, name, description, maxItems]) => ({
      key,
      name,
      description,
      placement: 'homepage',
      maxItems,
      isActive: true,
    }),
  );

  for (const slot of slotDefaults) {
    await upsertBy(slotRepository, { key: slot.key }, slot);
  }

  const slots = await slotRepository.find();
  const slotIdByKey = new Map(slots.map((slot) => [slot.key, slot.id]));
  const taxonomyIdBySlug = new Map(
    (await taxonomyRepository.find()).map((item) => [item.slug, item.id]),
  );
  const tagIdBySlug = new Map(
    (await tagRepository.find()).map((item) => [item.slug, item.id]),
  );

  await upsertBy(
    siteSettingRepository,
    { key: 'site.identity' },
    {
      title: '站点标识',
      description: 'Staging 标识',
      payload: {
        siteName: '三亚出海服务平台',
        siteSubtitle: '政策、办事、服务、风险、商机一体化平台',
        logoUrl: '',
      },
      updatedById: admin?.id ?? null,
    },
  );
  await upsertBy(
    siteSettingRepository,
    { key: 'site.footer' },
    {
      title: '页脚配置',
      description: 'Staging 页脚',
      payload: {
        contactName: '三亚出海服务平台主管中心',
        phone: '0898-88886666',
        email: 'service@sanya-platform.local',
        address: '海南省三亚市中央商务区',
        icp: '琼ICP备12345678号',
      },
      updatedById: admin?.id ?? null,
    },
  );
  await upsertBy(
    siteSettingRepository,
    { key: 'homepage.slots' },
    {
      title: '首页槽位映射',
      description: 'Staging 首页业务区槽位',
      payload: homepageSlotMapping,
      updatedById: admin?.id ?? null,
    },
  );

  const contents: SeedContent[] = [
    {
      contentType: 'policy-library',
      localeCode: 'zh-CN',
      slug: 'cross-border-support-policy',
      title: '跨境贸易支持政策',
      summary: '围绕贸易便利化和资金支持的综合政策。',
      body: '本政策面向三亚重点出海企业，提供贸易便利化、资金支持和政策兑现指引。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['featured'],
      slotKeys: ['homepage.hero', 'homepage.recommended'],
      metadata: {
        releaseLevel: '国家级',
        businessApplicability: '贸易',
        targetAudience: '贸易企业',
        policyType: '扶持政策',
        validityStatus: '现行有效',
      },
    },
    {
      contentType: 'policy-library',
      localeCode: 'en-US',
      slug: 'cross-border-support-policy',
      title: 'Cross-border Trade Support Policy',
      summary: 'A translated policy entry for multilingual verification.',
      body: 'This policy provides facilitation measures and funding support for outbound trade enterprises in Sanya.',
      taxonomySlugs: ['policy'],
      tagSlugs: ['featured'],
      metadata: {
        releaseLevel: '国家级',
        businessApplicability: '贸易',
        targetAudience: '贸易企业',
        policyType: '扶持政策',
        validityStatus: '现行有效',
      },
    },
    {
      contentType: 'policy-interpretation',
      localeCode: 'zh-CN',
      slug: 'policy-interpretation-support',
      title: '政策解读：跨境支持政策',
      summary: '将政策要点拆成企业可执行动作。',
      body: '解读重点包括申报条件、资金兑现路径和部门协同接口。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['featured'],
      metadata: {
        interpretationType: '官方解读',
        sourcePolicySlug: 'cross-border-support-policy',
      },
    },
    {
      contentType: 'service-hall-matter',
      localeCode: 'zh-CN',
      slug: 'outbound-filing-service',
      title: '企业出海备案事项',
      summary: '出海备案的一站式办事说明。',
      body: '提供条件、流程、材料、办理时限和联系人信息。',
      taxonomySlugs: ['service'],
      tagSlugs: ['tax'],
      slotKeys: ['homepage.quick-entry'],
      metadata: {
        eligibility: '注册在三亚且拟开展境外业务的企业',
        conditions: '企业主体存续正常',
        requiredMaterials: '营业执照、方案说明、联系人信息',
        process: '线上预审、线下核验、窗口反馈',
        channel: '综合服务窗口',
        timeline: '5个工作日',
        contactInfo: '0898-12345678',
      },
    },
    {
      contentType: 'professional-service-organization',
      localeCode: 'zh-CN',
      slug: 'hainan-tax-advisory',
      title: '海南税务合规顾问中心',
      summary: '为企业提供税务、合规和出海落地辅导。',
      body: '机构聚焦税务合规、架构设计和区域落地支持。',
      taxonomySlugs: ['service'],
      tagSlugs: ['tax'],
      slotKeys: ['homepage.recommended'],
      metadata: {
        serviceType: '税务',
        region: '海南',
        direction: '税务合规',
        contactInfo: 'tax@example.com',
        organizationProfile: '服务跨境电商、贸易和制造企业。',
      },
    },
    {
      contentType: 'park-profile',
      localeCode: 'zh-CN',
      slug: 'yazhou-bay-park',
      title: '崖州湾科技城产业园',
      summary: '聚焦高新技术、冷链和国际合作的园区档案。',
      body: '园区提供产业载体、配套政策和园对园协作窗口。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park'],
      slotKeys: ['homepage.recommended'],
      metadata: {
        parkLevel: '国家级',
        region: '崖州湾科技城',
        industryFocus: ['生物科技', '冷链物流'],
        parkAddress: '三亚崖州湾科技城',
        contactInfo: 'park@example.com',
        capacitySummary: '可承接产业孵化、展示与协作项目。',
      },
    },
    {
      contentType: 'park-demand-record',
      localeCode: 'zh-CN',
      slug: 'cold-chain-demand',
      title: '冷链物流协作需求',
      summary: '面向东盟市场的园区合作需求。',
      body: '寻找东盟冷链渠道与本地仓配合作伙伴。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park', 'asean'],
      metadata: {
        parkName: '崖州湾科技城产业园',
        demandCategory: '产业配套',
        targetCountry: '新加坡',
        cooperationMode: '联合运营',
        deadline: '2026-08-31',
        contactWindow: 'park-demand@example.com',
      },
    },
    {
      contentType: 'opportunity-project',
      localeCode: 'zh-CN',
      slug: 'singapore-trade-hub',
      title: '新加坡贸易枢纽项目',
      summary: '围绕医疗器械和冷链产品的贸易商机项目。',
      body: '项目面向东盟市场，适合有供应链整合能力的企业参与。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['asean'],
      slotKeys: ['homepage.hero'],
      metadata: {
        countryOrRegion: '新加坡',
        industry: '医疗器械',
        investmentStage: '招商中',
        budgetRange: '500万-1000万',
        deadline: '2026-09-30',
        cooperationMode: '联合招商',
      },
    },
    {
      contentType: 'country-guide',
      localeCode: 'zh-CN',
      slug: 'singapore-market-guide',
      title: '新加坡国别指南',
      summary: '新加坡市场进入方式、重点行业和合规建议。',
      body: '包含市场准入、合作伙伴、税务和运营注意事项。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['asean'],
      metadata: {
        countryOrRegion: '新加坡',
        marketEntryMode: '本地代理+合资',
        keyIndustries: ['医疗器械', '冷链物流'],
        complianceHighlights: '重点关注本地税务和产品合规。',
        recommendedPartners: '本地物流伙伴与法务顾问。',
      },
    },
    {
      contentType: 'training-event',
      localeCode: 'zh-CN',
      slug: 'q3-outbound-seminar',
      title: 'Q3 出海政策与合规宣讲会',
      summary: '面向企业的政策、税务、合规集中培训。',
      body: '邀请商务、税务、法务三方联合讲解出海实务。',
      taxonomySlugs: ['training'],
      tagSlugs: ['featured'],
      metadata: {
        eventCategory: '宣讲会',
        hostRegion: '三亚',
        startDate: '2026-07-15',
        endDate: '2026-07-15',
        registrationWindow: '2026-06-01 至 2026-07-10',
        contactInfo: 'training@example.com',
      },
    },
    {
      contentType: 'risk-alert-news',
      localeCode: 'zh-CN',
      slug: 'middle-east-shipping-alert',
      title: '中东航运风险预警',
      summary: '近期中东航运风险上升，请企业调整物流计划。',
      body: '建议企业重新评估航线、安全保障和交付周期。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['featured'],
      slotKeys: ['homepage.recommended'],
      metadata: {
        countryOrRegion: '中东地区',
        severity: '高',
        riskType: '安全',
        effectiveDate: '2026-05-01',
      },
    },
    {
      contentType: 'data-insight',
      localeCode: 'zh-CN',
      slug: 'asean-trade-data-q1',
      title: '东盟贸易数据洞察 Q1',
      summary: '展示东盟市场贸易规模、行业结构和增速变化。',
      body: '重点分析冷链、医疗器械和跨境服务三类产业表现。',
      taxonomySlugs: ['data'],
      tagSlugs: ['asean'],
      metadata: {
        dataCategory: '贸易数据',
        countryOrRegion: '东盟',
        period: '2026Q1',
        sourceName: '平台研究组',
      },
    },
    {
      contentType: 'monthly-briefing',
      localeCode: 'zh-CN',
      slug: '2026-04-outbound-briefing',
      title: '2026 年 4 月出海月报',
      summary: '汇总政策、项目、风险和活动信息的月度简报。',
      body: '本月报重点覆盖政策更新、项目线索和企业案例。',
      taxonomySlugs: ['data'],
      tagSlugs: ['featured'],
      metadata: {
        briefingMonth: '2026-04',
        coverTopic: '政策与项目联动',
        downloadNotes: '可在后台上传 PDF 附件供下载。',
      },
    },
    {
      contentType: 'enterprise-case',
      localeCode: 'zh-CN',
      slug: 'sanya-agri-export-case',
      title: '三亚农产品出口案例',
      summary: '展示本地企业如何通过政策和服务完成出口落地。',
      body: '案例从政策匹配、服务对接到风险管控完整复盘。',
      taxonomySlugs: ['case'],
      tagSlugs: ['case'],
      slotKeys: ['homepage.recommended'],
      metadata: {
        businessType: '贸易',
        industry: '农产品',
        targetCountry: '新加坡',
        enterpriseScale: '中小',
        caseStage: '落地',
      },
    },
    {
      contentType: 'hainan-local-case',
      localeCode: 'zh-CN',
      slug: 'hainan-yacht-service-case',
      title: '海南游艇服务出海案例',
      summary: '本地服务企业拓展东南亚市场的案例。',
      body: '案例展示海南本地企业如何借助自贸港政策进入海外市场。',
      taxonomySlugs: ['case'],
      tagSlugs: ['case'],
      metadata: {
        industry: '服务业',
        targetCountry: '泰国',
        linkedPolicySlug: 'cross-border-support-policy',
        caseStage: '扩张',
      },
    },
  ];

  const operatedContentGroups: SeedContent[] = [
    {
      contentType: 'policy-library',
      localeCode: 'zh-CN',
      slug: 'rcep-origin-rules-hainan-export',
      title: 'RCEP 原产地规则适用指引（海南企业出口版）',
      summary:
        '面向农产品、医疗器械、消费品出口企业，说明 RCEP 原产地累积规则、证书申领和常见退单风险。',
      body: '本指引梳理 RCEP 原产地规则在海南出口企业中的适用路径，重点覆盖原产地累积、区域价值成分测算、证书申领、单证归档和退单复核。企业在进入东盟市场前，应先确认产品 HS 编码、原材料来源、加工工序和目标国关税承诺表，再判断是否具备优惠税率适用条件。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['featured', 'asean', 'logistics'],
      slotKeys: ['homepage.hero', 'homepage.recommended'],
      publishedAt: '2024-03-18T09:00:00.000Z',
      metadata: {
        releaseLevel: '省级',
        businessApplicability: '贸易',
        targetAudience: '贸易企业',
        region: '海南自贸港',
        industry: '农产品、消费品、医疗器械',
        policyType: '贸易便利化',
        publishDate: '2024-03-18',
        validityStatus: '现行有效',
      },
    },
    {
      contentType: 'policy-library',
      localeCode: 'zh-CN',
      slug: 'hainan-zero-tariff-equipment-import-2025',
      title: '海南自贸港“零关税”生产设备进口操作提示',
      summary: '解释生产设备零关税适用范围、企业资格、监管年限和后续处置限制。',
      body: '企业申请享受“零关税”进口生产设备政策前，应完成主体资格核验、设备用途说明、进口合同准备和海关监管要求确认。设备进口后应按规定用于企业自用生产经营，监管期内转让、移作他用或提前处置需履行补税及审批程序。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['featured', 'hainan'],
      slotKeys: ['homepage.hero'],
      publishedAt: '2025-02-10T09:30:00.000Z',
      metadata: {
        releaseLevel: '国家级',
        businessApplicability: '投资',
        targetAudience: '制造企业',
        region: '海南自贸港',
        industry: '先进制造、海洋装备、生物医药',
        policyType: '税收政策',
        publishDate: '2025-02-10',
        validityStatus: '现行有效',
      },
    },
    {
      contentType: 'policy-library',
      localeCode: 'zh-CN',
      slug: 'cross-border-settlement-facilitation-pilot',
      title: '跨境结算便利化试点业务办理要点',
      summary: '聚焦优质企业跨境收付款、经常项目真实性审核和银行协同材料。',
      body: '试点企业可在合规前提下简化部分单证审核流程，但仍需保留贸易背景、合同、发票、物流和收付款凭证。建议企业建立跨境资金台账，提前与开户银行确认业务类型、额度安排和异常交易响应机制。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['finance', 'featured'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-06-20T10:00:00.000Z',
      metadata: {
        releaseLevel: '省级',
        businessApplicability: '综合',
        targetAudience: '贸易企业',
        region: '海南自贸港',
        industry: '跨境贸易、服务贸易',
        policyType: '监管规则',
        publishDate: '2025-06-20',
        validityStatus: '现行有效',
      },
    },
    {
      contentType: 'policy-interpretation',
      localeCode: 'zh-CN',
      slug: 'interpretation-zero-tariff-equipment-import',
      title: '图解：“零关税”设备进口从申请到监管闭环',
      summary: '用企业操作视角拆解资格确认、进口申报、台账管理和后续监管。',
      body: '本解读将“零关税”设备进口流程拆为四步：资格确认、设备清单准备、进口申报、监管台账维护。常见风险包括设备用途描述不清、监管期内资产处置未报备、合同发票与实际进口设备不一致。',
      taxonomySlugs: ['policy'],
      tagSlugs: ['hainan'],
      publishedAt: '2025-02-18T11:00:00.000Z',
      metadata: {
        interpretationType: '图解',
        sourcePolicySlug: 'hainan-zero-tariff-equipment-import-2025',
      },
    },
    {
      contentType: 'declaration-guide',
      localeCode: 'zh-CN',
      slug: 'odi-filing-checklist-2025',
      title: '境外投资备案材料清单与预审指引',
      summary: '覆盖发改、商务、外汇三类事项的材料准备顺序和预审要点。',
      body: '企业拟设立境外主体或开展并购投资时，应先确认投资主体信用状态、资金来源、目标国敏感行业限制和项目真实性。材料建议按项目说明、董事会决议、投资协议、财务报表、尽调材料、资金安排依次准备。',
      taxonomySlugs: ['policy', 'service'],
      tagSlugs: ['featured', 'legal'],
      slotKeys: ['homepage.quick-entry'],
      publishedAt: '2025-04-09T09:00:00.000Z',
      metadata: {
        eligibility: '注册地在海南且拟开展境外投资、并购或设立机构的企业。',
        requiredMaterials:
          '营业执照、投资主体决议、项目说明、资金来源说明、目标主体资料、真实性承诺。',
        process: '线上预审、材料补正、部门流转、结果反馈。',
        channels: '海南自贸港企业出海综合服务平台、政务服务窗口。',
        timeline: '7-15 个工作日，复杂项目另行评估。',
        contactDetails: 'odi-guide@staging.sanya-outbound.local',
      },
    },
    {
      contentType: 'service-hall-matter',
      localeCode: 'zh-CN',
      slug: 'export-tax-refund-precheck',
      title: '出口退税资料预审与风险提示',
      summary:
        '为出口企业提供退税资料完整性检查、单证一致性提醒和异常风险初筛。',
      body: '平台提供出口退税资料预审服务，重点核对报关单、发票、收汇、物流单据和合同的一致性。预审不替代税务机关审核，但可帮助企业提前发现缺票、错配和异常交易风险。',
      taxonomySlugs: ['service'],
      tagSlugs: ['tax', 'featured'],
      slotKeys: ['homepage.quick-entry'],
      publishedAt: '2024-11-12T09:20:00.000Z',
      metadata: {
        eligibility: '已开展出口业务且拟申请出口退税的海南企业。',
        conditions: '企业完成出口申报并具备基本单证资料。',
        requiredMaterials: '出口合同、报关单、发票、收汇凭证、物流单据。',
        process: '提交资料清单、平台初筛、反馈风险点、企业补正。',
        channel: '线上提交 + 税务顾问回访',
        timeline: '3 个工作日内反馈预审意见。',
        contactInfo: 'tax-refund@staging.sanya-outbound.local',
        linkedProviderSlug: 'hainan-tax-advisory',
      },
    },
    {
      contentType: 'service-hall-matter',
      localeCode: 'zh-CN',
      slug: 'apec-business-card-service',
      title: 'APEC 商务旅行卡办理辅导',
      summary: '面向频繁赴亚太市场洽谈的企业人员，提供材料准备和申报流程辅导。',
      body: 'APEC 商务旅行卡适用于符合条件的企业经营管理人员和业务骨干。平台协助企业确认适用条件、准备人员证明、商务往来材料和申报信息，降低材料退回概率。',
      taxonomySlugs: ['service'],
      tagSlugs: ['asean'],
      publishedAt: '2025-08-05T10:00:00.000Z',
      metadata: {
        eligibility: '有亚太经济体商务往来需求的企业人员。',
        conditions: '企业经营状态正常，申请人无不良出入境记录。',
        requiredMaterials: '申请表、身份证明、企业证明、商务往来证明。',
        process: '资格咨询、材料准备、线上填报、进度跟踪。',
        channel: '综合服务窗口',
        timeline: '按主管部门审核周期执行。',
        contactInfo: 'talent@staging.sanya-outbound.local',
      },
    },
    {
      contentType: 'service-template',
      localeCode: 'zh-CN',
      slug: 'odi-project-description-template',
      title: '境外投资项目情况说明模板',
      summary: '适用于 ODI 备案、项目预审和部门沟通的项目说明材料模板。',
      body: '模板包括投资主体情况、目标国家、项目背景、投资规模、资金来源、实施计划、风险评估和预期效益等栏目。企业可按实际情况补充尽调结论和合作协议摘要。',
      taxonomySlugs: ['service'],
      tagSlugs: ['legal'],
      publishedAt: '2024-09-03T09:00:00.000Z',
      metadata: {
        templateType: '示例',
        usageNotes:
          '仅作 staging 演示模板，不构成正式申报文件。正式材料以主管部门要求为准。',
        linkedMatterSlug: 'outbound-filing-service',
      },
    },
    {
      contentType: 'professional-service-organization',
      localeCode: 'zh-CN',
      slug: 'king-and-wood-hainan-outbound',
      title: '金杜海南跨境法律服务团队',
      summary: '提供境外投资架构、跨境并购、数据合规、知识产权和争议预防服务。',
      body: '团队长期服务制造业、消费品、医疗健康和数字贸易企业，支持企业从海南出发进入东盟、中东和欧洲市场。服务包括投资路径评估、交易文件起草、目标国法律风险识别和交割后合规管理。',
      taxonomySlugs: ['service'],
      tagSlugs: ['legal', 'featured'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-03-28T10:30:00.000Z',
      metadata: {
        serviceType: '法律',
        region: '海南、东盟、中东',
        direction: '境外投资、跨境并购、数据合规',
        contactInfo: 'legal@staging.sanya-outbound.local',
        organizationProfile:
          '跨境法律服务团队，支持企业完成交易结构设计、合同审查和海外合规体系建设。',
        linkedMatterSlug: 'odi-filing-checklist-2025',
      },
    },
    {
      contentType: 'professional-service-organization',
      localeCode: 'zh-CN',
      slug: 'ccb-cross-border-finance-hainan',
      title: '建设银行海南跨境金融服务中心',
      summary: '提供跨境结算、汇率避险、贸易融资和账户服务协同。',
      body: '中心面向海南出海企业提供收付款路径设计、远期结售汇、信用证、保函和跨境资金合规咨询。企业可通过平台提交需求后由金融专员回访。',
      taxonomySlugs: ['service'],
      tagSlugs: ['finance'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-07-16T09:40:00.000Z',
      metadata: {
        serviceType: '金融',
        region: '海南、东盟',
        direction: '跨境结算、汇率避险、贸易融资',
        contactInfo: 'finance@staging.sanya-outbound.local',
        organizationProfile:
          '跨境金融服务团队，服务贸易、制造、跨境电商和园区合作企业。',
        linkedPolicySlug: 'cross-border-settlement-facilitation-pilot',
      },
    },
    {
      contentType: 'service-alliance-member',
      localeCode: 'zh-CN',
      slug: 'hainan-outbound-service-alliance-council',
      title: '海南企业出海服务联盟理事单位名单',
      summary:
        '聚合法律、财税、金融、物流、认证和园区服务机构，形成企业出海协同网络。',
      body: '联盟理事单位负责承接重点企业需求、组织专题培训、参与政策解读和提供跨区域资源对接。成员信息按季度更新。',
      taxonomySlugs: ['service'],
      tagSlugs: ['featured'],
      publishedAt: '2024-12-20T10:00:00.000Z',
      metadata: {
        memberClassification: '理事单位',
        logoUrl: '',
        membershipGuidance:
          '机构可通过公开受理入口提交入盟申请，平台运营团队将在 5 个工作日内完成初筛。',
      },
    },
    {
      contentType: 'government-enterprise-resource',
      localeCode: 'zh-CN',
      slug: 'sanya-commerce-outbound-window',
      title: '三亚商务出海服务对接窗口',
      summary: '提供政策咨询、问题转办、企业诉求收集和重点项目跟踪服务。',
      body: '该窗口用于收集企业在备案、资金、通关、税务、人才和海外合作中的共性问题，并按事项分发至对应责任部门或服务联盟。',
      taxonomySlugs: ['service'],
      tagSlugs: ['hainan'],
      publishedAt: '2025-01-06T09:00:00.000Z',
      metadata: {
        responsibleBody: '三亚中央商务区管理局企业服务部门',
        scope: '出海政策咨询、服务需求分流、政企协同对接。',
        process: '线上提交、运营初筛、部门分办、结果反馈。',
        contactInfo: 'govbiz@staging.sanya-outbound.local',
      },
    },
    {
      contentType: 'park-profile',
      localeCode: 'zh-CN',
      slug: 'sanya-cbd-cross-border-service-park',
      title: '三亚中央商务区跨境服务产业园',
      summary: '聚焦总部经济、跨境服务贸易、专业服务和数字贸易企业集聚。',
      body: '园区为企业提供办公载体、政策咨询、金融法律服务、国际商务活动和东盟市场拓展支持，适合服务贸易、咨询、文旅消费和数字平台企业落地。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park', 'hainan'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2024-10-18T09:00:00.000Z',
      metadata: {
        parkLevel: '特色园区',
        region: '中央商务区',
        industryFocus: ['总部经济', '跨境服务贸易', '数字贸易'],
        parkAddress: '海南省三亚中央商务区',
        contactInfo: 'cbd-park@staging.sanya-outbound.local',
        capacitySummary:
          '可承接企业总部、跨境服务机构、专业服务联盟和国际商务活动。',
      },
    },
    {
      contentType: 'park-profile',
      localeCode: 'zh-CN',
      slug: 'vietnam-long-an-park-cold-chain-project',
      title: '越南隆安冷链协作园区',
      summary: '面向热带农产品、预制食品和医药冷链企业的越南南部仓配协作节点。',
      body: '园区位于越南南部制造与物流走廊，适合海南企业开展样品中转、温控仓配、渠道测试和本地化服务合作。平台将其纳入园对园合作资源，用于承接冷链渠道共建项目。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park', 'asean', 'logistics'],
      publishedAt: '2025-04-18T09:00:00.000Z',
      metadata: {
        parkLevel: '海外合作园区',
        region: '越南隆安省',
        industryFocus: ['冷链物流', '热带农产品', '医疗健康'],
        parkAddress: '越南隆安省重点产业协作片区',
        contactInfo: 'longan-park@staging.sanya-outbound.local',
        capacitySummary:
          '可承接仓配节点、渠道测试、温控标准协同和本地服务资源对接。',
      },
    },
    {
      contentType: 'park-map-marker',
      localeCode: 'zh-CN',
      slug: 'marker-sanya-cbd-cross-border-service-park',
      title: '三亚中央商务区跨境服务产业园标记',
      summary: '园区地图标记点，关联三亚中央商务区跨境服务产业园。',
      body: '用于园区地图展示和跳转。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park'],
      publishedAt: '2024-10-18T09:05:00.000Z',
      metadata: {
        linkedParkSlug: 'sanya-cbd-cross-border-service-park',
        region: '中央商务区',
        positionX: '58',
        positionY: '42',
        markerLabel: 'CBD',
      },
    },
    {
      contentType: 'park-supply-record',
      localeCode: 'zh-CN',
      slug: 'sanya-cbd-professional-service-supply',
      title: '三亚 CBD 专业服务机构联合供给',
      summary:
        '面向出海企业提供法律、财税、金融、知识产权和跨文化咨询打包服务。',
      body: '园区已组织一批专业服务机构形成联合服务包，适合有境外投资、跨境结算、国际合同审查和市场进入需求的企业快速对接。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park', 'legal', 'finance'],
      publishedAt: '2025-05-22T10:00:00.000Z',
      metadata: {
        parkName: '三亚中央商务区跨境服务产业园',
        supplyCategory: '专业服务',
        serviceCoverage: '海南、东盟、中东',
        cooperationMode: '联合服务包',
        contactWindow: 'park-supply@staging.sanya-outbound.local',
        linkedProviderSlug: 'king-and-wood-hainan-outbound',
      },
    },
    {
      contentType: 'park-cooperation-project',
      localeCode: 'zh-CN',
      slug: 'vietnam-long-an-park-cold-chain-project',
      title: '越南隆安园区冷链协作项目',
      summary:
        '面向海南热带农产品和预制食品企业，建立越南南部冷链仓配协作节点。',
      body: '项目计划在越南隆安省对接本地园区仓配资源，形成面向胡志明市及周边市场的冷链中转能力。适合具备稳定货源和质量控制能力的企业参与。',
      taxonomySlugs: ['cooperation', 'opportunity'],
      tagSlugs: ['park', 'asean', 'logistics'],
      slotKeys: ['homepage.hero'],
      publishedAt: '2025-09-02T10:20:00.000Z',
      metadata: {
        parkName: '越南隆安省北边北生态工业园区',
        projectStage: '洽谈中',
        investmentScale: '300万-800万元',
        cooperationMode: '园对园协作 + 企业联合运营',
        contactInfo: 'longan-project@staging.sanya-outbound.local',
        linkedOpportunitySlug: 'vietnam-cold-chain-channel-opportunity',
      },
    },
    {
      contentType: 'park-resource-library',
      localeCode: 'zh-CN',
      slug: 'asean-park-cooperation-resource-pack',
      title: '东盟园区合作资源包（2025 版）',
      summary:
        '收录越南、印尼、马来西亚重点园区的产业方向、联系人和合作注意事项。',
      body: '资源包面向拟进入东盟园区的海南企业，包含重点园区基础信息、入驻流程、产业匹配建议、常见税务问题和沟通材料模板。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park', 'asean'],
      publishedAt: '2025-03-11T09:30:00.000Z',
      metadata: {
        resourceCategory: '产业研究',
        applicablePark: '东盟重点合作园区',
        updateCycle: '半年更新',
        resourceNotes: 'staging 演示资源包，不包含真实联系人隐私信息。',
      },
    },
    {
      contentType: 'park-application-guide',
      localeCode: 'zh-CN',
      slug: 'park-to-park-cooperation-application-guide',
      title: '园对园合作项目申请指引',
      summary: '说明企业参与园区协作项目的适用条件、材料和对接流程。',
      body: '企业可围绕渠道、仓配、加工、技术、服务和招商项目提交合作申请。平台将根据项目属性分发给园区运营团队或服务联盟成员。',
      taxonomySlugs: ['cooperation'],
      tagSlugs: ['park'],
      publishedAt: '2024-08-28T09:00:00.000Z',
      metadata: {
        targetProgram: '园对园合作项目',
        eligibility: '有明确海外园区合作需求或可提供园区资源供给的企业。',
        requiredMaterials: '企业简介、合作诉求、目标国家、资源能力说明。',
        process: '提交申请、运营初筛、园区匹配、线上路演、结果反馈。',
        contactInfo: 'park-apply@staging.sanya-outbound.local',
      },
    },
    {
      contentType: 'opportunity-project',
      localeCode: 'zh-CN',
      slug: 'vietnam-cold-chain-channel-opportunity',
      title: '越南南部冷链渠道共建机会',
      summary: '寻找热带水果、预制食品、医疗冷链方向的海南企业联合试点。',
      body: '项目拟联合海南供货企业、越南本地仓配方和金融服务机构，构建试点批次、标准化温控流程和终端渠道验证。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['asean', 'logistics'],
      slotKeys: ['homepage.hero', 'homepage.recommended'],
      publishedAt: '2025-09-05T09:00:00.000Z',
      metadata: {
        countryOrRegion: '越南',
        industry: '冷链物流、农产品',
        investmentStage: '招商中',
        budgetRange: '300万-800万元',
        deadline: '2026-03-31',
        cooperationMode: '联合试点',
        linkedParkSlug: 'vietnam-long-an-park-cold-chain-project',
      },
    },
    {
      contentType: 'exhibition-event',
      localeCode: 'zh-CN',
      slug: '2026-singapore-food-hospitality-expo',
      title: '2026 新加坡食品与酒店用品展参展组织',
      summary: '组织海南食品、热带农产品和文旅消费企业参加新加坡专业展会。',
      body: '平台拟组织企业参加新加坡食品与酒店用品展，提供展前培训、展位协调、商务配对、合规资料准备和展后线索跟进服务。',
      taxonomySlugs: ['opportunity', 'training'],
      tagSlugs: ['asean', 'training'],
      publishedAt: '2025-12-01T09:00:00.000Z',
      metadata: {
        hostRegion: '新加坡',
        startDate: '2026-04-21',
        endDate: '2026-04-24',
        registrationWindow: '2025-12-01 至 2026-02-28',
        venue: 'Singapore Expo',
        targetIndustry: '食品、酒店用品、文旅消费',
      },
    },
    {
      contentType: 'country-guide',
      localeCode: 'zh-CN',
      slug: 'vietnam-market-entry-guide-2025',
      title: '越南市场进入指南（制造与消费品企业）',
      summary: '覆盖主体设立、渠道合作、劳动用工、税务和园区选择。',
      body: '越南市场适合制造配套、消费品、食品和跨境物流企业布局。企业进入前应重点评估本地合作伙伴、工业园区承载能力、税务合规、劳动用工和进出口许可。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['asean', 'featured'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-01-15T09:00:00.000Z',
      metadata: {
        countryOrRegion: '越南',
        marketEntryMode: '本地代理 + 园区落地 + 合资试点',
        keyIndustries: ['制造配套', '消费品', '冷链物流'],
        complianceHighlights:
          '重点关注劳动用工、环保许可、增值税发票和进口许可。',
        recommendedPartners: '本地园区运营方、会计税务顾问、冷链仓配服务商。',
        linkedRiskSlug: 'vietnam-labor-compliance-risk-2025',
      },
    },
    {
      contentType: 'cooperation-opportunity',
      localeCode: 'zh-CN',
      slug: 'middle-east-healthcare-channel-partner',
      title: '中东医疗健康渠道伙伴招募',
      summary: '寻找具备医疗器械注册、渠道分销和售后能力的中东合作伙伴。',
      body: '项目面向海南医疗器械、康养设备和数字健康企业，重点寻找阿联酋、沙特和卡塔尔市场渠道伙伴。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['legal', 'risk'],
      publishedAt: '2025-10-09T09:20:00.000Z',
      metadata: {
        opportunityCategory: '渠道合作',
        countryOrRegion: '中东地区',
        industry: '医疗健康',
        contactInfo: 'me-health@staging.sanya-outbound.local',
        deadline: '2026-05-30',
      },
    },
    {
      contentType: 'opportunity-publishing-guidance',
      localeCode: 'zh-CN',
      slug: 'external-opportunity-publishing-rule',
      title: '外部商机线索发布审核规则',
      summary: '说明外部机构提交商机线索的适用范围、材料和审核周期。',
      body: '外部机构提交的商机线索需具备明确主体、合作条件、目标市场、联系方式和真实性证明。平台将对敏感行业、投资规模、时间窗口和信息完整性进行审核。',
      taxonomySlugs: ['opportunity'],
      tagSlugs: ['featured'],
      publishedAt: '2024-07-12T09:00:00.000Z',
      metadata: {
        submissionScope:
          '适用于园区、商协会、服务机构和企业提交的跨境合作线索。',
        requiredMaterials:
          '项目说明、主体证明、合作条件、联系人信息、真实性承诺。',
        reviewWindow: '5 个工作日',
        contactInfo: 'opportunity@staging.sanya-outbound.local',
        processingNotes: '涉及金融、医疗、能源等敏感领域的线索将进入专项复核。',
      },
    },
    {
      contentType: 'training-course',
      localeCode: 'zh-CN',
      slug: 'outbound-compliance-bootcamp-course',
      title: '企业出海合规入门课：从合同到用工',
      summary: '适合首次进入海外市场的企业管理层、法务、财务和业务负责人。',
      body: '课程覆盖海外主体选择、国际合同、税务筹划、劳动用工、数据合规和风险预警。每节课配套检查清单和案例讨论。',
      taxonomySlugs: ['training'],
      tagSlugs: ['training', 'legal'],
      publishedAt: '2025-04-22T09:00:00.000Z',
      metadata: {
        courseLevel: '入门',
        courseCategory: '合规基础',
        targetAudience: '企业负责人、法务、财务、海外业务负责人',
        duration: '6 课时',
        deliveryMode: '线上录播 + 线下答疑',
      },
    },
    {
      contentType: 'training-event',
      localeCode: 'zh-CN',
      slug: 'asean-market-entry-closed-door-2026',
      title: '东盟市场进入闭门辅导会（2026 春季）',
      summary: '围绕越南、印尼、新加坡市场进入路径，为企业提供小班制辅导。',
      body: '闭门会设置政策解读、市场进入、渠道匹配、税务合规和融资方案五个环节，优先面向已有订单或项目线索的企业。',
      taxonomySlugs: ['training'],
      tagSlugs: ['training', 'asean'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2026-01-08T09:00:00.000Z',
      metadata: {
        eventCategory: '闭门会',
        hostRegion: '三亚',
        startDate: '2026-03-18',
        endDate: '2026-03-18',
        registrationWindow: '2026-01-08 至 2026-03-05',
        contactInfo: 'training@staging.sanya-outbound.local',
        linkedCourseSlug: 'outbound-compliance-bootcamp-course',
      },
    },
    {
      contentType: 'training-retrospective',
      localeCode: 'zh-CN',
      slug: '2025-asean-channel-matching-review',
      title: '2025 东盟渠道对接会复盘',
      summary: '复盘 32 家企业参与的东盟渠道对接活动成果和后续跟进建议。',
      body: '活动共组织食品、文旅消费、医疗器械和跨境服务企业 32 家，与新加坡、越南、马来西亚渠道方开展 76 轮对接。后续建议聚焦样品合规、价格体系和本地售后能力。',
      taxonomySlugs: ['training', 'case'],
      tagSlugs: ['training', 'asean'],
      publishedAt: '2025-11-12T10:00:00.000Z',
      metadata: {
        eventDate: '2025-10-28',
        participantsSummary: '32 家海南企业、18 家东盟渠道方、76 轮商务对接。',
        outcomeHighlights: '形成 14 条重点跟进线索，3 家企业进入样品测试阶段。',
        followUpNotes: '建议企业补齐目标国标签、认证和售后服务安排。',
      },
    },
    {
      contentType: 'training-material',
      localeCode: 'zh-CN',
      slug: 'asean-channel-matching-checklist',
      title: '东盟渠道对接准备清单',
      summary: '用于企业参加东盟市场对接前检查产品、价格、认证和交付资料。',
      body: '清单包括产品资料、英文介绍、价格体系、认证证书、样品安排、售后承诺、物流周期和目标客户画像。',
      taxonomySlugs: ['training'],
      tagSlugs: ['training', 'asean'],
      publishedAt: '2025-11-13T09:00:00.000Z',
      metadata: {
        materialCategory: '清单',
        applicableCourse: '东盟市场进入闭门辅导会',
        downloadNotes: 'staging 演示资料，正式下载能力以后续附件配置为准。',
      },
    },
    {
      contentType: 'country-risk-record',
      localeCode: 'zh-CN',
      slug: 'vietnam-labor-compliance-risk-2025',
      title: '越南劳动用工合规风险记录',
      summary: '提示制造和仓配企业关注劳动合同、社保缴纳、加班管理和工会沟通。',
      body: '越南用工管理涉及劳动合同、试用期、社保、加班、解雇程序和工会沟通。企业设立本地团队前应建立标准雇佣文件和合规台账。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['risk', 'asean'],
      publishedAt: '2025-05-19T09:00:00.000Z',
      metadata: {
        countryOrRegion: '越南',
        severity: '中',
        riskType: '合规',
        responseGuidance:
          '建议在设立主体前完成当地劳动法律咨询，并建立薪酬、考勤、社保和解雇流程文件。',
        linkedCountryGuideSlug: 'vietnam-market-entry-guide-2025',
      },
    },
    {
      contentType: 'risk-alert-news',
      localeCode: 'zh-CN',
      slug: 'red-sea-route-delay-alert-2026',
      title: '红海航线延误风险提示（2026 年 1 月）',
      summary:
        '受区域安全形势影响，部分欧洲方向海运周期延长，建议企业提前调整交付承诺。',
      body: '近期红海相关航线绕行和港口拥堵风险上升，出口欧洲方向的企业应重新评估交付周期、保险安排和客户沟通口径。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['risk', 'logistics'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2026-01-16T08:30:00.000Z',
      metadata: {
        countryOrRegion: '欧洲航线',
        severity: '高',
        riskType: '供应链',
        effectiveDate: '2026-01-16',
      },
    },
    {
      contentType: 'safety-guide',
      localeCode: 'zh-CN',
      slug: 'overseas-business-trip-safety-guide',
      title: '企业人员海外商务差旅安全指南',
      summary:
        '覆盖出行前准备、当地交通、住宿、通讯、应急联系人和突发事件响应。',
      body: '企业安排员工赴海外商务差旅前，应完成行程备案、保险确认、紧急联系人配置、当地安全信息查询和涉外合规提醒。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['risk'],
      publishedAt: '2024-06-26T09:00:00.000Z',
      metadata: {
        guideCategory: '出行安全',
        countryOrRegion: '通用',
        applicableScenario: '海外商务拜访、展会参会、渠道考察',
      },
    },
    {
      contentType: 'compliance-guide',
      localeCode: 'zh-CN',
      slug: 'singapore-data-compliance-guide',
      title: '新加坡个人数据保护合规指引',
      summary: '面向数字贸易、会员运营和跨境电商企业，说明 PDPA 基本要求。',
      body: '企业在新加坡开展会员运营、线上销售或服务交付时，应关注个人数据收集告知、授权、使用目的限制、跨境传输和数据泄露响应机制。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['legal', 'asean'],
      publishedAt: '2025-07-03T09:00:00.000Z',
      metadata: {
        countryOrRegion: '新加坡',
        complianceCategory: '数据',
        applicableScenario: '跨境电商、会员运营、数字服务交付',
        linkedCountryGuideSlug: 'singapore-market-guide',
      },
    },
    {
      contentType: 'overseas-security-resource',
      localeCode: 'zh-CN',
      slug: 'asean-emergency-contact-resource',
      title: '东盟重点市场企业应急联络资源',
      summary: '整理企业在东盟市场遇到人员、物流和突发事件时的基本联络路径。',
      body: '资源包括企业内部应急机制建议、当地服务机构联系窗口、保险报案路径和领事保护信息查询方式。',
      taxonomySlugs: ['risk'],
      tagSlugs: ['risk', 'asean'],
      publishedAt: '2024-12-05T09:00:00.000Z',
      metadata: {
        countryOrRegion: '东盟',
        resourceCategory: '紧急联系人',
        contactInfo: 'security@staging.sanya-outbound.local',
        serviceWindow: 'staging 演示资源，不替代官方领事保护渠道。',
      },
    },
    {
      contentType: 'data-insight',
      localeCode: 'zh-CN',
      slug: 'hainan-asean-trade-heatmap-2025',
      title: '海南-东盟贸易热度观察（2025）',
      summary: '从商品结构、增长市场和企业咨询热词观察海南企业进入东盟的趋势。',
      body: '数据观察显示，食品农产品、文旅消费、医疗健康和专业服务是海南企业咨询热度较高的方向。越南、新加坡、马来西亚和印尼是高频目标市场。',
      taxonomySlugs: ['data'],
      tagSlugs: ['data', 'asean'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-12-18T09:00:00.000Z',
      metadata: {
        dataCategory: '贸易数据',
        countryOrRegion: '东盟',
        period: '2025',
        sourceName: '平台运营数据与公开资料整理',
      },
    },
    {
      contentType: 'news-article',
      localeCode: 'zh-CN',
      slug: 'sanya-outbound-service-alliance-launch',
      title: '三亚企业出海服务联盟完成首批服务机构入驻',
      summary: '首批机构覆盖法律、财税、金融、物流、认证和跨文化咨询等领域。',
      body: '平台服务联盟完成首批服务机构入驻，后续将围绕东盟市场进入、园区合作、风险预警和企业案例复盘开展系列服务。',
      taxonomySlugs: ['data', 'service'],
      tagSlugs: ['featured', 'legal', 'finance'],
      slotKeys: ['homepage.hero'],
      publishedAt: '2024-05-30T09:00:00.000Z',
      metadata: {
        newsCategory: '平台资讯',
        sourceName: '平台运营中心',
        publishDate: '2024-05-30',
      },
    },
    {
      contentType: 'monthly-briefing',
      localeCode: 'zh-CN',
      slug: '2025-12-outbound-briefing',
      title: '2025 年 12 月企业出海服务月报',
      summary: '汇总本月政策更新、服务需求、园区合作、风险提示和活动复盘。',
      body: '本月平台新增政策解读 6 条、服务需求 42 条、园区合作线索 9 条、风险提示 5 条。东盟市场仍是企业咨询热度最高方向。',
      taxonomySlugs: ['data'],
      tagSlugs: ['data', 'featured'],
      publishedAt: '2026-01-05T09:00:00.000Z',
      metadata: {
        briefingMonth: '2025-12',
        coverTopic: '东盟市场进入与服务联盟协同',
        downloadNotes: 'staging 月报摘要，PDF 下载以后续附件配置为准。',
      },
    },
    {
      contentType: 'enterprise-case',
      localeCode: 'zh-CN',
      slug: 'hainan-cold-chain-vietnam-case',
      title: '海南冷链企业对接越南渠道案例',
      summary: '企业通过园区协作项目完成渠道验证、样品测试和风险复盘。',
      body: '案例展示一家海南冷链企业如何通过平台找到越南园区资源和渠道伙伴，并在服务联盟支持下完成合同审查、温控流程验证和保险方案设计。',
      taxonomySlugs: ['case'],
      tagSlugs: ['case', 'asean', 'logistics'],
      slotKeys: ['homepage.recommended'],
      publishedAt: '2025-10-28T09:00:00.000Z',
      metadata: {
        businessType: '服务',
        industry: '冷链物流',
        targetCountry: '越南',
        enterpriseScale: '成长型',
        caseStage: '扩张',
        linkedPolicySlug: 'rcep-origin-rules-hainan-export',
        linkedParkSlug: 'vietnam-long-an-park-cold-chain-project',
      },
    },
    {
      contentType: 'hainan-local-case',
      localeCode: 'zh-CN',
      slug: 'sanya-healthcare-singapore-case',
      title: '三亚康养服务企业进入新加坡市场案例',
      summary: '本地康养服务企业通过合规辅导和渠道对接进入新加坡高端服务市场。',
      body: '企业先完成服务标准英文资料、个人数据合规评估和合作渠道筛选，再通过平台对接专业服务机构完成合同和数据处理条款审查。',
      taxonomySlugs: ['case'],
      tagSlugs: ['case', 'hainan', 'asean'],
      publishedAt: '2025-08-26T09:00:00.000Z',
      metadata: {
        industry: '康养服务',
        targetCountry: '新加坡',
        linkedPolicySlug: 'cross-border-support-policy',
        caseStage: '落地',
        linkedComplianceGuideSlug: 'singapore-data-compliance-guide',
      },
    },
    {
      contentType: 'case-recommendation',
      localeCode: 'zh-CN',
      slug: 'recommend-hainan-cold-chain-vietnam-case',
      title: '推荐案例：海南冷链企业对接越南渠道',
      summary: '用于案例推荐区展示的运营推荐配置。',
      body: '推荐理由：该案例串联园区协作、专业服务、风险提示和商机项目，适合作为企业出海完整路径样本。',
      taxonomySlugs: ['case'],
      tagSlugs: ['case', 'featured'],
      publishedAt: '2025-10-29T09:00:00.000Z',
      metadata: {
        recommendedCaseSlug: 'hainan-cold-chain-vietnam-case',
        placement: 'case-home-focus',
        displayOrder: '1',
        recommendationNotes: '完整链路样本，适合首页和案例频道重点展示。',
      },
    },
  ];

  contents.push(...operatedContentGroups, ...buildGeneratedOperatedContent());
  assertSeedContentIntegrity(contents);

  for (const [entryIndex, entry] of contents.entries()) {
    const publishedAt = entry.publishedAt
      ? new Date(entry.publishedAt)
      : new Date(pickSeedDate(entryIndex, 0));
    const recommendationSlotKeys = Array.from(
      new Set([
        ...(entry.slotKeys ?? []),
        ...getDefaultHomepageSlotKeys(entry.contentType),
      ]),
    );

    await upsertBy(
      contentRepository,
      {
        contentType: entry.contentType,
        localeCode: entry.localeCode,
        slug: entry.slug,
      },
      {
        title: entry.title,
        summary: entry.summary,
        body: entry.body,
        seoTitle: entry.title,
        seoDescription: entry.summary,
        canonicalPath: null,
        taxonomyIds: resolveRequiredIds(
          taxonomyIdBySlug,
          entry.taxonomySlugs,
          `${entry.contentType}/${entry.slug} taxonomy`,
        ),
        tagIds: resolveRequiredIds(
          tagIdBySlug,
          entry.tagSlugs,
          `${entry.contentType}/${entry.slug} tag`,
        ),
        attachmentIds: [],
        recommendationSlotIds: resolveRequiredIds(
          slotIdByKey,
          recommendationSlotKeys,
          `${entry.contentType}/${entry.slug} recommendation slot`,
        ),
        metadata: entry.metadata,
        publicationState: 'published',
        createdById: admin?.id ?? null,
        updatedById: admin?.id ?? null,
        submittedAt: publishedAt,
        approvedAt: publishedAt,
        publishedAt,
        rejectedAt: null,
        lastWorkflowComment: 'seeded for staging validation',
      },
    );
  }

  console.log(
    JSON.stringify(
      {
        locales: await localeRepository.count(),
        taxonomies: await taxonomyRepository.count(),
        tags: await tagRepository.count(),
        contents: await contentRepository.count(),
      },
      null,
      2,
    ),
  );

  await source.destroy();
}

if (require.main === module) {
  void import('../database/data-source')
    .then(({ default: runtimeDataSource }) =>
      main(runtimeDataSource).catch(async (error) => {
        console.error(error);
        if (runtimeDataSource.isInitialized) {
          await runtimeDataSource.destroy();
        }
        process.exitCode = 1;
      }),
    )
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}
