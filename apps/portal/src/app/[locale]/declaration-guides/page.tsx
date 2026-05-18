import { DomainOverviewPage } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function DeclarationGuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(locale, 'declaration-guide', search.query);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="申报指南"
        lead="按结构化方式展示申报条件、材料、流程、渠道和办理时限。"
        locale={bootstrap.resolvedLocale}
        filters={[{ key: 'query', label: '关键词', value: search.query }]}
        sections={[
          {
            title: '指南列表',
            items: list.items,
            emptyText: '当前暂无申报指南。',
          },
        ]}
      />
    </PortalShell>
  );
}
