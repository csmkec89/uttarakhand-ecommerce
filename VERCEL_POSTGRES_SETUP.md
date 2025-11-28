# 🚀 Vercel Postgres Setup Guide

## Step 1: Deploy to Vercel First

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/uttarakhand-products.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Deploy (it will fail initially - that's expected)

## Step 2: Add Vercel Postgres

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Storage" tab
   - Click "Create Database"
   - Select "Postgres"
   - Choose region (closest to your users)
   - Click "Create"

2. **Copy Environment Variables:**
   - Vercel will show you the connection strings
   - Copy `POSTGRES_URL` value

## Step 3: Update Environment Variables

1. **In Vercel Dashboard:**
   - Go to "Settings" → "Environment Variables"
   - Add these variables:
   ```
   DATABASE_URL=your_postgres_url_here
   JWT_SECRET=your-production-secret-key
   JWT_REFRESH_SECRET=your-production-refresh-secret
   UPI_SANDBOX=true
   NODE_ENV=production
   ```

## Step 4: Run Database Migration

1. **In Vercel Dashboard:**
   - Go to "Functions" tab
   - Or use Vercel CLI:
   ```bash
   npx vercel env pull .env.local
   npx prisma migrate deploy
   npx prisma db seed
   ```

## Step 5: Redeploy

1. **Trigger new deployment:**
   - Push any small change to GitHub
   - Or click "Redeploy" in Vercel dashboard

## 🎯 Your Live URLs

After successful deployment:
- **Frontend:** https://your-project.vercel.app
- **API:** https://your-project.vercel.app/api/*

## 🧪 Test Production

1. Visit your live URL
2. Register/Login
3. Place orders
4. Check Vercel Postgres dashboard to see data

## 📊 Monitor Database

- **Vercel Dashboard:** Storage → Postgres → View data
- **Prisma Studio:** `npx prisma studio` (with production env)

---

**Ready to deploy? Follow steps 1-5 above!**