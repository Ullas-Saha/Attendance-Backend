-- Custom SQL migration file, put your code below! --
ALTER TABLE "attendance_sessions" ALTER COLUMN "created_at" TYPE timestamptz;
ALTER TABLE "attendance_sessions" ALTER COLUMN "created_at" SET DEFAULT now();