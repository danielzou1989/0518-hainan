const API_BASE_URL =
  typeof window === 'undefined'
    ? process.env.INTERNAL_API_BASE_URL ??
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      'http://localhost:4000/api/v1'
    : process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export const MODULE_TITLES: Record<string, string> = {
  policy: '政策中枢',
  service: '办事大厅',
  'professional-service': '专业服务',
  'park-collaboration': '园对园合作',
  'project-opportunities': '商机项目',
  'policy-library': '政策库',
  'policy-interpretation': '政策解读',
  'declaration-guide': '申报指南',
  'free-trade-port-topic': '自贸港政策专题',
  'service-hall-matter': '办事大厅事项',
  'service-template': '办事模板',
  'professional-service-organization': '专业服务机构',
  'service-alliance-member': '服务联盟成员',
  'government-enterprise-resource': '政企对接资源',
  'park-profile': '园区档案',
  'park-map-marker': '园区地图标记',
  'park-demand-record': '园区需求发布',
  'park-supply-record': '园区供给发布',
  'park-cooperation-project': '园区合作项目',
  'park-resource-library': '园区资源库',
  'park-application-guide': '园区申请指引',
  'opportunity-project': '商机项目',
  'exhibition-event': '展会活动',
  'country-guide': '国别指南',
  'cooperation-opportunity': '合作机会',
  'opportunity-publishing-guidance': '商机发布指引',
  'training-event': '活动培训',
  'training-course': '课程资源',
  'training-retrospective': '活动复盘',
  'training-material': '培训资料下载',
  'country-risk-record': '国别风险',
  'risk-alert-news': '风险预警',
  'safety-guide': '安全指南',
  'compliance-guide': '合规指南',
  'overseas-security-resource': '海外安保资源',
  'data-insight': '数据洞察',
  'news-article': '资讯动态',
  'monthly-briefing': '月度简报',
  'enterprise-case': '企业案例',
  'hainan-local-case': '海南本地案例',
  'case-recommendation': '案例推荐配置',
  risk: '风险预警',
  data: '数据资讯',
  training: '活动培训',
  case: '企业案例',
};

export type PublicContentModel = {
  key: string;
  title: string;
  description: string;
  contentType: string;
  moduleGroup:
    | 'policy'
    | 'service'
    | 'cooperation'
    | 'opportunity'
    | 'training'
    | 'risk'
    | 'data'
    | 'case';
  listPath: string;
  detailBasePath: string;
  metadataFields: Array<{
    key: string;
    label: string;
    type: 'text' | 'textarea' | 'select' | 'date' | 'multiselect';
    helpText?: string;
    options?: string[];
  }>;
};

export type PublicContentSummary = {
  id: string;
  title: string;
  slug: string;
  contentType: string;
  summary: string | null;
  localeCode: string;
  metadata: Record<string, unknown>;
  href: string;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
};

export type PublicBootstrap = {
  currentLocale: string;
  resolvedLocale: string;
  defaultLocale: string;
  fallbackUsed: boolean;
  locales: Array<{
    id: string;
    code: string;
    name: string;
    nativeName: string;
    isDefault: boolean;
    isActive: boolean;
    sortOrder: number;
  }>;
  navigation: Array<{
    key: string;
    title: string;
    href: string;
  }>;
  contentModels: PublicContentModel[];
  site: {
    identity: Record<string, unknown>;
    seo: Record<string, unknown>;
    footer: Record<string, unknown>;
    homepageSlots: Record<string, unknown>;
    intakeForms: {
      forms?: Array<{
        key: string;
        title: string;
        description?: string;
        successMessage?: string;
        fields?: Array<{
          key: string;
          label: string;
          type?: string;
          required?: boolean;
        }>;
      }>;
    };
  };
  homepage: {
    hero: PublicContentSummary[];
    quickEntry: PublicContentSummary[];
    recommended: PublicContentSummary[];
    policy: PublicContentSummary[];
    service: PublicContentSummary[];
    risk: PublicContentSummary[];
    data: PublicContentSummary[];
    infoPublishing: PublicContentSummary[];
    frequentServices: PublicContentSummary[];
    parkCooperation: PublicContentSummary[];
    opportunities: PublicContentSummary[];
    professionalServices: PublicContentSummary[];
    trainingEvents: PublicContentSummary[];
    riskCountry: PublicContentSummary[];
    dataReports: PublicContentSummary[];
    governmentEnterprise: PublicContentSummary[];
    enterpriseCases: PublicContentSummary[];
  };
};

