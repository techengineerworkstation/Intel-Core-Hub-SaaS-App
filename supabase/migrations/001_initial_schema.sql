-- IntelCore Enterprise Intelligence SaaS Database Schema
-- Version: 001_initial_schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'manager', 'analyst', 'viewer');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_plan AS ENUM ('starter', 'pro', 'enterprise');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE data_source_type AS ENUM ('database', 'file', 'api', 'spreadsheet');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE data_source_status AS ENUM ('connected', 'disconnected', 'error');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE kpi_trend AS ENUM ('up', 'down', 'stable');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE insight_type AS ENUM ('alert', 'opportunity', 'recommendation', 'risk');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE insight_priority AS ENUM ('high', 'medium', 'low');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE service_type AS ENUM (
        'enterprise_intelligence',
        'web_design',
        'marketing',
        'ai_assistant',
        'crm',
        'branding',
        'vulnerability_assessment',
        'mobile_app',
        'google_maps'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE campaign_type AS ENUM ('email', 'whatsapp', 'telegram', 'social', 'multi');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE campaign_status AS ENUM ('draft', 'scheduled', 'active', 'completed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE contact_status AS ENUM ('pending', 'sent', 'delivered', 'opened', 'replied', 'bounced');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE ai_channel AS ENUM ('web', 'whatsapp', 'telegram', 'voice', 'sms');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE ai_status AS ENUM ('active', 'closed', 'escalated');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE sentiment_type AS ENUM ('positive', 'neutral', 'negative');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE crm_stage AS ENUM ('lead', 'prospect', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE branding_type AS ENUM ('logo', 'identity', 'guidelines', 'collateral', 'full');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE branding_status AS ENUM ('in_progress', 'review', 'approved', 'completed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE scan_type AS ENUM ('full', 'web', 'network', 'api', 'mobile');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE scan_status AS ENUM ('pending', 'scanning', 'completed', 'failed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE app_platform AS ENUM ('ios', 'android', 'cross-platform');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE app_status AS ENUM ('development', 'testing', 'review', 'published');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE listing_status AS ENUM ('pending', 'verified', 'optimized');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- =============================================
-- USERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    company_name TEXT,
    role user_role DEFAULT 'viewer',
    plan user_plan DEFAULT 'starter',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =============================================
-- DATA SOURCES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS data_sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type data_source_type NOT NULL,
    connection_config JSONB DEFAULT '{}',
    status data_source_status DEFAULT 'disconnected',
    last_synced_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_data_sources_user_id ON data_sources(user_id);

-- =============================================
-- KPI METRICS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS kpi_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    value NUMERIC NOT NULL,
    target NUMERIC,
    unit TEXT NOT NULL,
    category TEXT NOT NULL,
    trend kpi_trend DEFAULT 'stable',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kpi_metrics_user_id ON kpi_metrics(user_id);

-- =============================================
-- QUERIES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS queries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT,
    category TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_queries_user_id ON queries(user_id);

-- =============================================
-- INSIGHTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS insights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    type insight_type NOT NULL,
    priority insight_priority DEFAULT 'medium',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_insights_user_id ON insights(user_id);

-- =============================================
-- DASHBOARDS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS dashboards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    config JSONB DEFAULT '{}',
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_dashboards_user_id ON dashboards(user_id);

-- =============================================
-- SERVICES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type service_type NOT NULL,
    name TEXT NOT NULL,
    config JSONB DEFAULT '{}',
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'error')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_user_id ON services(user_id);
CREATE INDEX IF NOT EXISTS idx_services_type ON services(type);

-- =============================================
-- WEBSITES TABLE (Web Design Service)
-- =============================================
CREATE TABLE IF NOT EXISTS websites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    domain TEXT,
    template_id TEXT,
    pages JSONB DEFAULT '{}',
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'maintenance')),
    custom_css TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_websites_user_id ON websites(user_id);

-- =============================================
-- MARKETING CAMPAIGNS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS marketing_campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type campaign_type NOT NULL,
    channels TEXT[] DEFAULT '{}',
    status campaign_status DEFAULT 'draft',
    config JSONB DEFAULT '{}',
    metrics JSONB DEFAULT '{}',
    scheduled_at TIMESTAMPTZ,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_campaigns_user_id ON marketing_campaigns(user_id);

