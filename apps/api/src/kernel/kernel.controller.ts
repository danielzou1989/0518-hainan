import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { AuthenticatedUser, Permission } from '../auth/auth.types';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import {
  RequirePermissions,
  RequireUserTypes,
} from '../common/decorators/require-permissions.decorator';
import { AuthGuard } from '../common/guards/auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { WorkflowAction } from './kernel.types';
import { KernelService } from './kernel.service';

@Controller('admin/kernel')
@UseGuards(AuthGuard, PermissionGuard)
@RequireUserTypes('admin')
@RequirePermissions(Permission.AdminContentManage)
export class KernelController {
  constructor(private readonly kernelService: KernelService) {}

  @Get('locales')
  async listLocales() {
    return this.kernelService.listLocales();
  }

  @Post('locales')
  async createLocale(
    @Body()
    body: {
      code: string;
      name: string;
      nativeName: string;
      isDefault?: boolean;
      isActive?: boolean;
      sortOrder?: number;
    },
  ) {
    return this.kernelService.createLocale(body);
  }

  @Patch('locales/:id')
  async updateLocale(
    @Param('id') localeId: string,
    @Body()
    body: {
      code?: string;
      name?: string;
      nativeName?: string;
      isDefault?: boolean;
      isActive?: boolean;
      sortOrder?: number;
    },
  ) {
    return this.kernelService.updateLocale(localeId, body);
  }

  @Delete('locales/:id')
  async deleteLocale(@Param('id') localeId: string) {
    return this.kernelService.deleteLocale(localeId);
  }

  @Get('taxonomies')
  async listTaxonomies() {
    return this.kernelService.listTaxonomies();
  }

  @Post('taxonomies')
  async createTaxonomy(
    @Body()
    body: {
      slug?: string;
      name: string;
      description?: string;
      localeCode?: string;
      parentId?: string | null;
      sortOrder?: number;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.createTaxonomy(body);
  }

  @Patch('taxonomies/:id')
  async updateTaxonomy(
    @Param('id') taxonomyId: string,
    @Body()
    body: {
      slug?: string;
      name?: string;
      description?: string | null;
      localeCode?: string;
      parentId?: string | null;
      sortOrder?: number;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.updateTaxonomy(taxonomyId, body);
  }

  @Delete('taxonomies/:id')
  async deleteTaxonomy(@Param('id') taxonomyId: string) {
    return this.kernelService.deleteTaxonomy(taxonomyId);
  }

  @Get('tags')
  async listTags() {
    return this.kernelService.listTags();
  }

  @Post('tags')
  async createTag(
    @Body()
    body: {
      slug?: string;
      name: string;
      description?: string | null;
      localeCode?: string;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.createTag(body);
  }

  @Patch('tags/:id')
  async updateTag(
    @Param('id') tagId: string,
    @Body()
    body: {
      slug?: string;
      name?: string;
      description?: string | null;
      localeCode?: string;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.updateTag(tagId, body);
  }

  @Delete('tags/:id')
  async deleteTag(@Param('id') tagId: string) {
    return this.kernelService.deleteTag(tagId);
  }

  @Get('recommendation-slots')
  async listRecommendationSlots() {
    return this.kernelService.listRecommendationSlots();
  }

  @Post('recommendation-slots')
  async createRecommendationSlot(
    @Body()
    body: {
      key?: string;
      name: string;
      description?: string | null;
      placement: string;
      maxItems?: number;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.createRecommendationSlot(body);
  }

  @Patch('recommendation-slots/:id')
  async updateRecommendationSlot(
    @Param('id') slotId: string,
    @Body()
    body: {
      key?: string;
      name?: string;
      description?: string | null;
      placement?: string;
      maxItems?: number;
      isActive?: boolean;
    },
  ) {
    return this.kernelService.updateRecommendationSlot(slotId, body);
  }

  @Delete('recommendation-slots/:id')
  async deleteRecommendationSlot(@Param('id') slotId: string) {
    return this.kernelService.deleteRecommendationSlot(slotId);
  }

  @Get('media-assets')
  async listMediaAssets() {
    return this.kernelService.listMediaAssets();
  }

  @Post('media-assets/upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadMediaAsset(
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile()
    file:
      | {
          originalname: string;
          mimetype: string;
          size: number;
          buffer: Buffer;
        }
      | undefined,
    @Body() body: { altText?: string },
  ) {
    return this.kernelService.uploadMediaAsset(user, file, body.altText);
  }

  @Delete('media-assets/:id')
  async deleteMediaAsset(@Param('id') assetId: string) {
    return this.kernelService.deleteMediaAsset(assetId);
  }

  @Get('content-items')
  async listContentItems(
    @Query('contentType') contentType?: string,
    @Query('localeCode') localeCode?: string,
    @Query('publicationState') publicationState?:
      | 'draft'
      | 'in_review'
      | 'approved'
      | 'rejected'
      | 'published',
    @Query('taxonomyId') taxonomyId?: string,
    @Query('tagId') tagId?: string,
    @Query('query') query?: string,
  ) {
    return this.kernelService.listContentItems({
      contentType,
      localeCode,
      publicationState,
      taxonomyId,
      tagId,
      query,
    });
  }

  @Get('content-models')
  async listContentModels(@Query('group') group?: string) {
    return this.kernelService.listContentModels(group);
  }

  @Get('content-items/:id')
  async getContentItem(@Param('id') contentItemId: string) {
    return this.kernelService.getContentItem(contentItemId);
  }

  @Post('content-items')
  async createContentItem(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    body: {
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
    },
  ) {
    return this.kernelService.createContentItem(user, body);
  }

  @Patch('content-items/:id')
  async updateContentItem(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') contentItemId: string,
    @Body()
    body: {
      contentType?: string;
      title?: string;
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
    },
  ) {
    return this.kernelService.updateContentItem(user, contentItemId, body);
  }

  @Delete('content-items/:id')
  async deleteContentItem(@Param('id') contentItemId: string) {
    return this.kernelService.deleteContentItem(contentItemId);
  }

  @Post('content-items/:id/workflow')
  async transitionContentItem(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') contentItemId: string,
    @Body() body: { action: WorkflowAction; comment?: string },
  ) {
    return this.kernelService.transitionContentItem(
      user,
      contentItemId,
      body.action,
      body.comment,
    );
  }

  @Get('content-items/:id/workflow-history')
  async getWorkflowHistory(@Param('id') contentItemId: string) {
    return this.kernelService.listWorkflowHistory(contentItemId);
  }

  @Get('site-settings')
  async listSiteSettings() {
    return this.kernelService.listSiteSettings();
  }

  @Post('site-settings')
  async upsertSiteSetting(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    body: {
      key?: string;
      title: string;
      description?: string | null;
      payload: Record<string, unknown>;
    },
  ) {
    return this.kernelService.upsertSiteSetting(user, body);
  }

  @Get('intake-submissions')
  async listIntakeSubmissions(
    @Query('status') status?: 'submitted' | 'in_review' | 'completed' | 'rejected',
    @Query('submissionType') submissionType?: string,
    @Query('query') query?: string,
  ) {
    return this.kernelService.listIntakeSubmissions({
      status,
      submissionType,
      query,
    });
  }

  @Patch('intake-submissions/:id')
  async updateIntakeSubmission(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') submissionId: string,
    @Body()
    body: {
      status?: 'submitted' | 'in_review' | 'completed' | 'rejected';
      adminNote?: string | null;
    },
  ) {
    return this.kernelService.updateIntakeSubmission(user, submissionId, body);
  }
}
