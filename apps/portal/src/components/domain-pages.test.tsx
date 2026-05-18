import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DomainOverviewPage, TypedDetailPage } from './domain-pages';
import { makeContentSummary, makeDetailResponse } from '../test-utils/bootstrap';

describe('TypedDetailPage', () => {
  it('renders structured metadata and resolved locale information', () => {
    render(
      <TypedDetailPage
        detail={makeDetailResponse({
          resolvedLocale: 'en-US',
        })}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: '测试详情' })).toBeInTheDocument();
    expect(screen.getByText('企业案例')).toBeInTheDocument();
    expect(screen.getByText('业务类型')).toBeInTheDocument();
    expect(screen.getByText('贸易')).toBeInTheDocument();
    expect(screen.getByText('语言：en-US')).toBeInTheDocument();
    expect(screen.getByText('SEO 信息')).toBeInTheDocument();
    expect(screen.getByText('相关推荐')).toBeInTheDocument();
  });
});

describe('DomainOverviewPage', () => {
  it('renders standard domain sections and filter actions', () => {
    render(
      <DomainOverviewPage
        title="风险预警"
        lead="测试 lead"
        locale="zh-CN"
        filters={[]}
        sections={[
          {
            title: '风险预警',
            items: [makeContentSummary({ title: '测试预警', contentType: 'risk-alert-news' })],
            emptyText: 'empty',
          },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: '风险预警' })).toBeInTheDocument();
    expect(screen.getByText('测试 lead')).toBeInTheDocument();
    expect(screen.getByLabelText('风险预警运营数据')).toBeInTheDocument();
    expect(screen.getByText('累计内容')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '全站检索' })).toHaveAttribute('href', '/zh-CN/search');
    expect(screen.getByRole('link', { name: '提交需求' })).toHaveAttribute('href', '/zh-CN/apply');
    expect(screen.getByRole('button', { name: '筛选' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '风险预警' })).toBeInTheDocument();
    expect(screen.getByText('测试预警')).toBeInTheDocument();
  });
});
