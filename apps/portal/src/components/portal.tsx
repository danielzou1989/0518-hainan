import Link from 'next/link';

import styles from './portal.module.css';
import { ReferenceHomePage } from './reference-home';
import {
  MODULE_TITLES,
  type PublicBootstrap,
  type PublicContentDetailResponse,
  type PublicContentSummary,
} from '../lib/public-api';

function getSiteValue(record: Record<string, unknown>, key: string, fallback = '') {
  const value = record[key];
  return typeof value === 'string' ? value : fallback;
}

export function PortalShell(props: {
  bootstrap: PublicBootstrap;
  locale: string;
  children: React.ReactNode;
}) {
  const footer = props.bootstrap.site.footer;
  const navItems = props.bootstrap.navigation;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href={props.locale === props.bootstrap.defaultLocale ? '/' : `/${props.locale}`} className={styles.brandBlock}>
            <span className={styles.logoMark} aria-hidden="true">H</span>
            <span>
              <strong className={styles.brandTitle}>海南自贸港</strong>
              <small>企业出海综合服务平台</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            <Link href={props.locale === props.bootstrap.defaultLocale ? '/' : `/${props.locale}`}>首页</Link>
            {navItems.slice(0, 8).map((item) => (
              <Link key={item.key} href={item.href}>
                {item.title}
              </Link>
            ))}
          </nav>
          <div className={styles.headerActions}>
            <Link href="/login">登录</Link>
            <Link href="/login" className={styles.navAction}>
              注册
            </Link>
          </div>
        </div>
      </header>

      {props.children}

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={`${styles.footerBlock} ${styles.footerBrand}`}>
            <div className={styles.footerBrandHead}>
              <span className={styles.footerLogo}>H</span>
              <span>
                <strong>海南自贸港</strong>
                <em>企业出海综合服务平台</em>
              </span>
            </div>
            <p className={styles.muted}>
              作为海南自由贸易港的核心赋能机构，我们致力于整合全球资源，为本地企业提供政策解读、法律合规、金融对接及人才培训的一站式闭环服务。
            </p>
            <div className={styles.footerSocials}>
              <span>▤</span>
              <span>◎</span>
            </div>
          </div>
          <div className={styles.footerBlock}>
            <strong>快捷菜单</strong>
            <Link href={`/${props.locale}/policy`}>政策中枢</Link>
            <Link href={`/${props.locale}/service-hall`}>办事大厅</Link>
            <Link href={`/${props.locale}/professional-services`}>专业服务</Link>
            <Link href={`/${props.locale}/risk`}>风险预警</Link>
          </div>
          <div className={styles.footerBlock}>
            <strong>机构服务</strong>
            <Link href={`/${props.locale}/service-alliance`}>金融保险</Link>
            <Link href={`/${props.locale}/professional-services`}>法律咨询</Link>
            <Link href={`/${props.locale}/training`}>人才培训</Link>
            <Link href={`/${props.locale}/service-hall`}>物流通关</Link>
          </div>
          <div className={styles.footerBlock}>
            <strong>联系我们</strong>
            <span className={styles.muted}>{getSiteValue(footer, 'email', 'service@hainanoutbound.com')}</span>
            <span className={styles.muted}>三亚中央商务区 管理大楼 14F</span>
            <span className={styles.muted}>服务热线：{getSiteValue(footer, 'phone', '0898-8888-6666')}</span>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>COPYRIGHT © 2026 HAINAN FT-PORTAL ENTERPRISE OUTBOUND GENERAL SERVICE PLATFORM. ALL RIGHTS RESERVED.</span>
          <Link href={`/${props.locale}/policy`}>隐私条例</Link>
          <Link href={`/${props.locale}/policy`}>法律声明</Link>
          <Link href={`/${props.locale}/data`}>平台架构手册</Link>
        </div>
      </footer>
    </div>
  );
}

export function HomePage(props: { bootstrap: PublicBootstrap; locale: string }) {
  return <ReferenceHomePage bootstrap={props.bootstrap} locale={props.locale} />;
}

