#!/bin/bash

# Create .env.local with Supabase credentials
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://gcnyhjgcfvucuutzaypb.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdjbnloamdjZnZ1Y3V1dHpheXBiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0OTA4NjIsImV4cCI6MjA4MDA2Njg2Mn0.aW1D9YyY_zIP7mw16jr2fxGy_npF7OPJeqw3sPoCyF4
EOF

echo "✅ .env.local created successfully!"
echo "Now restart the dev server: npm run dev"
