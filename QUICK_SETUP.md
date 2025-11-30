# ⚡ JOBEZZY Supabase - Quick Setup (5 Minutes)

## 🎯 TL;DR - Get Running in 5 Steps

### 1️⃣ Create Supabase Project (2 min)
```
https://supabase.com → New Project → Wait for provisioning
```

### 2️⃣ Create Database Tables (1 min)
```
Supabase Dashboard → SQL Editor → Paste SUPABASE_SCHEMA.sql → Run
```

### 3️⃣ Get Credentials (30 sec)
```
Settings → API → Copy Project URL & anon key
```

### 4️⃣ Configure Environment (30 sec)
```bash
# Create .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 5️⃣ Migrate & Run (1.5 min)
```bash
npm install
node scripts/migrate-to-supabase.js
npm run dev
```

**Done! Visit http://localhost:3000** ✅

---

## 🔍 Verify It Works

### Check 1: Supabase Dashboard
- Go to Table Editor
- See 9 tables with data ✅

### Check 2: Test API
```bash
curl http://localhost:3000/api/users
# Should return array of users
```

### Check 3: Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","role":"candidate"}'
# Should return user object
```

---

## 📋 Checklist

- [ ] Supabase project created
- [ ] Tables created from SQL schema
- [ ] Credentials copied to .env.local
- [ ] npm install completed
- [ ] Migration script ran successfully
- [ ] Dev server running
- [ ] Can see data in Supabase dashboard
- [ ] API endpoints responding

---

## 🚀 Deploy to Vercel

```bash
git add .
git commit -m "Migrate to Supabase"
git push origin main
```

Then in Vercel:
1. Import repository
2. Add env vars (same as .env.local)
3. Deploy

---

## ❌ Troubleshooting

| Issue | Solution |
|-------|----------|
| Module not found | `npm install` |
| Env vars not working | Restart dev server |
| Migration fails | Check Supabase tables exist |
| No data showing | Check RLS policies in Supabase |
| API errors | Check browser console for details |

---

## 📞 Need Help?

See detailed guide: `SUPABASE_MIGRATION_GUIDE.md`

---

**You're all set! 🎉**
