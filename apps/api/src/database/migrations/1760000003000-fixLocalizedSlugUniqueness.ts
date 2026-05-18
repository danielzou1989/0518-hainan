import type { MigrationInterface, QueryRunner } from 'typeorm';

export class FixLocalizedSlugUniqueness1760000003000 implements MigrationInterface {
  name = 'FixLocalizedSlugUniqueness1760000003000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      DECLARE constraint_name text;
      BEGIN
        SELECT tc.constraint_name
        INTO constraint_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.constraint_column_usage ccu
          ON tc.constraint_name = ccu.constraint_name
        WHERE tc.table_name = 'content_items'
          AND tc.constraint_type = 'UNIQUE'
          AND ccu.column_name = 'slug'
        LIMIT 1;

        IF constraint_name IS NOT NULL THEN
          EXECUTE format('ALTER TABLE content_items DROP CONSTRAINT %I', constraint_name);
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_content_items_type_locale_slug
      ON content_items (content_type, locale_code, slug)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS idx_content_items_type_locale_slug
    `);
    await queryRunner.query(`
      ALTER TABLE content_items
      ADD CONSTRAINT uq_content_items_slug UNIQUE (slug)
    `);
  }
}