-- =============================================
-- MARKETING CONTACTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS marketing_contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    campaign_id UUID NOT NULL REFERENCES marketing_campaigns(id) ON DELETE CASCADE,
    email TEXT,
    phone TEXT,
    name TEXT,
    tags TEXT[] DEFAULT '{}',
    status contact_status DEFAULT 'pending',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_marketing_contacts_user_id ON marketing_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_marketing_contacts_campaign_id ON marketing_contacts(campaign_id);

-- =============================================
-- AI CONVERSATIONS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS ai_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    channel ai_channel NOT NULL,
    messages JSONB DEFAULT '[]',
    status ai_status DEFAULT 'active',
    sentiment sentiment_type,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_conversations_user_id ON ai_conversations(user_id);

-- =============================================
-- CRM CONTACTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS crm_contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    email TEXT,
    phone TEXT,
    full_name TEXT NOT NULL,
    company TEXT,
    position TEXT,
    stage crm_stage DEFAULT 'lead',
    source TEXT,
    tags TEXT[] DEFAULT '{}',
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crm_contacts_user_id ON crm_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_crm_contacts_stage ON crm_contacts(stage);

-- =============================================
-- BRANDING PROJECTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS branding_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type branding_type NOT NULL,
    assets JSONB DEFAULT '{}',
    status branding_status DEFAULT 'in_progress',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_branding_projects_user_id ON branding_projects(user_id);

-- =============================================
-- VULNERABILITY ASSESSMENTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS vulnerability_assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    target_url TEXT,
    target_ip TEXT,
    scan_type scan_type NOT NULL,
    status scan_status DEFAULT 'pending',
    findings JSONB DEFAULT '[]',
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    report_url TEXT,
    scanned_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_vulnerability_assessments_user_id ON vulnerability_assessments(user_id);

-- =============================================
-- MOBILE APPS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS mobile_apps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    platform app_platform NOT NULL,
    bundle_id TEXT,
    version TEXT DEFAULT '1.0.0',
    status app_status DEFAULT 'development',
    config JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mobile_apps_user_id ON mobile_apps(user_id);

-- =============================================
-- GOOGLE MAPS LISTINGS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS google_maps_listings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    business_name TEXT NOT NULL,
    place_id TEXT,
    address TEXT NOT NULL,
    phone TEXT,
    website TEXT,
    category TEXT NOT NULL,
    rating NUMERIC CHECK (rating >= 0 AND rating <= 5),
    review_count INTEGER DEFAULT 0,
    photos TEXT[] DEFAULT '{}',
    status listing_status DEFAULT 'pending',
    optimizations JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_google_maps_listings_user_id ON google_maps_listings(user_id);

-- =============================================
-- ROW LEVEL SECURITY POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboards ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE websites ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketing_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketing_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE branding_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE vulnerability_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE mobile_apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_maps_listings ENABLE ROW LEVEL SECURITY;

-- Users policies
DROP POLICY IF EXISTS "Users can view own profile" ON users;
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON users;
CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Data Sources policies
DROP POLICY IF EXISTS "Users can view own data sources" ON data_sources;
CREATE POLICY "Users can view own data sources" ON data_sources
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own data sources" ON data_sources;
CREATE POLICY "Users can insert own data sources" ON data_sources
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own data sources" ON data_sources;
CREATE POLICY "Users can update own data sources" ON data_sources
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own data sources" ON data_sources;
CREATE POLICY "Users can delete own data sources" ON data_sources
    FOR DELETE USING (auth.uid() = user_id);

-- KPI Metrics policies
DROP POLICY IF EXISTS "Users can view own KPI metrics" ON kpi_metrics;
CREATE POLICY "Users can view own KPI metrics" ON kpi_metrics
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own KPI metrics" ON kpi_metrics;
CREATE POLICY "Users can insert own KPI metrics" ON kpi_metrics
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own KPI metrics" ON kpi_metrics;
CREATE POLICY "Users can update own KPI metrics" ON kpi_metrics
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own KPI metrics" ON kpi_metrics;
CREATE POLICY "Users can delete own KPI metrics" ON kpi_metrics
    FOR DELETE USING (auth.uid() = user_id);

