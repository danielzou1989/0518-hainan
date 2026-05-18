# Portal Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the public portal into a topic-driven information portal with a stronger homepage, clearer channel hierarchy, and more portal-like search, detail, and functional pages.

**Architecture:** Keep the existing route model and API contracts, but replace the visual shell and page composition with a portal-template system. Concentrate the redesign in the shared portal components and CSS so all public routes inherit the new portal behavior without route churn.

**Tech Stack:** Next.js App Router, React Server Components, CSS modules, Vitest, existing public API layer

---

## File structure

- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
  - Own the top utility bar, editorial navigation, homepage bands, and shared public page shell.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/domain-pages.tsx`
  - Own channel, topic, list, and detail page composition primitives.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
  - Own the full visual system for public portal templates.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/search/page.tsx`
  - Recompose search into a portal retrieval page.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/apply/page.tsx`
  - Recompose intake into a public service page.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/login/page.tsx`
  - Re-skin enterprise login to match the public portal.
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/enterprise/page.tsx`
  - Re-skin enterprise center to sit between portal and workspace.
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/domain-pages.test.tsx`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/policy/page.test.tsx`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/[module]/page.test.tsx`

## Task 1: Rebuild the shared portal shell

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/policy/page.test.tsx`

- [ ] **Step 1: Update the policy page test to anchor on the new shell semantics**

```tsx
expect(
  screen.getByRole('navigation', { name: '主频道导航' }),
).toBeInTheDocument();
expect(
  screen.getByRole('searchbox', { name: '全站检索关键词' }),
).toBeInTheDocument();
```

- [ ] **Step 2: Run the focused test and confirm it fails**

Run:

```bash
npm run test --workspace @sanya/portal -- src/app/[locale]/policy/page.test.tsx
```

Expected: FAIL because the current shell has no named navigation or named portal search field.

- [ ] **Step 3: Rewrite `PortalShell` to add the portal chrome**

```tsx
<header className={styles.topUtilityBar}>
  <div className={styles.utilityInner}>
    <span>三亚出海服务平台</span>
    <div className={styles.utilityLinks}>
      <Link href={`/${props.locale}/search`}>全站检索</Link>
      <Link href={`/${props.locale}/apply`}>在线申报</Link>
      <Link href="/enterprise">企业中心</Link>
    </div>
  </div>
</header>

<div className={styles.siteHeader}>
  <div className={styles.siteHeaderInner}>
    <div className={styles.siteIdentity}>...</div>
    <form action={`/${props.locale}/search`} className={styles.portalSearch}>
      <label htmlFor="portal-search-keyword" className={styles.visuallyHidden}>
        全站检索关键词
      </label>
      <input id="portal-search-keyword" name="query" />
      <button type="submit">搜索</button>
    </form>
  </div>
</div>

<nav aria-label="主频道导航" className={styles.channelNav}>
  {props.bootstrap.navigation.map((item) => (
    <Link key={item.key} href={item.href}>
      {item.title}
    </Link>
  ))}
</nav>
```

- [ ] **Step 4: Replace shell CSS with a portal layout**

```css
.topUtilityBar {
  background: #0f2d63;
  color: rgba(255, 255, 255, 0.88);
}

