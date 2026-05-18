import { DomainOverviewPage, applyMetadataFilters } from '../../../components/domain-pages';
import { PortalShell } from '../../../components/portal';
import { loadDomainList } from '../../../lib/domain-loaders';

export default async function TrainingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    eventCategory?: string;
    courseLevel?: string;
    materialCategory?: string;
  }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const [events, courses, retrospectives, materials] = await Promise.all([
    loadDomainList(locale, 'training-event', search.query),
    loadDomainList(locale, 'training-course', search.query),
    loadDomainList(locale, 'training-retrospective', search.query),
    loadDomainList(locale, 'training-material', search.query),
  ]);

  return (
    <PortalShell bootstrap={events.bootstrap} locale={events.bootstrap.resolvedLocale}>
      <DomainOverviewPage
        title="活动培训"
        lead="汇总培训活动、课程、活动复盘和资料下载，支撑学习与运营复用。"
        locale={events.bootstrap.resolvedLocale}
        filters={[
          { key: 'query', label: '关键词', value: search.query },
          {
            key: 'eventCategory',
            label: '活动类型',
            value: search.eventCategory,
            options: ['宣讲会', '对接会', '沙龙', '培训班', '闭门会'],
          },
          {
            key: 'courseLevel',
            label: '课程层级',
            value: search.courseLevel,
            options: ['入门', '进阶', '专题', '实操'],
          },
          {
            key: 'materialCategory',
            label: '资料分类',
            value: search.materialCategory,
            options: ['课件', '手册', '模板', '清单', '报告'],
          },
        ]}
        sections={[
          {
            title: '培训活动',
            items: applyMetadataFilters(events.list.items, {
              eventCategory: search.eventCategory,
            }),
            emptyText: '当前暂无培训活动。',
          },
          {
            title: '课程资源',
            items: applyMetadataFilters(courses.list.items, {
              courseLevel: search.courseLevel,
            }),
            emptyText: '当前暂无课程资源。',
          },
          {
            title: '活动复盘',
            items: retrospectives.list.items,
            emptyText: '当前暂无活动复盘。',
          },
          {
            title: '培训资料下载',
            items: applyMetadataFilters(materials.list.items, {
              materialCategory: search.materialCategory,
            }),
            emptyText: '当前暂无培训资料。',
          },
        ]}
      />
    </PortalShell>
  );
}
