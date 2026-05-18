import Link from 'next/link';

import styles from '../../../components/portal.module.css';
import { PortalShell } from '../../../components/portal';
import {
  MODULE_TITLES,
  getPublicBootstrap,
  searchPublicContent,
} from '../../../lib/public-api';

const SEARCH_HERO_IMAGE = '/media/sanya-bay-phoenix-island.jpg';

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; moduleGroup?: string; contentType?: string }>;
}) {
  const { locale } = await params;
  const search = await searchParams;
  const bootstrap = await getPublicBootstrap(locale);
  const query = search.query?.trim() ?? '';
  const results = query
    ? await searchPublicContent({
        locale,
        query,
        moduleGroup: search.moduleGroup,
        contentType: search.contentType,
      })
    : null;
  const featuredResult = results?.results[0];

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <section className={styles.listPage}>
        <div className={styles.listPageInner}>
          <div className={styles.searchHero}>
            <div className={styles.listPageHead}>
              <span className={styles.eyebrow}>Unified Search</span>
              <h1>站内搜索</h1>
              <p className={styles.sectionLead}>
                按专题、频道和内容类型统一检索政策、办事、服务、商机、风险和案例。
              </p>
              <div
                className={styles.channelHeroVisual}
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(16, 35, 63, 0.12), rgba(16, 35, 63, 0.42)), url(${SEARCH_HERO_IMAGE})`,
                }}
              >
                <span className={styles.heroCaption}>全站专题检索视图</span>
              </div>
            </div>
            <div className={styles.heroInfoStack}>
              <div className={styles.summaryBlock}>
                <strong>检索范围</strong>
                <p>政策中枢、办事大厅、专业服务、园区协作、活动培训、风险预警、企业案例。</p>
              </div>
              <div className={styles.summaryBlock}>
                <strong>推荐用法</strong>
                <p>先搜关键词，再按模块域或内容类型二次收束，效率比翻频道更高。</p>
              </div>
            </div>
          </div>
          <form className={styles.filterForm} method="get">
            <label className={styles.filterField}>
              <span>关键词</span>
              <input name="query" defaultValue={query} />
            </label>
            <label className={styles.filterField}>
              <span>模块域</span>
              <select name="moduleGroup" defaultValue={search.moduleGroup ?? ''}>
                <option value="">全部</option>
                <option value="policy">政策</option>
                <option value="service">服务</option>
                <option value="cooperation">合作</option>
                <option value="opportunity">商机</option>
                <option value="training">培训</option>
                <option value="risk">风险</option>
                <option value="data">数据</option>
                <option value="case">案例</option>
              </select>
            </label>
            <label className={styles.filterField}>
              <span>内容类型</span>
              <select name="contentType" defaultValue={search.contentType ?? ''}>
                <option value="">全部</option>
                {bootstrap.contentModels.map((model) => (
                  <option key={model.key} value={model.contentType}>
                    {model.title}
                  </option>
                ))}
              </select>
            </label>
            <button className={styles.primaryAction} type="submit">
              搜索
            </button>
          </form>

          {results ? (
            <>
              <div className={styles.facetRow}>
                {results.facets.moduleGroups.map((facet) => (
                  <Link
                    key={facet.key}
                    href={`/${bootstrap.resolvedLocale}/search?query=${encodeURIComponent(
                      query,
                    )}&moduleGroup=${facet.key}`}
                    className={styles.facetChip}
                  >
                    {facet.key} · {facet.count}
                  </Link>
                ))}
              </div>
              {results.results.length > 0 && featuredResult ? (
                <>
                  <div className={styles.sectionHeader}>
                    <div>
                      <span className={styles.eyebrow}>Search Results</span>
                      <h2>
                        共找到 {results.results.length} 条结果
                        {query ? ` · ${query}` : ''}
                      </h2>
                    </div>
                  </div>
                  <div className={styles.featuredStrip}>
                    <Link
                      href={featuredResult.href}
                      className={styles.featuredNewsCard}
                    >
                      <span className={styles.newsTag}>
                        {featuredResult.modelTitle ||
                          MODULE_TITLES[featuredResult.contentType] ||
                          featuredResult.contentType}
                      </span>
                      <strong>{featuredResult.title}</strong>
                      <p>{featuredResult.summary || '查看详情'}</p>
                    </Link>
                  </div>
                  <div className={styles.cardsGrid}>
                    {results.results.slice(1).map((item) => (
                      <Link key={item.id} href={item.href} className={styles.listCard}>
                        <strong>{item.title}</strong>
                        <span>
                          {item.modelTitle || MODULE_TITLES[item.contentType] || item.contentType}
                        </span>
                        <p>{item.summary || '查看详情'}</p>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className={styles.sectionPanel}>
                  <div className={styles.sectionHeader}>
                    <div>
                      <span className={styles.eyebrow}>Zero Results</span>
                      <h2>没有找到匹配结果</h2>
                    </div>
                  </div>
                  <p className={styles.sectionLead}>
                    关键词“{query}”没有命中已发布内容。建议缩短关键词、切换模块域，或从首页导航进入对应频道。
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className={styles.supportGrid}>
              <div className={styles.sectionPanel}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>Getting Started</span>
                    <h2>先输入关键词</h2>
                  </div>
                </div>
                <p className={styles.sectionLead}>
                  建议从政策名称、国家地区、事项名称、服务机构类型或案例主题开始检索。
                </p>
              </div>
              <div className={styles.sectionPanel}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>热门入口</span>
                    <h2>也可以直接进频道</h2>
                  </div>
                </div>
                <div className={styles.linkStack}>
                  <Link href={`/${bootstrap.resolvedLocale}/policy`} className={styles.inlineLinkCard}>
                    政策中枢
                  </Link>
                  <Link href={`/${bootstrap.resolvedLocale}/service`} className={styles.inlineLinkCard}>
                    办事大厅
                  </Link>
                  <Link href={`/${bootstrap.resolvedLocale}/professional-service`} className={styles.inlineLinkCard}>
                    专业服务
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </PortalShell>
  );
}
