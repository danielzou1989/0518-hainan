import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function EnterpriseCasePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    businessType?: string;
    industry?: string;
    targetCountry?: string;
    enterpriseScale?: string;
    caseStage?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'enterprise-case', search.query);
  const filtered = applyMetadataFilters(list.items, {
    businessType: search.businessType,
    industry: search.industry,
    targetCountry: search.targetCountry,
    enterpriseScale: search.enterpriseScale,
    caseStage: search.caseStage,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="企业案例"
        lead="按业务类型、行业、目标国家、企业规模和案例阶段筛选出海案例。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'businessType',
            label: '业务类型',
            value: search.businessType,
            options: ['贸易', '投资', '服务', '制造', '跨境电商'],
          },
          { key: 'industry', label: '所属行业', value: search.industry },
          { key: 'targetCountry', label: '目标国家/地区', value: search.targetCountry },
          {
            key: 'enterpriseScale',
            label: '企业规模',
            value: search.enterpriseScale,
            options: ['初创', '中小', '成长型', '大型'],
          },
          {
            key: 'caseStage',
            label: '案例阶段',
            value: search.caseStage,
            options: ['筹备', '落地', '扩张', '复盘'],
          },
        ]}
        sections={[
          {
            title: '企业案例库',
            items: filtered,
            emptyText: '当前暂无企业案例。',
          },
        ]}
      />
    </PortalShell>
  );
}
