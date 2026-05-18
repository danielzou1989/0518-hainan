import { DomainOverviewPage } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function BriefingsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'monthly-briefing', search.query);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="月度简报"
        lead="集中展示月度简报、摘要和下载说明。"
        locale={bootstrap.resolvedLocale}
        filters={[{ key: 'query', label: '关键词', value: search.query }]}
        sections={[
          {
            title: '月度简报',
            items: list.items,
            emptyText: '当前暂无月度简报。',
          },
        ]}
      />
    </PortalShell>
  );
}
