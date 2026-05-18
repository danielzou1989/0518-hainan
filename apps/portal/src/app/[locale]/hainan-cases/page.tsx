import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function HainanCasesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; industry?: string; targetCountry?: string; caseStage?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'hainan-local-case', search.query);
  const filtered = applyMetadataFilters(list.items, {
    industry: search.industry,
    targetCountry: search.targetCountry,
    caseStage: search.caseStage,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="海南本地案例"
        lead="聚焦海南本地企业案例，支持结合政策内容进行案例浏览。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'industry', label: '所属行业', value: search.industry },
          { key: 'targetCountry', label: '目标国家/地区', value: search.targetCountry },
          {
            key: 'caseStage',
            label: '案例阶段',
            value: search.caseStage,
            options: ['筹备', '落地', '扩张', '复盘'],
          },
        ]}
        sections={[
          {
            title: '海南本地案例',
            items: filtered,
            emptyText: '当前暂无海南本地案例。',
          },
        ]}
      />
    </PortalShell>
  );
}
