#!/bin/bash

# IntelCore Enterprise Intelligence SaaS - Build Script
# This script builds the application for production deployment

set -e

echo "=========================================="
echo "IntelCore Enterprise Intelligence SaaS"
echo "Production Build Script"
echo "=========================================="
echo ""

# Check if required tools are installed
command -v pnpm >/dev/null 2>&1 || { echo "pnpm is required but not installed. Aborting."; exit 1; }

# Step 1: Install dependencies
echo "Step 1: Installing dependencies..."
pnpm install
echo "✓ Dependencies installed"
echo ""

# Step 2: Build web application
echo "Step 2: Building web application..."
cd apps/web
pnpm run build
echo "✓ Web application built"
echo ""

# Step 3: Create deployment package
echo "Step 3: Creating deployment package..."
cd ../..
mkdir -p deployment
cp -r apps/web/dist/* deployment/
cp apps/web/.htaccess deployment/ 2>/dev/null || true
echo "✓ Deployment package created in /deployment"
echo ""

# Step 4: Summary
echo "=========================================="
echo "Build Complete!"
echo "=========================================="
echo ""
echo "Deployment files are in: ./deployment"
echo ""
echo "To deploy to Vercel:"
echo "  vercel --prod"
echo ""
echo "To deploy to cPanel:"
echo "  1. Upload contents of ./deployment to public_html"
echo "  2. Configure .htaccess (included)"
echo "  3. Enable SSL in cPanel"
echo ""
