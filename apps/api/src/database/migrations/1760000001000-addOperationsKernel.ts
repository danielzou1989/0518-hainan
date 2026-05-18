import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOperationsKernel1760000001000 implements MigrationInterface {
  name = 'AddOperationsKernel1760000001000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS locales (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        code varchar(16) NOT NULL UNIQUE,
        name varchar(64) NOT NULL,
        native_name varchar(64) NOT NULL,
        is_default boolean NOT NULL DEFAULT false,
        is_active boolean NOT NULL DEFAULT true,
        sort_order integer NOT NULL DEFAULT 0
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS taxonomies (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        slug varchar(120) NOT NULL UNIQUE,
        name varchar(120) NOT NULL,
        description text,
        locale_code varchar(16) NOT NULL DEFAULT 'zh-CN',
        parent_id uuid,
        sort_order integer NOT NULL DEFAULT 0,
        is_active boolean NOT NULL DEFAULT true
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS tags (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        slug varchar(120) NOT NULL UNIQUE,
        name varchar(120) NOT NULL,
        description text,
        locale_code varchar(16) NOT NULL DEFAULT 'zh-CN',
        is_active boolean NOT NULL DEFAULT true
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS recommendation_slots (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        key varchar(120) NOT NULL UNIQUE,
        name varchar(120) NOT NULL,
        description text,
        placement varchar(64) NOT NULL,
        max_items integer NOT NULL DEFAULT 8,
        is_active boolean NOT NULL DEFAULT true
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS media_assets (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        file_name varchar(255) NOT NULL,
        original_name varchar(255) NOT NULL,
        content_type varchar(120) NOT NULL,
        size_bytes integer NOT NULL,
        storage_key varchar(255) NOT NULL,
        public_url varchar(512) NOT NULL,
        alt_text text,
        uploaded_by_id uuid REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS content_items (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        content_type varchar(64) NOT NULL,
        title varchar(255) NOT NULL,
        slug varchar(255) NOT NULL UNIQUE,
        summary text,
        body text NOT NULL DEFAULT '',
        locale_code varchar(16) NOT NULL DEFAULT 'zh-CN',
        publication_state varchar(32) NOT NULL DEFAULT 'draft',
        seo_title varchar(255),
        seo_description text,
        canonical_path varchar(255),
        taxonomy_ids text[] NOT NULL DEFAULT '{}'::text[],
        tag_ids text[] NOT NULL DEFAULT '{}'::text[],
        attachment_ids text[] NOT NULL DEFAULT '{}'::text[],
        recommendation_slot_ids text[] NOT NULL DEFAULT '{}'::text[],
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_by_id uuid REFERENCES users(id) ON DELETE SET NULL,
        updated_by_id uuid REFERENCES users(id) ON DELETE SET NULL,
        submitted_at timestamptz,
        approved_at timestamptz,
        rejected_at timestamptz,
        published_at timestamptz,
        last_workflow_comment text
      )
    `);
    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_content_items_content_type ON content_items(content_type)',
    );
    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_content_items_locale_code ON content_items(locale_code)',
    );
    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_content_items_publication_state ON content_items(publication_state)',
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS workflow_transitions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        content_item_id uuid NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
        from_state varchar(32) NOT NULL,
        to_state varchar(32) NOT NULL,
        action varchar(32) NOT NULL,
        comment text,
        actor_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        actor_name varchar(120) NOT NULL
      )
    `);
    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS idx_workflow_transitions_content_item_id ON workflow_transitions(content_item_id)',
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        key varchar(120) NOT NULL UNIQUE,
        title varchar(120) NOT NULL,
        description text,
        payload jsonb NOT NULL DEFAULT '{}'::jsonb,
        updated_by_id uuid REFERENCES users(id) ON DELETE SET NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS site_settings');

    await queryRunner.query(
      'DROP INDEX IF EXISTS idx_workflow_transitions_content_item_id',
    );
    await queryRunner.query('DROP TABLE IF EXISTS workflow_transitions');

    await queryRunner.query(
      'DROP INDEX IF EXISTS idx_content_items_publication_state',
    );
    await queryRunner.query('DROP INDEX IF EXISTS idx_content_items_locale_code');
    await queryRunner.query('DROP INDEX IF EXISTS idx_content_items_content_type');
    await queryRunner.query('DROP TABLE IF EXISTS content_items');

    await queryRunner.query('DROP TABLE IF EXISTS media_assets');
    await queryRunner.query('DROP TABLE IF EXISTS recommendation_slots');
    await queryRunner.query('DROP TABLE IF EXISTS tags');
    await queryRunner.query('DROP TABLE IF EXISTS taxonomies');
    await queryRunner.query('DROP TABLE IF EXISTS locales');
  }
}
