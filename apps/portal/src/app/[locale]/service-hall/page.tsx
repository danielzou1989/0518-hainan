import { DomainOverviewPage } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ServiceHallPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [matters, templates] = await Promise.all([
    loadDomainList(locale, 'service-hall-matter', search.query),
    loadDomainList(locale, 'service-template', search.query),
  ]);

  return (
    <PortalShell bootstrap={matters.bootstrap} locale={matters.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="办事大厅"
        lead="统一展示事项条件、材料、流程、渠道和模板下载说明。"
        locale={matters.bootstrap.resolvedLocale}
        filters={[{ key: 'query', label: '关键词', value: search.query }]}
        sections={[
          {
            title: '办事事项',
            items: matters.list.items,
            emptyText: '当前暂无办事事项。',
          },
          {
            title: '办事模板',
            items: templates.list.items,
            emptyText: '当前暂无办事模板。',
          },
        ]}
      />
    </PortalShell>
  );
}