export type PublicListResponse = {
  currentLocale: string;
  resolvedLocale: string;
  defaultLocale: string;
  fallbackUsed: boolean;
  items: PublicContentSummary[];
};

export type PublicContentDetailResponse = {
  currentLocale: string;
  resolvedLocale: string;
  defaultLocale: string;
  fallbackUsed: boolean;
  item: {
    id: string;
    title: string;
    slug: string;
    contentType: string;
    summary: string | null;
    body: string;
    localeCode: string;
    seoTitle: string | null;
    seoDescription: string | null;
    canonicalPath: string | null;
    taxonomyIds: string[];
    tagIds: string[];
    attachmentIds: string[];
    recommendationSlotIds: string[];
    metadata: Record<string, unknown>;
    contentModel: PublicContentModel | null;
    publishedAt: string | null;
    updatedAt: string;
  };
  related: PublicContentSummary[];
};

export type PublicSearchResponse = {
  currentLocale: string;
  resolvedLocale: string;
  defaultLocale: string;
  fallbackUsed: boolean;
  query: string;
  filters: {
    moduleGroup: string | null;
    contentType: string | null;
  };
  facets: {
    moduleGroups: Array<{ key: string; count: number }>;
    contentTypes: Array<{ key: string; count: number }>;
  };
  results: Array<
    PublicContentSummary & {
      moduleGroup: string | null;
      modelTitle: string | null;
      score: number;
    }
  >;
};

async function request<T>(path: string) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

function withQuery(path: string, params: Record<string, string | undefined>) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value.length > 0) {
      searchParams.set(key, value);
    }
  }

  const query = searchParams.toString();
  return query ? `${path}?${query}` : path;
}

export async function getPublicBootstrap(locale?: string) {
  return request<PublicBootstrap>(withQuery('/public/bootstrap', { locale }));
}

export async function getPublicContentList(input: {
  locale?: string;
  contentType?: string;
  query?: string;
}) {
  return request<PublicListResponse>(
    withQuery('/public/content-items', {
      locale: input.locale,
      contentType: input.contentType,
      query: input.query,
    }),
  );
}

export async function getPublicContentDetail(
  contentType: string,
  slug: string,
  locale?: string,
) {
  return request<PublicContentDetailResponse>(
    withQuery(`/public/content-items/${contentType}/${slug}`, { locale }),
  );
}

export async function searchPublicContent(input: {
  locale?: string;
  query: string;
  moduleGroup?: string;
  contentType?: string;
}) {
  return request<PublicSearchResponse>(
    withQuery('/public/search', {
      locale: input.locale,
      query: input.query,
      moduleGroup: input.moduleGroup,
      contentType: input.contentType,
    }),
  );
}

export async function createPublicIntakeSubmission(input: {
  localeCode?: string;
  formKey: string;
  applicantName: string;
  applicantEmail?: string;
  applicantPhone?: string;
  organizationName?: string;
  summary: string;
  payload?: Record<string, unknown>;
}) {
  const response = await fetch(`${API_BASE_URL}/public/intake-submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const fallback = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as { message?: string | string[] };
      throw new Error(
        Array.isArray(body.message) ? body.message.join(', ') : body.message ?? fallback,
      );
    } catch {
      throw new Error(fallback);
    }
  }

  return (await response.json()) as {
    id: string;
    submissionType: string;
    status: string;
    summary: string;
    createdAt: string;
    successMessage: string;
  };
}
