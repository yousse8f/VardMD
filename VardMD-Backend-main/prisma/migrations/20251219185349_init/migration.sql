/*
  Warnings:

  - You are about to drop the `video_recordings` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "video_recordings" DROP CONSTRAINT "video_recordings_video_session_id_fkey";

-- DropTable
DROP TABLE "video_recordings";

-- CreateTable
CREATE TABLE "Recording" (
    "id" TEXT NOT NULL,
    "video_session_id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_url" TEXT NOT NULL,
    "file_size" INTEGER,
    "duration_seconds" INTEGER,
    "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Recording_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Recording_video_session_id_idx" ON "Recording"("video_session_id");

-- AddForeignKey
ALTER TABLE "Recording" ADD CONSTRAINT "Recording_video_session_id_fkey" FOREIGN KEY ("video_session_id") REFERENCES "video_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