.siteHeader {
  background: linear-gradient(180deg, #ffffff 0%, #f5f9ff 100%);
  border-bottom: 1px solid #d9e3f2;
}

.channelNav {
  border-bottom: 2px solid #d8e5f6;
  background: #ffffff;
}

.channelNav a {
  font-weight: 600;
  color: #123a73;
}
```

- [ ] **Step 5: Re-run the focused test**

Run:

```bash
npm run test --workspace @sanya/portal -- src/app/[locale]/policy/page.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/portal.module.css apps/portal/src/app/[locale]/policy/page.test.tsx
git commit -m "feat: redesign shared portal shell"
```

## Task 2: Redesign the homepage into a topic-driven portal

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/[module]/page.test.tsx`

- [ ] **Step 1: Add a homepage assertion for the three core entrances**

```tsx
expect(screen.getByRole('heading', { level: 2, name: '三大核心入口' })).toBeInTheDocument();
expect(screen.getByText('政策中枢')).toBeInTheDocument();
expect(screen.getByText('办事大厅')).toBeInTheDocument();
expect(screen.getByText('专业服务')).toBeInTheDocument();
```

- [ ] **Step 2: Run the portal test set and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal
```

Expected: FAIL because the homepage still uses the old hero + section stack.

- [ ] **Step 3: Replace `HomePage` with a seven-band homepage composition**

```tsx
<section className={styles.coreEntryBand}>
  <div className={styles.bandHeader}>
    <span className={styles.bandKicker}>Portal Entry</span>
    <h2>三大核心入口</h2>
  </div>
  <div className={styles.coreEntryGrid}>
    <CoreEntryCard title="政策中枢" href={`/${props.locale}/policy`} ... />
    <CoreEntryCard title="办事大厅" href={`/${props.locale}/service-hall`} ... />
    <CoreEntryCard title="专业服务" href={`/${props.locale}/professional-services`} ... />
  </div>
</section>

<section className={styles.topicMatrixBand}>
  <TopicHubCard title="政策专题" items={props.bootstrap.homepage.policy.slice(0, 4)} />
  <TopicHubCard title="风险预警专题" items={props.bootstrap.homepage.risk.slice(0, 4)} />
  <TopicHubCard title="企业案例专题" items={props.bootstrap.homepage.caseLibrary.slice(0, 4)} />
</section>
```

- [ ] **Step 4: Add homepage-specific portal styling**

```css
.coreEntryGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.topicMatrixBand {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.topicHubCard {
  border-top: 4px solid #1a57a8;
  background: #fff;
}
```

- [ ] **Step 5: Re-run the portal tests**

Run:

```bash
npm run test --workspace @sanya/portal
```

Expected: PASS or only failures unrelated to homepage markup; fix them inside this task before moving on.

- [ ] **Step 6: Commit**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/portal.module.css apps/portal/src/app/[locale]/[module]/page.test.tsx
git commit -m "feat: redesign homepage as topic portal"
```

## Task 3: Rework channel, list, and detail templates

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/domain-pages.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`
- Test: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/domain-pages.test.tsx`

- [ ] **Step 1: Extend the detail-page test to assert the new structured side panel**

```tsx
expect(screen.getByRole('complementary')).toBeInTheDocument();
expect(screen.getByText('主题归属')).toBeInTheDocument();
expect(screen.getByText('相关推荐')).toBeInTheDocument();
```

- [ ] **Step 2: Run the detail-page test and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/domain-pages.test.tsx
```

Expected: FAIL because the old detail template lacks portal side-rail semantics.

- [ ] **Step 3: Redesign `DomainOverviewPage` into a channel page**

```tsx
<section className={styles.channelHero}>
  <div>
    <span className={styles.bandKicker}>专题频道</span>
    <h1>{props.title}</h1>
    <p>{props.lead}</p>
  </div>
  <div className={styles.channelQuickLinks}>
    {props.sections.slice(0, 3).map((section) => (
      <a key={section.title} href={`#${section.title}`}>{section.title}</a>
    ))}
  </div>
</section>
```

- [ ] **Step 4: Redesign `TypedDetailPage` into content-detail and service-detail structures**

```tsx
<section className={styles.detailLayout}>
  <article className={styles.articleColumn}>...</article>
  <aside className={styles.sideRail} aria-label="详情辅助信息">
    <section className={styles.infoModule}>
      <strong>主题归属</strong>
      <span>{moduleTitle}</span>
    </section>
    <section className={styles.infoModule}>
      <strong>相关推荐</strong>
      ...
    </section>
  </aside>
</section>
```

- [ ] **Step 5: Add CSS for channel hero, side rail, and article detail hierarchy**

```css
.channelHero {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.6fr);
  gap: 24px;
  padding: 28px 32px;
  background: linear-gradient(135deg, #f7fbff 0%, #edf4ff 100%);
}

.detailLayout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 24px;
}
```

- [ ] **Step 6: Re-run the detail-page test**

Run:

```bash
npm run test --workspace @sanya/portal -- src/components/domain-pages.test.tsx
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/portal/src/components/domain-pages.tsx apps/portal/src/components/portal.module.css apps/portal/src/components/domain-pages.test.tsx
git commit -m "feat: redesign channel and detail templates"
```

## Task 4: Redesign search and apply as portal service pages

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/search/page.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/[locale]/apply/page.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`

- [ ] **Step 1: Add focused search-page assertions**

```tsx
expect(screen.getByRole('heading', { level: 1, name: '站内搜索' })).toBeInTheDocument();
expect(screen.getByText('专题推荐')).toBeInTheDocument();
expect(screen.getByText('检索结果')).toBeInTheDocument();
```

- [ ] **Step 2: Run the search-page tests or add one and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal
```

Expected: FAIL because the page is still a plain filter form + cards grid.

- [ ] **Step 3: Recompose search as a retrieval portal**

```tsx
<section className={styles.searchHero}>
  <div>
    <span className={styles.bandKicker}>Unified Retrieval</span>
    <h1>站内搜索</h1>
    <p>按政策、服务、风险、案例和专题统一检索。</p>
  </div>
  <div className={styles.searchTips}>
    <strong>专题推荐</strong>
    <Link href={`/${bootstrap.resolvedLocale}/policy`}>政策专题</Link>
    <Link href={`/${bootstrap.resolvedLocale}/risk`}>风险专题</Link>
  </div>
</section>
```

- [ ] **Step 4: Recompose apply as a public service-intake page**

```tsx
<section className={styles.serviceHero}>
  <div>
    <span className={styles.bandKicker}>Public Service Intake</span>
    <h1>提交需求</h1>
    <p>统一承接服务申请、联盟入驻和案例征集。</p>
  </div>
  <aside className={styles.processNotice}>
    <strong>办理说明</strong>
    <p>提交后进入平台受理流转，由运营人员跟进处理。</p>
  </aside>
</section>
```

- [ ] **Step 5: Add portal service-page styles**

```css
.searchHero,
.serviceHero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 20px;
}
```

- [ ] **Step 6: Run the portal test suite**

Run:

```bash
npm run test --workspace @sanya/portal
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/portal/src/app/[locale]/search/page.tsx apps/portal/src/app/[locale]/apply/page.tsx apps/portal/src/components/portal.module.css
git commit -m "feat: redesign portal search and apply pages"
```

## Task 5: Redesign enterprise login and enterprise center

**Files:**
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/login/page.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/login/page.module.css`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/enterprise/page.tsx`
- Modify: `/Users/danielz/Desktop/辣鸡/apps/portal/src/app/enterprise/page.module.css`

- [ ] **Step 1: Add assertions for official portal framing**

```tsx
expect(screen.getByText('企业服务入口')).toBeInTheDocument();
expect(screen.getByText('企业工作台')).toBeInTheDocument();
```

- [ ] **Step 2: Run the relevant tests or add them and confirm failure**

Run:

```bash
npm run test --workspace @sanya/portal
```

Expected: FAIL because these pages still look like isolated utility cards.

- [ ] **Step 3: Redesign login as an official access page**

```tsx
<section className={styles.hero}>
  <div className={styles.heroCopy}>
    <span className={styles.kicker}>企业服务入口</span>
    <h1>{title}</h1>
    <p>用于进入企业中心、提交服务申请、跟踪处理进度。</p>
  </div>
  <div className={styles.loginPanel}>...</div>
