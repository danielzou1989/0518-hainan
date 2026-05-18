import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function CountryGuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    countryOrRegion?: string;
    marketEntryMode?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'country-guide', search.query);
  const filtered = applyMetadataFilters(list.items, {
    countryOrRegion: search.countryOrRegion,
    marketEntryMode: search.marketEntryMode,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="国别指南"
        lead="按国家、进入方式和行业重点组织出海国别信息。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'countryOrRegion', label: '国家/地区', value: search.countryOrRegion },
          { key: 'marketEntryMode', label: '进入方式', value: search.marketEntryMode },
        ]}
        sections={[
          {
            title: '国别指南',
            items: filtered,
            emptyText: '当前暂无国别指南。',
          },
        ]}
      />
    </PortalShell>
  );
}
