export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          company_name: string | null
          role: 'admin' | 'manager' | 'analyst' | 'viewer'
          plan: 'starter' | 'pro' | 'enterprise'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          company_name?: string | null
          role?: 'admin' | 'manager' | 'analyst' | 'viewer'
          plan?: 'starter' | 'pro' | 'enterprise'
          created_at?: string
          updated_at?: string
        }
        Update: {
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          company_name?: string | null
          role?: 'admin' | 'manager' | 'analyst' | 'viewer'
          plan?: 'starter' | 'pro' | 'enterprise'
          updated_at?: string
        }
      }
      queries: {
        Row: {
          id: string
          user_id: string
          question: string
          answer: string | null
          category: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question: string
          answer?: string | null
          category: string
          created_at?: string
        }
        Update: {
          question?: string
          answer?: string | null
          category?: string
        }
      }
      data_sources: {
        Row: {
          id: string
          user_id: string
          name: string
          type: 'database' | 'file' | 'api' | 'spreadsheet'
          connection_config: Record<string, unknown>
          status: 'connected' | 'disconnected' | 'error'
          last_synced_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: 'database' | 'file' | 'api' | 'spreadsheet'
          connection_config: Record<string, unknown>
          status?: 'connected' | 'disconnected' | 'error'
          last_synced_at?: string | null
          created_at?: string
        }
        Update: {
          name?: string
          type?: 'database' | 'file' | 'api' | 'spreadsheet'
          connection_config?: Record<string, unknown>
          status?: 'connected' | 'disconnected' | 'error'
          last_synced_at?: string | null
        }
      }
      kpi_metrics: {
        Row: {
          id: string
          user_id: string
          name: string
          value: number
          target: number | null
          unit: string
          category: string
          trend: 'up' | 'down' | 'stable'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          value: number
          target?: number | null
          unit: string
          category: string
          trend?: 'up' | 'down' | 'stable'
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          value?: number
          target?: number | null
          unit?: string
          category?: string
          trend?: 'up' | 'down' | 'stable'
          updated_at?: string
        }
      }
      insights: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string
          type: 'alert' | 'opportunity' | 'recommendation' | 'risk'
          priority: 'high' | 'medium' | 'low'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description: string
          type: 'alert' | 'opportunity' | 'recommendation' | 'risk'
          priority?: 'high' | 'medium' | 'low'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          title?: string
          description?: string
          type?: 'alert' | 'opportunity' | 'recommendation' | 'risk'
          priority?: 'high' | 'medium' | 'low'
          is_read?: boolean
        }
      }
      dashboards: {
        Row: {
          id: string
          user_id: string
          name: string
          config: Record<string, unknown>
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          config: Record<string, unknown>
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          config?: Record<string, unknown>
          is_default?: boolean
          updated_at?: string
        }
      }
      services: {
        Row: {
          id: string
          user_id: string
          type: ServiceType
          name: string
          config: Record<string, unknown>
          status: 'active' | 'paused' | 'error'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: ServiceType
          name: string
          config: Record<string, unknown>
          status?: 'active' | 'paused' | 'error'
          created_at?: string
          updated_at?: string
        }
        Update: {
          type?: ServiceType
          name?: string
          config?: Record<string, unknown>
          status?: 'active' | 'paused' | 'error'
          updated_at?: string
        }
      }
      websites: {
        Row: {
          id: string
          user_id: string
          service_id: string
          domain: string | null
          template_id: string | null
          pages: Record<string, unknown>
          status: 'draft' | 'published' | 'maintenance'
          custom_css: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          domain?: string | null
          template_id?: string | null
          pages?: Record<string, unknown>
          status?: 'draft' | 'published' | 'maintenance'
          custom_css?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          domain?: string | null
          template_id?: string | null
          pages?: Record<string, unknown>
          status?: 'draft' | 'published' | 'maintenance'
          custom_css?: string | null
          updated_at?: string
        }
      }
      marketing_campaigns: {
        Row: {
          id: string
          user_id: string
          service_id: string
          name: string
          type: 'email' | 'whatsapp' | 'telegram' | 'social' | 'multi'
          channels: string[]
          status: 'draft' | 'scheduled' | 'active' | 'completed'
          config: Record<string, unknown>
          metrics: Record<string, unknown>
          scheduled_at: string | null
          started_at: string | null
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          name: string
          type: 'email' | 'whatsapp' | 'telegram' | 'social' | 'multi'
          channels: string[]
          status?: 'draft' | 'scheduled' | 'active' | 'completed'
          config?: Record<string, unknown>
          metrics?: Record<string, unknown>
          scheduled_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          type?: 'email' | 'whatsapp' | 'telegram' | 'social' | 'multi'
          channels?: string[]
          status?: 'draft' | 'scheduled' | 'active' | 'completed'
          config?: Record<string, unknown>
          metrics?: Record<string, unknown>
          scheduled_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          updated_at?: string
        }
      }
      marketing_contacts: {
        Row: {
          id: string
          user_id: string
          campaign_id: string
          email: string | null
          phone: string | null
          name: string | null
          tags: string[]
          status: 'pending' | 'sent' | 'delivered' | 'opened' | 'replied' | 'bounced'
          metadata: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          campaign_id: string
          email?: string | null
          phone?: string | null
          name?: string | null
          tags?: string[]
          status?: 'pending' | 'sent' | 'delivered' | 'opened' | 'replied' | 'bounced'
          metadata?: Record<string, unknown>
          created_at?: string
          updated_at?: string
        }
        Update: {
          email?: string | null
          phone?: string | null
          name?: string | null
          tags?: string[]
          status?: 'pending' | 'sent' | 'delivered' | 'opened' | 'replied' | 'bounced'
          metadata?: Record<string, unknown>
          updated_at?: string
        }
      }
      ai_conversations: {
        Row: {
          id: string
          user_id: string
          channel: 'web' | 'whatsapp' | 'telegram' | 'voice' | 'sms'
          messages: Record<string, unknown>[]
          status: 'active' | 'closed' | 'escalated'
          sentiment: 'positive' | 'neutral' | 'negative' | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          channel: 'web' | 'whatsapp' | 'telegram' | 'voice' | 'sms'
          messages?: Record<string, unknown>[]
          status?: 'active' | 'closed' | 'escalated'
          sentiment?: 'positive' | 'neutral' | 'negative' | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          channel?: 'web' | 'whatsapp' | 'telegram' | 'voice' | 'sms'
          messages?: Record<string, unknown>[]
          status?: 'active' | 'closed' | 'escalated'
          sentiment?: 'positive' | 'neutral' | 'negative' | null
          updated_at?: string
        }
      }
      crm_contacts: {
        Row: {
          id: string
          user_id: string
          email: string | null
          phone: string | null
          full_name: string
          company: string | null
          position: string | null
          stage: 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
          source: string | null
          tags: string[]
          notes: string | null
          metadata: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          email?: string | null
          phone?: string | null
          full_name: string
          company?: string | null
          position?: string | null
          stage?: 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
          source?: string | null
          tags?: string[]
          notes?: string | null
          metadata?: Record<string, unknown>
          created_at?: string
          updated_at?: string
        }
        Update: {
          email?: string | null
          phone?: string | null
          full_name?: string
          company?: string | null
          position?: string | null
          stage?: 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
          source?: string | null
          tags?: string[]
          notes?: string | null
          metadata?: Record<string, unknown>
          updated_at?: string
        }
      }
      branding_projects: {
        Row: {
          id: string
          user_id: string
          service_id: string
          name: string
          type: 'logo' | 'identity' | 'guidelines' | 'collateral' | 'full'
          assets: Record<string, unknown>
          status: 'in_progress' | 'review' | 'approved' | 'completed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          name: string
          type: 'logo' | 'identity' | 'guidelines' | 'collateral' | 'full'
          assets?: Record<string, unknown>
          status?: 'in_progress' | 'review' | 'approved' | 'completed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          type?: 'logo' | 'identity' | 'guidelines' | 'collateral' | 'full'
          assets?: Record<string, unknown>
          status?: 'in_progress' | 'review' | 'approved' | 'completed'
          updated_at?: string
        }
      }
      vulnerability_assessments: {
        Row: {
          id: string
          user_id: string
          service_id: string
          target_url: string | null
          target_ip: string | null
          scan_type: 'full' | 'web' | 'network' | 'api' | 'mobile'
          status: 'pending' | 'scanning' | 'completed' | 'failed'
          findings: Record<string, unknown>[]
          risk_score: number | null
          report_url: string | null
          scanned_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          target_url?: string | null
          target_ip?: string | null
          scan_type: 'full' | 'web' | 'network' | 'api' | 'mobile'
          status?: 'pending' | 'scanning' | 'completed' | 'failed'
          findings?: Record<string, unknown>[]
          risk_score?: number | null
          report_url?: string | null
          scanned_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          target_url?: string | null
          target_ip?: string | null
          scan_type?: 'full' | 'web' | 'network' | 'api' | 'mobile'
          status?: 'pending' | 'scanning' | 'completed' | 'failed'
          findings?: Record<string, unknown>[]
          risk_score?: number | null
          report_url?: string | null
          scanned_at?: string | null
          updated_at?: string
        }
      }
      mobile_apps: {
        Row: {
          id: string
          user_id: string
          service_id: string
          name: string
          platform: 'ios' | 'android' | 'cross-platform'
          bundle_id: string | null
          version: string
          status: 'development' | 'testing' | 'review' | 'published'
          config: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          name: string
          platform: 'ios' | 'android' | 'cross-platform'
          bundle_id?: string | null
          version?: string
          status?: 'development' | 'testing' | 'review' | 'published'
          config?: Record<string, unknown>
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          platform?: 'ios' | 'android' | 'cross-platform'
          bundle_id?: string | null
          version?: string
          status?: 'development' | 'testing' | 'review' | 'published'
          config?: Record<string, unknown>
          updated_at?: string
        }
      }
      google_maps_listings: {
        Row: {
          id: string
          user_id: string
          service_id: string
          business_name: string
          place_id: string | null
          address: string
          phone: string | null
          website: string | null
          category: string
          rating: number | null
          review_count: number
          photos: string[]
          status: 'pending' | 'verified' | 'optimized'
          optimizations: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          service_id: string
          business_name: string
          place_id?: string | null
          address: string
          phone?: string | null
          website?: string | null
          category: string
          rating?: number | null
          review_count?: number
          photos?: string[]
          status?: 'pending' | 'verified' | 'optimized'
          optimizations?: Record<string, unknown>
          created_at?: string
          updated_at?: string
        }
        Update: {
          business_name?: string
          place_id?: string | null
          address?: string
          phone?: string | null
          website?: string | null
          category?: string
          rating?: number | null
          review_count?: number
          photos?: string[]
          status?: 'pending' | 'verified' | 'optimized'
          optimizations?: Record<string, unknown>
          updated_at?: string
        }
      }
      employee_metrics: {
        Row: {
          id: string
          user_id: string
          employee_id: string
          employee_name: string
          department: string
          role: string
          productivity_score: number
          encouragement_score: number
          performance_score: number
          tasks_completed: number
          tasks_assigned: number
          hours_worked: number
          overtime_hours: number
          peer_recognitions: number
          manager_feedback_score: number
          training_hours: number
          certifications_earned: number
          attendance_rate: number
          engagement_score: number
          period_start: string
          period_end: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          employee_id: string
          employee_name: string
          department: string
          role: string
          productivity_score: number
          encouragement_score: number
          performance_score: number
          tasks_completed: number
          tasks_assigned: number
          hours_worked: number
          overtime_hours: number
          peer_recognitions: number
          manager_feedback_score: number
          training_hours: number
          certifications_earned: number
          attendance_rate: number
          engagement_score: number
          period_start: string
          period_end: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          employee_id?: string
          employee_name?: string
          department?: string
          role?: string
          productivity_score?: number
          encouragement_score?: number
          performance_score?: number
          tasks_completed?: number
          tasks_assigned?: number
          hours_worked?: number
          overtime_hours?: number
          peer_recognitions?: number
          manager_feedback_score?: number
          training_hours?: number
          certifications_earned?: number
          attendance_rate?: number
          engagement_score?: number
          period_start?: string
          period_end?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: string
          status: string
          provider: string | null
          subscription_id: string | null
          customer_id: string | null
          current_period_start: string | null
          current_period_end: string | null
          cancel_at_period_end: boolean | null
          card_last4: string | null
          card_brand: string | null
          amount: number | null
          currency: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan: string
          status?: string
          provider?: string | null
          subscription_id?: string | null
          customer_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean | null
          card_last4?: string | null
          card_brand?: string | null
          amount?: number | null
          currency?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          plan?: string
          status?: string
          provider?: string | null
          subscription_id?: string | null
          customer_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean | null
          card_last4?: string | null
          card_brand?: string | null
          amount?: number | null
          currency?: string | null
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'admin' | 'manager' | 'analyst' | 'viewer'
      user_plan: 'starter' | 'pro' | 'enterprise'
      data_source_type: 'database' | 'file' | 'api' | 'spreadsheet'
      data_source_status: 'connected' | 'disconnected' | 'error'
      kpi_trend: 'up' | 'down' | 'stable'
      insight_type: 'alert' | 'opportunity' | 'recommendation' | 'risk'
      insight_priority: 'high' | 'medium' | 'low'
      service_type: ServiceType
      website_status: 'draft' | 'published' | 'maintenance'
      campaign_type: 'email' | 'whatsapp' | 'telegram' | 'social' | 'multi'
      campaign_status: 'draft' | 'scheduled' | 'active' | 'completed'
      contact_status: 'pending' | 'sent' | 'delivered' | 'opened' | 'replied' | 'bounced'
      ai_channel: 'web' | 'whatsapp' | 'telegram' | 'voice' | 'sms'
      ai_status: 'active' | 'closed' | 'escalated'
      sentiment_type: 'positive' | 'neutral' | 'negative'
      crm_stage: 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
      branding_type: 'logo' | 'identity' | 'guidelines' | 'collateral' | 'full'
      branding_status: 'in_progress' | 'review' | 'approved' | 'completed'
      scan_type: 'full' | 'web' | 'network' | 'api' | 'mobile'
      scan_status: 'pending' | 'scanning' | 'completed' | 'failed'
      app_platform: 'ios' | 'android' | 'cross-platform'
      app_status: 'development' | 'testing' | 'review' | 'published'
      listing_status: 'pending' | 'verified' | 'optimized'
    }
  }
}

