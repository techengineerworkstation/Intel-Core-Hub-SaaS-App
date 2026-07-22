# cPanel Deployment Guide for IntelCore Enterprise Intelligence SaaS

## Prerequisites

1. cPanel access at Hostinger
2. Domain configured: intelcorehub.sbs
3. Node.js support enabled in cPanel

## Deployment Steps

### Step 1: Build the Application

On your local machine:
```bash
cd /home/hptechworkpc/Default\ Project/intelcore-saas
pnpm install
cd apps/web
pnpm run build
```

This creates a `dist/` folder with production-ready files.

### Step 2: Upload Files to cPanel

1. Login to cPanel at Hostinger
2. Open **File Manager**
3. Navigate to `public_html/intelcorehub.sbs` (or your domain folder)
4. Upload ALL files from `apps/web/dist/` folder

### Step 3: Configure .htaccess

Create or edit `.htaccess` in the root directory:

```apache
# Enable rewrite engine
RewriteEngine On

# Handle client-side routing
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Enable Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html
  AddOutputFilterByType DEFLATE text/css
  AddOutputFilterByType DEFLATE application/javascript
  AddOutputFilterByType DEFLATE application/json
</IfModule>

# Enable browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>
```

### Step 4: Configure SSL Certificate

1. In cPanel, go to **SSL/TLS**
2. Click **Let's Encrypt** or **AutoSSL**
3. Select your domain: intelcorehub.sbs
4. Install certificate

### Step 5: Configure DNS

At Hostinger DNS settings:
```
Type    Name    Value                   TTL
A       @       [Your cPanel IP]        Auto
CNAME   www     intelcorehub.sbs        Auto
```

### Step 6: Test Deployment

1. Visit https://intelcorehub.sbs
2. Verify all assets load correctly
3. Test authentication flow

## File Structure on Server

```
public_html/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
├── .htaccess
└── favicon.ico
```

## Troubleshooting

### White Screen Issue
- Ensure `.htaccess` is properly configured
- Check that all files are uploaded to correct directory

### Assets Not Loading
- Verify file permissions (644 for files, 755 for folders)
- Check browser console for 404 errors

### SSL Certificate Issues
- Wait 24 hours for DNS propagation
- Verify SSL is installed in cPanel

## Environment Variables

For cPanel, you'll need to build with environment variables:

```bash
VITE_SUPABASE_URL=your_url VITE_SUPABASE_ANON_KEY=your_key pnpm run build
```

Or create `.env.production` file before building:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_DOMAIN=intelcorehub.sbs
```
