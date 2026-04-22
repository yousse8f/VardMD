-- This migration syncs the database with the schema without losing data
-- It only adds missing constraints and ensures everything is in sync

-- Ensure RecordingStatus enum exists (it should already exist, but this is safe)
DO $$ BEGIN
    CREATE TYPE "RecordingStatus" AS ENUM ('Complete', 'Incomplete', 'SavedForReview', 'FlaggedQA', 'Corrupted');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create recordings table if it doesn't exist
CREATE TABLE IF NOT EXISTS "recordings" (
    "id" TEXT NOT NULL,
    "video_session_id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_url" TEXT NOT NULL,
    "file_size" INTEGER,
    "duration_seconds" INTEGER,
    "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "recordings_pkey" PRIMARY KEY ("id")
);

-- Ensure recordings table has status column with default (if missing)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'recordings' AND column_name = 'status') THEN
        ALTER TABLE "recordings" ADD COLUMN "status" "RecordingStatus" NOT NULL DEFAULT 'Incomplete';
    END IF;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Ensure recordings table has QC columns (if missing)
ALTER TABLE "recordings" 
    ADD COLUMN IF NOT EXISTS "qcScore" INTEGER,
    ADD COLUMN IF NOT EXISTS "qcComments" TEXT,
    ADD COLUMN IF NOT EXISTS "qcReviewedBy" TEXT,
    ADD COLUMN IF NOT EXISTS "qcReviewedAt" TIMESTAMP(3);

-- Ensure consultations table has audio_call and video_call columns (if missing)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'consultations' AND column_name = 'audio_call') THEN
        ALTER TABLE "consultations" ADD COLUMN "audio_call" BOOLEAN NOT NULL DEFAULT false;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'consultations' AND column_name = 'video_call') THEN
        ALTER TABLE "consultations" ADD COLUMN "video_call" BOOLEAN NOT NULL DEFAULT false;
    END IF;
END $$;

-- Add foreign key constraint if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'recordings_video_session_id_fkey'
    ) THEN
        ALTER TABLE "recordings" 
        ADD CONSTRAINT "recordings_video_session_id_fkey" 
        FOREIGN KEY ("video_session_id") 
        REFERENCES "video_sessions"("id") 
        ON DELETE CASCADE 
        ON UPDATE CASCADE;
    END IF;
END $$;

-- Ensure index exists
CREATE INDEX IF NOT EXISTS "recordings_video_session_id_idx" ON "recordings"("video_session_id");