export type ServiceType =
  | 'web_design'
  | 'marketing'
  | 'ai_assistant'
  | 'crm'
  | 'branding'
  | 'vulnerability_assessment'
  | 'mobile_app'
  | 'google_maps'
  | 'enterprise_intelligence'
  | 'employee_performance'

export type UserRole = Database['public']['Enums']['user_role']
export type UserPlan = Database['public']['Enums']['user_plan']
export type DataSourceType = Database['public']['Enums']['data_source_type']
export type DataSourceStatus = Database['public']['Enums']['data_source_status']
export type KpiTrend = Database['public']['Enums']['kpi_trend']
export type InsightType = Database['public']['Enums']['insight_type']
export type InsightPriority = Database['public']['Enums']['insight_priority']
export type WebsiteStatus = Database['public']['Enums']['website_status']
export type CampaignType = Database['public']['Enums']['campaign_type']
export type CampaignStatus = Database['public']['Enums']['campaign_status']
export type ContactStatus = Database['public']['Enums']['contact_status']
export type AiChannel = Database['public']['Enums']['ai_channel']
export type AiStatus = Database['public']['Enums']['ai_status']
export type SentimentType = Database['public']['Enums']['sentiment_type']
export type CrmStage = Database['public']['Enums']['crm_stage']
export type BrandingType = Database['public']['Enums']['branding_type']
export type BrandingStatus = Database['public']['Enums']['branding_status']
export type ScanType = Database['public']['Enums']['scan_type']
export type ScanStatus = Database['public']['Enums']['scan_status']
export type AppPlatform = Database['public']['Enums']['app_platform']
export type AppStatus = Database['public']['Enums']['app_status']
export type ListingStatus = Database['public']['Enums']['listing_status']

