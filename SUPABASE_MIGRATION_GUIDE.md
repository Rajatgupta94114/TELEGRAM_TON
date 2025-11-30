# JOBEZZY: JSON to Supabase Migration Guide

## 🎯 Overview

This guide walks you through migrating the JOBEZZY project from JSON file storage to Supabase PostgreSQL database.

## ✅ What's Been Done

### 1. **Supabase Client Setup**
- Created `/lib/supabase.ts` with full CRUD operations for all 9 tables
- Comprehensive functions for users, jobs, applications, connections, messages, notifications, escrow, payments, and ratings

### 2. **Database Schema**
- Created `SUPABASE_SCHEMA.sql` with all 9 PostgreSQL tables
- Includes proper relationships, indexes, and Row Level Security (RLS) policies
- Tables: users, jobs, applications, connections, messages, notifications, escrow, payments, ratings

### 3. **API Routes Updated**
All 11 API routes now use Supabase instead of JSON files:
- ✅ `/api/auth/login` - User creation/authentication
- ✅ `/api/users` - Get all users
- ✅ `/api/jobs` - Create/fetch jobs
- ✅ `/api/applications` - Manage applications
- ✅ `/api/connections` - Manage user connections
- ✅ `/api/messages` - Handle messaging
- ✅ `/api/notifications` - Send/manage notifications
- ✅ `/api/escrow` - Manage escrow contracts
- ✅ `/api/payments` - Track payments
- ✅ `/api/ratings` - Store ratings

### 4. **Migration Script**
- Created `scripts/migrate-to-supabase.js` to transfer all JSON data to Supabase
- Handles data mapping and validation
- Preserves all existing data with proper relationships

### 5. **Dependencies Updated**
- Added `@supabase/supabase-js` to package.json
- Removed `better-sqlite3` and `@types/better-sqlite3`

## 🚀 Setup Instructions

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - Name: `jobezzy` (or your choice)
   - Database password: Create a strong password
   - Region: Choose closest to your users
5. Wait for project to be created (2-3 minutes)

### Step 2: Create Database Tables

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the entire content of `SUPABASE_SCHEMA.sql`
4. Paste into the SQL editor
5. Click "Run" to execute all queries
6. Verify all tables are created in the **Table Editor**

### Step 3: Get Supabase Credentials

1. Go to **Settings** → **API**
2. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 4: Configure Environment Variables

1. Create `.env.local` file in project root:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Keep existing variables
NEXT_PUBLIC_TON_CONNECT_MANIFEST=https://jobezzy-618a.vercel.app
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_TON_ENDPOINT=https://mainnet.toncenter.com/api/v2/jsonRPC
NEXT_PUBLIC_TON_NETWORK=mainnet
NEXT_PUBLIC_ENABLE_ESCROW=true
NEXT_PUBLIC_ENABLE_SBT_MINTING=true
```

### Step 5: Install Dependencies

```bash
npm install
```

### Step 6: Run Migration Script

```bash
node scripts/migrate-to-supabase.js
```

**Output should show:**
```
🚀 Starting migration from JSON to Supabase...
📍 Supabase URL: https://your-project.supabase.co

📦 Migrating users...
✅ Migrated 16 users

📦 Migrating jobs...
✅ Migrated 10 jobs

📦 Migrating applications...
✅ Migrated 11 applications

📦 Migrating connections...
✅ Migrated 4 connections

📦 Migrating messages...
✅ Migrated 7 messages

📦 Migrating notifications...
✅ Migrated 10 notifications

📦 Migrating escrow contracts...
✅ Migrated 10 escrow contracts

📦 Migrating payments...
✅ Migrated 5 payments

📦 Migrating ratings...
✅ Migrated 0 ratings

✅ Migration completed successfully!
```

### Step 7: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to test the application.

## 🧪 Testing

### Test Login (Create User)
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "role": "candidate",
    "walletAddress": "0:abc123..."
  }'
```

### Test Get Jobs
```bash
curl http://localhost:3000/api/jobs
```

### Test Create Job
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Developer",
    "description": "Senior React Developer needed",
    "location": "Remote",
    "salary": "100",
    "jobType": "full-time",
    "skills": ["React", "Node.js"],
    "createdBy": "USER_ID_FROM_LOGIN"
  }'
```

## 📊 Verify Data in Supabase

1. Go to Supabase Dashboard
2. Click **Table Editor**
3. Select each table to verify data:
   - `users` - Should have 16 records
   - `jobs` - Should have 10 records
   - `applications` - Should have 11 records
   - `connections` - Should have 4 records
   - `messages` - Should have 7 records
   - `notifications` - Should have 10 records
   - `escrow` - Should have 10 records
   - `payments` - Should have 5 records
   - `ratings` - Should be empty initially

## 🔒 Security Notes

### Row Level Security (RLS)
- All tables have RLS enabled
- Policies restrict users to viewing/modifying only their own data
- Adjust policies in Supabase dashboard as needed

### API Keys
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` is safe to expose (it's public)
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code
- For sensitive operations, use backend-only service role key

## 🗑️ Cleanup (Optional)

After verifying data in Supabase:

1. **Delete JSON files** (optional, keep for backup):
```bash
rm -rf data/
```

2. **Remove old db.ts imports** from any remaining files:
```bash
grep -r "from '@/lib/db'" app/
```

3. **Update any frontend components** that still reference old database functions

## 📱 Telegram Mini App Integration

The Telegram Mini App automatically uses the updated API routes. No changes needed:

1. All endpoints now connect to Supabase
2. Data flows: Telegram Mini App → Backend API → Supabase
3. Test in Telegram by using the bot command

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub:
```bash
git add .
git commit -m "Migrate to Supabase"
git push origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Deploy to Other Platforms

For Netlify, Railway, or other platforms:
1. Add the same environment variables
2. Run `npm run build` to verify build succeeds
3. Deploy using platform-specific instructions

## 🐛 Troubleshooting

### "Cannot find module '@supabase/supabase-js'"
```bash
npm install
```

### "Missing Supabase environment variables"
- Verify `.env.local` has correct values
- Restart dev server after adding env vars
- Check for typos in variable names

### "User not found" errors
- Ensure users are created via `/api/auth/login` first
- Check that user IDs are correct when creating jobs/applications

### Migration script fails
- Verify Supabase tables exist (check Table Editor)
- Ensure environment variables are set
- Check JSON files exist in `/data` directory
- Review error message for specific table issue

### Data not showing in Supabase
- Check RLS policies aren't blocking queries
- Verify data was inserted (check Table Editor)
- Check browser console for API errors

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)

## ✨ Summary

Your JOBEZZY project is now fully migrated to Supabase! 

**Key Benefits:**
- ✅ Scalable PostgreSQL database
- ✅ Real-time capabilities
- ✅ Built-in authentication (optional)
- ✅ Row Level Security
- ✅ Automatic backups
- ✅ Easy to deploy

**Next Steps:**
1. Test all features thoroughly
2. Monitor Supabase dashboard for usage
3. Set up database backups
4. Deploy to production
5. Monitor performance and errors

Happy coding! 🚀
