import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ProfessionalServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; serviceType?: string; region?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const { bootstrap, list } = await loadDomainList(
    locale,
    'professional-service-organization',
    search.query,
  );
  const filtered = applyMetadataFilters(list.items, {
    serviceType: search.serviceType,
    region: search.region,
  });

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="专业服务"
        lead="面向金融、法律、税务、物流、人才等机构目录提供筛选与详情展示。"
        locale={bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'serviceType',
            label: '服务类型',
            value: search.serviceType,
            options: ['金融', '法律', '税务', '合规', '咨询', '认证', '物流', '人才', '海南特色'],
          },
          { key: 'region', label: '服务地区', value: search.region },
        ]}
        sections={[
          {
            title: '服务机构目录',
            items: filtered,
            emptyText: '当前暂无专业服务机构。',
          },
        ]}
      />
    </PortalShell>
  );
}
