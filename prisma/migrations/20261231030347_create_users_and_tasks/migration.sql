-- CreateEnum
CREATE TYPE "TaskKind" AS ENUM ('task', 'event');

-- CreateEnum
CREATE TYPE "Priority" AS ENUM ('none', 'low', 'medium', 'high');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "email_valified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "kind" "TaskKind" NOT NULL DEFAULT 'task',
    "title" TEXT NOT NULL,
    "date" TIMESTAMP(3),
    "held_at" TIMESTAMP(3) NOT NULL,
    "start_minute" INTEGER,
    "planned_minutes" INTEGER NOT NULL DEFAULT 30,
    "actual_minutes" INTEGER,
    "due_date" TIMESTAMP(3),
    "priority" "Priority" NOT NULL DEFAULT 'none',
    "memo" TEXT NOT NULL DEFAULT '',
    "completed_at" TIMESTAMP(3),
    "carry_count" INTEGER NOT NULL DEFAULT 0,
    "leftover_from" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Task_user_id_date_idx" ON "Task"("user_id", "date");

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Task" ADD CONSTRAINT "Task_title_not_empty" CHECK (LENGTH(TRIM(title)) > 0);
ALTER TABLE "Task" ADD CONSTRAINT "Task_start_minute_range" CHECK (start_minute BETWEEN 0 AND 1439);
ALTER TABLE "Task" ADD CONSTRAINT "Task_planned_minutes_min" CHECK (planned_minutes >= 5);
ALTER TABLE "Task" ADD CONSTRAINT "Task_date_held_at_exclusive" CHECK ((date IS NULL AND held_at IS NOT NULL) OR (date IS NOT NULL AND held_at IS NULL))