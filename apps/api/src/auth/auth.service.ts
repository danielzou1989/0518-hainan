import {
  BadRequestException,
  Injectable,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { Repository } from 'typeorm';

import { AppConfig } from '../config/env';
import {
  AuthenticatedUser,
  ROLE_PERMISSIONS,
  UserType,
} from './auth.types';
import { BookmarkEntity } from './entities/bookmark.entity';
import { IntakeSubmissionEntity } from './entities/intake-submission.entity';
import { SessionTokenEntity } from './entities/session-token.entity';
import { UserEntity } from './entities/user.entity';

interface LoginInput {
  email: string;
  password: string;
  userType?: UserType;
}

interface RegisterEnterpriseInput {
  email: string;
  password: string;
  displayName: string;
  organizationName?: string;
  phone?: string;
}

interface UpdateEnterpriseProfileInput {
  displayName?: string;
  organizationName?: string;
  phone?: string;
}

interface BookmarkInput {
  targetType: string;
  targetId: string;
  title: string;
  path: string;
}

interface SubmissionInput {
  submissionType: string;
  summary: string;
  payload: Record<string, unknown>;
}

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(SessionTokenEntity)
    private readonly sessionRepository: Repository<SessionTokenEntity>,
    @InjectRepository(BookmarkEntity)
    private readonly bookmarkRepository: Repository<BookmarkEntity>,
    @InjectRepository(IntakeSubmissionEntity)
    private readonly submissionRepository: Repository<IntakeSubmissionEntity>,
    private readonly configService: ConfigService<AppConfig, true>,
  ) {}

  async onModuleInit() {
    await this.ensureSeedAdmin();
  }

  async registerEnterprise(input: RegisterEnterpriseInput) {
    const email = input.email.trim().toLowerCase();
    await this.ensureEmailAvailable(email);

    const user = await this.userRepository.save(
      this.userRepository.create({
        email,
        passwordHash: this.hashPassword(input.password),
        displayName: input.displayName.trim(),
        organizationName: input.organizationName?.trim() || null,
        phone: input.phone?.trim() || null,
        userType: 'enterprise',
        role: 'enterprise_member',
        status: 'active',
        permissions: ROLE_PERMISSIONS.enterprise_member,
      }),
    );

    return this.issueSession(user);
  }

  async login(input: LoginInput) {
    const email = input.email.trim().toLowerCase();
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user || !this.verifyPassword(input.password, user.passwordHash)) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (input.userType && user.userType !== input.userType) {
      throw new UnauthorizedException('User type does not match the login route');
    }

    if (user.status !== 'active') {
      throw new UnauthorizedException('User account is disabled');
    }

    return this.issueSession(user);
  }

  async logout(sessionToken: string) {
    await this.sessionRepository.delete({ tokenHash: this.hashToken(sessionToken) });
  }

  async authenticate(sessionToken: string): Promise<AuthenticatedUser> {
    const session = await this.sessionRepository.findOne({
      where: { tokenHash: this.hashToken(sessionToken) },
      relations: ['user'],
    });

    if (!session || session.expiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('Session expired or not found');
    }

    session.lastAccessedAt = new Date();
    await this.sessionRepository.save(session);

    return this.toAuthenticatedUser(session.user, session.id, sessionToken);
  }

  async getEnterpriseProfile(userId: string) {
    const user = await this.requireEnterpriseUser(userId);
    return this.serializeUser(user);
  }

  async updateEnterpriseProfile(
    userId: string,
    input: UpdateEnterpriseProfileInput,
  ) {
    const user = await this.requireEnterpriseUser(userId);

    if (input.displayName) {
      user.displayName = input.displayName.trim();
    }
    if (input.organizationName !== undefined) {
      user.organizationName = input.organizationName.trim() || null;
    }
    if (input.phone !== undefined) {
      user.phone = input.phone.trim() || null;
    }

    await this.userRepository.save(user);
    return this.serializeUser(user);
  }

  async listBookmarks(userId: string) {
    await this.requireEnterpriseUser(userId);
    const bookmarks = await this.bookmarkRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    return bookmarks.map((bookmark) => ({
      id: bookmark.id,
      targetType: bookmark.targetType,
      targetId: bookmark.targetId,
      title: bookmark.title,
      path: bookmark.path,
      createdAt: bookmark.createdAt,
    }));
  }

  async createBookmark(userId: string, input: BookmarkInput) {
    await this.requireEnterpriseUser(userId);
    const bookmark = await this.bookmarkRepository.save(
      this.bookmarkRepository.create({
        userId,
        targetType: input.targetType.trim(),
        targetId: input.targetId.trim(),
        title: input.title.trim(),
        path: input.path.trim(),
      }),
    );

    return {
      id: bookmark.id,
      targetType: bookmark.targetType,
      targetId: bookmark.targetId,
      title: bookmark.title,
      path: bookmark.path,
      createdAt: bookmark.createdAt,
    };
  }

  async deleteBookmark(userId: string, bookmarkId: string) {
    await this.requireEnterpriseUser(userId);
    await this.bookmarkRepository.delete({ id: bookmarkId, userId });
    return { success: true };
  }

  async listSubmissions(userId: string) {
    await this.requireEnterpriseUser(userId);
    const submissions = await this.submissionRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    return submissions.map((submission) => ({
      id: submission.id,
      submissionType: submission.submissionType,
      status: submission.status,
      summary: submission.summary,
      createdAt: submission.createdAt,
    }));
  }

  async createSubmission(userId: string, input: SubmissionInput) {
    await this.requireEnterpriseUser(userId);
    const submission = await this.submissionRepository.save(
      this.submissionRepository.create({
        userId,
        submissionType: input.submissionType.trim(),
        summary: input.summary.trim(),
        payload: input.payload ?? {},
      }),
    );

    return {
      id: submission.id,
      submissionType: submission.submissionType,
      status: submission.status,
      summary: submission.summary,
      createdAt: submission.createdAt,
    };
  }

  async getAdminOverview() {
    const [admins, enterprises, bookmarks, submissions] = await Promise.all([
      this.userRepository.count({ where: { userType: 'admin' } }),
      this.userRepository.count({ where: { userType: 'enterprise' } }),
      this.bookmarkRepository.count(),
      this.submissionRepository.count(),
    ]);

    return {
      admins,
      enterprises,
      bookmarks,
      submissions,
    };
  }

  private async issueSession(user: UserEntity) {
    const token = randomBytes(32).toString('hex');
    const ttlHours = this.configService.get('SESSION_TTL_HOURS', { infer: true });
    const expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);

    const session = await this.sessionRepository.save(
      this.sessionRepository.create({
        userId: user.id,
        tokenHash: this.hashToken(token),
        expiresAt,
        lastAccessedAt: new Date(),
      }),
    );

    return {
      token,
      expiresAt,
      user: this.toAuthenticatedUser(user, session.id, token),
    };
  }

  private async ensureSeedAdmin() {
    const seedEmail = this.configService
      .get('ADMIN_SEED_EMAIL', { infer: true })
      .trim()
      .toLowerCase();
    const existing = await this.userRepository.findOne({
      where: { email: seedEmail },
    });

    if (existing) {
      return;
    }

    const seedRole = this.configService.get('ADMIN_SEED_ROLE', { infer: true });
    await this.userRepository.save(
      this.userRepository.create({
        email: seedEmail,
        passwordHash: this.hashPassword(
          this.configService.get('ADMIN_SEED_PASSWORD', { infer: true }),
        ),
        displayName: this.configService.get('ADMIN_SEED_NAME', { infer: true }),
        userType: 'admin',
        role: seedRole,
        status: 'active',
        permissions: ROLE_PERMISSIONS[seedRole],
        organizationName: null,
        phone: null,
      }),
    );
  }

  private async ensureEmailAvailable(email: string) {
    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      throw new BadRequestException('Email is already in use');
    }
  }

  private async requireEnterpriseUser(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user || user.userType !== 'enterprise') {
      throw new UnauthorizedException('Enterprise user not found');
    }
    return user;
  }

  private hashPassword(password: string) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }

  private verifyPassword(password: string, storedPasswordHash: string) {
    const [salt, expectedHash] = storedPasswordHash.split(':');
    if (!salt || !expectedHash) {
      return false;
    }

    const actualHash = scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHash, 'hex');

    return (
      expected.length === actualHash.length &&
      timingSafeEqual(actualHash, expected)
    );
  }

  private hashToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private serializeUser(user: UserEntity) {
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      userType: user.userType,
      role: user.role,
      permissions: user.permissions,
      organizationName: user.organizationName,
      phone: user.phone,
      status: user.status,
    };
  }

  private toAuthenticatedUser(
    user: UserEntity,
    sessionId: string,
    sessionToken: string,
  ): AuthenticatedUser {
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      userType: user.userType,
      role: user.role,
      permissions: user.permissions,
      sessionId,
      sessionToken,
    };
  }
}
