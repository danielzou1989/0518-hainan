import type { ReactNode } from 'react';
import Link from 'next/link';

import styles from './portal.module.css';
import {
  MODULE_TITLES,
  type PublicBootstrap,
  type PublicContentDetailResponse,
  type PublicContentModel,
  type PublicContentSummary,
} from '../lib/public-api';

export function DomainOverviewPage(props: {
  title: string;
  lead: string;
  locale: string;
  filters: Array<{
    key: string;
    label: string;
    value?: string;
    options?: string[];
  }>;
  sections: Array<{
    title: string;
    items: PublicContentSummary[];
    emptyText: string;
  }>;
  children?: ReactNode;
}) {
  const allItems = props.sections.flatMap((section) => section.items);
  const latestPublishedAt = getLatestPublishedAt(allItems);
  const activeSectionCount = props.sections.filter((section) => section.items.length > 0).length;

  return (
    <section className={styles.listPage}>
      <div className={styles.listPageInner}>
        <div className={styles.channelHero}>
          <div className={styles.listPageHead}>
            <span className={styles.eyebrow}>Operation Channel</span>
            <h1>{props.title}</h1>
            <p className={styles.sectionLead}>{props.lead}</p>
            <div className={styles.channelActions}>
              <Link href={`/${props.locale}/search`}>全站检索</Link>
              <Link href={`/${props.locale}/apply`}>提交需求</Link>
            </div>
          </div>
          <div className={styles.operatedStats} aria-label={`${props.title}运营数据`}>
            <span>
              <strong>{allItems.length}</strong>
              <em>累计内容</em>
            </span>
            <span>
              <strong>{activeSectionCount}</strong>
              <em>运营栏目</em>
            </span>
            <span>
              <strong>{formatShortDate(latestPublishedAt)}</strong>
              <em>最近更新</em>
            </span>
          </div>
        </div>

        <form className={styles.filterForm} method="get">
          {props.filters.map((filter) => (
            <label key={filter.key} className={styles.filterField}>
              <span>{filter.label}</span>
              {filter.options ? (
                <select name={filter.key} defaultValue={filter.value ?? ''}>
                  <option value="">全部</option>
                  {filter.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input name={filter.key} defaultValue={filter.value ?? ''} />
              )}
            </label>
          ))}
          <button className={styles.primaryAction} type="submit">
            筛选
          </button>
        </form>

        {props.children}

        {props.sections.map((section) => (
          <div key={section.title} className={styles.sectionPanel}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.eyebrow}>Managed Collection</span>
                <h2>{section.title}</h2>
              </div>
            </div>
            {section.items.length > 0 ? (
              <div className={styles.cardsGrid}>
                {section.items.map((item) => (
                  <Link key={item.id} href={item.href} className={styles.listCard}>
                    <small>{formatShortDate(item.publishedAt)}</small>
                    <strong>{item.title}</strong>
                    <span>{MODULE_TITLES[item.contentType] ?? item.contentType}</span>
                    <p>{item.summary || '查看详情'}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className={styles.emptyState}>{section.emptyText}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ParkMapPanel(props: { locale: string; markers: PublicContentSummary[] }) {
  return (
    <div className={styles.sectionPanel}>
      <div className={styles.sectionHeader}>
        <div>
          <span className={styles.eyebrow}>Static Park Map</span>
          <h2>园区协作地图</h2>
        </div>
        <p className={styles.sectionLead}>标记点直接跳转到园区详情，便于从地理分布进入协作信息。</p>
      </div>
      <div className={styles.mapLayout}>
        <div className={styles.mapCanvas}>
          {props.markers.map((item, index) => {
            const linkedSlug = getStringMetadata(item, 'linkedParkSlug');
            const label = getStringMetadata(item, 'markerLabel') || item.title;
            const x = normalizeMarkerPosition(item.metadata.positionX, index, 18, 76);
            const y = normalizeMarkerPosition(item.metadata.positionY, index, 22, 68);

            return (
              <Link
                key={item.id}
                href={linkedSlug ? `/${props.locale}/parks/${linkedSlug}` : item.href}
                className={styles.mapMarker}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
        <div className={styles.mapLegend}>
          {props.markers.map((item) => {
            const linkedSlug = getStringMetadata(item, 'linkedParkSlug');
            const region = getStringMetadata(item, 'region');

            return (
              <Link
                key={item.id}
                href={linkedSlug ? `/${props.locale}/parks/${linkedSlug}` : item.href}
                className={styles.mapMarkerCard}
              >
                <strong>{item.title}</strong>
                <span>{region || '未标注区域'}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TypedDetailPage(props: { detail: PublicContentDetailResponse }) {
  const model = props.detail.item.contentModel;
  const moduleTitle =
    model?.title ?? MODULE_TITLES[props.detail.item.contentType] ?? props.detail.item.contentType;
  const listHref = `/${props.detail.resolvedLocale}/${model?.detailBasePath ?? props.detail.item.contentType}`;

  return (
    <section className={styles.detailLayout}>
      <article className={styles.detailPanel}>
        <div className={styles.detailTitle}>
          <span className={styles.eyebrow}>{moduleTitle}</span>
          <h1>{props.detail.item.title}</h1>
          <p>{props.detail.item.summary || '无摘要'}</p>
        </div>
        <div className={styles.metaList}>
          <span className={styles.muted}>语言：{props.detail.resolvedLocale}</span>
          <span className={styles.muted}>
            发布时间：
            {props.detail.item.publishedAt
              ? new Date(props.detail.item.publishedAt).toLocaleDateString()
              : '未发布'}
          </span>
          <span className={styles.muted}>
            最后更新：{new Date(props.detail.item.updatedAt).toLocaleString()}
          </span>
        </div>
        {model ? (
          <div className={styles.structuredGrid}>
            {model.metadataFields.map((field) => {
              const raw = props.detail.item.metadata[field.key];
              const value = Array.isArray(raw)
                ? raw.join('、')
                : typeof raw === 'string'
                  ? raw
                  : raw
                    ? String(raw)
                    : '';

              if (!value) {
                return null;
              }

              return (
                <div key={field.key} className={styles.structuredCard}>
                  <strong>{field.label}</strong>
                  <p>{value}</p>
                </div>
              );
            })}
          </div>
        ) : null}
        <div className={styles.detailBody}>{props.detail.item.body}</div>
      </article>

      <aside className={styles.metaPanel}>
        <div className={styles.footerBlock}>
          <strong>下一步动作</strong>
          <Link href={listHref}>返回栏目</Link>
          <Link href={`/${props.detail.resolvedLocale}/search`}>检索相关内容</Link>
          <Link href={`/${props.detail.resolvedLocale}/apply`}>提交企业需求</Link>
        </div>
        <div className={styles.footerBlock}>
          <strong>SEO 信息</strong>
          <span className={styles.muted}>
            {props.detail.item.seoTitle || props.detail.item.title}
          </span>
          <span className={styles.muted}>
            {props.detail.item.seoDescription || '未配置 SEO Description'}
          </span>
        </div>
        <div className={styles.footerBlock}>
          <strong>相关推荐</strong>
          {props.detail.related.map((item) => (
            <Link key={item.id} href={item.href}>
              {item.title}
            </Link>
          ))}
        </div>
      </aside>
    </section>
  );
}

export function applyMetadataFilters(
  items: PublicContentSummary[],
  filters: Record<string, string | undefined>,
) {
  return items.filter((item) =>
    Object.entries(filters).every(([key, value]) => {
      if (!value || value.trim().length === 0) {
        return true;
      }

      const target = item.metadata[key];
      if (Array.isArray(target)) {
        return target.includes(value);
      }

      return String(target ?? '') === value;
    }),
  );
}

export function getModelByPath(
  bootstrap: PublicBootstrap,
  detailBasePath: string,
): PublicContentModel | null {
  return bootstrap.contentModels.find((model) => model.detailBasePath === detailBasePath) ?? null;
}

function getStringMetadata(item: PublicContentSummary, key: string) {
  const value = item.metadata[key];
  return typeof value === 'string' ? value : '';
}

function getLatestPublishedAt(items: PublicContentSummary[]) {
  return (
    items
      .map((item) => item.publishedAt)
      .filter((value): value is string => Boolean(value))
      .sort()
      .at(-1) ?? null
  );
}

function formatShortDate(value: string | null) {
  if (!value) {
    return '持续更新';
  }

  return new Date(value).toLocaleDateString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
  });
}

function normalizeMarkerPosition(value: unknown, index: number, min: number, max: number) {
  const numeric = Number(value);
  if (Number.isFinite(numeric)) {
    return Math.min(max, Math.max(min, numeric));
  }

  const span = Math.max(1, max - min);
  return min + ((index * 17) % span);
}
