import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function ProjectOpportunitiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    countryOrRegion?: string;
    industry?: string;
    investmentStage?: string;
    opportunityCategory?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [projects, opportunities] = await Promise.all([
    loadDomainList(locale, 'opportunity-project', search.query),
    loadDomainList(locale, 'cooperation-opportunity', search.query),
  ]);

  const filteredProjects = applyMetadataFilters(projects.list.items, {
    countryOrRegion: search.countryOrRegion,
    industry: search.industry,
    investmentStage: search.investmentStage,
  });
  const filteredOpportunities = applyMetadataFilters(opportunities.list.items, {
    countryOrRegion: search.countryOrRegion,
    industry: search.industry,
    opportunityCategory: search.opportunityCategory,
  });

  return (
    <PortalShell bootstrap={projects.bootstrap} locale={projects.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="商机项目"
        lead="统一展示项目商机与合作机会，支撑按地区、行业和阶段快速筛选。"
        locale={projects.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          { key: 'countryOrRegion', label: '国家/地区', value: search.countryOrRegion },
          { key: 'industry', label: '所属行业', value: search.industry },
          {
            key: 'investmentStage',
            label: '项目阶段',
            value: search.investmentStage,
            options: ['储备中', '招商中', '洽谈中', '执行中'],
          },
          {
            key: 'opportunityCategory',
            label: '机会类型',
            value: search.opportunityCategory,
            options: ['渠道合作', '联合招商', '供应链协同', '技术合作', '品牌合作'],
          },
        ]}
        sections={[
          {
            title: '商机项目',
            items: filteredProjects,
            emptyText: '当前暂无商机项目。',
          },
          {
            title: '合作机会',
            items: filteredOpportunities,
            emptyText: '当前暂无合作机会。',
          },
        ]}
      />
    </PortalShell>
  );
}
