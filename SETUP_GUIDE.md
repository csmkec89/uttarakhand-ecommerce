# Quick Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database**
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Start Mock UPI Server (Optional)**
   ```bash
   npm run mock-upi
   ```

## Access the Application

- Frontend: http://localhost:3000
- Mock UPI: http://localhost:3001

## Test Credentials

- Email: `rajesh@example.com`
- Password: `password123`

## Testing Payment Flows

### COD (Cash on Delivery)
1. Add products to cart
2. Go to checkout
3. Select "Cash on Delivery"
4. Complete order

### UPI Payment
1. Add products to cart
2. Go to checkout
3. Select "UPI Payment"
4. Click "Simulate Success" on mock payment page

## Common Commands

- `npm run dev` - Start development
- `npm run build` - Build for production
- `npm run db:reset` - Reset database
- `npm run prisma:seed` - Seed data

## Troubleshooting

**Port 3000 in use:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Database issues:**
```bash
npm run db:reset
```

**Build errors:**
```bash
rmdir /s /q .next node_modules
npm install
npm run build
```
