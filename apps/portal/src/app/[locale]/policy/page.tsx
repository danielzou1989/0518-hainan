import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function PolicyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    releaseLevel?: string;
    businessApplicability?: string;
    targetAudience?: string;
    policyType?: string;
    validityStatus?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [policyLibrary, interpretations] = await Promise.all([
    loadDomainList(locale, 'policy-library', search.query),
    loadDomainList(locale, 'policy-interpretation', search.query),
  ]);

  const filteredPolicies = applyMetadataFilters(policyLibrary.list.items, {
    releaseLevel: search.releaseLevel,
    businessApplicability: search.businessApplicability,
    targetAudience: search.targetAudience,
    policyType: search.policyType,
    validityStatus: search.validityStatus,
  });

  return (
    <PortalShell
      bootstrap={policyLibrary.bootstrap}
      locale={policyLibrary.bootstrap.resolvedLocale}
    >
      <DomainOverviewPage
        title="政策中枢"
        lead="按发布级别、适用业务、适用对象和有效状态组织政策库与政策解读。"
        locale={policyLibrary.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'releaseLevel',
            label: '发布级别',
            value: search.releaseLevel,
            options: ['国家级', '省级', '市级', '园区级'],
          },
          {
            key: 'businessApplicability',
            label: '业务适用性',
            value: search.businessApplicability,
            options: ['贸易', '投资', '税务', '物流', '综合'],
          },
          {
            key: 'targetAudience',
            label: '适用对象',
            value: search.targetAudience,
            options: ['制造企业', '贸易企业', '服务企业', '跨境平台', '全部'],
          },
          {
            key: 'policyType',
            label: '政策类型',
            value: search.policyType,
            options: ['扶持政策', '监管规则', '税收政策', '贸易便利化', '出海指引'],
          },
          {
            key: 'validityStatus',
            label: '有效状态',
            value: search.validityStatus,
            options: ['现行有效', '即将到期', '已废止'],
          },
        ]}
        sections={[
          {
            title: '政策库',
            items: filteredPolicies,
            emptyText: '当前筛选条件下暂无政策内容。',
          },
          {
            title: '政策解读',
            items: interpretations.list.items,
            emptyText: '暂无政策解读内容。',
          },
        ]}
      />
    </PortalShell>
  );
}
