import type { LoginResponse, SessionUser } from '../types/auth';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export const ADMIN_SESSION_STORAGE_KEY = 'sanya-admin-session-token';
const ADMIN_SESSION_EVENT = 'sanya-admin-session-changed';

export type AdminOverview = {
  admins: number;
  enterprises: number;
  bookmarks: number;
  submissions: number;
};

export type LocaleRecord = {
  id: string;
  code: string;
  name: string;
  nativeName: string;
  isDefault: boolean;
  isActive: boolean;
  sortOrder: number;
};

export type TaxonomyRecord = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  localeCode: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
};

export type TagRecord = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  localeCode: string;
  isActive: boolean;
};

export type RecommendationSlotRecord = {
  id: string;
  key: string;
  name: string;
  description: string | null;
  placement: string;
  maxItems: number;
  isActive: boolean;
};

export type MediaAssetRecord = {
  id: string;
  fileName: string;
  originalName: string;
  contentType: string;
  sizeBytes: number;
  storageKey: string;
  publicUrl: string;
  altText: string | null;
  uploadedById: string | null;
  createdAt: string;
};

export type ContentItem = {
  id: string;
  contentType: string;
  title: string;
  slug: string;
  summary: string | null;
  body: string;
  localeCode: string;
  publicationState: 'draft' | 'in_review' | 'approved' | 'rejected' | 'published';
  seoTitle: string | null;
  seoDescription: string | null;
  canonicalPath: string | null;
  taxonomyIds: string[];
  tagIds: string[];
  attachmentIds: string[];
  recommendationSlotIds: string[];
  metadata: Record<string, unknown>;
  createdById: string | null;
  updatedById: string | null;
  submittedAt: string | null;
  approvedAt: string | null;
  rejectedAt: string | null;
  publishedAt: string | null;
  lastWorkflowComment: string | null;
  createdAt: string;
  updatedAt: string;
};

export type WorkflowHistoryRecord = {
  id: string;
  fromState: ContentItem['publicationState'];
  toState: ContentItem['publicationState'];
  action: 'submit_review' | 'approve' | 'reject' | 'publish' | 'reset_draft';
  comment: string | null;
  actorId: string;
  actorName: string;
  createdAt: string;
};

export type SiteSettingRecord = {
  id: string;
  key: string;
  title: string;
  description: string | null;
  payload: Record<string, unknown>;
  updatedById: string | null;
  updatedAt: string;
};

export type IntakeSubmissionRecord = {
  id: string;
  submissionType: string;
  status: 'submitted' | 'in_review' | 'completed' | 'rejected';
  summary: string;
  payload: Record<string, unknown>;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  organizationName: string;
  enterpriseUser: {
    id: string;
    displayName: string;
    email: string;
  } | null;
  handledById: string | null;
  handledAt: string | null;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ContentModelDefinition = {
  key: string;
  title: string;
  description: string;
  contentType: string;
  moduleGroup:
    | 'policy'
    | 'service'
    | 'cooperation'
    | 'opportunity'
    | 'training'
    | 'risk'
    | 'data'
    | 'case';
  listPath: string;
  detailBasePath: string;
  metadataFields: Array<{
    key: string;
    label: string;
    type: 'text' | 'textarea' | 'select' | 'date' | 'multiselect';
    helpText?: string;
    options?: string[];
  }>;
};

export type KernelBootstrap = {
  locales: LocaleRecord[];
  taxonomies: TaxonomyRecord[];
  tags: TagRecord[];
  recommendationSlots: RecommendationSlotRecord[];
  mediaAssets: MediaAssetRecord[];
  siteSettings: SiteSettingRecord[];
  contentModels: ContentModelDefinition[];
};

export type ContentItemMutationInput = {
  contentType: string;
  title: string;
  slug?: string;
  summary?: string | null;
  body?: string;
  localeCode?: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  canonicalPath?: string | null;
  taxonomyIds?: string[];
  tagIds?: string[];
  attachmentIds?: string[];
  recommendationSlotIds?: string[];
  metadata?: Record<string, unknown>;
};

async function request<T>(
  path: string,
  init?: RequestInit,
  token?: string,
  parseJson = true,
) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      ...(parseJson ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const fallback = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as { message?: string | string[] };
      throw new Error(
        Array.isArray(body.message) ? body.message.join(', ') : body.message ?? fallback,
      );
    } catch {
      throw new Error(fallback);
    }
  }

  if (!parseJson) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

