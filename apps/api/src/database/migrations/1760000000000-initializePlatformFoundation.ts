import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitializePlatformFoundation1760000000000
  implements MigrationInterface
{
  name = 'InitializePlatformFoundation1760000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        email varchar(255) NOT NULL UNIQUE,
        password_hash varchar(255) NOT NULL,
        display_name varchar(120) NOT NULL,
        user_type varchar(32) NOT NULL,
        role varchar(64) NOT NULL,
        status varchar(32) NOT NULL DEFAULT 'active',
        permissions text NOT NULL DEFAULT '',
        phone varchar(32),
        organization_name varchar(255)
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS session_tokens (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        token_hash varchar(128) NOT NULL UNIQUE,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        expires_at timestamptz NOT NULL,
        last_accessed_at timestamptz NOT NULL
      )
    `);

    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_session_tokens_user_id ON session_tokens(user_id)',
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS enterprise_bookmarks (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        target_type varchar(64) NOT NULL,
        target_id varchar(128) NOT NULL,
        title varchar(255) NOT NULL,
        path varchar(512) NOT NULL
      )
    `);

    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_enterprise_bookmarks_user_id ON enterprise_bookmarks(user_id)',
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS intake_submissions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        submission_type varchar(64) NOT NULL,
        status varchar(32) NOT NULL DEFAULT 'submitted',
        summary varchar(255) NOT NULL,
        payload jsonb NOT NULL DEFAULT '{}'::jsonb
      )
    `);

    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_intake_submissions_user_id ON intake_submissions(user_id)',
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS operation_logs (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        request_id varchar(128) NOT NULL,
        method varchar(16) NOT NULL,
        path varchar(512) NOT NULL,
        status_code integer NOT NULL,
        duration_ms integer NOT NULL,
        actor_id varchar(128),
        actor_type varchar(64),
        ip_address varchar(128),
        user_agent varchar(512),
        error_message text
      )
    `);

    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_operation_logs_request_id ON operation_logs(request_id)',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX IF EXISTS idx_operation_logs_request_id');
    await queryRunner.query('DROP TABLE IF EXISTS operation_logs');

    await queryRunner.query(
      'DROP INDEX IF EXISTS idx_intake_submissions_user_id',
    );
    await queryRunner.query('DROP TABLE IF EXISTS intake_submissions');

    await queryRunner.query(
      'DROP INDEX IF EXISTS idx_enterprise_bookmarks_user_id',
    );
    await queryRunner.query('DROP TABLE IF EXISTS enterprise_bookmarks');

    await queryRunner.query('DROP INDEX IF EXISTS idx_session_tokens_user_id');
    await queryRunner.query('DROP TABLE IF EXISTS session_tokens');

    await queryRunner.query('DROP TABLE IF EXISTS users');
  }
}
