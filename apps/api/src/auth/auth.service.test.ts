import assert from 'node:assert/strict';
import { describe, it } from 'vitest';

import { AuthService } from './auth.service';
import { ROLE_PERMISSIONS } from './auth.types';
import type { BookmarkEntity } from './entities/bookmark.entity';
import type { IntakeSubmissionEntity } from './entities/intake-submission.entity';
import type { SessionTokenEntity } from './entities/session-token.entity';
import type { UserEntity } from './entities/user.entity';

class MemoryRepository<T extends { id?: string }> {
  constructor(private readonly rows: T[] = []) {}

  create(input: Partial<T>) {
    return input as T;
  }

  async save(input: T) {
    const row = {
      ...input,
      id: input.id ?? `id-${this.rows.length + 1}`,
    } as T;
    const existingIndex = this.rows.findIndex((item) => item.id === row.id);
    if (existingIndex >= 0) {
      this.rows[existingIndex] = row;
    } else {
      this.rows.push(row);
    }
    return row;
  }

  async findOne({ where }: { where: Partial<T> }) {
    return (
      this.rows.find((row) =>
        Object.entries(where).every(([key, value]) => (row as Record<string, unknown>)[key] === value),
      ) ?? null
    );
  }

  async delete(where: Partial<T>) {
    const next = this.rows.filter(
      (row) =>
        !Object.entries(where).every(
          ([key, value]) => (row as Record<string, unknown>)[key] === value,
        ),
    );
    this.rows.splice(0, this.rows.length, ...next);
  }

  async count({ where }: { where?: Partial<T> } = {}) {
    if (!where) {
      return this.rows.length;
    }

    return this.rows.filter((row) =>
      Object.entries(where).every(([key, value]) => (row as Record<string, unknown>)[key] === value),
    ).length;
  }
}

function createAuthService() {
  const users = new MemoryRepository<UserEntity>();
  const sessions = new MemoryRepository<SessionTokenEntity>();
  const bookmarks = new MemoryRepository<BookmarkEntity>();
  const submissions = new MemoryRepository<IntakeSubmissionEntity>();
  const config = {
    get(key: string) {
      const values: Record<string, unknown> = {
        SESSION_TTL_HOURS: 72,
        ADMIN_SEED_EMAIL: 'admin@sanya-platform.local',
        ADMIN_SEED_PASSWORD: 'ChangeMe123!',
        ADMIN_SEED_NAME: 'Platform Administrator',
        ADMIN_SEED_ROLE: 'admin_super',
      };
      return values[key];
    },
  };

  return {
    service: new AuthService(
      users as never,
      sessions as never,
      bookmarks as never,
      submissions as never,
      config as never,
    ),
    users,
    sessions,
  };
}

describe('AuthService', () => {
  it('registers enterprise users and issues a session token', async () => {
    const { service, users, sessions } = createAuthService();

    const result = await service.registerEnterprise({
      email: 'Test@Example.com',
      password: 'Secret123!',
      displayName: '测试企业',
      organizationName: '三亚测试公司',
      phone: '13800000000',
    });

    assert.equal(result.user.userType, 'enterprise');
    assert.equal(result.user.role, 'enterprise_member');
    assert.deepEqual(result.user.permissions, ROLE_PERMISSIONS.enterprise_member);
    assert.match(result.token, /^[a-f0-9]{64}$/);

    const storedUser = await users.findOne({ where: { email: 'test@example.com' } });
    const storedSession = await sessions.findOne({ where: { userId: storedUser?.id } });
    assert.ok(storedUser);
    assert.ok(storedSession);
  });

  it('rejects login when the requested userType does not match', async () => {
    const { service } = createAuthService();
    await service.registerEnterprise({
      email: 'member@example.com',
      password: 'Secret123!',
      displayName: '测试企业',
    });

    await assert.rejects(
      service.login({
        email: 'member@example.com',
        password: 'Secret123!',
        userType: 'admin',
      }),
      /User type does not match the login route/,
    );
  });
});
