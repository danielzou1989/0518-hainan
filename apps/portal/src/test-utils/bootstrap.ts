import type { PublicBootstrap, PublicContentDetailResponse, PublicContentSummary } from '../lib/public-api';

export function makeBootstrap(overrides: Partial<PublicBootstrap> = {}): PublicBootstrap {
  const defaultBootstrap: PublicBootstrap = {
    currentLocale: 'zh-CN',
    resolvedLocale: 'zh-CN',
    defaultLocale: 'zh-CN',
    fallbackUsed: false,
    locales: [
      {
        id: 'locale-1',
        code: 'zh-CN',
        name: 'Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      },
      {
        id: 'locale-2',
        code: 'en-US',
        name: 'English',
        nativeName: 'English',
        isDefault: false,
        isActive: true,
        sortOrder: 1,
      },
    ],
    navigation: [
      { key: 'policy', title: '政策中枢', href: '/zh-CN/policy' },
      { key: 'service-hall', title: '办事大厅', href: '/zh-CN/service-hall' },
      { key: 'park-collaboration', title: '园对园合作', href: '/zh-CN/park-collaboration' },
      { key: 'project-opportunities', title: '商机项目', href: '/zh-CN/project-opportunities' },
      { key: 'professional-services', title: '专业服务', href: '/zh-CN/professional-services' },
      { key: 'training', title: '活动培训', href: '/zh-CN/training' },
      { key: 'risk', title: '风险预警', href: '/zh-CN/risk' },
      { key: 'data', title: '数据资讯', href: '/zh-CN/data' },
      { key: 'enterprise-center', title: '企业中心', href: '/enterprise' },
      { key: 'consulting-entry', title: '咨询入口', href: '/zh-CN/apply' },
      { key: 'government-enterprise', title: '政企对接', href: '/zh-CN/government-enterprise' },
      { key: 'case', title: '企业案例', href: '/zh-CN/case' },
    ],
    contentModels: [],
    site: {
      identity: {
        siteName: '三亚出海服务平台',
        siteSubtitle: '测试站点',
      },
      seo: {},
      footer: {
        contactName: '平台运营中心',
        phone: '0898-00000000',
        email: 'portal@example.com',
        address: '三亚市测试地址 1 号',
        icp: '琼ICP备测试号',
      },
      homepageSlots: {},
      intakeForms: { forms: [] },
    },
    homepage: {
      hero: [],
      quickEntry: [],
      recommended: [],
      policy: [],
      service: [],
      risk: [],
      data: [],
      infoPublishing: [],
      frequentServices: [],
      parkCooperation: [],
      opportunities: [],
      professionalServices: [],
      trainingEvents: [],
      riskCountry: [],
      dataReports: [],
      governmentEnterprise: [],
      enterpriseCases: [],
    },
  };

  return {
    ...defaultBootstrap,
    ...overrides,
    site: {
      ...defaultBootstrap.site,
      ...overrides.site,
      identity: {
        ...defaultBootstrap.site.identity,
        ...overrides.site?.identity,
      },
      seo: {
        ...defaultBootstrap.site.seo,
        ...overrides.site?.seo,
      },
      footer: {
        ...defaultBootstrap.site.footer,
        ...overrides.site?.footer,
      },
      homepageSlots: {
        ...defaultBootstrap.site.homepageSlots,
        ...overrides.site?.homepageSlots,
      },
      intakeForms: {
        ...defaultBootstrap.site.intakeForms,
        ...overrides.site?.intakeForms,
      },
    },
    homepage: {
      ...defaultBootstrap.homepage,
      ...overrides.homepage,
    },
  };
}

export function makeContentSummary(
  overrides: Partial<PublicContentSummary> = {},
): PublicContentSummary {
  return {
    id: 'content-1',
    title: '测试内容',
    slug: 'test-content',
    contentType: 'policy-library',
    summary: '测试摘要',
    localeCode: 'zh-CN',
    metadata: {},
    href: '/zh-CN/policy/test-content',
    seoTitle: null,
    seoDescription: null,
    publishedAt: '2026-05-16T00:00:00.000Z',
    ...overrides,
  };
}

export function makeDetailResponse(
  overrides: Partial<PublicContentDetailResponse> = {},
): PublicContentDetailResponse {
  return {
    currentLocale: 'zh-CN',
    resolvedLocale: 'zh-CN',
    defaultLocale: 'zh-CN',
    fallbackUsed: false,
    item: {
      id: 'content-1',
      title: '测试详情',
      slug: 'test-detail',
      contentType: 'enterprise-case',
      summary: '详情摘要',
      body: '详情正文',
      localeCode: 'zh-CN',
      seoTitle: null,
      seoDescription: null,
      canonicalPath: null,
      taxonomyIds: [],
      tagIds: [],
      attachmentIds: [],
      recommendationSlotIds: [],
      metadata: {
        businessType: '贸易',
      },
      contentModel: {
        key: 'enterprise-case',
        title: '企业案例',
        description: 'desc',
        contentType: 'enterprise-case',
        moduleGroup: 'case',
        listPath: 'case',
        detailBasePath: 'case',
        metadataFields: [{ key: 'businessType', label: '业务类型', type: 'select' }],
      },
      publishedAt: '2026-05-16T00:00:00.000Z',
      updatedAt: '2026-05-16T01:00:00.000Z',
    },
    related: [makeContentSummary()],
    ...overrides,
  };
}
