# Vercel Deployment Guide for IntelCore Enterprise Intelligence SaaS

## Prerequisites

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

## Deployment Steps

### 1. Initialize Vercel Project

From the project root:
```bash
cd /home/hptechworkpc/Default\ Project/intelcore-saas
vercel init
```

Select:
- Framework: Vite
- Root directory: apps/web
- Build command: pnpm run build
- Output directory: dist

### 2. Configure Environment Variables

```bash
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
vercel env add VITE_APP_DOMAIN
```

### 3. Deploy to Production

```bash
vercel --prod
```

### 4. Configure Custom Domain (intelcorehub.sbs)

1. Go to Vercel Dashboard → Project Settings → Domains
2. Add domain: `intelcorehub.sbs`
3. Configure DNS at Hostinger:
   - Type: CNAME
   - Name: @
   - Value: cname.vercel-dns.com
   - TTL: Auto

### 5. SSL Certificate

Vercel automatically provides SSL certificates for custom domains.

## Alternative: Deploy via Git

1. Push code to GitHub
2. Import project in Vercel Dashboard
3. Select repository and configure:
   - Framework Preset: Vite
   - Root Directory: apps/web
   - Build Command: pnpm run build
   - Output Directory: dist

## Environment Variables Reference

| Variable | Description |
|----------|-------------|
| VITE_SUPABASE_URL | Your Supabase project URL |
| VITE_SUPABASE_ANON_KEY | Your Supabase anonymous key |
| VITE_APP_DOMAIN | intelcorehub.sbs |

## Build Optimization

The build process includes:
- Tree shaking
- Code splitting
- Asset optimization
- Gzip compression
- CDN caching via Vercel Edge Network

## Performance

- Global CDN distribution
- Automatic image optimization
- Edge functions for API routes
- Incremental static regeneration
