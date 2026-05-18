import { describe, expect, it } from 'vitest';

import { CONTENT_MODELS } from '../kernel/content-models';
import {
  assertSeedContentIntegrity,
  buildGeneratedOperatedContent,
  type SeedContent,
} from './seed-staging';

const relationshipStubs: SeedContent[] = [
  'cross-border-support-policy',
  'rcep-origin-rules-hainan-export',
  'hainan-zero-tariff-equipment-import-2025',
  'cross-border-settlement-facilitation-pilot',
].map((slug) => makeStub('policy-library', slug));

relationshipStubs.push(
  makeStub('enterprise-case', 'sanya-agri-export-case'),
  makeStub('enterprise-case', 'hainan-cold-chain-vietnam-case'),
  makeStub('enterprise-case', 'sanya-healthcare-singapore-case'),
  makeStub('hainan-local-case', 'sanya-agri-export-case'),
  makeStub('hainan-local-case', 'hainan-cold-chain-vietnam-case'),
  makeStub('hainan-local-case', 'sanya-healthcare-singapore-case'),
  makeStub('park-profile', 'yazhou-bay-park'),
  makeStub('park-profile', 'sanya-cbd-cross-border-service-park'),
);

describe('seed-staging generated operated content', () => {
  it('covers every content model with multi-year operated data', () => {
    const generated = buildGeneratedOperatedContent();
    const years = new Set(
      generated.map((entry) => new Date(entry.publishedAt ?? '').getUTCFullYear()),
    );

    expect(generated).toHaveLength(CONTENT_MODELS.length * 24);
    expect(years).toEqual(new Set([2022, 2023, 2024, 2025, 2026]));
    for (const model of CONTENT_MODELS) {
      expect(generated.filter((entry) => entry.contentType === model.contentType)).toHaveLength(
        24,
      );
    }
  });

  it('keeps generated slugs unique and relationship metadata resolvable', () => {
    expect(() =>
      assertSeedContentIntegrity([...relationshipStubs, ...buildGeneratedOperatedContent()]),
    ).not.toThrow();
  });
});

function makeStub(contentType: string, slug: string): SeedContent {
  return {
    contentType,
    localeCode: 'zh-CN',
    slug,
    title: slug,
    summary: slug,
    body: slug,
    taxonomySlugs: [],
    tagSlugs: [],
    metadata: {},
  };
}
