-- Add deal value column to crm_contacts
ALTER TABLE public.crm_contacts
ADD COLUMN IF NOT EXISTS value NUMERIC DEFAULT 0;
