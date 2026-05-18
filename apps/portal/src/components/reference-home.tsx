import Link from 'next/link';

import styles from './portal.module.css';
import { type PublicBootstrap, type PublicContentSummary } from '../lib/public-api';

type BusinessCard = {
  title: string;
  summary: string;
  href: string;
  contentType: string;
  metadata: Record<string, unknown>;
  publishedAt: string | null;
};

type TaskGroup = {
  title: string;
  lead: string;
  href: string;
  icon: 'document' | 'message' | 'briefcase' | 'users';
  tone: 'Blue' | 'Cyan' | 'Violet' | 'Indigo';
  entries: Array<{ label: string; href: string }>;
};

function createFallback(
  id: string,
  title: string,
  href: string,
  contentType: string,
  summary: string,
  metadata: Record<string, unknown> = {},
  publishedAt = '2026-04-25T09:00:00.000Z',
): PublicContentSummary {
  return {
    id,
    title,
    slug: id,
    contentType,
    summary,
    localeCode: 'zh-CN',
    metadata,
    href,
    seoTitle: null,
    seoDescription: null,
    publishedAt,
  };
}

function mergeSection(
  primary: PublicContentSummary[] | undefined,
  fallback: PublicContentSummary[],
  limit: number,
) {
  return Array.from(
    new Map([...(primary ?? []), ...fallback].map((item) => [item.id, item])).values(),
  )
    .slice(0, limit)
    .map(toBusinessCard);
}

function toBusinessCard(item: PublicContentSummary): BusinessCard {
  return {
    title: item.title,
    summary: item.summary || '查看详情',
    href: item.href,
    contentType: item.contentType,
    metadata: item.metadata,
    publishedAt: item.publishedAt,
  };
}

function cardKey(item: BusinessCard) {
  return `${item.contentType}:${item.title}:${item.href}`;
}

function metadataValue(metadata: Record<string, unknown>, keys: string[], fallback = '持续更新') {
  for (const key of keys) {
    const value = metadata[key];
    if (Array.isArray(value) && value.length > 0) {
      return value.join('、');
    }
    if (typeof value === 'string' && value.trim()) {
      return value;
    }
  }

  return fallback;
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

function buildTaskGroups(locale: string): TaskGroup[] {
  return [
    {
      title: '我要办事',
      lead: '投资、贸易、数据、资金和通用事项统一进入。',
      href: `/${locale}/service-hall`,
      icon: 'document',
      tone: 'Blue',
      entries: [
        { label: '投资出海', href: `/${locale}/service-hall` },
        { label: '贸易出海', href: `/${locale}/declaration-guides` },
        { label: '数据出海', href: `/${locale}/risk` },
        { label: '资金服务', href: `/${locale}/service-alliance` },
      ],
    },
    {
      title: '我要咨询',
      lead: '政策、法律财税、合规、国别风险和人工对接。',
      href: `/${locale}/apply`,
      icon: 'message',
      tone: 'Cyan',
      entries: [
        { label: '政策咨询', href: `/${locale}/policy` },
        { label: '合规咨询', href: `/${locale}/risk` },
        { label: '法律财税', href: `/${locale}/professional-services` },
        { label: '国别风险咨询', href: `/${locale}/country-guides` },
      ],
    },
    {
      title: '我要找服务',
      lead: '金融、法律财税、合规、海南特色和人才资源。',
      href: `/${locale}/professional-services`,
      icon: 'briefcase',
      tone: 'Violet',
      entries: [
        { label: '金融服务', href: `/${locale}/service-alliance` },
        { label: '人才服务', href: `/${locale}/training` },
        { label: '代办服务', href: `/${locale}/professional-services` },
        { label: '特色服务', href: `/${locale}/professional-services` },
      ],
    },
    {
      title: '我要对接资源',
      lead: '园区、商机、合作资源、政企和案例路径。',
      href: `/${locale}/park-collaboration`,
      icon: 'users',
      tone: 'Indigo',
      entries: [
        { label: '园区对接', href: `/${locale}/park-collaboration` },
        { label: '商机项目', href: `/${locale}/project-opportunities` },
        { label: '合作资源库', href: `/${locale}/park-collaboration` },
        { label: '政企对接', href: `/${locale}/government-enterprise` },
      ],
    },
  ];
}

function TaskIcon(props: { name: TaskGroup['icon'] }) {
  if (props.name === 'message') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M11 12h26v18H19l-8 7V12Z" />
        <path d="M18 18h16M18 24h12" />
      </svg>
    );
  }

  if (props.name === 'briefcase') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M14 18h20a4 4 0 0 1 4 4v14H10V22a4 4 0 0 1 4-4Z" />
        <path d="M19 18v-5h10v5M10 27h28" />
      </svg>
    );
  }

  if (props.name === 'users') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M18 23a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8 38c1.4-7.2 5.1-10.8 10-10.8S26.6 30.8 28 38" />
        <path d="M32 24a5 5 0 1 0 0-10M31 29c4.5.4 7.5 3.4 9 9" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M15 8h14l7 7v25H15V8Z" />
      <path d="M29 8v8h7M20 23h11M20 29h11M20 35h7" />
    </svg>
  );
}

