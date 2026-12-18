-- CreateEnum
CREATE TYPE "CharacterGroup" AS ENUM ('main', 'support');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('any', 'female', 'male', 'transWoman', 'transMan', 'genderFluid', 'nonBinary', 'genderless');

-- CreateTable
CREATE TABLE "Character" (
    "id" SERIAL NOT NULL,
    "projectId" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT '',
    "gender" "Gender" NOT NULL DEFAULT 'any',
    "age" INTEGER NOT NULL DEFAULT 0,
    "location" TEXT NOT NULL DEFAULT '',
    "group" "CharacterGroup" NOT NULL DEFAULT 'main',
    "role" TEXT NOT NULL DEFAULT '',
    "occupation" TEXT NOT NULL DEFAULT '',
    "goal" TEXT NOT NULL DEFAULT '',
    "appearance" TEXT NOT NULL DEFAULT '',
    "personality" TEXT NOT NULL DEFAULT '',
    "habits" TEXT NOT NULL DEFAULT '',
    "background" TEXT NOT NULL DEFAULT '',
    "internalConflicts" TEXT NOT NULL DEFAULT '',
    "externalConflicts" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Character_projectId_name_key" ON "Character"("projectId", "name");

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