</section>
```

- [ ] **Step 4: Redesign enterprise center as a light service workspace**

```tsx
<section className={styles.workspaceHero}>
  <div>
    <span className={styles.kicker}>Enterprise Workspace</span>
    <h1>企业工作台</h1>
    <p>查看收藏、提交记录和企业档案。</p>
  </div>
</section>
```

- [ ] **Step 5: Add matching CSS**

```css
.hero,
.workspaceHero {
  width: min(1180px, calc(100vw - 32px));
  margin: 0 auto;
}

.loginPanel,
.workspaceSection {
  border: 1px solid #dbe4f0;
  background: #fff;
}
```

- [ ] **Step 6: Re-run all portal tests and smoke the app**

Run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Expected: all PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/portal/src/app/login/page.tsx apps/portal/src/app/login/page.module.css apps/portal/src/app/enterprise/page.tsx apps/portal/src/app/enterprise/page.module.css
git commit -m "feat: redesign enterprise access pages"
```

## Task 6: Visual QA in browser

**Files:**
- Modify as needed based on QA findings:
  - `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.tsx`
  - `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/domain-pages.tsx`
  - `/Users/danielz/Desktop/辣鸡/apps/portal/src/components/portal.module.css`

- [ ] **Step 1: Start the local portal**

Run:

```bash
npm run dev --workspace @sanya/portal
```

Expected: local app available on `http://localhost:3000` or fallback port.

- [ ] **Step 2: Inspect the redesigned homepage and key channel pages in the browser**

Check:

```text
/
/zh-CN/policy
/zh-CN/search?query=政策
/login
/enterprise
```

Expected: the pages read as one portal family, not mixed independent layouts.

- [ ] **Step 3: Fix any spacing, text wrap, hierarchy, or mobile issues**

```css
@media (max-width: 960px) {
  .coreEntryGrid,
  .topicMatrixBand,
  .detailLayout,
  .searchHero,
  .serviceHero {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Re-run validation**

Run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add apps/portal/src/components/portal.tsx apps/portal/src/components/domain-pages.tsx apps/portal/src/components/portal.module.css apps/portal/src/app/[locale]/search/page.tsx apps/portal/src/app/[locale]/apply/page.tsx apps/portal/src/app/login/page.tsx apps/portal/src/app/enterprise/page.tsx
git commit -m "feat: complete portal redesign qa pass"
```