export function ReferenceHomePage(props: { bootstrap: PublicBootstrap; locale: string }) {
  const locale = props.locale;
  const homepage = props.bootstrap.homepage;

  const infoPublishing = mergeSection(
    homepage.infoPublishing,
    [
      createFallback('info-activity', '海南自贸港企业出海政策宣讲会', `/${locale}/training`, 'training-event', '政策宣讲与申报辅导集中报名。', {
        eventCategory: '宣讲会',
        startDate: '2026-05-28',
        venue: '三亚中央商务区',
        registrationWindow: '报名中',
      }),
      createFallback('info-project', '东南亚园区制造业合作项目', `/${locale}/project-opportunities`, 'opportunity-project', '面向制造企业的园区合作项目线索。', {
        countryOrRegion: '东南亚',
        industry: '制造业',
        cooperationMode: '联合招商',
        investmentStage: '招商中',
      }),
      createFallback('info-report', '东南亚投资环境简报', `/${locale}/briefings`, 'monthly-briefing', '区域政策、风险和行业趋势月度摘要。', {
        coverTopic: '东盟市场进入',
        downloadNotes: '可下载',
      }),
      createFallback('info-exchange', '企业出海活动培训复盘资料', `/${locale}/training`, 'training-material', '精选活动资料、政策问答与企业复盘要点。', {
        materialCategory: '复盘资料',
        downloadNotes: '开放下载',
      }),
    ],
    6,
  );
  const opportunities = mergeSection(
    homepage.opportunities,
    [
      createFallback('opp-project', '海外仓建设合作需求', `/${locale}/project-opportunities`, 'opportunity-project', '境外项目、招商项目和重点推荐项目库。', {
        countryOrRegion: '东南亚',
        industry: '物流',
        cooperationMode: '联合建设',
        investmentStage: '洽谈中',
      }),
      createFallback('opp-exhibition', 'RCEP区域企业出海经贸对接会', `/${locale}/exhibitions`, 'exhibition-event', '展会报名、展会资料和提醒通知。', {
        hostRegion: 'RCEP',
        venue: '线上线下联动',
        registrationWindow: '报名中',
      }),
      createFallback('opp-digital', '欧洲数字内容电商平台招商', `/${locale}/project-opportunities`, 'opportunity-project', '面向数字内容企业的服务贸易合作项目。', {
        countryOrRegion: '德国',
        industry: '数字服务',
        cooperationMode: '平台招商',
        investmentStage: '服务贸易',
      }),
    ],
    6,
  );
  const trainingEvents = mergeSection(
    homepage.trainingEvents,
    [
      createFallback('training-latest', '近期活动与政策培训', `/${locale}/training`, 'training-event', '活动列表、活动详情、报名状态统一查看。', {
        eventCategory: '政策培训',
        startDate: '2026-06-12',
        venue: '三亚',
        registrationWindow: '报名中',
      }),
      createFallback('training-replay', '政策宣讲回放与资料下载', `/${locale}/training`, 'training-material', '线上课程、直播回放、资料下载和互动入口。', {
        materialCategory: '课件',
        downloadNotes: '开放下载',
      }),
    ],
    6,
  );
  const dataReports = mergeSection(
    homepage.dataReports?.length ? homepage.dataReports : homepage.data,
    [
      createFallback('data-chart', '出海数据与行业趋势简览', `/${locale}/data`, 'data-insight', '区域数据、趋势摘要和数据来源说明。', {
        dataCategory: '区域数据',
        countryOrRegion: '东盟',
        sourceName: '平台运营中心',
      }),
      createFallback('data-report', '研究报告预览与下载', `/${locale}/briefings`, 'monthly-briefing', '白皮书、合规手册、国别报告和行业报告。', {
        coverTopic: '行业报告',
        downloadNotes: '报告下载',
      }),
    ],
    6,
  );
  const governmentEnterprise = mergeSection(
    homepage.governmentEnterprise,
    [
      createFallback('gov-booking', '政企对接预约', `/${locale}/government-enterprise`, 'government-enterprise-resource', '事项选择、部门选择、预约时间和企业信息提交。', {
        responsibleBody: '三亚中央商务区管理局',
        scope: '政策落地指导',
        process: '预约-受理-跟进-评价',
      }),
      createFallback('gov-policy', '政企政策解读与在线提问', `/${locale}/government-enterprise`, 'policy-interpretation', '专项政策、政策落地指导和历史记录入口。', {
        interpretationType: '官方解读',
        sourcePolicySlug: 'cross-border-support-policy',
      }),
    ],
    4,
  );
  const enterpriseCases = mergeSection(
    homepage.enterpriseCases,
    [
      createFallback('case-success', '海南企业进入东南亚成功案例', `/${locale}/case`, 'enterprise-case', '案例封面、行业标签、出海区域和简短摘要。', {
        businessType: '贸易',
        industry: '冷链物流',
        targetCountry: '越南',
        caseStage: '落地',
      }),
      createFallback('case-service', '专业服务助力合规落地案例', `/${locale}/case`, 'hainan-local-case', '服务类型、服务机构、服务成果和相关服务入口。', {
        industry: '专业服务',
        targetCountry: '新加坡',
        caseStage: '复盘',
      }),
      createFallback('case-logistics', '现代物流企业的阿联酋中心落地方案', `/${locale}/case`, 'enterprise-case', '从仓配网络到通关协同的落地路径。', {
        businessType: '物流',
        industry: '跨境物流',
        targetCountry: '阿联酋',
        caseStage: '运营',
      }),
      createFallback('case-agriculture', 'RCEP框架下的农产品出口转型范式', `/${locale}/case`, 'enterprise-case', '海南农产品企业完成渠道与认证升级。', {
        businessType: '贸易',
        industry: '农业食品',
        targetCountry: '泰国',
        caseStage: '复制',
      }),
    ],
    6,
  );

  const heroStats = [
    { value: '零关税', label: '政策优势' },
    { value: '15%', label: '双15%红利' },
    { value: '对口红利', label: 'RCEP链接' },
  ];
  const featuredInfo = infoPublishing[0] ?? toBusinessCard(createFallback('info-default', '海南自贸港企业出海政策深度解读会（三亚站）', `/${locale}/training`, 'training-event', '政策解读、项目发布与现场咨询。'));
  const sideInfo = infoPublishing.slice(1, 4);
  const serviceTiles = [
    { title: 'ODI备案', lead: '境外投资核准备案', href: `/${locale}/service-hall`, icon: '◎' },
    { title: '原产地证', lead: '关税减免必备凭证', href: `/${locale}/service-hall`, icon: '◇' },
    { title: '数据出海', lead: '合规评估与申报', href: `/${locale}/risk`, icon: '▦' },
    { title: '跨境金融', lead: '跨境资金池与融资', href: `/${locale}/service-alliance`, icon: '↗' },
    { title: '通用办事', lead: '材料模板与档案', href: `/${locale}/apply`, icon: '▤' },
  ];
  const parkRows = [
    { no: '01', area: '国内园区', name: '海南三亚中央商务区', tags: ['金融服务', '现代贸易'] },
    { no: '02', area: '境外园区', name: '越南海防市安阳工业园区', tags: ['制造业', '电子科技'] },
    { no: '03', area: '海外基地', name: '阿联酋哈利法港园区', tags: ['物流枢纽', '新能源'] },
  ];
  const serviceColumns = [
    { name: '金融服务', icon: '↗', items: ['中国国际', '汇丰银行', '中信信托'] },
    { name: '法律财税', icon: '⚖', items: ['金杜律所', '毕马威', '德勤'] },
    { name: '合规建议', icon: '◇', items: ['普华永道', 'SGS', '绿色认证机构'] },
    { name: '人才培训', icon: '⌁', items: ['中锐学院', '领英中国', '出海商学院'] },
  ];
  const riskTopics = ['东南亚风险分析', '中东风险分析', '非洲风险分析', '欧洲风险分析'];
  const dataCards = [
    { label: '进出口总额（当月）', value: '$12.4B', trend: '+15.2%' },
    { label: '出海活跃企业数', value: '2,450', trend: '+4.8%' },
    { label: '重点项目履约率', value: '92.4%', trend: '-1.2%', negative: true },
  ];

  return (
    <main className={styles.referenceHome}>
      <section className={styles.referenceHero}>
        <div className={styles.referenceContainer}>
          <div className={styles.referenceHeroGrid}>
            <div className={styles.referenceHeroCopy}>
              <span className={styles.referenceHeroBadge}>
                海南自贸港特色表达 · 三亚商务区
              </span>
              <h1 aria-label="海南自贸港企业出海综合服务平台">
                <span className={styles.heroTitleMain}>海南自贸港</span>
                <span className={styles.heroTitleAccent}>
                  <span>企业出海</span>
                  <span>综合服务平台</span>
                </span>
              </h1>
              <p>
                一站式企业出海综合服务平台，助力海南企业稳步走出国门，开拓全球商机。
              </p>
              <form action={`/${locale}/search`} className={styles.referenceHeroSearch}>
                <label htmlFor="reference-home-search" className={styles.visuallyHidden}>
                  首页关键词搜索
                </label>
                <input id="reference-home-search" name="query" type="search" placeholder="搜索政策、活动、园区、商机..." />
                <button type="submit">全站搜索</button>
              </form>
            </div>
            <div className={styles.referenceProofStack} aria-label="平台运营数据">
              {heroStats.map((stat) => (
                <strong key={stat.label}>
                  {stat.value}
                  <span>{stat.label}</span>
                </strong>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.referenceSoftSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.referenceQuickHeading}>
            <h2>快捷入口</h2>
          </div>
          <div className={styles.businessTaskGrid}>
            {buildTaskGroups(locale).map((group) => (
              <Link key={group.title} href={group.href} className={`${styles.businessTaskCard} ${styles[`businessTaskCard${group.tone}`]}`}>
                <span className={styles.businessTaskIcon} aria-hidden="true">
                  <TaskIcon name={group.icon} />
                </span>
                <strong>{group.title}</strong>
                <span className={styles.businessTaskEntries}>
                  {group.entries.map((entry) => (
                    <em key={entry.label}>{entry.label}</em>
                  ))}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.infoShowcaseSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.splitSectionHead}>
            <div>
              <h2>信息发布区</h2>
              <p>汇聚最新活动、政策资讯与全球项目动态</p>
            </div>
            <div className={styles.infoTabs} aria-label="信息分类">
              {['最新活动', '政策动态', '项目发布', '研究报告'].map((tab, index) => (
                <span key={tab} className={index === 0 ? styles.activeTab : ''}>
                  {tab}
                </span>
              ))}
            </div>
          </div>
          <div className={styles.infoShowcaseGrid}>
            <Link href={featuredInfo.href} className={styles.featuredInfoCard}>
              <span>{metadataValue(featuredInfo.metadata, ['eventCategory', 'coverTopic'], '政策宣讲')}</span>
              <strong>{featuredInfo.title}</strong>
              <em>
                三亚商务区中心
                <i>{formatShortDate(featuredInfo.publishedAt)} 14:00</i>
              </em>
              <b>立即报名 ↗</b>
            </Link>
            <div className={styles.infoSideList}>
              {sideInfo.map((item, index) => (
                <Link key={cardKey(item)} href={item.href} className={styles.infoSideCard}>
                  <span>{['经贸对接', '专题培训', '经验交流'][index] ?? '最新动态'}</span>
                  <strong>{item.title}</strong>
                  <em>{formatShortDate(item.publishedAt).replace('/', '.')}</em>
                  <b>›</b>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.serviceShowcaseSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.centerSectionHead}>
            <h2>高频办事服务区</h2>
            <p>精选企业出海最常用的办事流程，提供全流程在线指导与极速办理通道</p>
          </div>
          <div className={styles.serviceTileGrid}>
            {serviceTiles.map((item) => (
              <Link key={item.title} href={item.href} className={styles.serviceTile}>
                <span>{item.icon}</span>
                <strong>{item.title}</strong>
                <p>{item.lead}</p>
                <em>立即办理 ›</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.parkShowcaseSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.parkLayout}>
            <div>
              <div className={styles.leftSectionHead}>
                <h2>园对园合作展示区</h2>
                <p>链接海南本土园区与海外重点园区，通过“飞地园区”模式，打通资源与产业的跨国闭环。</p>
              </div>
              <div className={styles.parkRows}>
                {parkRows.map((row) => (
                  <Link key={row.no} href={`/${locale}/park-collaboration`} className={styles.parkRow}>
                    <span>{row.no}</span>
                    <strong>
                      <em>{row.area}</em>
                      {row.name}
                    </strong>
                    <i>{row.tags.join('  ')}</i>
                    <b>↗</b>
                  </Link>
                ))}
              </div>
              <Link href={`/${locale}/park-collaboration`} className={styles.roundedPrimaryLink}>
                点击进入园区地图
              </Link>
            </div>
            <div className={styles.mockMap} aria-label="园区地图示意">
              <span className={styles.mapShapeMain} aria-hidden="true" />
              <span className={styles.mapShapeSub} aria-hidden="true" />
              <span className={styles.mapRouteLine} aria-hidden="true" />
              <span className={styles.mapDotOne} />
              <span className={styles.mapDotTwo} />
              <span className={styles.mapDotThree} />
              <span className={styles.mapLabelHome}>海南园区</span>
              <span className={styles.mapLabelAsean}>东南亚园区</span>
              <span className={styles.mapLabelGulf}>中东基地</span>
              <div className={styles.mapInsight}>
                <b>45+ 重点园区</b>
                <span>已正式入驻战略合作网络</span>
                <p>“园区间的紧密配合极大降低了我们的落地成本。”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.opportunityDarkSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.darkSectionHead}>
            <div>
              <h2>商机项目推荐区</h2>
              <p>汇聚全球海量商机，精准匹配企业出海需求</p>
            </div>
            <Link href={`/${locale}/project-opportunities`}>浏览所有项目库 ›</Link>
          </div>
          <div className={styles.opportunityGrid}>
            {opportunities.slice(0, 3).map((item, index) => (
              <Link key={cardKey(item)} href={item.href} className={styles.opportunityCard}>
                <span>{['重点推荐', '跨境合作', '服务贸易'][index] ?? '商机项目'}</span>
                <time>{formatShortDate(item.publishedAt)}</time>
                <strong>{item.title}</strong>
                <em>{metadataValue(item.metadata, ['countryOrRegion', 'hostRegion'], '重点市场')}</em>
                <b>查看详情并对接 ↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.agencySection}>
        <div className={styles.referenceContainer}>
          <div className={styles.centerSectionHead}>
            <h2>专业服务机构区</h2>
            <i aria-hidden="true" />
          </div>
          <div className={styles.agencyGrid}>
            {serviceColumns.map((column) => (
              <div key={column.name} className={styles.agencyColumn}>
                <div>
                  <span>{column.icon}</span>
                  <strong>{column.name}</strong>
                </div>
                {column.items.map((item) => (
                  <Link key={item} href={`/${locale}/professional-services`}>
                    {item}
                    <b>›</b>
                  </Link>
                ))}
                <Link href={`/${locale}/professional-services`} className={styles.moreLink}>
                  更多机构 →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.trainingRiskSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.trainingRiskGrid}>
            <div className={styles.trainingPanel}>
              <div className={styles.panelHead}>
                <h2>活动培训专区</h2>
                <span>最新活动</span>
              </div>
              {trainingEvents.slice(0, 2).map((item, index) => (
                <Link key={cardKey(item)} href={item.href} className={styles.trainingEvent}>
                  <time>
                    MAY
                    <b>{index === 0 ? '22' : '25'}</b>
                  </time>
                  <strong>{item.title}</strong>
                  <span>线上直播 / 线下联动</span>
                  <em>{index === 0 ? '报名中' : '即将开启'}</em>
                </Link>
              ))}
            </div>
            <div className={styles.riskPanel}>
              <div className={styles.panelHead}>
                <h2>风险预警与国别服务</h2>
                <span>即时响应</span>
              </div>
              <div className={styles.riskTopicGrid}>
                {riskTopics.map((topic) => (
                  <Link key={topic} href={`/${locale}/risk`}>
                    {topic}
                    <span>▥</span>
                  </Link>
                ))}
              </div>
              <div className={styles.riskAlertBox}>
                <strong>紧急提醒 · 突发预选</strong>
                <p>受全球供应链调整影响，部分区域物流通关效率预计下调 15%，请跨境贸易企业提前做好策略对冲。</p>
                <Link href={`/${locale}/risk`}>查阅完整版国别环境报告 ›</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.governmentSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.governmentGrid}>
            <div>
              <div className={styles.leftSectionHead}>
                <h2>政企对接专区</h2>
                <p>直通三亚商务区、自贸港管理部门，在线解决企业诉求</p>
                <Link href={`/${locale}/government-enterprise`}>对接预约 →</Link>
              </div>
              <div className={styles.governmentCards}>
                {governmentEnterprise.slice(0, 2).map((item) => (
                  <Link key={cardKey(item)} href={item.href}>
                    <span>▦</span>
                    <strong>{item.title}</strong>
                    <p>{item.summary}</p>
                    <b>立即发起</b>
                  </Link>
                ))}
              </div>
            </div>
            <aside className={styles.dataPanel}>
              <h2>数据资讯简览</h2>
              {dataCards.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <em className={item.negative ? styles.negativeTrend : ''}>{item.trend}</em>
                </div>
              ))}
              <Link href={dataReports[0]?.href ?? `/${locale}/data`}>查看数据报告 ›</Link>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.caseShowcaseSection}>
        <div className={styles.referenceContainer}>
          <div className={styles.darkSectionHead}>
            <h2>企业出海成功案例展示</h2>
            <Link href={`/${locale}/case`}>案例征集 →</Link>
          </div>
          <div className={styles.caseGrid}>
            {enterpriseCases.slice(0, 4).map((item, index) => (
              <Link key={cardKey(item)} href={item.href} className={styles.caseCard}>
                <span aria-hidden="true" />
                <em>成功范式 0{index + 1}</em>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
