import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ModuleListPage from './page';
import { makeBootstrap, makeContentSummary } from '../../../test-utils/bootstrap';

const { getPublicBootstrap, getPublicContentList } = vi.hoisted(() => ({
  getPublicBootstrap: vi.fn(),
  getPublicContentList: vi.fn(),
}));

vi.mock('../../../lib/public-api', async () => {
  const actual = await vi.importActual('../../../lib/public-api');
  return {
    ...actual,
    getPublicBootstrap,
    getPublicContentList,
  };
});

describe('ModuleListPage', () => {
  beforeEach(() => {
    getPublicBootstrap.mockReset();
    getPublicContentList.mockReset();
  });

  it('shows fallback messaging for localized list pages', async () => {
    getPublicBootstrap.mockResolvedValue(
      makeBootstrap({
        resolvedLocale: 'en-US',
      }),
    );
    getPublicContentList.mockResolvedValue({
      items: [makeContentSummary({ title: 'Fallback Content', href: '/en-US/policy/fallback-content' })],
      fallbackUsed: true,
    });

    render(
      await ModuleListPage({
        params: Promise.resolve({ locale: 'fr-FR', module: 'policy' }),
        searchParams: Promise.resolve({ query: 'policy' }),
      }),
    );

    expect(screen.getByText(/已自动回退到默认语言结果/)).toBeInTheDocument();
    expect(screen.getByText('Fallback Content')).toBeInTheDocument();
  });
});