function buildQuery(params: Record<string, string | undefined>) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value.trim().length > 0) {
      searchParams.set(key, value);
    }
  }

  const query = searchParams.toString();
  return query.length > 0 ? `?${query}` : '';
}

export async function loginAdmin(email: string, password: string) {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, userType: 'admin' }),
  });
}

export async function getCurrentUser(token: string) {
  return request<SessionUser>('/auth/me', undefined, token);
}

export async function getAdminOverview(token: string) {
  return request<AdminOverview>('/auth/admin/overview', undefined, token);
}

export async function getKernelBootstrap(token: string): Promise<KernelBootstrap> {
  const [
    locales,
    taxonomies,
    tags,
    recommendationSlots,
    mediaAssets,
    siteSettings,
    contentModels,
  ] =
    await Promise.all([
      request<LocaleRecord[]>('/admin/kernel/locales', undefined, token),
      request<TaxonomyRecord[]>('/admin/kernel/taxonomies', undefined, token),
      request<TagRecord[]>('/admin/kernel/tags', undefined, token),
      request<RecommendationSlotRecord[]>(
        '/admin/kernel/recommendation-slots',
        undefined,
        token,
      ),
      request<MediaAssetRecord[]>('/admin/kernel/media-assets', undefined, token),
      request<SiteSettingRecord[]>('/admin/kernel/site-settings', undefined, token),
      request<ContentModelDefinition[]>('/admin/kernel/content-models', undefined, token),
    ]);

  return {
    locales,
    taxonomies,
    tags,
    recommendationSlots,
    mediaAssets,
    siteSettings,
    contentModels,
  };
}

