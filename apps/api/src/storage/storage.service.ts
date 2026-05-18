import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DeleteObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

import { AppConfig } from '../config/env';

@Injectable()
export class StorageService {
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(private readonly configService: ConfigService<AppConfig, true>) {
    this.bucket = this.configService.get('S3_BUCKET', { infer: true });
    this.client = new S3Client({
      region: this.configService.get('S3_REGION', { infer: true }),
      endpoint: this.configService.get('S3_ENDPOINT', { infer: true }),
      forcePathStyle: this.configService.get('S3_FORCE_PATH_STYLE', {
        infer: true,
      }),
      credentials: {
        accessKeyId: this.configService.get('S3_ACCESS_KEY', { infer: true }),
        secretAccessKey: this.configService.get('S3_SECRET_KEY', { infer: true }),
      },
    });
  }

  getClient() {
    return this.client;
  }

  getBucket() {
    return this.bucket;
  }

  getPublicUrl(key: string) {
    return `${this.configService
      .get('S3_ENDPOINT', { infer: true })
      .replace(/\/$/, '')}/${this.bucket}/${key}`;
  }

  async verifyBucket() {
    await this.client.send(new HeadBucketCommand({ Bucket: this.bucket }));
  }

  async putObject(key: string, body: Buffer, contentType: string) {
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      }),
    );
  }

  async deleteObject(key: string) {
    await this.client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      }),
    );
  }
}
