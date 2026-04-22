-- AlterTable
ALTER TABLE "recordings" ADD COLUMN     "qcComments" TEXT,
ADD COLUMN     "qcReviewedAt" TIMESTAMP(3),
ADD COLUMN     "qcReviewedBy" TEXT,
ADD COLUMN     "qcScore" INTEGER;