-- Queries policies
DROP POLICY IF EXISTS "Users can view own queries" ON queries;
CREATE POLICY "Users can view own queries" ON queries
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own queries" ON queries;
CREATE POLICY "Users can insert own queries" ON queries
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Insights policies
DROP POLICY IF EXISTS "Users can view own insights" ON insights;
CREATE POLICY "Users can view own insights" ON insights
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own insights" ON insights;
CREATE POLICY "Users can insert own insights" ON insights
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own insights" ON insights;
CREATE POLICY "Users can update own insights" ON insights
    FOR UPDATE USING (auth.uid() = user_id);

-- Dashboards policies
DROP POLICY IF EXISTS "Users can view own dashboards" ON dashboards;
CREATE POLICY "Users can view own dashboards" ON dashboards
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own dashboards" ON dashboards;
CREATE POLICY "Users can insert own dashboards" ON dashboards
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own dashboards" ON dashboards;
CREATE POLICY "Users can update own dashboards" ON dashboards
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own dashboards" ON dashboards;
CREATE POLICY "Users can delete own dashboards" ON dashboards
    FOR DELETE USING (auth.uid() = user_id);

-- Services policies
DROP POLICY IF EXISTS "Users can view own services" ON services;
CREATE POLICY "Users can view own services" ON services
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own services" ON services;
CREATE POLICY "Users can insert own services" ON services
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own services" ON services;
CREATE POLICY "Users can update own services" ON services
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own services" ON services;
CREATE POLICY "Users can delete own services" ON services
    FOR DELETE USING (auth.uid() = user_id);

-- Websites policies
DROP POLICY IF EXISTS "Users can view own websites" ON websites;
CREATE POLICY "Users can view own websites" ON websites
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own websites" ON websites;
CREATE POLICY "Users can insert own websites" ON websites
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own websites" ON websites;
CREATE POLICY "Users can update own websites" ON websites
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own websites" ON websites;
CREATE POLICY "Users can delete own websites" ON websites
    FOR DELETE USING (auth.uid() = user_id);

-- Marketing Campaigns policies
DROP POLICY IF EXISTS "Users can view own campaigns" ON marketing_campaigns;
CREATE POLICY "Users can view own campaigns" ON marketing_campaigns
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own campaigns" ON marketing_campaigns;
CREATE POLICY "Users can insert own campaigns" ON marketing_campaigns
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own campaigns" ON marketing_campaigns;
CREATE POLICY "Users can update own campaigns" ON marketing_campaigns
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own campaigns" ON marketing_campaigns;
CREATE POLICY "Users can delete own campaigns" ON marketing_campaigns
    FOR DELETE USING (auth.uid() = user_id);

-- Marketing Contacts policies
DROP POLICY IF EXISTS "Users can view own marketing contacts" ON marketing_contacts;
CREATE POLICY "Users can view own marketing contacts" ON marketing_contacts
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own marketing contacts" ON marketing_contacts;
CREATE POLICY "Users can insert own marketing contacts" ON marketing_contacts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own marketing contacts" ON marketing_contacts;
CREATE POLICY "Users can update own marketing contacts" ON marketing_contacts
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own marketing contacts" ON marketing_contacts;
CREATE POLICY "Users can delete own marketing contacts" ON marketing_contacts
    FOR DELETE USING (auth.uid() = user_id);

-- AI Conversations policies
DROP POLICY IF EXISTS "Users can view own conversations" ON ai_conversations;
CREATE POLICY "Users can view own conversations" ON ai_conversations
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own conversations" ON ai_conversations;
CREATE POLICY "Users can insert own conversations" ON ai_conversations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own conversations" ON ai_conversations;
CREATE POLICY "Users can update own conversations" ON ai_conversations
    FOR UPDATE USING (auth.uid() = user_id);

-- CRM Contacts policies
DROP POLICY IF EXISTS "Users can view own CRM contacts" ON crm_contacts;
CREATE POLICY "Users can view own CRM contacts" ON crm_contacts
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own CRM contacts" ON crm_contacts;
CREATE POLICY "Users can insert own CRM contacts" ON crm_contacts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own CRM contacts" ON crm_contacts;
CREATE POLICY "Users can update own CRM contacts" ON crm_contacts
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own CRM contacts" ON crm_contacts;
CREATE POLICY "Users can delete own CRM contacts" ON crm_contacts
    FOR DELETE USING (auth.uid() = user_id);

