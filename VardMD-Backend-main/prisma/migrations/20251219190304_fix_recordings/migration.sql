/*
  Warnings:

  - You are about to drop the `Recording` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Recording" DROP CONSTRAINT "Recording_video_session_id_fkey";

-- DropTable
DROP TABLE "Recording";

-- CreateTable
CREATE TABLE "recordings" (
    "id" TEXT NOT NULL,
    "video_session_id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_url" TEXT NOT NULL,
    "file_size" INTEGER,
    "duration_seconds" INTEGER,
    "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recordings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "recordings_video_session_id_idx" ON "recordings"("video_session_id");

-- AddForeignKey
ALTER TABLE "recordings" ADD CONSTRAINT "recordings_video_session_id_fkey" FOREIGN KEY ("video_session_id") REFERENCES "video_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
