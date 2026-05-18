import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ParkApplicationGuidancePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; targetProgram?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(
    locale,
    'park-application-guide',
    search.query,
  );
  const filtered = applyMetadataFilters(list.items, {
    targetProgram: search.targetProgram,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="申请指引"
        lead="集中展示园区合作、资源申请和联动事项的申请条件、材料和流程。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'targetProgram', label: '目标事项', value: search.targetProgram },
        ]}
        sections={[
          {
            title: '申请指引',
            items: filtered,
            emptyText: '当前暂无申请指引内容。',
          },
        ]}
      />
    </PortalShell>
  );
}
