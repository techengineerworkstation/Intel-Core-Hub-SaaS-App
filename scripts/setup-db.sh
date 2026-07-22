#!/bin/bash

# IntelCore Enterprise Intelligence SaaS - Database Setup Script
# This script helps set up the Supabase database

echo "=========================================="
echo "IntelCore Enterprise Intelligence SaaS"
echo "Database Setup Script"
echo "=========================================="
echo ""

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "Supabase CLI not found. Installing..."
    npm install -g supabase
fi

echo "Supabase CLI found."
echo ""

# Step 1: Login to Supabase
echo "Step 1: Login to Supabase"
echo "-------------------------"
echo "Please run the following command in a separate terminal:"
echo ""
echo "  npx supabase login"
echo ""
echo "This will open a browser for authentication."
echo ""
read -p "Press Enter after you've logged in..."

# Step 2: Link to your project
echo ""
echo "Step 2: Link to your Supabase project"
echo "--------------------------------------"
echo "Please run the following command:"
echo ""
echo "  npx supabase link --project-ref YOUR_PROJECT_REF"
echo ""
echo "Replace YOUR_PROJECT_REF with your Supabase project reference."
echo "You can find this in your Supabase dashboard URL."
echo ""
read -p "Press Enter after you've linked your project..."

# Step 3: Push the schema
echo ""
echo "Step 3: Push the database schema"
echo "--------------------------------"
echo "Running: npx supabase db push"
echo ""

npx supabase db push

echo ""
echo "=========================================="
echo "Database setup complete!"
echo "=========================================="
echo ""
echo "Your database is now ready. You can:"
echo ""
echo "1. Open Supabase Dashboard:"
echo "   https://app.supabase.com"
echo ""
echo "2. View your tables in the Table Editor"
echo ""
echo "3. Test the app by running:"
echo "   npm run dev"
echo ""
