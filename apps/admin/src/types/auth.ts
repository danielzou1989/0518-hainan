export interface SessionUser {
  id: string;
  email: string;
  displayName: string;
  userType: 'admin' | 'enterprise';
  role: string;
  permissions: string[];
  sessionId: string;
  sessionToken: string;
}

export interface LoginResponse {
  token: string;
  expiresAt: string;
  user: SessionUser;
}
