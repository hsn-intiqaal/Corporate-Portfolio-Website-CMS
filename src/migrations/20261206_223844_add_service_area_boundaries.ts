import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ALTER COLUMN "theme_preset" SET DEFAULT 'navy';
  ALTER TABLE "settings" ALTER COLUMN "theme_primary" SET DEFAULT '#171615';
  ALTER TABLE "settings" ALTER COLUMN "theme_accent" SET DEFAULT '#8b734b';
  ALTER TABLE "settings" ALTER COLUMN "theme_ink" SET DEFAULT '#211f1a';
  ALTER TABLE "settings" ALTER COLUMN "theme_muted" SET DEFAULT '#625b50';
  ALTER TABLE "settings" ALTER COLUMN "theme_dark" SET DEFAULT '#171615';
  ALTER TABLE "settings" ALTER COLUMN "theme_soft" SET DEFAULT '#f5f1e8';
  ALTER TABLE "settings" ALTER COLUMN "theme_background" SET DEFAULT '#fffdfa';
  ALTER TABLE "settings" ADD COLUMN "service_areas" jsonb DEFAULT '{"type":"FeatureCollection","features":[]}'::jsonb;
  ALTER TABLE "site_texts_content_locales" ADD COLUMN "service_areas_title" varchar;
  ALTER TABLE "site_texts_content_locales" ADD COLUMN "service_areas_intro" varchar;
  ALTER TABLE "site_texts_content_locales" ADD COLUMN "map_loading" varchar;
  ALTER TABLE "site_texts_content_locales" ADD COLUMN "map_load_error" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ALTER COLUMN "theme_preset" SET DEFAULT 'ocean';
  ALTER TABLE "settings" ALTER COLUMN "theme_primary" SET DEFAULT '#0b5ea8';
  ALTER TABLE "settings" ALTER COLUMN "theme_accent" SET DEFAULT '#18a0c9';
  ALTER TABLE "settings" ALTER COLUMN "theme_ink" SET DEFAULT '#0f172a';
  ALTER TABLE "settings" ALTER COLUMN "theme_muted" SET DEFAULT '#475569';
  ALTER TABLE "settings" ALTER COLUMN "theme_dark" SET DEFAULT '#0f172a';
  ALTER TABLE "settings" ALTER COLUMN "theme_soft" SET DEFAULT '#f5f7fa';
  ALTER TABLE "settings" ALTER COLUMN "theme_background" SET DEFAULT '#ffffff';
  ALTER TABLE "settings" DROP COLUMN "service_areas";
  ALTER TABLE "site_texts_content_locales" DROP COLUMN "service_areas_title";
  ALTER TABLE "site_texts_content_locales" DROP COLUMN "service_areas_intro";
  ALTER TABLE "site_texts_content_locales" DROP COLUMN "map_loading";
  ALTER TABLE "site_texts_content_locales" DROP COLUMN "map_load_error";`)
}
