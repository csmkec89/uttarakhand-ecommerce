# Uttarakhand Local Products - E-commerce Platform

A full-stack e-commerce web application for selling authentic Uttarakhand local products, built with Next.js, TypeScript, Prisma, and SQLite.

## Features

- 🛍️ Product catalog with categories and search
- 🛒 Shopping cart functionality
- 👤 User authentication (register/login)
- 💳 Multiple payment methods (COD & UPI)
- 📦 Order management
- 📱 Responsive design
- 🔒 Secure JWT-based authentication

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Prisma ORM with SQLite (dev) / PostgreSQL (production)
- **Authentication**: JWT with bcrypt
- **Payment**: Mock UPI integration (sandbox mode)

## Prerequisites

- Node.js 18+ and npm
- Git

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

The `.env` file is already configured for local development with these defaults:

```env
DATABASE_URL=file:./dev.db
JWT_SECRET=super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=refresh-secret-change-in-production
UPI_SANDBOX=true
```

### 3. Database Setup

Generate Prisma client and run migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Seed the database with sample data:

```bash
npm run prisma:seed
```

This creates:
- 1 admin user + 3 customers (password: `password123`)
- 6 product categories
- 18 sample products
- 3 suppliers

### 4. Run the Application

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Test UPI Payments (Optional)

In a separate terminal, start the mock UPI server:

```bash
npm run mock-upi
```

This runs on `http://localhost:3001` and simulates UPI payment flows.

## Default Test Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@uttarakhand.com | password123 | admin |
| rajesh@example.com | password123 | customer |
| priya@example.com | password123 | customer |
| amit@example.com | password123 | customer |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List products (with pagination)
- `GET /api/products/[id]` - Get product details
- `GET /api/categories` - List categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove` - Remove item from cart

### Checkout & Orders
- `POST /api/checkout/create-order` - Create order
- `POST /api/checkout/confirm` - Confirm order
- `GET /api/orders` - List user orders
- `GET /api/orders/[id]` - Get order details

### Payments
- `POST /api/payments/upi-initiate` - Initiate UPI payment
- `POST /api/payments/upi-callback` - UPI payment callback
- `POST /api/payments/mock-upi-validate` - Simulate UPI payment (dev only)

## Payment Integration

### Local Development (Mock UPI)

The app includes a mock UPI server for testing payment flows locally:

1. Start the mock server: `npm run mock-upi`
2. Create an order with UPI payment method
3. You'll be redirected to a mock payment page
4. Click "Simulate Success" or "Simulate Failure"
5. The callback will update the order status

### Production (Real UPI Provider)

To integrate a real UPI provider (Razorpay, Paytm, PhonePe, etc.):

1. Set `UPI_SANDBOX=false` in `.env`
2. Configure provider credentials:
   ```env
   UPI_MERCHANT_ID=your_merchant_id
   UPI_API_KEY=your_api_key
   UPI_VPA=your_vpa@bank
   UPI_CALLBACK_URL=https://yourdomain.com/api/payments/upi-callback
   ```

3. Update `src/lib/payment-utils.ts` with provider-specific API calls
4. Configure webhook URL in provider dashboard
5. Implement signature verification in `validateUPICallback()`

## Deployment

### Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Uttarakhand Local Products e-commerce platform"
   git branch -M main
   git remote add origin https://github.com/yourusername/uttarakhand-products.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Configure project settings

3. **Environment Variables:**
   Add these in Vercel dashboard:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/dbname
   JWT_SECRET=your-production-secret
   JWT_REFRESH_SECRET=your-production-refresh-secret
   UPI_MERCHANT_ID=your-merchant-id
   UPI_API_KEY=your-api-key
   UPI_VPA=your-vpa@bank
   UPI_CALLBACK_URL=https://yourdomain.vercel.app/api/payments/upi-callback
   UPI_SANDBOX=false
   NODE_ENV=production
   ```

4. **Database Setup (PostgreSQL):**
   - Use Vercel Postgres, Supabase, or any PostgreSQL provider
   - Update `DATABASE_URL` in environment variables
   - Run migrations: `npx prisma migrate deploy`
   - Seed data: `npx prisma db seed`

5. **Build Settings:**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

See `DEPLOYMENT_CHECKLIST.md` for detailed deployment steps.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database
- `npm run prisma:reset` - Reset database
- `npm run db:reset` - Reset and seed database
- `npm run mock-upi` - Start mock UPI server

## Testing

### Manual Testing Flow

1. **Register/Login:**
   - Go to `/auth/register` or `/auth/login`
   - Use test credentials or create new account

2. **Browse Products:**
   - View products on home page
   - Click on product to see details

3. **Add to Cart:**
   - Add products to cart
   - View cart at `/cart`
   - Update quantities or remove items

4. **Checkout:**
   - Go to `/checkout`
   - Fill shipping information
   - Select payment method (COD or UPI)

5. **Complete Order:**
   - For COD: Order is confirmed immediately
   - For UPI: Redirected to mock payment page
   - View order confirmation at `/orders/[id]`

### API Testing

Import `POSTMAN_COLLECTION.json` into Postman or use cURL:

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get products
curl http://localhost:3000/api/products
```

## Troubleshooting

### Database Issues
```bash
npm run db:reset
```

### Port Already in Use
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Build Errors
```bash
rmdir /s /q .next
npm run build
```

## Project Structure

```
webcommerce/
├── prisma/              # Database schema and seed
├── public/              # Static assets
├── scripts/             # Utility scripts
├── src/
│   ├── components/      # React components
│   ├── lib/            # Utility libraries
│   ├── pages/          # Next.js pages & API routes
│   └── styles/         # CSS styles
├── .env                # Environment variables
├── package.json        # Dependencies
└── README.md          # Documentation
```

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions:
- Email: support@uttarakhand.com
- GitHub Issues: https://github.com/yourusername/uttarakhand-products/issues

---

Built with ❤️ for Uttarakhand local artisans and producers
