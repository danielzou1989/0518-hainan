import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';

import { AuthenticatedUser } from '../auth/auth.types';
import { AuthService } from '../auth/auth.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import {
  RequirePermissions,
  RequireUserTypes,
} from '../common/decorators/require-permissions.decorator';
import { AuthGuard } from '../common/guards/auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { Permission } from '../auth/auth.types';

@Controller('enterprise')
@UseGuards(AuthGuard, PermissionGuard)
@RequireUserTypes('enterprise')
export class EnterpriseController {
  constructor(private readonly authService: AuthService) {}

  @RequirePermissions(Permission.EnterpriseProfileRead)
  @Get('me')
  async getProfile(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.getEnterpriseProfile(user.id);
  }

  @RequirePermissions(Permission.EnterpriseProfileManage)
  @Patch('me')
  async updateProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    body: {
      displayName?: string;
      organizationName?: string;
      phone?: string;
    },
  ) {
    return this.authService.updateEnterpriseProfile(user.id, body);
  }

  @RequirePermissions(Permission.EnterpriseBookmarksManage)
  @Get('me/bookmarks')
  async listBookmarks(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.listBookmarks(user.id);
  }

  @RequirePermissions(Permission.EnterpriseBookmarksManage)
  @Post('me/bookmarks')
  async createBookmark(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    body: { targetType: string; targetId: string; title: string; path: string },
  ) {
    return this.authService.createBookmark(user.id, body);
  }

  @RequirePermissions(Permission.EnterpriseBookmarksManage)
  @Delete('me/bookmarks/:bookmarkId')
  async deleteBookmark(
    @CurrentUser() user: AuthenticatedUser,
    @Param('bookmarkId') bookmarkId: string,
  ) {
    return this.authService.deleteBookmark(user.id, bookmarkId);
  }

  @RequirePermissions(Permission.EnterpriseSubmissionsRead)
  @Get('me/submissions')
  async listSubmissions(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.listSubmissions(user.id);
  }

  @RequirePermissions(Permission.EnterpriseSubmissionsCreate)
  @Post('me/submissions')
  async createSubmission(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    body: {
      submissionType: string;
      summary: string;
      payload: Record<string, unknown>;
    },
  ) {
    return this.authService.createSubmission(user.id, body);
  }
}
