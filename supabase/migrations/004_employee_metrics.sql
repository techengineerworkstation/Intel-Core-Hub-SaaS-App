-- Employee performance metrics table
-- This table was referenced by EmployeePerformance.tsx and typed in
-- apps/web/src/types/database.ts but was never created by an earlier migration.

CREATE TABLE IF NOT EXISTS public.employee_metrics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  employee_id TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT '',
  productivity_score NUMERIC NOT NULL DEFAULT 0,
  encouragement_score NUMERIC NOT NULL DEFAULT 0,
  performance_score NUMERIC NOT NULL DEFAULT 0,
  tasks_completed INTEGER NOT NULL DEFAULT 0,
  tasks_assigned INTEGER NOT NULL DEFAULT 0,
  hours_worked NUMERIC NOT NULL DEFAULT 0,
  overtime_hours NUMERIC NOT NULL DEFAULT 0,
  peer_recognitions INTEGER NOT NULL DEFAULT 0,
  manager_feedback_score NUMERIC NOT NULL DEFAULT 0,
  training_hours NUMERIC NOT NULL DEFAULT 0,
  certifications_earned INTEGER NOT NULL DEFAULT 0,
  attendance_rate NUMERIC NOT NULL DEFAULT 0,
  engagement_score NUMERIC NOT NULL DEFAULT 0,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_employee_metrics_user_id ON public.employee_metrics(user_id);
CREATE INDEX IF NOT EXISTS idx_employee_metrics_period ON public.employee_metrics(period_start, period_end);

ALTER TABLE public.employee_metrics ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own employee metrics" ON public.employee_metrics;
CREATE POLICY "Users can view own employee metrics" ON public.employee_metrics
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own employee metrics" ON public.employee_metrics;
CREATE POLICY "Users can insert own employee metrics" ON public.employee_metrics
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own employee metrics" ON public.employee_metrics;
CREATE POLICY "Users can update own employee metrics" ON public.employee_metrics
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own employee metrics" ON public.employee_metrics;
CREATE POLICY "Users can delete own employee metrics" ON public.employee_metrics
  FOR DELETE USING (auth.uid() = user_id);

DROP TRIGGER IF EXISTS update_employee_metrics_updated_at ON public.employee_metrics;
CREATE TRIGGER update_employee_metrics_updated_at BEFORE UPDATE ON public.employee_metrics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
