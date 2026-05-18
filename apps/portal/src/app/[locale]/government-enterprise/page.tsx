import { DomainOverviewPage } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function GovernmentEnterprisePage({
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
    'government-enterprise-resource',
    search.query,
  );

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="政企对接"
        lead="集中展示责任单位、服务范围、对接流程和联系渠道。"
        locale={bootstrap.resolvedLocale}
        filters={[{ key: 'query', label: '关键词', value: search.query }]}
        sections={[
          {
            title: '资源列表',
            items: list.items,
            emptyText: '当前暂无政企对接资源。',
          },
        ]}
      />
    </PortalShell>
  );
}
