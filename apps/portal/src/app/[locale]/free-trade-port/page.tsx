import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function FreeTradePortPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; topicCategory?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(
    locale,
    'free-trade-port-topic',
    search.query,
  );

  const filtered = applyMetadataFilters(list.items, {
    topicCategory: search.topicCategory,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="自贸港政策专区"
        lead="聚焦零关税、低税率、贸易便利化、境外投资等专题内容。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'topicCategory',
            label: '专题类别',
            value: search.topicCategory,
            options: ['零关税', '低税率', '贸易便利化', '境外投资', '负面清单', '特色业务'],
          },
        ]}
        sections={[
          {
            title: '政策专题',
            items: filtered,
            emptyText: '当前暂无自贸港专题内容。',
          },
        ]}
      />
    </PortalShell>
  );
}
