import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ServiceAlliancePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; memberClassification?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(
    locale,
    'service-alliance-member',
    search.query,
  );
  const filtered = applyMetadataFilters(list.items, {
    memberClassification: search.memberClassification,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="服务联盟"
        lead="维护联盟成员分类、成员展示和入盟说明。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'memberClassification',
            label: '成员分类',
            value: search.memberClassification,
            options: ['理事单位', '成员单位', '合作单位'],
          },
        ]}
        sections={[
          {
            title: '联盟成员',
            items: filtered,
            emptyText: '当前暂无联盟成员。',
          },
        ]}
      />
    </PortalShell>
  );
}
