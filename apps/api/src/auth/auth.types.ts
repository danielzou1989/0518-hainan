export type UserType = 'admin' | 'enterprise';

export type UserRole = 'admin_super' | 'admin_editor' | 'enterprise_member';

export type UserStatus = 'active' | 'disabled';

export enum Permission {
  AdminDashboardRead = 'admin.dashboard.read',
  AdminContentManage = 'admin.content.manage',
  AdminUsersManage = 'admin.users.manage',
  EnterpriseProfileRead = 'enterprise.profile.read',
  EnterpriseProfileManage = 'enterprise.profile.manage',
  EnterpriseBookmarksManage = 'enterprise.bookmarks.manage',
  EnterpriseSubmissionsRead = 'enterprise.submissions.read',
  EnterpriseSubmissionsCreate = 'enterprise.submissions.create',
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin_super: [
    Permission.AdminDashboardRead,
    Permission.AdminContentManage,
    Permission.AdminUsersManage,
  ],
  admin_editor: [Permission.AdminDashboardRead, Permission.AdminContentManage],
  enterprise_member: [
    Permission.EnterpriseProfileRead,
    Permission.EnterpriseProfileManage,
    Permission.EnterpriseBookmarksManage,
    Permission.EnterpriseSubmissionsRead,
    Permission.EnterpriseSubmissionsCreate,
  ],
};

export interface AuthenticatedUser {
  id: string;
  email: string;
  displayName: string;
  userType: UserType;
  role: UserRole;
  permissions: Permission[];
  sessionId: string;
  sessionToken: string;
}
