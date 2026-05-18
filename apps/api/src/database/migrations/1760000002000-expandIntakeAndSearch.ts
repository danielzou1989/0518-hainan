import type { MigrationInterface, QueryRunner } from 'typeorm';

export class ExpandIntakeAndSearch1760000002000 implements MigrationInterface {
  name = 'ExpandIntakeAndSearch1760000002000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      ALTER COLUMN user_id DROP NOT NULL
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      ADD COLUMN IF NOT EXISTS handled_by_id uuid NULL
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      ADD COLUMN IF NOT EXISTS handled_at timestamptz NULL
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      ADD COLUMN IF NOT EXISTS admin_note text NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      DROP COLUMN IF EXISTS admin_note
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      DROP COLUMN IF EXISTS handled_at
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      DROP COLUMN IF EXISTS handled_by_id
    `);
    await queryRunner.query(`
      ALTER TABLE intake_submissions
      ALTER COLUMN user_id SET NOT NULL
    `);
  }
}
