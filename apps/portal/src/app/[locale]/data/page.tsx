import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function DataPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    dataCategory?: string;
    newsCategory?: string;
    countryOrRegion?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [insights, news] = await Promise.all([
    loadDomainList(locale, 'data-insight', search.query),
    loadDomainList(locale, 'news-article', search.query),
  ]);

  return (
    <PortalShell bootstrap={insights.bootstrap} locale={insights.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="数据资讯"
        lead="提供数据洞察与资讯动态的统一入口，支持按分类与地区筛选。"
        locale={insights.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'dataCategory',
            label: '数据分类',
            value: search.dataCategory,
            options: ['投资数据', '贸易数据', '行业数据', '区域数据'],
          },
          {
            key: 'newsCategory',
            label: '资讯分类',
            value: search.newsCategory,
            options: ['政策动态', '行业动态', '平台资讯', '国际快讯'],
          },
          { key: 'countryOrRegion', label: '国家/地区', value: search.countryOrRegion },
        ]}
        sections={[
          {
            title: '数据洞察',
            items: applyMetadataFilters(insights.list.items, {
              dataCategory: search.dataCategory,
              countryOrRegion: search.countryOrRegion,
            }),
            emptyText: '当前暂无数据洞察。',
          },
          {
            title: '资讯动态',
            items: applyMetadataFilters(news.list.items, {
              newsCategory: search.newsCategory,
            }),
            emptyText: '当前暂无资讯动态。',
          },
        ]}
      />
    </PortalShell>
  );
}
