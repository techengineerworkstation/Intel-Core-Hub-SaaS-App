# IntelCore Enterprise Intelligence SaaS

AI Assistance Engine Driven Business Performance Intelligence and Enhancement Platform

## Features

- **Enterprise Intelligence** - Real-time business health diagnostics and KPI tracking
- **Web Design** - Professional website design and development
- **Marketing Automation** - Multi-channel marketing (Email, WhatsApp, Telegram, Social)
- **AI Chat & Voice Agent** - Intelligent conversational AI trained on your business
- **CRM System** - Complete customer relationship management
- **Branding Services** - Professional brand identity and logo design
- **Vulnerability Assessment** - Security scanning and remediation
- **Mobile App Development** - Cross-platform iOS and Android apps
- **Google Maps Visibility** - Google Business Profile optimization

## Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Framer Motion
- **Mobile**: React Native, Expo
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **State Management**: Zustand
- **Build Tool**: Turborepo

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)
- Supabase account

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/intelcore-saas.git
cd intelcore-saas

# Install dependencies
pnpm install
```

### Environment Setup

Create `.env` files:

**apps/web/.env**
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_DOMAIN=intelcorehub.sbs
```

### Database Setup

1. Go to your Supabase Dashboard
2. Open SQL Editor
3. Run the script in `supabase/schema-setup.sql`

### Development

```bash
# Start web app
pnpm dev:web

# Start mobile app
pnpm dev:mobile

# Start all apps
pnpm dev
```

## Project Structure

```
intelcore-saas/
├── apps/
│   ├── web/          # React + Vite web app
│   └── mobile/       # React Native Expo app
├── packages/
│   ├── ui/           # Shared UI components
│   └── config/       # Shared configuration
├── supabase/
│   ├── config.toml   # Supabase configuration
│   └── migrations/   # Database migrations
└── scripts/          # Setup scripts
```

## Deployment

### Web App (Vercel)

```bash
# Build for production
pnpm build:web

# Deploy to Vercel
vercel deploy --prod
```

### Web App (cPanel)

```bash
# Build for production
pnpm build:web

# Upload dist/ folder to cPanel
```

### Mobile App

```bash
# Build for Android
cd apps/mobile
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Database Schema

The database includes tables for:
- Users and authentication
- KPI metrics and analytics
- Services and subscriptions
- Marketing campaigns and contacts
- AI conversations
- CRM contacts
- Branding projects
- Vulnerability assessments
- Mobile apps
- Google Maps listings

## Security

- Row Level Security (RLS) enabled
- End-to-end encryption
- OAuth authentication (Google, Apple, Email)
- Role-based access control

## License

Copyright © 2024 IntelCore. All rights reserved.
