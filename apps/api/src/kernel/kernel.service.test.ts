import assert from 'node:assert/strict';
import { describe, it, vi } from 'vitest';

import { KernelService } from './kernel.service';
import type { ContentItemEntity } from './entities/content-item.entity';

function createKernelService() {
  const localeRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), createQueryBuilder: vi.fn() };
  const taxonomyRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), create: vi.fn(), delete: vi.fn() };
  const tagRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), create: vi.fn(), delete: vi.fn() };
  const recommendationSlotRepository = { find: vi.fn().mockResolvedValue([]), findOne: vi.fn(), save: vi.fn(), create: vi.fn(), delete: vi.fn() };
  const mediaAssetRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), create: vi.fn(), delete: vi.fn() };
  const contentItemRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), create: vi.fn((input) => input), delete: vi.fn(), createQueryBuilder: vi.fn() };
  const workflowTransitionRepository = { find: vi.fn(), save: vi.fn(), create: vi.fn((input) => input) };
  const siteSettingRepository = { find: vi.fn(), findOne: vi.fn(), save: vi.fn(), create: vi.fn((input) => input) };
  const intakeSubmissionRepository = { save: vi.fn(), create: vi.fn((input) => input) };
  const storageService = { deleteObject: vi.fn() };

  return {
    service: new KernelService(
      localeRepository as never,
      taxonomyRepository as never,
      tagRepository as never,
      recommendationSlotRepository as never,
      mediaAssetRepository as never,
      contentItemRepository as never,
      workflowTransitionRepository as never,
      siteSettingRepository as never,
      intakeSubmissionRepository as never,
      storageService as never,
    ),
    contentItemRepository,
    workflowTransitionRepository,
    siteSettingRepository,
    intakeSubmissionRepository,
  };
}

