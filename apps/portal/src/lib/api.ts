const API_BASE_URL =
  typeof window === 'undefined'
    ? process.env.INTERNAL_API_BASE_URL ??
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      'http://localhost:4000/api/v1'
    : process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export const ENTERPRISE_SESSION_STORAGE_KEY = 'sanya-enterprise-session-token';
const ENTERPRISE_SESSION_EVENT = 'sanya-enterprise-session-changed';

async function request<T>(path: string, init?: RequestInit, token?: string) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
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

  return (await response.json()) as T;
}

export interface EnterpriseSessionUser {
  id: string;
  email: string;
  displayName: string;
  userType: 'enterprise';
  role: string;
  permissions: string[];
  sessionId: string;
  sessionToken: string;
}

export interface EnterpriseProfile {
  id: string;
  email: string;
  displayName: string;
  userType: 'enterprise';
  role: string;
  permissions: string[];
  organizationName: string | null;
  phone: string | null;
  status: string;
}

export async function registerEnterprise(input: {
  email: string;
  password: string;
  displayName: string;
  organizationName?: string;
  phone?: string;
}) {
  return request<{
    token: string;
    expiresAt: string;
    user: EnterpriseSessionUser;
  }>('/auth/register-enterprise', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function loginEnterprise(email: string, password: string) {
  return request<{
    token: string;
    expiresAt: string;
    user: EnterpriseSessionUser;
  }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, userType: 'enterprise' }),
  });
}

export async function getEnterpriseProfile(token: string) {
  return request<EnterpriseProfile>('/enterprise/me', undefined, token);
}

export async function updateEnterpriseProfile(
  token: string,
  input: Partial<{
    displayName: string;
    organizationName: string;
    phone: string;
  }>,
) {
  return request<EnterpriseProfile>(
    '/enterprise/me',
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    },
    token,
  );
}

export async function getEnterpriseBookmarks(token: string) {
  return request<
    Array<{
      id: string;
      targetType: string;
      targetId: string;
      title: string;
      path: string;
      createdAt: string;
    }>
  >('/enterprise/me/bookmarks', undefined, token);
}

export async function getEnterpriseSubmissions(token: string) {
  return request<
    Array<{
      id: string;
      submissionType: string;
      status: string;
      summary: string;
      createdAt: string;
    }>
  >('/enterprise/me/submissions', undefined, token);
}

export function subscribeEnterpriseSession(callback: () => void) {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(ENTERPRISE_SESSION_EVENT, handler);

  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(ENTERPRISE_SESSION_EVENT, handler);
  };
}

export function getEnterpriseSessionSnapshot() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage.getItem(ENTERPRISE_SESSION_STORAGE_KEY);
}

export function getEnterpriseSessionServerSnapshot() {
  return null;
}

export function persistEnterpriseSessionToken(token: string) {
  window.localStorage.setItem(ENTERPRISE_SESSION_STORAGE_KEY, token);
  window.dispatchEvent(new Event(ENTERPRISE_SESSION_EVENT));
}

export function clearEnterpriseSessionToken() {
  window.localStorage.removeItem(ENTERPRISE_SESSION_STORAGE_KEY);
  window.dispatchEvent(new Event(ENTERPRISE_SESSION_EVENT));
}
