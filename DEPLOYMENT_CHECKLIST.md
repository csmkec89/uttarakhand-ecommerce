# Deployment Checklist for Vercel

## Pre-Deployment

- [ ] Test application locally
- [ ] Run `npm run build` successfully
- [ ] Verify all environment variables are documented
- [ ] Test payment flows (COD and UPI mock)
- [ ] Review security settings (JWT secrets, API keys)

## GitHub Setup

- [ ] Initialize Git repository
  ```bash
  git init
  git add .
  git commit -m "Initial commit: Uttarakhand Local Products e-commerce platform"
  ```

- [ ] Create GitHub repository
  ```bash
  git remote add origin https://github.com/YOUR_USERNAME/uttarakhand-products.git
  git branch -M main
  git push -u origin main
  ```

## Database Setup (Production)

- [ ] Choose PostgreSQL provider (Vercel Postgres, Supabase, Neon, etc.)
- [ ] Create production database
- [ ] Get connection string (DATABASE_URL)
- [ ] Update Prisma schema if needed (change provider from sqlite to postgresql)
- [ ] Run migrations: `npx prisma migrate deploy`
- [ ] Seed production data: `npx prisma db seed`

## Vercel Configuration

### 1. Import Project

- [ ] Go to https://vercel.com/new
- [ ] Import your GitHub repository
- [ ] Select framework preset: Next.js

### 2. Environment Variables

Add these in Vercel dashboard (Settings → Environment Variables):

**Required:**
- [ ] `DATABASE_URL` = `postgresql://user:password@host:5432/dbname`
- [ ] `JWT_SECRET` = Generate strong secret (use: `openssl rand -base64 32`)
- [ ] `JWT_REFRESH_SECRET` = Generate strong secret (use: `openssl rand -base64 32`)
- [ ] `NODE_ENV` = `production`

**For UPI Payments:**
- [ ] `UPI_MERCHANT_ID` = Your merchant ID from provider
- [ ] `UPI_API_KEY` = Your API key from provider
- [ ] `UPI_VPA` = Your VPA (e.g., merchant@bank)
- [ ] `UPI_CALLBACK_URL` = `https://your-domain.vercel.app/api/payments/upi-callback`
- [ ] `UPI_SANDBOX` = `false` (for production)

### 3. Build Settings

- [ ] Build Command: `npm run build`
- [ ] Output Directory: `.next`
- [ ] Install Command: `npm install`
- [ ] Node Version: 18.x or higher

### 4. Deploy

- [ ] Click "Deploy"
- [ ] Wait for build to complete
- [ ] Check deployment logs for errors

## Post-Deployment

### Testing

- [ ] Visit deployed URL
- [ ] Test user registration
- [ ] Test user login
- [ ] Browse products
- [ ] Add items to cart
- [ ] Test checkout with COD
- [ ] Test checkout with UPI (if configured)
- [ ] Verify order creation

---

**Deployment Date:** _____________

**Deployed By:** _____________

**Production URL:** _____________
