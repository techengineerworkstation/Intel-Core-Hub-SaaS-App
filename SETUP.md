# IntelCore Enterprise Intelligence SaaS

## Database Setup Instructions

### Method 1: Using Supabase Dashboard (Recommended)

1. **Go to your Supabase Dashboard**
   - Visit: https://app.supabase.com
   - Select your project

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run the Schema Setup Script**
   - Open the file: `supabase/schema-setup.sql`
   - Copy the entire contents
   - Paste into the SQL Editor
   - Click "Run" to execute

4. **Verify Setup**
   - Go to "Table Editor" in the left sidebar
   - You should see all tables created

### Method 2: Using Supabase CLI

1. **Login to Supabase**
   ```bash
   npx supabase login
   ```

2. **Link to your project**
   ```bash
   npx supabase link --project-ref YOUR_PROJECT_REF
   ```
   (Replace YOUR_PROJECT_REF with your Supabase project reference)

3. **Push the schema**
   ```bash
   npx supabase db push
   ```

## Environment Variables

Create a `.env` file in the `apps/web` directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Running the App

### Web App
```bash
cd apps/web
npm install
npm run dev
```

### Mobile App
```bash
cd apps/mobile
npm install
npx expo start
```

## Database Tables

The following tables are created:

- `users` - User profiles (auto-created on signup)
- `data_sources` - Connected data sources
- `kpi_metrics` - KPI tracking
- `queries` - User queries
- `insights` - AI-generated insights
- `dashboards` - Dashboard configurations
- `services` - Active services
- `websites` - Web design projects
- `marketing_campaigns` - Marketing campaigns
- `marketing_contacts` - Campaign contacts
- `ai_conversations` - AI chat history
- `crm_contacts` - CRM contact management
- `branding_projects` - Branding projects
- `vulnerability_assessments` - Security scans
- `mobile_apps` - Mobile app projects
- `google_maps_listings` - Google Business listings

## Security

- Row Level Security (RLS) is enabled on all tables
- Users can only access their own data
- All tables have proper indexes for performance
