# Homepage Reference Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public homepage into a hybrid government-business portal that follows the approved reference-driven structure: large official banner first, dense ordered channel sections after, while preserving the current `政策 / 办事 / 服务` action path.

**Architecture:** Keep the existing route system, public API contracts, and `PortalShell`, but replace the current homepage composition with a new section model inside `HomePage`. Centralize almost all visual changes in `portal.tsx` and `portal.module.css`, and add focused component tests so the homepage structure is guarded without depending on the whole app runtime.

**Tech Stack:** Next.js App Router, React Server Components, CSS Modules, Vitest, Testing Library, existing public API bootstrap layer

---

## File structure

- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
  - Own the homepage composition, shared homepage helper functions, and section-level portal markup.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
  - Own the full homepage visual system: banner, quick-entry grid, service sections, structured channel matrix, and footer alignment.
- Create: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.test.tsx`
  - Add focused tests for homepage structure and reference-driven section presence.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/test-utils/bootstrap.ts`
  - Add bootstrap fixture helpers that provide enough homepage data for the new homepage tests.
- Verify runtime output in: `http://localhost:3000/zh-CN`
  - Desktop and mobile screenshots should be captured after implementation.

## Task 1: Add homepage-specific tests and fixture coverage

**Files:**
- Create: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.test.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/test-utils/bootstrap.ts`

- [ ] **Step 1: Create a homepage test that locks the approved section structure**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from './portal';
import { makeBootstrap, makeContentSummary } from '../test-utils/bootstrap';

describe('HomePage', () => {
  it('renders the approved homepage reference structure', () => {
    const bootstrap = makeBootstrap({
      homepage: {
        hero: [
          makeContentSummary({ id: 'hero-1', title: '焦点政策', contentType: 'policy-library' }),
        ],
        quickEntry: [
          makeContentSummary({ id: 'entry-1', title: '政策专题', contentType: 'policy-library' }),
        ],
        recommended: [
          makeContentSummary({ id: 'rec-1', title: '专业服务机构', contentType: 'professional-service-organization' }),
        ],
        policy: [
          makeContentSummary({ id: 'policy-1', title: '跨境支持政策', contentType: 'policy-library' }),
        ],
        service: [
          makeContentSummary({ id: 'service-1', title: '企业出海备案事项', contentType: 'service-hall-matter' }),
        ],
        risk: [
          makeContentSummary({ id: 'risk-1', title: '国别风险提示', contentType: 'country-risk-record' }),
        ],
        data: [
          makeContentSummary({ id: 'data-1', title: '数据洞察', contentType: 'data-insight' }),
        ],
      },
    });

    render(<HomePage bootstrap={bootstrap} locale="zh-CN" />);

    expect(screen.getByRole('heading', { level: 1, name: '三亚出海服务平台' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: '首页全站检索关键词' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '快捷入口' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '政务办事事项' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '出海咨询服务' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '专题资讯矩阵' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '企业综合服务' })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Extend bootstrap fixtures so the homepage test can generate distinct cards**

```tsx
export function makeBootstrap(overrides: Partial<PublicBootstrap> = {}): PublicBootstrap {
  return {
    currentLocale: 'zh-CN',
    resolvedLocale: 'zh-CN',
    defaultLocale: 'zh-CN',
    fallbackUsed: false,
    locales: [
      {
        id: 'locale-1',
        code: 'zh-CN',
        name: 'Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      },
      {
        id: 'locale-2',
        code: 'en-US',
        name: 'English',
        nativeName: 'English',
        isDefault: false,
        isActive: true,
        sortOrder: 1,
      },
    ],
    navigation: [
      { key: 'policy', title: '政策中枢', href: '/zh-CN/policy' },
      { key: 'service-hall', title: '办事大厅', href: '/zh-CN/service-hall' },
      {
        key: 'professional-services',
        title: '专业服务',
        href: '/zh-CN/professional-services',
      },
    ],
    contentModels: [],
    site: {
      identity: {
        siteName: '三亚出海服务平台',
        siteSubtitle: '政策、办事、服务、风险、商机一体化平台',
      },
      seo: {},
      footer: {
        contactName: '平台运营中心',
        phone: '0898-88886666',
        email: 'service@sanya-platform.local',
        address: '海南省三亚市中央商务区',
        icp: '琼ICP备12345678号',
      },
      homepageSlots: {},
      intakeForms: { forms: [] },
    },
    homepage: {
      hero: [],
      quickEntry: [],
      recommended: [],
      policy: [],
      service: [],
      risk: [],
      data: [],
    },
    ...overrides,
  };
}
```

- [ ] **Step 3: Run the focused homepage test and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/portal.test.tsx
```

Expected: FAIL because `HomePage` does not yet expose the new homepage structure or the named homepage searchbox.

- [ ] **Step 4: Commit the test scaffolding**

```bash
git add apps/portal/src/components/portal.test.tsx apps/portal/src/test-utils/bootstrap.ts
git commit -m "test: lock homepage reference redesign structure"
```

## Task 2: Rebuild the hero banner and quick-entry layer

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.test.tsx`

- [ ] **Step 1: Replace the current hero with the approved banner structure**

```tsx
<section className={styles.referenceHeroBand}>
  <div
    className={styles.referenceHero}
    style={{
      backgroundImage: `linear-gradient(90deg, rgba(8, 28, 63, 0.72), rgba(8, 28, 63, 0.18)), url(${PORTAL_MEDIA.hero})`,
    }}
  >
    <div className={styles.referenceHeroCopy}>
      <span className={styles.eyebrow}>Government Business Service Portal</span>
      <h1>{getSiteValue(identity, 'siteName', '三亚出海服务平台')}</h1>
      <p>{getSiteValue(identity, 'siteSubtitle', '政策、办事、服务、风险、商机一体化平台')}</p>
      <form action={`/${props.locale}/search`} className={styles.heroSearch}>
        <label htmlFor="home-search-keyword" className={styles.visuallyHidden}>
          首页全站检索关键词
        </label>
        <input id="home-search-keyword" name="query" type="search" placeholder="搜索政策、事项、服务、案例、风险" />
        <button type="submit">搜索</button>
      </form>
      <div className={styles.heroEntryGrid}>
        <Link href={`/${props.locale}/policy`} className={styles.heroEntryCard}>
          <strong>政策中枢</strong>
          <span>政策原文、政策解读、申报指引</span>
        </Link>
        <Link href={`/${props.locale}/service-hall`} className={styles.heroEntryCard}>
          <strong>办事大厅</strong>
          <span>事项办理、流程说明、模板下载</span>
        </Link>
        <Link
          href={`/${props.locale}/professional-services`}
          className={styles.heroEntryCard}
        >
          <strong>专业服务</strong>
          <span>服务机构、联盟成员、协同入口</span>
        </Link>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add the quick-entry grid directly under the hero**

```tsx
const quickEntries = [
  { href: `/${props.locale}/policy`, title: '政策专题', lead: '进入政策与解读' },
  { href: `/${props.locale}/service-hall`, title: '办事事项', lead: '查看办理流程' },
  {
    href: `/${props.locale}/professional-services`,
    title: '服务机构',
    lead: '匹配协同服务',
  },
  { href: `/${props.locale}/risk`, title: '风险预警', lead: '查看国别与合规风险' },
  { href: `/${props.locale}/data`, title: '数据资讯', lead: '进入数据和月报' },
  { href: `/${props.locale}/case`, title: '企业案例', lead: '浏览落地案例' },
  { href: `/${props.locale}/training`, title: '活动培训', lead: '查看培训活动' },
  { href: '/enterprise', title: '企业中心', lead: '进入企业工作台' },
];

<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.referenceSectionHead}>
      <span className={styles.eyebrow}>Quick Entry</span>
      <h2>快捷入口</h2>
      <p className={styles.sectionLead}>直接进入平台最常用的频道和服务入口。</p>
    </div>
    <div className={styles.quickEntryGrid}>
      {quickEntries.map((entry) => (
        <Link key={entry.href} href={entry.href} className={styles.quickEntryCard}>
          <strong>{entry.title}</strong>
          <span>{entry.lead}</span>
        </Link>
      ))}
    </div>
  </div>
</section>
```

- [ ] **Step 3: Add the hero and quick-entry CSS**

```css
.referenceHeroBand {
  padding: 0 0 26px;
}

.referenceHero {
  width: min(1200px, calc(100vw - 32px));
  min-height: 440px;
  margin: 0 auto;
  border-radius: 0 0 18px 18px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding: 48px 56px;
}

.heroSearch {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 120px;
  gap: 10px;
}

.heroEntryGrid,
.quickEntryGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.quickEntryGrid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
```

- [ ] **Step 4: Re-run the homepage test**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/portal.test.tsx
```

Expected: PASS for hero banner, homepage searchbox, and quick-entry section presence.

- [ ] **Step 5: Commit the hero and quick-entry work**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/portal.module.css apps/portal/src/components/portal.test.tsx
git commit -m "feat: rebuild homepage hero and quick entry layer"
```

## Task 3: Rebuild the mid-page portal sections

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.test.tsx`

- [ ] **Step 1: Expand the homepage test to lock the ordered portal sections**

```tsx
expect(screen.getByRole('heading', { level: 2, name: '政务办事事项' })).toBeInTheDocument();
expect(screen.getByRole('heading', { level: 2, name: '出海咨询服务' })).toBeInTheDocument();
expect(screen.getByRole('heading', { level: 2, name: '专题资讯矩阵' })).toBeInTheDocument();
expect(screen.getByRole('heading', { level: 2, name: '案例园区与商机' })).toBeInTheDocument();
expect(screen.getByRole('heading', { level: 2, name: '企业综合服务' })).toBeInTheDocument();
```

- [ ] **Step 2: Run the homepage test and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/portal.test.tsx
```

Expected: FAIL because the current homepage still uses the older topic-driven section sequence.

- [ ] **Step 3: Replace the middle homepage bands with five ordered portal sections**

```tsx
<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.referenceSectionHead}>
      <span className={styles.eyebrow}>Government Process Services</span>
      <h2>政务办事事项</h2>
      <p className={styles.sectionLead}>先看重点事项，再进入具体办理入口。</p>
    </div>
    <div className={styles.processServiceLayout}>
      <Link href={`/${props.locale}/service-hall`} className={styles.featureMatterCard}>
        <span className={styles.newsTag}>重点事项</span>
        <strong>{props.bootstrap.homepage.service[0]?.title ?? '企业出海备案事项'}</strong>
        <p>
          {props.bootstrap.homepage.service[0]?.summary ?? '集中呈现出海备案、申报和流程说明。'}
        </p>
      </Link>
      <div className={styles.matterGrid}>
        {props.bootstrap.homepage.service.slice(1, 5).map((item) => (
          <Link key={item.id} href={item.href} className={styles.matterCard}>
            <strong>{item.title}</strong>
            <span>{item.summary ?? '进入事项详情'}</span>
          </Link>
        ))}
      </div>
    </div>
  </div>
</section>

<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.consultingBand}>
      <div className={styles.consultingHero}>
        <span className={styles.eyebrow}>Frequently Used Services</span>
        <h2>出海咨询服务</h2>
        <p className={styles.sectionLead}>把服务入口做成真正的咨询与协同中枢。</p>
        <Link href={`/${props.locale}/apply`} className={styles.primaryAction}>
          提交服务需求
        </Link>
      </div>
      <div className={styles.consultingNav}>
        {[
          { href: `/${props.locale}/professional-services`, title: '专业服务机构' },
          { href: `/${props.locale}/service-alliance`, title: '服务联盟成员' },
          { href: `/${props.locale}/government-enterprise`, title: '政企对接资源' },
          { href: `/${props.locale}/service-hall`, title: '事项办理入口' },
        ].map((item) => (
          <Link key={item.href} href={item.href}>{item.title}</Link>
        ))}
      </div>
    </div>
  </div>
</section>

<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.topicInfoMatrix}>
      <TopicColumn title="政策资讯" items={props.bootstrap.homepage.policy.slice(0, 4)} />
      <TopicColumn title="风险预警" items={props.bootstrap.homepage.risk.slice(0, 4)} />
      <TopicColumn title="数据资讯" items={props.bootstrap.homepage.data.slice(0, 4)} />
      <TopicColumn
        title="活动培训"
        items={props.bootstrap.homepage.recommended.slice(0, 4)}
      />
    </div>
  </div>
</section>

<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.caseOpportunityLayout}>
      <CaseShowcaseCard
        title="企业案例"
        href={`/${props.locale}/case`}
        items={props.bootstrap.homepage.recommended.slice(0, 2)}
      />
      <CaseShowcaseCard
        title="园区协作"
        href={`/${props.locale}/park-collaboration`}
        items={props.bootstrap.homepage.recommended.slice(2, 4)}
      />
      <CaseShowcaseCard
        title="商机项目"
        href={`/${props.locale}/project-opportunities`}
        items={props.bootstrap.homepage.recommended.slice(4, 6)}
      />
    </div>
  </div>
</section>

<section className={styles.sectionBand}>
  <div className={styles.sectionInner}>
    <div className={styles.enterpriseServiceGrid}>
      {[
        { href: `/${props.locale}/apply`, title: '在线申报', lead: '统一受理服务需求' },
        { href: '/enterprise', title: '企业中心', lead: '进入企业工作台' },
        { href: `/${props.locale}/service-hall`, title: '办理查询', lead: '查看事项流程' },
        {
          href: `/${props.locale}/professional-services`,
          title: '服务协同',
          lead: '连接机构与联盟资源',
        },
      ].map((item) => (
        <Link key={item.href} href={item.href} className={styles.quickEntryCard}>
          <strong>{item.title}</strong>
          <span>{item.lead}</span>
        </Link>
      ))}
    </div>
  </div>
</section>
```

- [ ] **Step 4: Add the new section CSS and remove conflicting old homepage section rules**

```css
.processServiceLayout,
.consultingBand,
.caseOpportunityLayout {
  display: grid;
  gap: 18px;
}

.processServiceLayout {
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
}

.matterGrid,
.enterpriseServiceGrid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.topicInfoMatrix {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.consultingBand {
  grid-template-columns: minmax(0, 1.15fr) 320px;
  background: linear-gradient(135deg, #0f3b86 0%, #1557a6 100%);
}
```

- [ ] **Step 5: Re-run the homepage test and the portal component tests**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/portal.test.tsx src/components/domain-pages.test.tsx
```

Expected: PASS. If unrelated assertions fail because headings or supporting copy changed, update only the assertions that are now intentionally obsolete.

- [ ] **Step 6: Commit the mid-page portal sections**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/portal.module.css apps/portal/src/components/portal.test.tsx
git commit -m "feat: rebuild homepage portal sections"
```

## Task 4: Finish responsive polish, footer alignment, and full verification

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.test.tsx`

- [ ] **Step 1: Add assertions that the enterprise-service block and footer survive the final layout**

```tsx
expect(screen.getByText('在线申报')).toBeInTheDocument();
expect(screen.getByText('企业中心')).toBeInTheDocument();
expect(screen.getByText('平台运营中心')).toBeInTheDocument();
```

- [ ] **Step 2: Run the homepage test one more time before responsive changes**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/portal.test.tsx
```

Expected: PASS.

- [ ] **Step 3: Finalize responsive CSS and footer structure**

```css
@media (max-width: 1080px) {
  .heroEntryGrid,
  .quickEntryGrid,
  .matterGrid,
  .enterpriseServiceGrid,
  .topicInfoMatrix,
  .caseOpportunityLayout,
  .processServiceLayout,
  .consultingBand {
    grid-template-columns: 1fr;
  }

  .referenceHero {
    min-height: 360px;
    padding: 32px 24px;
  }
}

@media (max-width: 760px) {
  .referenceHero {
    border-radius: 0 0 14px 14px;
    padding: 28px 18px;
  }

  .heroSearch {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Run the full portal verification suite**

Run:

```bash
npm run lint --workspace @sanya/portal
npm run typecheck --workspace @sanya/portal
npm run test --workspace @sanya/portal
npm run build --workspace @sanya/portal
```

Expected:

- `lint`: PASS
- `typecheck`: PASS
- `test`: PASS
- `build`: PASS

- [ ] **Step 5: Run browser QA for homepage desktop and mobile**

Run:

```bash
NODE_PATH=/Users/danielz/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules /Users/danielz/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node <<'NODE'
const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const outDir = '/Users/danielz/Desktop/辣鸡/.codex-artifacts/homepage-reference-redesign';
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 2200 } });
  await desktop.goto('http://localhost:3000/zh-CN', { waitUntil: 'networkidle' });
  await desktop.getByRole('heading', { level: 2, name: '快捷入口' }).waitFor();
  await desktop.screenshot({ path: path.join(outDir, 'homepage-desktop.png'), fullPage: true });

  const mobile = await browser.newPage({ ...devices['iPhone 13'] });
  await mobile.goto('http://localhost:3000/zh-CN', { waitUntil: 'networkidle' });
  await mobile.getByRole('heading', { level: 2, name: '快捷入口' }).waitFor();
  await mobile.screenshot({ path: path.join(outDir, 'homepage-mobile.png'), fullPage: true });

  await browser.close();
})();
NODE
```

Expected: two screenshots saved successfully with no clipped hero search, no wrapped core-entry labels, and no overlapping section headings.

- [ ] **Step 6: Commit the final homepage redesign**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/portal.module.css apps/portal/src/components/portal.test.tsx apps/portal/src/test-utils/bootstrap.ts
git commit -m "feat: redesign homepage using approved portal references"
```
