/*
  Warnings:

  - Made the column `turnOn` on table `projects` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "projects" ALTER COLUMN "turnOn" SET NOT NULL;
