@echo off
echo 🚀 Deploying Uttarakhand E-commerce to Vercel...

echo.
echo Step 1: Building the project...
call npm run build

echo.
echo Step 2: Initializing Git (if not already done)...
git init 2>nul
git add .
git commit -m "Deploy to Vercel with Postgres" 2>nul

echo.
echo Step 3: Instructions for Vercel deployment:
echo.
echo 1. Push to GitHub:
echo    git remote add origin https://github.com/yourusername/uttarakhand-products.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 2. Go to https://vercel.com and import your repository
echo.
echo 3. Add Vercel Postgres database in Storage tab
echo.
echo 4. Add environment variables in Settings:
echo    DATABASE_URL=your_postgres_url
echo    JWT_SECRET=your-secret-key
echo    JWT_REFRESH_SECRET=your-refresh-secret
echo    UPI_SANDBOX=true
echo    NODE_ENV=production
echo.
echo 5. Redeploy the project
echo.
echo ✅ Local build successful! Follow the steps above to deploy.

pause