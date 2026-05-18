import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';

import { KernelService } from './kernel.service';

@Controller('public')
export class PublicController {
  constructor(private readonly kernelService: KernelService) {}

  @Get('bootstrap')
  async getBootstrap(@Query('locale') locale?: string) {
    return this.kernelService.getPublicBootstrap(locale);
  }

  @Get('content-items')
  async listPublishedContent(
    @Query('locale') locale?: string,
    @Query('contentType') contentType?: string,
    @Query('query') query?: string,
  ) {
    return this.kernelService.listPublicContent({
      localeCode: locale,
      contentType,
      query,
    });
  }

  @Get('content-items/:contentType/:slug')
  async getPublishedContentDetail(
    @Param('contentType') contentType: string,
    @Param('slug') slug: string,
    @Query('locale') locale?: string,
  ) {
    return this.kernelService.getPublicContentDetail({
      localeCode: locale,
      contentType,
      slug,
    });
  }

  @Get('search')
  async searchPublicContent(
    @Query('locale') locale?: string,
    @Query('query') query?: string,
    @Query('moduleGroup') moduleGroup?: string,
    @Query('contentType') contentType?: string,
  ) {
    return this.kernelService.searchPublicContent({
      localeCode: locale,
      query: query ?? '',
      moduleGroup,
      contentType,
    });
  }

  @Post('intake-submissions')
  async createPublicIntakeSubmission(
    @Body()
    body: {
      localeCode?: string;
      formKey: string;
      applicantName: string;
      applicantEmail?: string;
      applicantPhone?: string;
      organizationName?: string;
      summary: string;
      payload?: Record<string, unknown>;
    },
  ) {
    return this.kernelService.createPublicIntakeSubmission(body);
  }
}
