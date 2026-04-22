-- CreateEnum
CREATE TYPE "RecordingType" AS ENUM ('PATIENT', 'DOCTOR');

-- AlterTable
ALTER TABLE "recordings" ADD COLUMN "recording_type" "RecordingType";


