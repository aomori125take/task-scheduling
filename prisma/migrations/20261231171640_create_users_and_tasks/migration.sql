-- CreateEnum
CREATE TYPE "TaskKind" AS ENUM ('task', 'event');

-- CreateEnum
CREATE TYPE "Priority" AS ENUM ('none', 'low', 'medium', 'high');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks" (
    "id" UUID NOT NULL,
    "user_id" TEXT NOT NULL,
    "kind" "TaskKind" NOT NULL DEFAULT 'task',
    "title" TEXT NOT NULL,
    "date" DATE,
    "held_at" TIMESTAMPTZ(3),
    "start_minute" SMALLINT,
    "planned_minutes" INTEGER NOT NULL DEFAULT 30,
    "actual_minutes" INTEGER,
    "due_date" DATE,
    "priority" "Priority" NOT NULL DEFAULT 'none',
    "memo" TEXT NOT NULL DEFAULT '',
    "completed_at" TIMESTAMPTZ(3),
    "carry_count" INTEGER NOT NULL DEFAULT 0,
    "leftover_from" DATE,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "tasks_user_id_date_idx" ON "tasks"("user_id", "date");

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_title_not_empty" CHECK (LENGTH(TRIM(title)) > 0);
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_start_minute_range" CHECK (start_minute BETWEEN 0 AND 1439);
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_planned_minutes_min" CHECK (planned_minutes >= 5);
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_date_held_at_exclusive" CHECK ((date IS NULL AND held_at IS NOT NULL) OR (date IS NOT NULL AND held_at IS NULL));
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_carry_count_min" CHECK (carry_count >= 0);
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_actual_minutes_min" CHECK (actual_minutes >= 1);