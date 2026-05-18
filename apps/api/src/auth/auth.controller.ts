import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CurrentUser } from '../common/decorators/current-user.decorator';
import {
  RequirePermissions,
  RequireUserTypes,
} from '../common/decorators/require-permissions.decorator';
import { AuthGuard } from '../common/guards/auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { AuthService } from './auth.service';
import { AuthenticatedUser, Permission, UserType } from './auth.types';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register-enterprise')
  async registerEnterprise(
    @Body()
    body: {
      email: string;
      password: string;
      displayName: string;
      organizationName?: string;
      phone?: string;
    },
  ) {
    return this.authService.registerEnterprise(body);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body()
    body: { email: string; password: string; userType?: UserType },
  ) {
    return this.authService.login(body);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  async getCurrentUser(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @HttpCode(200)
  async logout(@Req() req: { headers: Record<string, string | undefined> }) {
    const authorization = req.headers.authorization;
    const token = authorization?.startsWith('Bearer ')
      ? authorization.slice('Bearer '.length)
      : req.headers['x-session-token'];

    if (token) {
      await this.authService.logout(token);
    }

    return { success: true };
  }

  @UseGuards(AuthGuard, PermissionGuard)
  @RequireUserTypes('admin')
  @RequirePermissions(Permission.AdminDashboardRead)
  @Get('admin/overview')
  async getAdminOverview() {
    return this.authService.getAdminOverview();
  }
}