describe('KernelService', () => {
  it('transitions workflow state and records history', async () => {
    const { service, contentItemRepository, workflowTransitionRepository } = createKernelService();
    const contentItem = {
      id: 'content-1',
      contentType: 'policy-library',
      title: '政策测试',
      slug: 'policy-test',
      summary: 'summary',
      body: 'body',
      localeCode: 'zh-CN',
      publicationState: 'approved',
      seoTitle: null,
      seoDescription: null,
      canonicalPath: null,
      taxonomyIds: [],
      tagIds: [],
      attachmentIds: [],
      recommendationSlotIds: [],
      metadata: {},
      createdById: null,
      updatedById: null,
      submittedAt: null,
      approvedAt: null,
      rejectedAt: null,
      publishedAt: null,
      lastWorkflowComment: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    } satisfies ContentItemEntity;

    contentItemRepository.findOne.mockResolvedValue(contentItem);
    contentItemRepository.save.mockImplementation(async (input: ContentItemEntity) => input);
    workflowTransitionRepository.save.mockResolvedValue(undefined);

    const result = await service.transitionContentItem(
      {
        id: 'admin-1',
        displayName: 'Admin',
        email: 'admin@example.com',
        userType: 'admin',
        role: 'admin_super',
        permissions: [],
        sessionId: 'session-1',
        sessionToken: 'token-1',
      },
      'content-1',
      'publish',
      'go live',
    );

    assert.equal(result.publicationState, 'published');
    assert.equal(contentItem.publicationState, 'published');
    assert.equal(contentItem.lastWorkflowComment, 'go live');
    assert.ok(contentItem.publishedAt);
    assert.equal(workflowTransitionRepository.save.mock.calls.length, 1);
  });

  it('returns ranked search results filtered by moduleGroup', async () => {
    const { service } = createKernelService();
    vi.spyOn(service as never, 'resolveLocaleContext').mockResolvedValue({
      currentLocale: { code: 'zh-CN' },
      defaultLocale: { code: 'zh-CN' },
      fallbackUsed: false,
      locales: [],
    });
    vi.spyOn(service as never, 'getPublishedContentForLocale').mockResolvedValue([
      {
        id: '1',
        contentType: 'policy-library',
        title: '政策兑现指南',
        slug: 'policy-guide',
        summary: '政策支持',
        body: '政策正文',
        localeCode: 'zh-CN',
        publicationState: 'published',
        seoTitle: null,
        seoDescription: null,
        canonicalPath: null,
        taxonomyIds: [],
        tagIds: [],
        attachmentIds: [],
        recommendationSlotIds: [],
        metadata: {},
        createdById: null,
        updatedById: null,
        submittedAt: null,
        approvedAt: null,
        rejectedAt: null,
        publishedAt: new Date('2026-05-01'),
        lastWorkflowComment: null,
        createdAt: new Date('2026-05-01'),
        updatedAt: new Date('2026-05-01'),
      },
      {
        id: '2',
        contentType: 'training-course',
        title: '出海课程',
        slug: 'training-course',
        summary: '培训说明',
        body: '课程内容',
        localeCode: 'zh-CN',
        publicationState: 'published',
        seoTitle: null,
        seoDescription: null,
        canonicalPath: null,
        taxonomyIds: [],
        tagIds: [],
        attachmentIds: [],
        recommendationSlotIds: [],
        metadata: {},
        createdById: null,
        updatedById: null,
        submittedAt: null,
        approvedAt: null,
        rejectedAt: null,
        publishedAt: new Date('2026-04-01'),
        lastWorkflowComment: null,
        createdAt: new Date('2026-04-01'),
        updatedAt: new Date('2026-04-01'),
      },
    ]);

    const result = await service.searchPublicContent({
      localeCode: 'zh-CN',
      query: '政策',
      moduleGroup: 'policy',
    });

    assert.equal(result.results.length, 1);
    const [firstResult] = result.results;
    assert.ok(firstResult);
    assert.equal(firstResult.title, '政策兑现指南');
    assert.equal(firstResult.moduleGroup, 'policy');
  });

  it('exposes intake form settings and quick entries in bootstrap', async () => {
    const { service, siteSettingRepository } = createKernelService();
    vi.spyOn(service as never, 'resolveLocaleContext').mockResolvedValue({
      currentLocale: {
        id: 'locale-1',
        code: 'zh-CN',
        name: 'Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      },
      defaultLocale: {
        id: 'locale-1',
        code: 'zh-CN',
        name: 'Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      },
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
      ],
    });
    vi.spyOn(service as never, 'getPublishedContentForLocale').mockResolvedValue([]);
    siteSettingRepository.find.mockResolvedValue([
      {
        id: 'setting-1',
        key: 'site.intakeForms',
        title: '公开表单配置',
        description: null,
        payload: {
          forms: [{ key: 'service-request', title: '服务需求申请' }],
        },
        updatedById: null,
        updatedAt: new Date(),
      },
    ]);

    const result = await service.getPublicBootstrap('zh-CN');

    const forms = result.site.intakeForms.forms as Array<{ key: string }>;
    assert.equal(forms[0]?.key, 'service-request');
    assert.ok(result.homepage.quickEntry.length > 0);
    assert.deepEqual(
      result.navigation.map((item) => item.title),
      [
        '政策中枢',
        '办事大厅',
        '园对园合作',
        '商机项目',
        '专业服务',
        '活动培训',
        '风险预警',
        '数据资讯',
        '企业中心',
        '咨询入口',
        '政企对接',
        '企业案例',
      ],
    );
    assert.equal(
      result.navigation.find((item) => item.key === 'enterprise-center')?.href,
      '/enterprise',
    );
    assert.ok(Array.isArray(result.homepage.infoPublishing));
    assert.ok(Array.isArray(result.homepage.frequentServices));
    assert.ok(Array.isArray(result.homepage.parkCooperation));
    assert.ok(Array.isArray(result.homepage.governmentEnterprise));
    assert.equal(
      result.site.homepageSlots.governmentEnterprise,
      'homepage.government-enterprise',
    );
  });
});
