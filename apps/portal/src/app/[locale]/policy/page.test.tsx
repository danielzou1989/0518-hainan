import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import PolicyPage from './page';
import { makeBootstrap, makeContentSummary } from '../../../test-utils/bootstrap';

const { loadDomainList } = vi.hoisted(() => ({
  loadDomainList: vi.fn(),
}));

vi.mock('../../../lib/domain-loaders', () => ({
  loadDomainList,
}));

describe('PolicyPage', () => {
  beforeEach(() => {
    loadDomainList.mockReset();
  });

  it('renders policy library and interpretation sections', async () => {
    const bootstrap = makeBootstrap();
    loadDomainList
      .mockResolvedValueOnce({
        bootstrap,
        list: {
          items: [
            makeContentSummary({
              title: '跨境贸易支持政策',
              metadata: { releaseLevel: '国家级' },
            }),
          ],
        },
      })
      .mockResolvedValueOnce({
        bootstrap,
        list: {
          items: [
            makeContentSummary({
              title: '政策解读：支持政策',
              contentType: 'policy-interpretation',
            }),
          ],
        },
      });

    render(
      await PolicyPage({
        params: Promise.resolve({ locale: 'zh-CN' }),
        searchParams: Promise.resolve({ releaseLevel: '国家级' }),
      }),
    );

    expect(screen.getByRole('heading', { level: 1, name: '政策中枢' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '政策库' })).toBeInTheDocument();
    expect(screen.getAllByText('跨境贸易支持政策').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 2, name: '政策解读' })).toBeInTheDocument();
    expect(screen.getAllByText('政策解读：支持政策').length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: '筛选' })).toBeInTheDocument();
  });
});
