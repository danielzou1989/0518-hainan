import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

import './App.css';
import {
  clearAdminSessionToken,
  createContentItem,
  createLocale,
  createRecommendationSlot,
  createTag,
  createTaxonomy,
  deleteLocale,
  deleteMediaAsset,
  deleteRecommendationSlot,
  deleteTag,
  deleteTaxonomy,
  getAdminOverview,
  getContentItem,
  getContentWorkflowHistory,
  getCurrentUser,
  getKernelBootstrap,
  listIntakeSubmissions,
  listContentItems,
  loginAdmin,
  persistAdminSessionToken,
  subscribeAdminSession,
  transitionContentItem,
  updateContentItem,
  updateIntakeSubmission,
  updateLocale,
  updateRecommendationSlot,
  updateTag,
  updateTaxonomy,
  upsertSiteSetting,
  uploadMediaAsset,
  type AdminOverview,
  type ContentItem,
  type ContentModelDefinition,
  type KernelBootstrap,
  type LocaleRecord,
  type IntakeSubmissionRecord,
  type RecommendationSlotRecord,
  type SiteSettingRecord,
  type TagRecord,
  type TaxonomyRecord,
  type WorkflowHistoryRecord,
  getAdminSessionTokenServerSnapshot,
  getAdminSessionTokenSnapshot,
} from './lib/api';
import type { SessionUser } from './types/auth';

type AdminSection =
  | 'dashboard'
  | 'locales'
  | 'taxonomies'
  | 'tags'
  | 'slots'
  | 'content'
  | 'submissions'
  | 'settings';

type ContentFilters = {
  contentType: string;
  localeCode: string;
  publicationState: string;
  query: string;
};

type SubmissionFilters = {
  status: string;
  submissionType: string;
  query: string;
};

type ContentDraft = {
  id?: string;
  contentType: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  localeCode: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  taxonomyIds: string[];
  tagIds: string[];
  attachmentIds: string[];
  recommendationSlotIds: string[];
  metadataText: string;
  publicationState: ContentItem['publicationState'];
};

const navSections: Array<{
  key: AdminSection;
  title: string;
  description: string;
}> = [
  {
    key: 'dashboard',
    title: '运营总览',
    description: '账号与内容运营基础指标',
  },
  {
    key: 'locales',
    title: '语言配置',
    description: '维护门户支持的语言与默认语种',
  },
  {
    key: 'taxonomies',
    title: '分类体系',
    description: '维护栏目分类和层级结构',
  },
  {
    key: 'tags',
    title: '标签体系',
    description: '维护标签集合与内容标注',
  },
  {
    key: 'slots',
    title: '推荐位',
    description: '维护首页和频道页推荐槽位',
  },
  {
    key: 'content',
    title: '通用内容',
    description: '统一内容 CRUD、工作流、附件与 SEO',
  },
  {
    key: 'submissions',
    title: '表单线索',
    description: '处理公开表单、案例征集和服务需求',
  },
  {
    key: 'settings',
    title: '站点配置',
    description: '站点标识、SEO、页脚与首页槽位映射',
  },
];

const contentModelGroupLabels: Record<ContentModelDefinition['moduleGroup'], string> = {
  policy: '政策域',
  service: '服务域',
  cooperation: '合作域',
  opportunity: '商机域',
  training: '培训域',
  risk: '风险域',
  data: '数据域',
  case: '案例域',
};

const emptyDraft: ContentDraft = {
  contentType: 'policy-library',
  title: '',
  slug: '',
  summary: '',
  body: '',
  localeCode: 'zh-CN',
  seoTitle: '',
  seoDescription: '',
  canonicalPath: '',
  taxonomyIds: [],
  tagIds: [],
  attachmentIds: [],
  recommendationSlotIds: [],
  metadataText: '{\n  "hero": false\n}',
  publicationState: 'draft',
};

