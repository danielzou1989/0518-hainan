import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DetailPage, HomePage, ListPage } from './portal';
import { makeBootstrap, makeContentSummary, makeDetailResponse } from '../test-utils/bootstrap';

describe('HomePage', () => {
  it('renders the cloned reference homepage structure with real routes', () => {
    const expectedSectionHeadings = [
      '快捷入口',
      '信息发布区',
      '高频办事服务区',
      '园对园合作展示区',
      '商机项目推荐区',
      '专业服务机构区',
      '活动培训专区',
      '风险预警与国别服务',
      '政企对接专区',
      '数据资讯简览',
      '企业出海成功案例展示',
    ];
    const bootstrap = makeBootstrap({
      site: {
        identity: {
          siteName: '三亚出海服务平台',
          siteSubtitle: '首页结构测试副标题',
        },
        seo: {},
        footer: {},
        homepageSlots: {},
        intakeForms: { forms: [] },
      },
      homepage: {
        hero: [
          makeContentSummary({
            id: 'hero-1',
            title: '首页焦点卡片',
            contentType: 'news-article',
            href: '/zh-CN/data/home-hero',
          }),
        ],
        quickEntry: [
          makeContentSummary({
            id: 'quick-entry-1',
            title: '企业开办快捷入口',
            contentType: 'service-hall-matter',
            href: '/zh-CN/service-hall/quick-entry',
          }),
        ],
        policy: [
          makeContentSummary({
            id: 'policy-1',
            title: '惠企政策事项',
            contentType: 'policy-library',
            href: '/zh-CN/policy/policy-1',
          }),
        ],
        service: [
          makeContentSummary({
            id: 'service-1',
            title: '政务服务事项',
            contentType: 'service-hall-matter',
            href: '/zh-CN/service-hall/service-1',
          }),
        ],
        recommended: [
          makeContentSummary({
            id: 'service-card-1',
            title: '出海咨询机构',
            contentType: 'professional-service-organization',
            href: '/zh-CN/professional-services/service-card-1',
          }),
        ],
        risk: [
          makeContentSummary({
            id: 'topic-1',
            title: '风险专题资讯',
            contentType: 'risk-alert-news',
            href: '/zh-CN/risk/topic-1',
          }),
        ],
        data: [
          makeContentSummary({
            id: 'enterprise-service-1',
            title: '企业综合服务专区',
            contentType: 'data-insight',
            href: '/zh-CN/data/enterprise-service-1',
          }),
        ],
        infoPublishing: [],
        frequentServices: [],
        parkCooperation: [],
        opportunities: [],
        professionalServices: [],
        trainingEvents: [],
        riskCountry: [],
        dataReports: [],
        governmentEnterprise: [],
        enterpriseCases: [],
      },
    });

    render(<HomePage bootstrap={bootstrap} locale={bootstrap.resolvedLocale} />);

    expect(
      screen.getByRole('heading', { level: 1, name: '海南自贸港企业出海综合服务平台' }),
    ).toBeInTheDocument();
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent?.trim())
        .filter((text): text is string => Boolean(text)),
    ).toEqual(expectedSectionHeadings);
    expect(screen.getByRole('link', { name: /我要办事/ })).toHaveAttribute(
      'href',
      '/zh-CN/service-hall',
    );
    expect(screen.getByRole('link', { name: /ODI备案/ })).toHaveAttribute(
      'href',
      '/zh-CN/service-hall',
    );
    expect(screen.getByRole('searchbox', { name: '首页关键词搜索' })).toHaveAttribute('name', 'query');
    expect(screen.getByRole('link', { name: /点击进入园区地图/ })).toHaveAttribute(
      'href',
      '/zh-CN/park-collaboration',
    );
    expect(screen.getByText('45+ 重点园区')).toBeInTheDocument();
    expect(screen.getAllByText('金融服务').length).toBeGreaterThan(0);
  });
});

describe('Generic list and detail pages', () => {
  it('renders generic list pages with standard module layout', () => {
    const bootstrap = makeBootstrap();
    render(
      <ListPage
        bootstrap={bootstrap}
        locale={bootstrap.resolvedLocale}
        moduleKey="policy-library"
        items={[
          makeContentSummary({ id: 'one', title: '焦点政策', href: '/zh-CN/policy/one' }),
          makeContentSummary({ id: 'two', title: '配套政策', href: '/zh-CN/policy/two' }),
        ]}
        fallbackUsed={false}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: '政策库' })).toBeInTheDocument();
    expect(screen.getByText('按统一路由和 SEO 规则渲染公开列表页。')).toBeInTheDocument();
    expect(screen.getByLabelText('栏目运营数据')).toBeInTheDocument();
    expect(screen.getByText('内容模型')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '提交需求' })).toHaveAttribute('href', '/zh-CN/apply');
    expect(screen.getAllByText('焦点政策').length).toBeGreaterThan(0);
    expect(screen.getAllByText('配套政策').length).toBeGreaterThan(0);
  });

  it('renders generic detail pages with seo and related content', () => {
    const bootstrap = makeBootstrap();
    render(
      <DetailPage
        bootstrap={bootstrap}
        locale={bootstrap.resolvedLocale}
        detail={makeDetailResponse({
          item: {
            ...makeDetailResponse().item,
            contentType: 'policy-library',
            metadata: {
              releaseLevel: '国家级',
              targetAudience: '贸易企业',
            },
          },
        })}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: '测试详情' })).toBeInTheDocument();
    expect(screen.getByText('SEO 信息')).toBeInTheDocument();
    expect(screen.getByText('相关推荐')).toBeInTheDocument();
    expect(screen.getByText('下一步动作')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '提交企业需求' })).toHaveAttribute('href', '/zh-CN/apply');
    expect(screen.getByText(/语言：zh-CN/)).toBeInTheDocument();
  });
});
