-- AlterTable
ALTER TABLE "attendances" ADD COLUMN     "latitude" DECIMAL(65,30),
ADD COLUMN     "longitude" DECIMAL(65,30),
ADD COLUMN     "method" TEXT,
ADD COLUMN     "photo_url" TEXT;