export interface User {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  company_name: string | null
  role: UserRole
  plan: UserPlan
  created_at: string
  updated_at: string
}

export interface Query {
  id: string
  user_id: string
  question: string
  answer: string | null
  category: string
  created_at: string
}

export interface DataSource {
  id: string
  user_id: string
  name: string
  type: DataSourceType
  connection_config: Record<string, unknown>
  status: DataSourceStatus
  last_synced_at: string | null
  created_at: string
}

export interface KPIMetric {
  id: string
  user_id: string
  name: string
  value: number
  target: number | null
  unit: string
  category: string
  trend: KpiTrend
  created_at: string
  updated_at: string
}

export interface Insight {
  id: string
  user_id: string
  title: string
  description: string
  type: InsightType
  priority: InsightPriority
  is_read: boolean
  created_at: string
}

export interface Dashboard {
  id: string
  user_id: string
  name: string
  config: Record<string, unknown>
  is_default: boolean
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  user_id: string
  type: ServiceType
  name: string
  config: Record<string, unknown>
  status: 'active' | 'paused' | 'error'
  created_at: string
  updated_at: string
}

export interface Website {
  id: string
  user_id: string
  service_id: string
  domain: string | null
  template_id: string | null
  pages: Record<string, unknown>
  status: WebsiteStatus
  custom_css: string | null
  created_at: string
  updated_at: string
}

