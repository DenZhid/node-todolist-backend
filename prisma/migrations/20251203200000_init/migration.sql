-- CreateTable
CREATE TABLE "tasks" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "owner_login" VARCHAR NOT NULL,
    "title" VARCHAR NOT NULL,
    "done" BOOLEAN NOT NULL,
    "run_id" VARCHAR NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tasks_owner_login_run_id_idx" ON "tasks"("owner_login", "run_id");
