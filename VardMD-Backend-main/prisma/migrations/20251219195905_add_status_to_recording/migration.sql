-- CreateEnum
CREATE TYPE "RecordingStatus" AS ENUM ('Complete', 'Incomplete', 'SavedForReview', 'FlaggedQA', 'Corrupted');

-- AlterTable
ALTER TABLE "recordings" ADD COLUMN     "status" "RecordingStatus" NOT NULL DEFAULT 'Incomplete';