export async function createLocale(
  token: string,
  body: Omit<LocaleRecord, 'id'>,
) {
  return request<LocaleRecord>('/admin/kernel/locales', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function updateLocale(
  token: string,
  localeId: string,
  body: Partial<Omit<LocaleRecord, 'id'>>,
) {
  return request<LocaleRecord>(`/admin/kernel/locales/${localeId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  }, token);
}

export async function deleteLocale(token: string, localeId: string) {
  return request<{ success: true }>(`/admin/kernel/locales/${localeId}`, {
    method: 'DELETE',
  }, token);
}

export async function createTaxonomy(
  token: string,
  body: Omit<TaxonomyRecord, 'id'>,
) {
  return request<TaxonomyRecord>('/admin/kernel/taxonomies', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function updateTaxonomy(
  token: string,
  taxonomyId: string,
  body: Partial<Omit<TaxonomyRecord, 'id'>>,
) {
  return request<TaxonomyRecord>(`/admin/kernel/taxonomies/${taxonomyId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  }, token);
}

export async function deleteTaxonomy(token: string, taxonomyId: string) {
  return request<{ success: true }>(`/admin/kernel/taxonomies/${taxonomyId}`, {
    method: 'DELETE',
  }, token);
}

export async function createTag(token: string, body: Omit<TagRecord, 'id'>) {
  return request<TagRecord>('/admin/kernel/tags', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function updateTag(
  token: string,
  tagId: string,
  body: Partial<Omit<TagRecord, 'id'>>,
) {
  return request<TagRecord>(`/admin/kernel/tags/${tagId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  }, token);
}

export async function deleteTag(token: string, tagId: string) {
  return request<{ success: true }>(`/admin/kernel/tags/${tagId}`, {
    method: 'DELETE',
  }, token);
}

export async function createRecommendationSlot(
  token: string,
  body: Omit<RecommendationSlotRecord, 'id'>,
) {
  return request<RecommendationSlotRecord>('/admin/kernel/recommendation-slots', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function updateRecommendationSlot(
  token: string,
  slotId: string,
  body: Partial<Omit<RecommendationSlotRecord, 'id'>>,
) {
  return request<RecommendationSlotRecord>(
    `/admin/kernel/recommendation-slots/${slotId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(body),
    },
    token,
  );
}

export async function deleteRecommendationSlot(token: string, slotId: string) {
  return request<{ success: true }>(
    `/admin/kernel/recommendation-slots/${slotId}`,
    {
      method: 'DELETE',
    },
    token,
  );
}

export async function listContentItems(
  token: string,
  filters: {
    contentType?: string;
    localeCode?: string;
    publicationState?: string;
    query?: string;
  },
) {
  return request<ContentItem[]>(
    `/admin/kernel/content-items${buildQuery(filters)}`,
    undefined,
    token,
  );
}

export async function getContentItem(token: string, contentItemId: string) {
  return request<ContentItem>(`/admin/kernel/content-items/${contentItemId}`, undefined, token);
}

export async function createContentItem(
  token: string,
  body: ContentItemMutationInput,
) {
  return request<ContentItem>('/admin/kernel/content-items', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function updateContentItem(
  token: string,
  contentItemId: string,
  body: Partial<ContentItemMutationInput>,
) {
  return request<ContentItem>(`/admin/kernel/content-items/${contentItemId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  }, token);
}

export async function getContentWorkflowHistory(token: string, contentItemId: string) {
  return request<WorkflowHistoryRecord[]>(
    `/admin/kernel/content-items/${contentItemId}/workflow-history`,
    undefined,
    token,
  );
}

export async function transitionContentItem(
  token: string,
  contentItemId: string,
  body: { action: WorkflowHistoryRecord['action']; comment?: string },
) {
  return request<ContentItem>(`/admin/kernel/content-items/${contentItemId}/workflow`, {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function uploadMediaAsset(
  token: string,
  file: File,
  altText?: string,
) {
  const formData = new FormData();
  formData.append('file', file);
  if (altText) {
    formData.append('altText', altText);
  }

  const response = await fetch(`${API_BASE_URL}/admin/kernel/media-assets/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const fallback = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as { message?: string | string[] };
      throw new Error(
        Array.isArray(body.message) ? body.message.join(', ') : body.message ?? fallback,
      );
    } catch {
      throw new Error(fallback);
    }
  }

  return (await response.json()) as MediaAssetRecord;
}

export async function deleteMediaAsset(token: string, assetId: string) {
  return request<{ success: true }>(`/admin/kernel/media-assets/${assetId}`, {
    method: 'DELETE',
  }, token);
}

export async function upsertSiteSetting(
  token: string,
  body: {
    key?: string;
    title: string;
    description?: string | null;
    payload: Record<string, unknown>;
  },
) {
  return request<SiteSettingRecord>('/admin/kernel/site-settings', {
    method: 'POST',
    body: JSON.stringify(body),
  }, token);
}

export async function listIntakeSubmissions(
  token: string,
  filters: { status?: string; submissionType?: string; query?: string },
) {
  return request<IntakeSubmissionRecord[]>(
    `/admin/kernel/intake-submissions${buildQuery(filters)}`,
    undefined,
    token,
  );
}

export async function updateIntakeSubmission(
  token: string,
  submissionId: string,
  body: { status?: IntakeSubmissionRecord['status']; adminNote?: string | null },
) {
  return request<IntakeSubmissionRecord>(
    `/admin/kernel/intake-submissions/${submissionId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(body),
    },
    token,
  );
}

export function subscribeAdminSession(callback: () => void) {
  const handler = () => callback();

  window.addEventListener('storage', handler);
  window.addEventListener(ADMIN_SESSION_EVENT, handler);

  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(ADMIN_SESSION_EVENT, handler);
  };
}

export function getAdminSessionTokenSnapshot() {
  return window.localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
}

export function getAdminSessionTokenServerSnapshot() {
  return null;
}

export function persistAdminSessionToken(token: string) {
  window.localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, token);
  window.dispatchEvent(new Event(ADMIN_SESSION_EVENT));
}

export function clearAdminSessionToken() {
  window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  window.dispatchEvent(new Event(ADMIN_SESSION_EVENT));
}