function App() {
  const [email, setEmail] = useState('admin@sanya-platform.local');
  const [password, setPassword] = useState('ChangeMe123!');
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(null);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [kernelData, setKernelData] = useState<KernelBootstrap | null>(null);
  const [selectedSection, setSelectedSection] = useState<AdminSection>('dashboard');
  const [contentFilters, setContentFilters] = useState<ContentFilters>({
    contentType: '',
    localeCode: '',
    publicationState: '',
    query: '',
  });
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [selectedContentId, setSelectedContentId] = useState<string | null>(null);
  const [contentDraft, setContentDraft] = useState<ContentDraft>(emptyDraft);
  const [workflowHistory, setWorkflowHistory] = useState<WorkflowHistoryRecord[]>([]);
  const [workflowComment, setWorkflowComment] = useState('');
  const [submissionFilters, setSubmissionFilters] = useState<SubmissionFilters>({
    status: '',
    submissionType: '',
    query: '',
  });
  const [submissions, setSubmissions] = useState<IntakeSubmissionRecord[]>([]);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);
  const [submissionAdminNote, setSubmissionAdminNote] = useState('');
  const [localeForm, setLocaleForm] = useState({
    id: '',
    code: 'zh-CN',
    name: 'Simplified Chinese',
    nativeName: '简体中文',
    isDefault: true,
    isActive: true,
    sortOrder: 0,
  });
  const [taxonomyForm, setTaxonomyForm] = useState({
    id: '',
    name: '',
    slug: '',
    description: '',
    localeCode: 'zh-CN',
    parentId: '',
    sortOrder: 0,
    isActive: true,
  });
  const [tagForm, setTagForm] = useState({
    id: '',
    name: '',
    slug: '',
    description: '',
    localeCode: 'zh-CN',
    isActive: true,
  });
  const [slotForm, setSlotForm] = useState({
    id: '',
    name: '',
    key: '',
    description: '',
    placement: 'homepage',
    maxItems: 8,
    isActive: true,
  });
  const [settingsDrafts, setSettingsDrafts] = useState<Record<string, string>>({});
  const [uploadAltText, setUploadAltText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const sessionToken = useSyncExternalStore(
    subscribeAdminSession,
    getAdminSessionTokenSnapshot,
    getAdminSessionTokenServerSnapshot,
  );

  const refreshKernelData = useCallback(async (token: string) => {
    const bootstrap = await getKernelBootstrap(token);
    setKernelData(bootstrap);
    setSettingsDrafts(
      Object.fromEntries(
        bootstrap.siteSettings.map((setting) => [
          setting.key,
          JSON.stringify(setting.payload, null, 2),
        ]),
      ),
    );
  }, []);

  const refreshContentItems = useCallback(
    async (token: string) => {
      try {
        const items = await listContentItems(token, contentFilters);
        setContentItems(items);
        if (selectedContentId && !items.some((item) => item.id === selectedContentId)) {
          setSelectedContentId(null);
          setContentDraft(emptyDraft);
          setWorkflowHistory([]);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : 'Failed to load content items.',
        );
      }
    },
    [contentFilters, selectedContentId],
  );

  const refreshSubmissions = useCallback(
    async (token: string) => {
      try {
        const items = await listIntakeSubmissions(token, submissionFilters);
        setSubmissions(items);
        if (selectedSubmissionId && !items.some((item) => item.id === selectedSubmissionId)) {
          setSelectedSubmissionId(null);
          setSubmissionAdminNote('');
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : 'Failed to load intake submissions.',
        );
      }
    },
    [selectedSubmissionId, submissionFilters],
  );

  const loadSession = useCallback(
    async (token: string) => {
      setLoading(true);
      setError(null);

      try {
        const [user, metrics, bootstrap] = await Promise.all([
          getCurrentUser(token),
          getAdminOverview(token),
          getKernelBootstrap(token),
        ]);

        setCurrentUser(user);
        setOverview(metrics);
        setKernelData(bootstrap);
        setSettingsDrafts(
          Object.fromEntries(
            bootstrap.siteSettings.map((setting) => [
              setting.key,
              JSON.stringify(setting.payload, null, 2),
            ]),
          ),
        );
      } catch (loadError) {
        clearAdminSessionToken();
        setCurrentUser(null);
        setOverview(null);
        setKernelData(null);
        setError(
          loadError instanceof Error ? loadError.message : 'Failed to load admin session.',
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!sessionToken) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void loadSession(sessionToken);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [loadSession, sessionToken]);

  useEffect(() => {
    if (!sessionToken) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void refreshContentItems(sessionToken);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [refreshContentItems, sessionToken]);

  useEffect(() => {
    if (!sessionToken || !selectedContentId) {
      return;
    }

    void (async () => {
      try {
        const [item, history] = await Promise.all([
          getContentItem(sessionToken, selectedContentId),
          getContentWorkflowHistory(sessionToken, selectedContentId),
        ]);
        setContentDraft(toDraft(item));
        setWorkflowHistory(history);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Failed to load content item.');
      }
    })();
  }, [sessionToken, selectedContentId]);

  useEffect(() => {
    if (!sessionToken) {
      return;
    }

    let cancelled = false;

    void (async () => {
      try {
        const items = await listIntakeSubmissions(sessionToken, submissionFilters);
        if (cancelled) {
          return;
        }
        setSubmissions(items);
        if (selectedSubmissionId && !items.some((item) => item.id === selectedSubmissionId)) {
          setSelectedSubmissionId(null);
          setSubmissionAdminNote('');
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Failed to load intake submissions.',
          );
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [selectedSubmissionId, sessionToken, submissionFilters]);

  const visibleSections = useMemo(() => {
    const permissions = currentUser?.permissions ?? [];
    if (permissions.includes('admin.content.manage')) {
      return navSections;
    }

    return navSections.filter((section) => section.key === 'dashboard');
  }, [currentUser]);

  const selectedContentModel = useMemo(
    () =>
      kernelData?.contentModels.find((model) => model.contentType === contentDraft.contentType) ??
      null,
    [contentDraft.contentType, kernelData],
  );

  const groupedContentModels = useMemo(
    () =>
      Object.entries(contentModelGroupLabels)
        .map(([key, label]) => ({
          key: key as ContentModelDefinition['moduleGroup'],
          label,
          models:
            kernelData?.contentModels.filter((model) => model.moduleGroup === key) ?? [],
        }))
        .filter((group) => group.models.length > 0),
    [kernelData],
  );

  const selectedSubmission = useMemo(
    () => submissions.find((item) => item.id === selectedSubmissionId) ?? null,
    [selectedSubmissionId, submissions],
  );

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await loginAdmin(email, password);
      persistAdminSessionToken(result.token);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Login failed.');
      setLoading(false);
    }
  }

  function handleLogout() {
    clearAdminSessionToken();
    setCurrentUser(null);
    setOverview(null);
    setKernelData(null);
    setContentItems([]);
    setSubmissions([]);
    setSelectedContentId(null);
    setSelectedSubmissionId(null);
    setContentDraft(emptyDraft);
    setWorkflowHistory([]);
    setSubmissionAdminNote('');
    setError(null);
  }

  async function handleLocaleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      if (localeForm.id) {
        await updateLocale(sessionToken, localeForm.id, localeForm);
      } else {
        await createLocale(sessionToken, localeForm);
      }

      await refreshKernelData(sessionToken);
      setLocaleForm({
        id: '',
        code: 'zh-CN',
        name: 'Simplified Chinese',
        nativeName: '简体中文',
        isDefault: true,
        isActive: true,
        sortOrder: 0,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save locale.');
    } finally {
      setSaving(false);
    }
  }

  async function handleTaxonomySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      if (taxonomyForm.id) {
        await updateTaxonomy(sessionToken, taxonomyForm.id, {
          ...taxonomyForm,
          parentId: taxonomyForm.parentId || null,
        });
      } else {
        await createTaxonomy(sessionToken, {
          ...taxonomyForm,
          parentId: taxonomyForm.parentId || null,
        });
      }

      await refreshKernelData(sessionToken);
      setTaxonomyForm({
        id: '',
        name: '',
        slug: '',
        description: '',
        localeCode: 'zh-CN',
        parentId: '',
        sortOrder: 0,
        isActive: true,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save taxonomy.');
    } finally {
      setSaving(false);
    }
  }

  async function handleTagSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      if (tagForm.id) {
        await updateTag(sessionToken, tagForm.id, tagForm);
      } else {
        await createTag(sessionToken, tagForm);
      }

      await refreshKernelData(sessionToken);
      setTagForm({
        id: '',
        name: '',
        slug: '',
        description: '',
        localeCode: 'zh-CN',
        isActive: true,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save tag.');
    } finally {
      setSaving(false);
    }
  }

  async function handleSlotSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      if (slotForm.id) {
        await updateRecommendationSlot(sessionToken, slotForm.id, slotForm);
      } else {
        await createRecommendationSlot(sessionToken, slotForm);
      }

      await refreshKernelData(sessionToken);
      setSlotForm({
        id: '',
        name: '',
        key: '',
        description: '',
        placement: 'homepage',
        maxItems: 8,
        isActive: true,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save slot.');
    } finally {
      setSaving(false);
    }
  }

  async function handleContentSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = fromDraft(contentDraft);
      const saved = contentDraft.id
        ? await updateContentItem(sessionToken, contentDraft.id, payload)
        : await createContentItem(sessionToken, payload);

      setSelectedContentId(saved.id);
      setContentDraft(toDraft(saved));
      await refreshContentItems(sessionToken);
      await refreshKernelData(sessionToken);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save content item.');
    } finally {
      setSaving(false);
    }
  }

  async function handleWorkflowAction(action: WorkflowHistoryRecord['action']) {
    if (!sessionToken || !selectedContentId) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const updated = await transitionContentItem(sessionToken, selectedContentId, {
        action,
        comment: workflowComment,
      });
      setContentDraft(toDraft(updated));
      setWorkflowComment('');
      await refreshContentItems(sessionToken);
      setWorkflowHistory(await getContentWorkflowHistory(sessionToken, selectedContentId));
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Failed to transition content workflow.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSettingSave(setting: SiteSettingRecord) {
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = JSON.parse(settingsDrafts[setting.key] ?? '{}') as Record<
        string,
        unknown
      >;
      await upsertSiteSetting(sessionToken, {
        key: setting.key,
        title: setting.title,
        description: setting.description,
        payload,
      });
      await refreshKernelData(sessionToken);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Failed to save site setting.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmissionUpdate(status?: IntakeSubmissionRecord['status']) {
    if (!sessionToken || !selectedSubmissionId) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const updated = await updateIntakeSubmission(sessionToken, selectedSubmissionId, {
        status,
        adminNote: submissionAdminNote,
      });
      setSubmissionAdminNote(updated.adminNote ?? '');
      await refreshSubmissions(sessionToken);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Failed to update intake submission.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleMediaUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sessionToken) {
      return;
    }

    const form = event.currentTarget;
    const fileInput = form.elements.namedItem('file') as HTMLInputElement | null;
    const file = fileInput?.files?.[0];

    if (!file) {
      setError('请选择一个文件上传。');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await uploadMediaAsset(sessionToken, file, uploadAltText);
      form.reset();
      setUploadAltText('');
      await refreshKernelData(sessionToken);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to upload asset.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(
    kind: 'locale' | 'taxonomy' | 'tag' | 'slot' | 'media',
    id: string,
  ) {
    if (!sessionToken) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      if (kind === 'locale') {
        await deleteLocale(sessionToken, id);
      }
      if (kind === 'taxonomy') {
        await deleteTaxonomy(sessionToken, id);
      }
      if (kind === 'tag') {
        await deleteTag(sessionToken, id);
      }
      if (kind === 'slot') {
        await deleteRecommendationSlot(sessionToken, id);
      }
      if (kind === 'media') {
        await deleteMediaAsset(sessionToken, id);
      }

      await refreshKernelData(sessionToken);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Delete failed.');
    } finally {
      setSaving(false);
    }
  }

  if (!sessionToken || !currentUser || !overview || !kernelData) {
    return (
      <div className="authWrap">
        <section className="authCard">
          <div>
            <p className="eyebrow">Sanya Outbound Admin</p>
            <h1>后台登录</h1>
            <p className="hintText">
              当前阶段已经接通登录、权限、内容内核和站点配置。
            </p>
          </div>
          <form className="authForm" onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="email">邮箱</label>
              <input
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="password">密码</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </div>
            {error ? <p className="errorText">{error}</p> : null}
            <button className="primaryButton" type="submit" disabled={loading}>
              {loading ? '登录中...' : '进入后台'}
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="appShell">
      <aside className="sideNav">
        <div className="brandBlock">
          <p className="eyebrow">Sanya Outbound Admin</p>
          <h2>运营中台</h2>
          <p className="hintText">当前阶段聚焦共享内容内核与发布流。</p>
        </div>
        <ul className="navList">
          {visibleSections.map((section) => (
            <li key={section.key}>
              <button
                type="button"
                className={`navButton ${selectedSection === section.key ? 'isActive' : ''}`}
                onClick={() => setSelectedSection(section.key)}
              >
                <strong>{section.title}</strong>
                <span>{section.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="contentPane">
        <section className="topBar">
          <div>
            <p className="eyebrow">权限会话已加载</p>
            <h1>管理员工作台</h1>
            <p className="hintText">按 OpenSpec 任务清单持续推进统一内容底座与业务模块。</p>
          </div>
          <div className="userMeta">
            <strong>{currentUser.displayName}</strong>
            <p>{currentUser.email}</p>
            <p>{currentUser.role}</p>
            <button className="secondaryButton" type="button" onClick={handleLogout}>
              退出
            </button>
          </div>
        </section>

        {error ? <p className="bannerError">{error}</p> : null}

        {selectedSection === 'dashboard' ? (
          <>
            <section className="metricsGrid">
              <article className="metricCard">
                <span>管理员账号</span>
                <strong>{overview.admins}</strong>
              </article>
              <article className="metricCard">
                <span>企业账号</span>
                <strong>{overview.enterprises}</strong>
              </article>
              <article className="metricCard">
                <span>收藏记录</span>
                <strong>{overview.bookmarks}</strong>
              </article>
              <article className="metricCard">
                <span>提交请求</span>
                <strong>{overview.submissions}</strong>
              </article>
            </section>

            <section className="summaryGrid">
              <article className="panel">
                <h2>共享内核资源</h2>
                <div className="statList">
                  <span>语言 {kernelData.locales.length}</span>
                  <span>分类 {kernelData.taxonomies.length}</span>
                  <span>标签 {kernelData.tags.length}</span>
                  <span>推荐位 {kernelData.recommendationSlots.length}</span>
                  <span>媒体资产 {kernelData.mediaAssets.length}</span>
                  <span>站点配置 {kernelData.siteSettings.length}</span>
                  {groupedContentModels.map((group) => (
                    <span key={group.key}>
                      {group.label}
                      模型 {group.models.length}
                    </span>
                  ))}
                </div>
              </article>
              <article className="panel">
                <h2>当前权限</h2>
                <div className="permissionList">
                  {currentUser.permissions.map((permission) => (
                    <span key={permission} className="permissionChip">
                      {permission}
                    </span>
                  ))}
                </div>
              </article>
            </section>
          </>
        ) : null}

        {selectedSection === 'locales' ? (
          <section className="workspaceGrid">
            <article className="panel">
              <h2>语言列表</h2>
              <div className="recordList">
                {kernelData.locales.map((locale) => (
                  <button
                    key={locale.id}
                    type="button"
                    className="recordCard"
                    onClick={() => setLocaleForm(toLocaleForm(locale))}
                  >
                    <strong>{locale.name}</strong>
                    <span>
                      {locale.code} · {locale.nativeName}
                    </span>
                    <span>
                      {locale.isDefault ? '默认语言' : '非默认'} ·{' '}
                      {locale.isActive ? '启用' : '停用'}
                    </span>
                    <span className="recordActions">
                      <span>排序 {locale.sortOrder}</span>
                      <span
                        className="dangerLink"
                        onClick={(event) => {
                          event.stopPropagation();
                          void handleDelete('locale', locale.id);
                        }}
                      >
                        删除
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </article>
            <article className="panel">
              <h2>{localeForm.id ? '编辑语言' : '新增语言'}</h2>
              <form className="stackForm" onSubmit={handleLocaleSubmit}>
                <label className="field">
                  <span>语言代码</span>
                  <input
                    value={localeForm.code}
                    onChange={(event) =>
                      setLocaleForm((current) => ({ ...current, code: event.target.value }))
                    }
                  />
                </label>
                <label className="field">
                  <span>显示名称</span>
                  <input
                    value={localeForm.name}
                    onChange={(event) =>
                      setLocaleForm((current) => ({ ...current, name: event.target.value }))
                    }
                  />
                </label>
                <label className="field">
                  <span>本地名称</span>
                  <input
                    value={localeForm.nativeName}
                    onChange={(event) =>
                      setLocaleForm((current) => ({
                        ...current,
                        nativeName: event.target.value,
                      }))
                    }
                  />
                </label>
                <label className="field">
                  <span>排序</span>
                  <input
                    type="number"
                    value={localeForm.sortOrder}
                    onChange={(event) =>
                      setLocaleForm((current) => ({
                        ...current,
                        sortOrder: Number(event.target.value),
                      }))
                    }
                  />
                </label>
                <label className="checkboxField">
                  <input
                    type="checkbox"
                    checked={localeForm.isDefault}
                    onChange={(event) =>
                      setLocaleForm((current) => ({
                        ...current,
                        isDefault: event.target.checked,
                      }))
                    }
                  />
                  <span>默认语言</span>
                </label>
                <label className="checkboxField">
                  <input
                    type="checkbox"
                    checked={localeForm.isActive}
                    onChange={(event) =>
                      setLocaleForm((current) => ({
                        ...current,
                        isActive: event.target.checked,
                      }))
                    }
                  />
                  <span>启用</span>
                </label>
                <div className="buttonRow">
                  <button className="primaryButton" type="submit" disabled={saving}>
                    {saving ? '保存中...' : localeForm.id ? '更新语言' : '创建语言'}
                  </button>
                  <button
                    className="secondaryButton"
                    type="button"
                    onClick={() =>
                      setLocaleForm({
                        id: '',
                        code: 'zh-CN',
                        name: 'Simplified Chinese',
                        nativeName: '简体中文',
                        isDefault: true,
                        isActive: true,
                        sortOrder: 0,
                      })
                    }
                  >
                    重置
                  </button>
                </div>
              </form>
            </article>
          </section>
        ) : null}

        {selectedSection === 'taxonomies' ? (
          <ResourceSection
            title="分类体系"
            items={kernelData.taxonomies}
            onSelect={(item) => setTaxonomyForm(toTaxonomyForm(item))}
            renderMeta={(item) => `${item.slug} · ${item.localeCode}`}
            renderAction={(item) => (
              <span
                className="dangerLink"
                onClick={(event) => {
                  event.stopPropagation();
                  void handleDelete('taxonomy', item.id);
                }}
              >
                删除
              </span>
            )}
          >
            <form className="stackForm" onSubmit={handleTaxonomySubmit}>
              <h2>{taxonomyForm.id ? '编辑分类' : '新增分类'}</h2>
              <LabeledInput
                label="分类名称"
                value={taxonomyForm.name}
                onChange={(value) => setTaxonomyForm((current) => ({ ...current, name: value }))}
              />
              <LabeledInput
                label="Slug"
                value={taxonomyForm.slug}
                onChange={(value) => setTaxonomyForm((current) => ({ ...current, slug: value }))}
              />
              <LabeledInput
                label="语言代码"
                value={taxonomyForm.localeCode}
                onChange={(value) =>
                  setTaxonomyForm((current) => ({ ...current, localeCode: value }))
                }
              />
              <LabeledInput
                label="父级分类 ID"
                value={taxonomyForm.parentId}
                onChange={(value) =>
                  setTaxonomyForm((current) => ({ ...current, parentId: value }))
                }
              />
              <LabeledInput
                label="描述"
                value={taxonomyForm.description}
                onChange={(value) =>
                  setTaxonomyForm((current) => ({ ...current, description: value }))
                }
                multiline
              />
              <LabeledInput
                label="排序"
                value={String(taxonomyForm.sortOrder)}
                onChange={(value) =>
                  setTaxonomyForm((current) => ({
                    ...current,
                    sortOrder: Number(value || 0),
                  }))
                }
              />
              <label className="checkboxField">
                <input
                  type="checkbox"
                  checked={taxonomyForm.isActive}
                  onChange={(event) =>
                    setTaxonomyForm((current) => ({
                      ...current,
                      isActive: event.target.checked,
                    }))
                  }
                />
                <span>启用分类</span>
              </label>
              <div className="buttonRow">
                <button className="primaryButton" type="submit" disabled={saving}>
                  {saving ? '保存中...' : taxonomyForm.id ? '更新分类' : '创建分类'}
                </button>
                <button
                  className="secondaryButton"
                  type="button"
                  onClick={() =>
                    setTaxonomyForm({
                      id: '',
                      name: '',
                      slug: '',
                      description: '',
                      localeCode: 'zh-CN',
                      parentId: '',
                      sortOrder: 0,
                      isActive: true,
                    })
                  }
                >
                  重置
                </button>
              </div>
            </form>
          </ResourceSection>
        ) : null}

        {selectedSection === 'tags' ? (
          <ResourceSection
            title="标签体系"
            items={kernelData.tags}
            onSelect={(item) => setTagForm(toTagForm(item))}
            renderMeta={(item) => `${item.slug} · ${item.localeCode}`}
            renderAction={(item) => (
              <span
                className="dangerLink"
                onClick={(event) => {
                  event.stopPropagation();
                  void handleDelete('tag', item.id);
                }}
              >
                删除
              </span>
            )}
          >
            <form className="stackForm" onSubmit={handleTagSubmit}>
              <h2>{tagForm.id ? '编辑标签' : '新增标签'}</h2>
              <LabeledInput
                label="标签名称"
                value={tagForm.name}
                onChange={(value) => setTagForm((current) => ({ ...current, name: value }))}
              />
              <LabeledInput
                label="Slug"
                value={tagForm.slug}
                onChange={(value) => setTagForm((current) => ({ ...current, slug: value }))}
              />
              <LabeledInput
                label="语言代码"
                value={tagForm.localeCode}
                onChange={(value) =>
                  setTagForm((current) => ({ ...current, localeCode: value }))
                }
              />
              <LabeledInput
                label="描述"
                value={tagForm.description}
                onChange={(value) =>
                  setTagForm((current) => ({ ...current, description: value }))
                }
                multiline
              />
              <label className="checkboxField">
                <input
                  type="checkbox"
                  checked={tagForm.isActive}
                  onChange={(event) =>
                    setTagForm((current) => ({
                      ...current,
                      isActive: event.target.checked,
                    }))
                  }
                />
                <span>启用标签</span>
              </label>
              <div className="buttonRow">
                <button className="primaryButton" type="submit" disabled={saving}>
                  {saving ? '保存中...' : tagForm.id ? '更新标签' : '创建标签'}
                </button>
                <button
                  className="secondaryButton"
                  type="button"
                  onClick={() =>
                    setTagForm({
                      id: '',
                      name: '',
                      slug: '',
                      description: '',
                      localeCode: 'zh-CN',
                      isActive: true,
                    })
                  }
                >
                  重置
                </button>
              </div>
            </form>
          </ResourceSection>
        ) : null}

        {selectedSection === 'slots' ? (
          <ResourceSection
            title="推荐位"
            items={kernelData.recommendationSlots}
            onSelect={(item) => setSlotForm(toSlotForm(item))}
            renderMeta={(item) => `${item.key} · ${item.placement} · 最多 ${item.maxItems} 项`}
            renderAction={(item) => (
              <span
                className="dangerLink"
                onClick={(event) => {
                  event.stopPropagation();
                  void handleDelete('slot', item.id);
                }}
              >
                删除
              </span>
            )}
          >
            <form className="stackForm" onSubmit={handleSlotSubmit}>
              <h2>{slotForm.id ? '编辑推荐位' : '新增推荐位'}</h2>
              <LabeledInput
                label="推荐位名称"
                value={slotForm.name}
                onChange={(value) => setSlotForm((current) => ({ ...current, name: value }))}
              />
              <LabeledInput
                label="Key"
                value={slotForm.key}
                onChange={(value) => setSlotForm((current) => ({ ...current, key: value }))}
              />
              <LabeledInput
                label="布局位置"
                value={slotForm.placement}
                onChange={(value) =>
                  setSlotForm((current) => ({ ...current, placement: value }))
                }
              />
              <LabeledInput
                label="描述"
                value={slotForm.description}
                onChange={(value) =>
                  setSlotForm((current) => ({ ...current, description: value }))
                }
                multiline
              />
              <LabeledInput
                label="最大数量"
                value={String(slotForm.maxItems)}
                onChange={(value) =>
                  setSlotForm((current) => ({
                    ...current,
                    maxItems: Number(value || 0),
                  }))
                }
              />
              <label className="checkboxField">
                <input
                  type="checkbox"
                  checked={slotForm.isActive}
                  onChange={(event) =>
                    setSlotForm((current) => ({
                      ...current,
                      isActive: event.target.checked,
                    }))
                  }
                />
                <span>启用推荐位</span>
              </label>
              <div className="buttonRow">
                <button className="primaryButton" type="submit" disabled={saving}>
                  {saving ? '保存中...' : slotForm.id ? '更新推荐位' : '创建推荐位'}
                </button>
                <button
                  className="secondaryButton"
                  type="button"
                  onClick={() =>
                    setSlotForm({
                      id: '',
                      name: '',
                      key: '',
                      description: '',
                      placement: 'homepage',
                      maxItems: 8,
                      isActive: true,
                    })
                  }
                >
                  重置
                </button>
              </div>
            </form>
          </ResourceSection>
        ) : null}

        {selectedSection === 'content' ? (
          <section className="contentWorkspace">
            <article className="panel">
              <div className="panelHeader">
                <div>
                  <h2>内容列表</h2>
                  <p className="hintText">支持按模块、语言、状态和关键词筛选。</p>
                </div>
                <button
                  className="secondaryButton"
                  type="button"
                  onClick={() => {
                    setSelectedContentId(null);
                    setContentDraft(emptyDraft);
                    setWorkflowHistory([]);
                  }}
                >
                  新建内容
                </button>
              </div>
              <div className="filterGrid">
                <input
                  placeholder="关键词"
                  value={contentFilters.query}
                  onChange={(event) =>
                    setContentFilters((current) => ({
                      ...current,
                      query: event.target.value,
                    }))
                  }
                />
                <select
                  value={contentFilters.contentType}
                  onChange={(event) =>
                    setContentFilters((current) => ({
                      ...current,
                      contentType: event.target.value,
                    }))
                  }
                >
                  <option value="">全部内容模型</option>
                  {kernelData.contentModels.map((model) => (
                    <option key={model.key} value={model.contentType}>
                      {model.title}
                    </option>
                  ))}
                </select>
                <select
                  value={contentFilters.localeCode}
                  onChange={(event) =>
                    setContentFilters((current) => ({
                      ...current,
                      localeCode: event.target.value,
                    }))
                  }
                >
                  <option value="">全部语言</option>
                  {kernelData.locales.map((locale) => (
                    <option key={locale.id} value={locale.code}>
                      {locale.name}
                    </option>
                  ))}
                </select>
                <select
                  value={contentFilters.publicationState}
                  onChange={(event) =>
                    setContentFilters((current) => ({
                      ...current,
                      publicationState: event.target.value,
                    }))
                  }
                >
                  <option value="">全部状态</option>
                  <option value="draft">draft</option>
                  <option value="in_review">in_review</option>
                  <option value="approved">approved</option>
                  <option value="rejected">rejected</option>
                  <option value="published">published</option>
                </select>
              </div>
              <div className="recordList">
                {contentItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`recordCard ${selectedContentId === item.id ? 'isSelected' : ''}`}
                    onClick={() => setSelectedContentId(item.id)}
                  >
                    <strong>{item.title}</strong>
                    <span>
                      {getContentModelTitle(kernelData.contentModels, item.contentType)} ·{' '}
                      {item.localeCode}
                    </span>
                    <span>{item.publicationState}</span>
                    <span className="smallMuted">{item.slug}</span>
                  </button>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panelHeader">
                <div>
                  <h2>{contentDraft.id ? '编辑内容' : '新建内容'}</h2>
                  <p className="hintText">
                    统一支持 SEO、推荐位、附件、多语言和工作流。
                  </p>
                </div>
                <span className="statusBadge">{contentDraft.publicationState}</span>
              </div>

              <form className="stackForm" onSubmit={handleContentSave}>
                <section className="selectionGroup">
                  <h3>内容模型</h3>
                  <div className="modelGroup">
                    {groupedContentModels.map((group) => (
                      <div key={group.key} className="modelColumn">
                        <span className="smallMuted">{group.label}</span>
                        <div className="modelList">
                          {group.models.map((model) => (
                            <button
                              key={model.key}
                              type="button"
                              className={`modelCard ${
                                contentDraft.contentType === model.contentType ? 'isSelected' : ''
                              }`}
                              onClick={() =>
                                setContentDraft((current) => {
                                  const next = {
                                    ...current,
                                    contentType: model.contentType,
                                  };
                                  return syncDraftMetadataForModel(next, model);
                                })
                              }
                            >
                              <strong>{model.title}</strong>
                              <span>{model.description}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="doubleGrid">
                  <label className="field">
                    <span>模块类型</span>
                    <select
                      value={contentDraft.contentType}
                      onChange={(event) => {
                        const model = kernelData.contentModels.find(
                          (item) => item.contentType === event.target.value,
                        );
                        setContentDraft((current) =>
                          syncDraftMetadataForModel(
                            { ...current, contentType: event.target.value },
                            model ?? null,
                          ),
                        );
                      }}
                    >
                      {kernelData.contentModels.map((model) => (
                        <option key={model.key} value={model.contentType}>
                          {model.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <LabeledInput
                    label="语言代码"
                    value={contentDraft.localeCode}
                    onChange={(value) =>
                      setContentDraft((current) => ({ ...current, localeCode: value }))
                    }
                  />
                </div>
                <LabeledInput
                  label="标题"
                  value={contentDraft.title}
                  onChange={(value) =>
                    setContentDraft((current) => ({ ...current, title: value }))
                  }
                />
                <LabeledInput
                  label="Slug"
                  value={contentDraft.slug}
                  onChange={(value) =>
                    setContentDraft((current) => ({ ...current, slug: value }))
                  }
                />
                <LabeledInput
                  label="摘要"
                  value={contentDraft.summary}
                  onChange={(value) =>
                    setContentDraft((current) => ({ ...current, summary: value }))
                  }
                  multiline
                />
                <LabeledInput
                  label="正文"
                  value={contentDraft.body}
                  onChange={(value) =>
                    setContentDraft((current) => ({ ...current, body: value }))
                  }
                  multiline
                  rows={10}
                />
                <div className="doubleGrid">
                  <LabeledInput
                    label="SEO Title"
                    value={contentDraft.seoTitle}
                    onChange={(value) =>
                      setContentDraft((current) => ({ ...current, seoTitle: value }))
                    }
                  />
                  <LabeledInput
                    label="Canonical Path"
                    value={contentDraft.canonicalPath}
                    onChange={(value) =>
                      setContentDraft((current) => ({
                        ...current,
                        canonicalPath: value,
                      }))
                    }
                  />
                </div>
                <LabeledInput
                  label="SEO Description"
                  value={contentDraft.seoDescription}
                  onChange={(value) =>
                    setContentDraft((current) => ({
                      ...current,
                      seoDescription: value,
                    }))
                  }
                  multiline
                />

                <SelectionGroup
                  title="分类"
                  items={kernelData.taxonomies}
                  selectedIds={contentDraft.taxonomyIds}
                  getLabel={(item) => item.name}
                  onToggle={(id) =>
                    toggleArrayValue(id, setContentDraft, 'taxonomyIds')
                  }
                />
                <SelectionGroup
                  title="标签"
                  items={kernelData.tags}
                  selectedIds={contentDraft.tagIds}
                  getLabel={(item) => item.name}
                  onToggle={(id) => toggleArrayValue(id, setContentDraft, 'tagIds')}
                />
                <SelectionGroup
                  title="推荐位"
                  items={kernelData.recommendationSlots}
                  selectedIds={contentDraft.recommendationSlotIds}
                  getLabel={(item) => `${item.name} (${item.key})`}
                  onToggle={(id) =>
                    toggleArrayValue(id, setContentDraft, 'recommendationSlotIds')
                  }
                />
                <SelectionGroup
                  title="附件"
                  items={kernelData.mediaAssets}
                  selectedIds={contentDraft.attachmentIds}
                  getLabel={(item) => `${item.originalName} · ${item.contentType}`}
                  onToggle={(id) =>
                    toggleArrayValue(id, setContentDraft, 'attachmentIds')
                  }
                />

                {selectedContentModel ? (
                  <section className="selectionGroup">
                    <h3>结构化字段</h3>
                    <div className="metadataGrid">
                      {selectedContentModel.metadataFields.map((field) => (
                        <MetadataFieldInput
                          key={field.key}
                          field={field}
                          value={getMetadataFieldValue(contentDraft.metadataText, field.key)}
                          onChange={(value) =>
                            setContentDraft((current) => ({
                              ...current,
                              metadataText: setMetadataFieldValue(
                                current.metadataText,
                                field,
                                value,
                              ),
                            }))
                          }
                        />
                      ))}
                    </div>
                  </section>
                ) : null}

                <LabeledInput
                  label="扩展 JSON"
                  value={contentDraft.metadataText}
                  onChange={(value) =>
                    setContentDraft((current) => ({ ...current, metadataText: value }))
                  }
                  multiline
                  rows={8}
                />

                <div className="buttonRow">
                  <button className="primaryButton" type="submit" disabled={saving}>
                    {saving ? '保存中...' : contentDraft.id ? '更新内容' : '创建内容'}
                  </button>
                  <button
                    className="secondaryButton"
                    type="button"
                    onClick={() => {
                      setSelectedContentId(null);
                      setContentDraft(emptyDraft);
                      setWorkflowHistory([]);
                    }}
                  >
                    清空
                  </button>
                </div>
              </form>

              <div className="workflowPanel">
                <h3>发布工作流</h3>
                <textarea
                  className="workflowComment"
                  placeholder="填写审核意见、发布备注或驳回原因"
                  value={workflowComment}
                  onChange={(event) => setWorkflowComment(event.target.value)}
                />
                <div className="buttonRow">
                  <button
                    className="secondaryButton"
                    type="button"
                    disabled={!contentDraft.id || saving}
                    onClick={() => void handleWorkflowAction('submit_review')}
                  >
                    提交审核
                  </button>
                  <button
                    className="secondaryButton"
                    type="button"
                    disabled={!contentDraft.id || saving}
                    onClick={() => void handleWorkflowAction('approve')}
                  >
                    审核通过
                  </button>
                  <button
                    className="secondaryButton"
                    type="button"
                    disabled={!contentDraft.id || saving}
                    onClick={() => void handleWorkflowAction('reject')}
                  >
                    驳回
                  </button>
                  <button
                    className="primaryButton"
                    type="button"
                    disabled={!contentDraft.id || saving}
                    onClick={() => void handleWorkflowAction('publish')}
                  >
                    发布
                  </button>
                  <button
                    className="secondaryButton"
                    type="button"
                    disabled={!contentDraft.id || saving}
                    onClick={() => void handleWorkflowAction('reset_draft')}
                  >
                    退回草稿
                  </button>
                </div>
                <div className="historyList">
                  {workflowHistory.map((record) => (
                    <article key={record.id} className="historyCard">
                      <strong>
                        {record.fromState} → {record.toState}
                      </strong>
                      <span>
                        {record.action} · {record.actorName}
                      </span>
                      <span>{new Date(record.createdAt).toLocaleString()}</span>
                      {record.comment ? <p>{record.comment}</p> : null}
                    </article>
                  ))}
                </div>
              </div>

              <div className="workflowPanel">
                <div className="panelHeader">
                  <div>
                    <h3>媒体与附件库</h3>
                    <p className="hintText">上传资产后可直接勾选绑定到内容。</p>
                  </div>
                </div>
                <form className="uploadForm" onSubmit={handleMediaUpload}>
                  <input name="file" type="file" />
                  <input
                    placeholder="Alt 文案"
                    value={uploadAltText}
                    onChange={(event) => setUploadAltText(event.target.value)}
                  />
                  <button className="secondaryButton" type="submit" disabled={saving}>
                    上传文件
                  </button>
                </form>
                <div className="recordList compactList">
                  {kernelData.mediaAssets.map((asset) => (
                    <article key={asset.id} className="recordCard staticCard">
                      <strong>{asset.originalName}</strong>
                      <span>{asset.publicUrl}</span>
                      <span>
                        {asset.contentType} · {Math.round(asset.sizeBytes / 1024)} KB
                      </span>
                      <span className="recordActions">
                        <span>{asset.altText || '无 Alt'}</span>
                        <button
                          className="dangerButton"
                          type="button"
                          onClick={() => void handleDelete('media', asset.id)}
                        >
                          删除
                        </button>
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            </article>
          </section>
        ) : null}

        {selectedSection === 'submissions' ? (
          <section className="contentWorkspace">
            <article className="panel">
              <div className="panelHeader">
                <div>
                  <h2>线索列表</h2>
                  <p className="hintText">按状态、表单类型和关键词筛选公开提交记录。</p>
                </div>
              </div>
              <div className="filterGrid">
                <input
                  placeholder="关键词"
                  value={submissionFilters.query}
                  onChange={(event) =>
                    setSubmissionFilters((current) => ({
                      ...current,
                      query: event.target.value,
                    }))
                  }
                />
                <input
                  placeholder="表单类型"
                  value={submissionFilters.submissionType}
                  onChange={(event) =>
                    setSubmissionFilters((current) => ({
                      ...current,
                      submissionType: event.target.value,
                    }))
                  }
                />
                <select
                  value={submissionFilters.status}
                  onChange={(event) =>
                    setSubmissionFilters((current) => ({
                      ...current,
                      status: event.target.value,
                    }))
                  }
                >
                  <option value="">全部状态</option>
                  <option value="submitted">submitted</option>
                  <option value="in_review">in_review</option>
                  <option value="completed">completed</option>
                  <option value="rejected">rejected</option>
                </select>
              </div>
              <div className="recordList">
                {submissions.map((submission) => (
                  <button
                    key={submission.id}
                    type="button"
                    className={`recordCard ${
                      selectedSubmissionId === submission.id ? 'isSelected' : ''
                    }`}
                    onClick={() => {
                      setSelectedSubmissionId(submission.id);
                      setSubmissionAdminNote(submission.adminNote ?? '');
                    }}
                  >
                    <strong>{submission.summary}</strong>
                    <span>
                      {submission.submissionType} · {submission.status}
                    </span>
                    <span className="smallMuted">
                      {submission.applicantName || submission.enterpriseUser?.displayName || '未署名'}
                    </span>
                  </button>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panelHeader">
                <div>
                  <h2>{selectedSubmission ? '线索详情' : '选择一条线索'}</h2>
                  <p className="hintText">查看提交信息并更新跟进状态。</p>
                </div>
                {selectedSubmission ? (
                  <span className="statusBadge">{selectedSubmission.status}</span>
                ) : null}
              </div>
              {selectedSubmission ? (
                <>
                  <div className="historyCard">
                    <strong>{selectedSubmission.summary}</strong>
                    <span>表单类型：{selectedSubmission.submissionType}</span>
                    <span>
                      申请人：
                      {selectedSubmission.applicantName ||
                        selectedSubmission.enterpriseUser?.displayName ||
                        '未署名'}
                    </span>
                    <span>邮箱：{selectedSubmission.applicantEmail || '未填写'}</span>
                    <span>电话：{selectedSubmission.applicantPhone || '未填写'}</span>
                    <span>机构：{selectedSubmission.organizationName || '未填写'}</span>
                    <span>提交时间：{new Date(selectedSubmission.createdAt).toLocaleString()}</span>
                  </div>
                  <LabeledInput
                    label="处理备注"
                    value={submissionAdminNote}
                    onChange={setSubmissionAdminNote}
                    multiline
                    rows={6}
                  />
                  <LabeledInput
                    label="提交 Payload"
                    value={JSON.stringify(selectedSubmission.payload, null, 2)}
                    onChange={() => {}}
                    multiline
                    rows={12}
                  />
                  <div className="buttonRow">
                    <button
                      className="secondaryButton"
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSubmissionUpdate('in_review')}
                    >
                      标记处理中
                    </button>
                    <button
                      className="primaryButton"
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSubmissionUpdate('completed')}
                    >
                      标记完成
                    </button>
                    <button
                      className="dangerButton"
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSubmissionUpdate('rejected')}
                    >
                      驳回
                    </button>
                  </div>
                </>
              ) : (
                <p className="hintText">左侧选择提交记录后，可查看完整信息并更新状态。</p>
              )}
            </article>
          </section>
        ) : null}

        {selectedSection === 'settings' ? (
          <section className="panel">
            <div className="panelHeader">
              <div>
                <h2>站点配置</h2>
                <p className="hintText">维护站点标识、SEO、页脚以及首页槽位映射。</p>
              </div>
            </div>
            <div className="settingsGrid">
              {kernelData.siteSettings.map((setting) => (
                <article key={setting.id} className="settingCard">
                  <header>
                    <strong>{setting.title}</strong>
                    <span>{setting.key}</span>
                  </header>
                  <p>{setting.description || '无描述'}</p>
                  <textarea
                    value={settingsDrafts[setting.key] ?? '{}'}
                    onChange={(event) =>
                      setSettingsDrafts((current) => ({
                        ...current,
                        [setting.key]: event.target.value,
                      }))
                    }
                  />
                  <button
                    className="primaryButton"
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSettingSave(setting)}
                  >
                    保存配置
                  </button>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}

function ResourceSection<T extends { id: string; name: string }>(props: {
  title: string;
  items: T[];
  onSelect: (item: T) => void;
  renderMeta: (item: T) => string;
  renderAction?: (item: T) => ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="workspaceGrid">
      <article className="panel">
        <h2>{props.title}</h2>
        <div className="recordList">
          {props.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="recordCard"
              onClick={() => props.onSelect(item)}
            >
              <strong>{item.name}</strong>
              <span>{props.renderMeta(item)}</span>
              <span className="recordActions">{props.renderAction?.(item)}</span>
            </button>
          ))}
        </div>
      </article>
      <article className="panel">{props.children}</article>
    </section>
  );
}

function LabeledInput(props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <label className="field">
      <span>{props.label}</span>
      {props.multiline ? (
        <textarea
          rows={props.rows ?? 4}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
        />
      ) : (
        <input value={props.value} onChange={(event) => props.onChange(event.target.value)} />
      )}
    </label>
  );
}

function SelectionGroup<T extends { id: string }>(props: {
  title: string;
  items: T[];
  selectedIds: string[];
  getLabel: (item: T) => string;
  onToggle: (id: string) => void;
}) {
  return (
    <section className="selectionGroup">
      <h3>{props.title}</h3>
      <div className="checkboxGrid">
        {props.items.map((item) => (
          <label className="checkboxField" key={item.id}>
            <input
              type="checkbox"
              checked={props.selectedIds.includes(item.id)}
              onChange={() => props.onToggle(item.id)}
            />
            <span>{props.getLabel(item)}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function MetadataFieldInput(props: {
  field: ContentModelDefinition['metadataFields'][number];
  value: string;
  onChange: (value: string) => void;
}) {
  if (props.field.type === 'textarea') {
    return (
      <LabeledInput
        label={props.field.label}
        value={props.value}
        onChange={props.onChange}
        multiline
      />
    );
  }

  if (props.field.type === 'select' && props.field.options) {
    return (
      <label className="field">
        <span>{props.field.label}</span>
        <select value={props.value} onChange={(event) => props.onChange(event.target.value)}>
          <option value="">请选择</option>
          {props.field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {props.field.helpText ? <small className="smallMuted">{props.field.helpText}</small> : null}
      </label>
    );
  }

  return (
    <LabeledInput
      label={props.field.label}
      value={props.value}
      onChange={props.onChange}
      multiline={props.field.type === 'multiselect'}
    />
  );
}

function toggleArrayValue(
  value: string,
  setDraft: Dispatch<SetStateAction<ContentDraft>>,
  key:
    | 'taxonomyIds'
    | 'tagIds'
    | 'attachmentIds'
    | 'recommendationSlotIds',
) {
  setDraft((current) => {
    const hasValue = current[key].includes(value);
    return {
      ...current,
      [key]: hasValue
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    };
  });
}

function toLocaleForm(locale: LocaleRecord) {
  return {
    id: locale.id,
    code: locale.code,
    name: locale.name,
    nativeName: locale.nativeName,
    isDefault: locale.isDefault,
    isActive: locale.isActive,
    sortOrder: locale.sortOrder,
  };
}

function toTaxonomyForm(taxonomy: TaxonomyRecord) {
  return {
    id: taxonomy.id,
    name: taxonomy.name,
    slug: taxonomy.slug,
    description: taxonomy.description ?? '',
    localeCode: taxonomy.localeCode,
    parentId: taxonomy.parentId ?? '',
    sortOrder: taxonomy.sortOrder,
    isActive: taxonomy.isActive,
  };
}

function toTagForm(tag: TagRecord) {
  return {
    id: tag.id,
    name: tag.name,
    slug: tag.slug,
    description: tag.description ?? '',
    localeCode: tag.localeCode,
    isActive: tag.isActive,
  };
}

function toSlotForm(slot: RecommendationSlotRecord) {
  return {
    id: slot.id,
    name: slot.name,
    key: slot.key,
    description: slot.description ?? '',
    placement: slot.placement,
    maxItems: slot.maxItems,
    isActive: slot.isActive,
  };
}

function toDraft(item: ContentItem): ContentDraft {
  return {
    id: item.id,
    contentType: item.contentType,
    title: item.title,
    slug: item.slug,
    summary: item.summary ?? '',
    body: item.body,
    localeCode: item.localeCode,
    seoTitle: item.seoTitle ?? '',
    seoDescription: item.seoDescription ?? '',
    canonicalPath: item.canonicalPath ?? '',
    taxonomyIds: item.taxonomyIds,
    tagIds: item.tagIds,
    attachmentIds: item.attachmentIds,
    recommendationSlotIds: item.recommendationSlotIds,
    metadataText: JSON.stringify(item.metadata, null, 2),
    publicationState: item.publicationState,
  };
}

function getContentModelTitle(models: ContentModelDefinition[], contentType: string) {
  return models.find((model) => model.contentType === contentType)?.title ?? contentType;
}

function getMetadataFieldValue(metadataText: string, key: string) {
  try {
    const metadata = JSON.parse(metadataText || '{}') as Record<string, unknown>;
    const value = metadata[key];
    if (Array.isArray(value)) {
      return value.join('\n');
    }
    return typeof value === 'string' ? value : value ? String(value) : '';
  } catch {
    return '';
  }
}

function setMetadataFieldValue(
  metadataText: string,
  field: ContentModelDefinition['metadataFields'][number],
  value: string,
) {
  const metadata = (() => {
    try {
      return JSON.parse(metadataText || '{}') as Record<string, unknown>;
    } catch {
      return {} as Record<string, unknown>;
    }
  })();

  if (field.type === 'multiselect') {
    metadata[field.key] = value
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);
  } else if (value.trim().length === 0) {
    delete metadata[field.key];
  } else {
    metadata[field.key] = value;
  }

  return JSON.stringify(metadata, null, 2);
}

function syncDraftMetadataForModel(
  draft: ContentDraft,
  model: ContentModelDefinition | null,
) {
  if (!model) {
    return draft;
  }

  const metadata = (() => {
    try {
      return JSON.parse(draft.metadataText || '{}') as Record<string, unknown>;
    } catch {
      return {} as Record<string, unknown>;
    }
  })();

  for (const field of model.metadataFields) {
    if (!(field.key in metadata)) {
      metadata[field.key] = field.type === 'multiselect' ? [] : '';
    }
  }

  return {
    ...draft,
    metadataText: JSON.stringify(metadata, null, 2),
  };
}

function fromDraft(draft: ContentDraft) {
  return {
    contentType: draft.contentType,
    title: draft.title,
    slug: draft.slug || undefined,
    summary: draft.summary,
    body: draft.body,
    localeCode: draft.localeCode,
    seoTitle: draft.seoTitle,
    seoDescription: draft.seoDescription,
    canonicalPath: draft.canonicalPath,
    taxonomyIds: draft.taxonomyIds,
    tagIds: draft.tagIds,
    attachmentIds: draft.attachmentIds,
    recommendationSlotIds: draft.recommendationSlotIds,
    metadata: JSON.parse(draft.metadataText || '{}') as Record<string, unknown>,
  };
}

export default App;
