import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ParkDemandSupplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    parkName?: string;
    cooperationMode?: string;
    demandCategory?: string;
    supplyCategory?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [demands, supplies] = await Promise.all([
    loadDomainList(locale, 'park-demand-record', search.query),
    loadDomainList(locale, 'park-supply-record', search.query),
  ]);

  const filteredDemands = applyMetadataFilters(demands.list.items, {
    parkName: search.parkName,
    cooperationMode: search.cooperationMode,
    demandCategory: search.demandCategory,
  });
  const filteredSupplies = applyMetadataFilters(supplies.list.items, {
    parkName: search.parkName,
    cooperationMode: search.cooperationMode,
    supplyCategory: search.supplyCategory,
  });

  return (
    <PortalShell bootstrap={demands.bootstrap} locale={demands.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="供需对接"
        lead="按园区、合作方式和供需类别组织合作线索，支撑供需筛选和对接。"
        locale={demands.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'parkName', label: '发布园区', value: search.parkName },
          { key: 'cooperationMode', label: '合作方式', value: search.cooperationMode },
          {
            key: 'demandCategory',
            label: '需求类别',
            value: search.demandCategory,
            options: ['招商需求', '产业配套', '技术合作', '资金需求', '渠道资源'],
          },
          {
            key: 'supplyCategory',
            label: '供给类别',
            value: search.supplyCategory,
            options: ['场地载体', '产业资源', '物流通道', '政策配套', '专业服务'],
          },
        ]}
        sections={[
          {
            title: '需求发布',
            items: filteredDemands,
            emptyText: '当前暂无匹配的需求信息。',
          },
          {
            title: '供给发布',
            items: filteredSupplies,
            emptyText: '当前暂无匹配的供给信息。',
          },
        ]}
      />
    </PortalShell>
  );
}
