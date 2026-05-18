import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ExhibitionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; hostRegion?: string; targetIndustry?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'exhibition-event', search.query);
  const filtered = applyMetadataFilters(list.items, {
    hostRegion: search.hostRegion,
    targetIndustry: search.targetIndustry,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="展会活动"
        lead="围绕展会时间、地区和重点行业组织参展信息与报名窗口。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'hostRegion', label: '举办地区', value: search.hostRegion },
          { key: 'targetIndustry', label: '重点行业', value: search.targetIndustry },
        ]}
        sections={[
          {
            title: '展会活动',
            items: filtered,
            emptyText: '当前暂无展会活动。',
          },
        ]}
      />
    </PortalShell>
  );
}
