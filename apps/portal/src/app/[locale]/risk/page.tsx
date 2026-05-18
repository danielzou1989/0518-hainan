import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function RiskPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    countryOrRegion?: string;
    severity?: string;
    riskType?: string;
    complianceCategory?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [countryRisks, alerts, safetyGuides, complianceGuides, securityResources] =
    await Promise.all([
      loadDomainList(locale, 'country-risk-record', search.query),
      loadDomainList(locale, 'risk-alert-news', search.query),
      loadDomainList(locale, 'safety-guide', search.query),
      loadDomainList(locale, 'compliance-guide', search.query),
      loadDomainList(locale, 'overseas-security-resource', search.query),
    ]);

  const sharedFilters = {
    countryOrRegion: search.countryOrRegion,
  };

  return (
    <PortalShell bootstrap={countryRisks.bootstrap} locale={countryRisks.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="风险预警"
        lead="围绕国别风险、预警信息、安全指南、合规指南和海外安保资源提供结构化查询。"
        locale={countryRisks.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'countryOrRegion', label: '国家/地区', value: search.countryOrRegion },
          {
            key: 'severity',
            label: '风险等级',
            value: search.severity,
            options: ['低', '中', '高', '极高'],
          },
          { key: 'riskType', label: '风险类型', value: search.riskType },
          {
            key: 'complianceCategory',
            label: '合规主题',
            value: search.complianceCategory,
            options: ['税务', '数据', '贸易', '劳动', '反腐败'],
          },
        ]}
        sections={[
          {
            title: '国别风险',
            items: applyMetadataFilters(countryRisks.list.items, {
              ...sharedFilters,
              severity: search.severity,
              riskType: search.riskType,
            }),
            emptyText: '当前暂无国别风险信息。',
          },
          {
            title: '风险预警',
            items: applyMetadataFilters(alerts.list.items, {
              ...sharedFilters,
              severity: search.severity,
              riskType: search.riskType,
            }),
            emptyText: '当前暂无风险预警。',
          },
          {
            title: '安全指南',
            items: applyMetadataFilters(safetyGuides.list.items, sharedFilters),
            emptyText: '当前暂无安全指南。',
          },
          {
            title: '合规指南',
            items: applyMetadataFilters(complianceGuides.list.items, {
              ...sharedFilters,
              complianceCategory: search.complianceCategory,
            }),
            emptyText: '当前暂无合规指南。',
          },
          {
            title: '海外安保资源',
            items: applyMetadataFilters(securityResources.list.items, sharedFilters),
            emptyText: '当前暂无海外安保资源。',
          },
        ]}
      />
    </PortalShell>
  );
}
