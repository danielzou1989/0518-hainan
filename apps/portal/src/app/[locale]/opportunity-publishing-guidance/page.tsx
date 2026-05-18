import { DomainOverviewPage } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function OpportunityPublishingGuidancePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(
    locale,
    'opportunity-publishing-guidance',
    search.query,
  );

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="商机发布指引"
        lead="集中说明外部商机发布的提交材料、审核周期、联系窗口和处理备注。"
        locale={bootstrap.resolvedLocale}
        filters={[{ key: 'query', label: '关键词', value: search.query }]}
        sections={[
          {
            title: '发布指引',
            items: list.items,
            emptyText: '当前暂无商机发布指引。',
          },
        ]}
      />
    </PortalShell>
  );
}
