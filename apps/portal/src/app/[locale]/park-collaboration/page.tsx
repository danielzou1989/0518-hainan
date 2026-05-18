import {
  DomainOverviewPage,
  ParkMapPanel,
  applyMetadataFilters,
} from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ParkCollaborationPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    region?: string;
    parkLevel?: string;
    industryFocus?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [parks, markers, projects, resources] = await Promise.all([
    loadDomainList(locale, 'park-profile', search.query),
    loadDomainList(locale, 'park-map-marker', search.query),
    loadDomainList(locale, 'park-cooperation-project', search.query),
    loadDomainList(locale, 'park-resource-library', search.query),
  ]);

  const filteredParks = applyMetadataFilters(parks.list.items, {
    region: search.region,
    parkLevel: search.parkLevel,
    industryFocus: search.industryFocus,
  });
  const filteredMarkers = applyMetadataFilters(markers.list.items, {
    region: search.region,
  });

  return (
    <PortalShell bootstrap={parks.bootstrap} locale={parks.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="园对园合作"
        lead="围绕园区地图、园区名录、合作项目和资源库组织园对园协作信息。"
        locale={parks.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'region',
            label: '所在区域',
            value: search.region,
            options: ['崖州湾科技城', '海棠湾', '中央商务区', '天涯区', '吉阳区', '其他'],
          },
          {
            key: 'parkLevel',
            label: '园区级别',
            value: search.parkLevel,
            options: ['国家级', '省级', '市级', '特色园区'],
          },
          { key: 'industryFocus', label: '主导产业', value: search.industryFocus },
        ]}
        sections={[
          {
            title: '园区名录',
            items: filteredParks,
            emptyText: '当前筛选条件下暂无园区档案。',
          },
          {
            title: '合作项目',
            items: projects.list.items,
            emptyText: '暂无园区合作项目。',
          },
          {
            title: '资源库',
            items: resources.list.items,
            emptyText: '暂无园区资源库内容。',
          },
        ]}
      >
        <ParkMapPanel locale={parks.bootstrap.resolvedLocale} markers={filteredMarkers} />
      </DomainOverviewPage>
    </PortalShell>
  );
}