export function ListPage(props: {
  bootstrap: PublicBootstrap;
  locale: string;
  moduleKey: string;
  items: PublicContentSummary[];
  query?: string;
  fallbackUsed: boolean;
}) {
  const latestPublishedAt = getLatestPublishedAt(props.items);

  return (
    <section className={styles.listPage}>
      <div className={styles.listPageInner}>
        <div className={styles.channelHero}>
          <div className={styles.listPageHead}>
            <span className={styles.eyebrow}>Operation Channel</span>
            <h1>{MODULE_TITLES[props.moduleKey] ?? props.moduleKey}</h1>
            <p className={styles.sectionLead}>
              {props.fallbackUsed
                ? '当前语言内容不足，已自动回退到默认语言结果。'
                : '按统一路由和 SEO 规则渲染公开列表页。'}
            </p>
            {props.query ? <span className={styles.queryPill}>关键词：{props.query}</span> : null}
            <div className={styles.channelActions}>
              <Link href={`/${props.locale}/search`}>全站检索</Link>
              <Link href={`/${props.locale}/apply`}>提交需求</Link>
            </div>
          </div>
          <div className={styles.operatedStats} aria-label="栏目运营数据">
            <span>
              <strong>{props.items.length}</strong>
              <em>累计内容</em>
            </span>
            <span>
              <strong>{props.bootstrap.contentModels.length}</strong>
              <em>内容模型</em>
            </span>
            <span>
              <strong>{formatShortDate(latestPublishedAt)}</strong>
              <em>最近更新</em>
            </span>
          </div>
        </div>
        <form className={styles.filterForm} method="get" action={`/${props.locale}/search`}>
          <label className={styles.filterField}>
            <span>关键词搜索</span>
            <input name="query" type="search" placeholder="政策标题/关键词" defaultValue={props.query ?? ''} />
          </label>
          <label className={styles.filterField}>
            <span>发布级别</span>
            <select name="releaseLevel" defaultValue="">
              <option value="">全部</option>
              <option value="national">国家级</option>
              <option value="hainan">海南省级</option>
              <option value="sanya">三亚商务区</option>
            </select>
          </label>
          <label className={styles.filterField}>
            <span>业务适用维度</span>
            <select name="businessStage" defaultValue="">
              <option value="">全部</option>
              <option value="investment">投资出海</option>
              <option value="trade">贸易出海</option>
              <option value="data">数据出海</option>
            </select>
          </label>
          <label className={styles.filterField}>
            <span>适用对象</span>
            <select name="audience" defaultValue="">
              <option value="">全部</option>
              <option value="sme">中小企业</option>
              <option value="manufacturer">制造企业</option>
              <option value="service">服务贸易企业</option>
            </select>
          </label>
          <label className={styles.filterField}>
            <span>政策类型</span>
            <select name="policyType" defaultValue="">
              <option value="">全部</option>
              <option value="guide">操作指引</option>
              <option value="support">扶持政策</option>
              <option value="notice">通知公告</option>
            </select>
          </label>
          <button type="submit">筛选政策</button>
          <Link href={`/${props.locale}/${props.moduleKey}`}>重置</Link>
        </form>
        <div className={styles.listCollectionHead}>
          <div>
            <span className={styles.eyebrow}>Managed Collection</span>
            <h2>{MODULE_TITLES[props.moduleKey] ?? props.moduleKey}库</h2>
          </div>
          <span>排序：按最新时间</span>
        </div>
        <div className={styles.cardsGrid}>
          {props.items.map((item) => (
            <Link key={item.id} href={item.href} className={styles.listCard}>
              <small>{formatShortDate(item.publishedAt)}</small>
              <strong>{item.title}</strong>
              <span>{MODULE_TITLES[item.contentType] ?? item.contentType}</span>
              <p>{item.summary || '查看详情'}</p>
              <em>政策详情</em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DetailPage(props: {
  bootstrap: PublicBootstrap;
  locale: string;
  detail: PublicContentDetailResponse;
}) {
  const moduleTitle = MODULE_TITLES[props.detail.item.contentType] ?? props.detail.item.contentType;
  const model = props.detail.item.contentModel;
  const listHref = `/${props.locale}/${model?.detailBasePath ?? props.detail.item.contentType}`;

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
        <div className={styles.detailBody}>{props.detail.item.body}</div>
      </article>
      <aside className={styles.metaPanel}>
        <div className={styles.footerBlock}>
          <strong>下一步动作</strong>
          <Link href={listHref}>返回栏目</Link>
          <Link href={`/${props.locale}/search`}>检索相关内容</Link>
          <Link href={`/${props.locale}/apply`}>提交企业需求</Link>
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