export interface MarketingCampaign {
  id: string
  user_id: string
  service_id: string
  name: string
  type: CampaignType
  channels: string[]
  status: CampaignStatus
  config: Record<string, unknown>
  metrics: Record<string, unknown>
  scheduled_at: string | null
  started_at: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface MarketingContact {
  id: string
  user_id: string
  campaign_id: string
  email: string | null
  phone: string | null
  name: string | null
  tags: string[]
  status: ContactStatus
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface AiConversation {
  id: string
  user_id: string
  channel: AiChannel
  messages: Record<string, unknown>[]
  status: AiStatus
  sentiment: SentimentType | null
  created_at: string
  updated_at: string
}

export interface CrmContact {
  id: string
  user_id: string
  email: string | null
  phone: string | null
  full_name: string
  company: string | null
  position: string | null
  stage: CrmStage
  source: string | null
  tags: string[]
  notes: string | null
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface BrandingProject {
  id: string
  user_id: string
  service_id: string
  name: string
  type: BrandingType
  assets: Record<string, unknown>
  status: BrandingStatus
  created_at: string
  updated_at: string
}

export interface VulnerabilityAssessment {
  id: string
  user_id: string
  service_id: string
  target_url: string | null
  target_ip: string | null
  scan_type: ScanType
  status: ScanStatus
  findings: Record<string, unknown>[]
  risk_score: number | null
  report_url: string | null
  scanned_at: string | null
  created_at: string
  updated_at: string
}

export interface MobileApp {
  id: string
  user_id: string
  service_id: string
  name: string
  platform: AppPlatform
  bundle_id: string | null
  version: string
  status: AppStatus
  config: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface GoogleMapsListing {
  id: string
  user_id: string
  service_id: string
  business_name: string
  place_id: string | null
  address: string
  phone: string | null
  website: string | null
  category: string
  rating: number | null
  review_count: number
  photos: string[]
  status: ListingStatus
  optimizations: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface EmployeeMetric {
  id: string
  user_id: string
  employee_id: string
  employee_name: string
  department: string
  role: string
  productivity_score: number
  encouragement_score: number
  performance_score: number
  tasks_completed: number
  tasks_assigned: number
  hours_worked: number
  overtime_hours: number
  peer_recognitions: number
  manager_feedback_score: number
  training_hours: number
  certifications_earned: number
  attendance_rate: number
  engagement_score: number
  period_start: string
  period_end: string
  created_at: string
  updated_at: string
}

export interface ServiceConfig {
  web_design: {
    templates: string[]
    customDomain: boolean
    seoOptimization: boolean
    analytics: boolean
  }
  marketing: {
    emailProvider: string
    whatsappEnabled: boolean
    telegramEnabled: boolean
    socialPlatforms: string[]
    automationRules: Record<string, unknown>[]
  }
  ai_assistant: {
    channels: AiChannel[]
    trainingData: string[]
    responseStyle: 'formal' | 'casual' | 'professional'
    escalateToHuman: boolean
  }
  crm: {
    stages: CrmStage[]
    automation: boolean
    integrations: string[]
  }
  branding: {
    deliverables: BrandingType[]
    revisions: number
    timeline: number
  }
  vulnerability_assessment: {
    scanFrequency: 'once' | 'weekly' | 'monthly'
    alertEmail: boolean
    autoRemediate: boolean
  }
  mobile_app: {
    platform: AppPlatform
    features: string[]
    pushNotifications: boolean
    analytics: boolean
  }
  google_maps: {
    optimizeListings: boolean
    reviewManagement: boolean
    localSeo: boolean
  }
  enterprise_intelligence: {
    dataSources: DataSourceType[]
    kpiFramework: string
    reportingFrequency: 'daily' | 'weekly' | 'monthly'
  }
  employee_metrics: {
    productivityTracking: boolean
    timeTracking: boolean
    goalSetting: boolean
    performanceReviews: boolean
  }
}