-- Branding Projects policies
DROP POLICY IF EXISTS "Users can view own branding projects" ON branding_projects;
CREATE POLICY "Users can view own branding projects" ON branding_projects
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own branding projects" ON branding_projects;
CREATE POLICY "Users can insert own branding projects" ON branding_projects
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own branding projects" ON branding_projects;
CREATE POLICY "Users can update own branding projects" ON branding_projects
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own branding projects" ON branding_projects;
CREATE POLICY "Users can delete own branding projects" ON branding_projects
    FOR DELETE USING (auth.uid() = user_id);

-- Vulnerability Assessments policies
DROP POLICY IF EXISTS "Users can view own assessments" ON vulnerability_assessments;
CREATE POLICY "Users can view own assessments" ON vulnerability_assessments
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own assessments" ON vulnerability_assessments;
CREATE POLICY "Users can insert own assessments" ON vulnerability_assessments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own assessments" ON vulnerability_assessments;
CREATE POLICY "Users can update own assessments" ON vulnerability_assessments
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own assessments" ON vulnerability_assessments;
CREATE POLICY "Users can delete own assessments" ON vulnerability_assessments
    FOR DELETE USING (auth.uid() = user_id);

-- Mobile Apps policies
DROP POLICY IF EXISTS "Users can view own mobile apps" ON mobile_apps;
CREATE POLICY "Users can view own mobile apps" ON mobile_apps
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own mobile apps" ON mobile_apps;
CREATE POLICY "Users can insert own mobile apps" ON mobile_apps
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own mobile apps" ON mobile_apps;
CREATE POLICY "Users can update own mobile apps" ON mobile_apps
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own mobile apps" ON mobile_apps;
CREATE POLICY "Users can delete own mobile apps" ON mobile_apps
    FOR DELETE USING (auth.uid() = user_id);

-- Google Maps Listings policies
DROP POLICY IF EXISTS "Users can view own listings" ON google_maps_listings;
CREATE POLICY "Users can view own listings" ON google_maps_listings
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own listings" ON google_maps_listings;
CREATE POLICY "Users can insert own listings" ON google_maps_listings
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own listings" ON google_maps_listings;
CREATE POLICY "Users can update own listings" ON google_maps_listings
    FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own listings" ON google_maps_listings;
CREATE POLICY "Users can delete own listings" ON google_maps_listings
    FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- UPDATED_AT TRIGGER FUNCTION
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to all tables
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_data_sources_updated_at ON data_sources;
CREATE TRIGGER update_data_sources_updated_at BEFORE UPDATE ON data_sources
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_kpi_metrics_updated_at ON kpi_metrics;
CREATE TRIGGER update_kpi_metrics_updated_at BEFORE UPDATE ON kpi_metrics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_dashboards_updated_at ON dashboards;
CREATE TRIGGER update_dashboards_updated_at BEFORE UPDATE ON dashboards
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_services_updated_at ON services;
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_websites_updated_at ON websites;
CREATE TRIGGER update_websites_updated_at BEFORE UPDATE ON websites
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_marketing_campaigns_updated_at ON marketing_campaigns;
CREATE TRIGGER update_marketing_campaigns_updated_at BEFORE UPDATE ON marketing_campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_marketing_contacts_updated_at ON marketing_contacts;
CREATE TRIGGER update_marketing_contacts_updated_at BEFORE UPDATE ON marketing_contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_ai_conversations_updated_at ON ai_conversations;
CREATE TRIGGER update_ai_conversations_updated_at BEFORE UPDATE ON ai_conversations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_crm_contacts_updated_at ON crm_contacts;
CREATE TRIGGER update_crm_contacts_updated_at BEFORE UPDATE ON crm_contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_branding_projects_updated_at ON branding_projects;
CREATE TRIGGER update_branding_projects_updated_at BEFORE UPDATE ON branding_projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_vulnerability_assessments_updated_at ON vulnerability_assessments;
CREATE TRIGGER update_vulnerability_assessments_updated_at BEFORE UPDATE ON vulnerability_assessments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_mobile_apps_updated_at ON mobile_apps;
CREATE TRIGGER update_mobile_apps_updated_at BEFORE UPDATE ON mobile_apps
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_google_maps_listings_updated_at ON google_maps_listings;
CREATE TRIGGER update_google_maps_listings_updated_at BEFORE UPDATE ON google_maps_listings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
