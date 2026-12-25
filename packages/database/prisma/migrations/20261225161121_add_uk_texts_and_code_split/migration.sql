-- AlterTable
ALTER TABLE "profiles" ADD COLUMN     "bio_uk" TEXT,
ADD COLUMN     "full_name_uk" TEXT;

-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "backend_repo" TEXT,
ADD COLUMN     "desc_uk" TEXT,
ADD COLUMN     "pct_auto" BOOLEAN NOT NULL DEFAULT true;
